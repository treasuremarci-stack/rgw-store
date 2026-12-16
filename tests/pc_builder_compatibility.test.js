const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const products = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'products.json'), 'utf8'));
const compatibility = require('../rgw_pc_compatibility.js');

const byId = id => products.find(product => product.id === id);
const assembly = ids => new Map(ids.map(id => {
  const product = byId(id);
  assert.ok(product, `unknown fixture ${id}`);
  return [product.category, product];
}));
const synthetic = (id, category, pcCompatibility) => ({ id, category, name: id, pcCompatibility });
const hasCode = (result, code) => result.reasons.some(reason => reason.code === code);

test('full catalog audit covers all nine builder categories', () => {
  const audit = compatibility.auditProducts(products);
  assert.equal(audit.length, products.filter(product => compatibility.CATEGORIES.includes(product.category)).length);
  assert.ok(audit.some(row => row.id === 'cpu-20' && row.missing.includes('socket')));
  assert.ok(audit.some(row => row.id === 'gpu-10' && row.missing.length === 0));
});

test('i9 + RTX 5070 Ti rejects a 550 W PSU using a dynamic calculation', () => {
  const result = compatibility.evaluateAssembly(assembly(['cpu-012', 'mb-001', 'gpu-10', 'psu-006']));
  assert.equal(result.state, 'bad');
  assert.ok(hasCode(result, 'psu-wattage'));
  assert.equal(result.power.selectedW, 550);
  assert.ok(result.power.minimumW > 550);
});

test('DDR5 is rejected by a DDR4 motherboard', () => {
  const result = compatibility.evaluateAssembly(assembly(['cpu-012', 'mb-004', 'ram-005']));
  assert.equal(result.state, 'bad');
  assert.ok(hasCode(result, 'memory-type'));
});

test('AMD and Intel platforms cannot be mixed', () => {
  const amd = synthetic('amd-test', 'Процессоры', {
    kind: 'cpu', socket: 'AM5', platform: 'amd-am5', generation: 7000, maxPowerW: 170, memoryStandards: ['DDR5']
  });
  const result = compatibility.evaluateAssembly(new Map([
    ['Процессоры', amd], ['Материнские платы', byId('mb-001')]
  ]));
  assert.equal(result.state, 'bad');
  assert.ok(hasCode(result, 'cpu-board-socket'));
});

test('same socket with an unsupported CPU generation is rejected', () => {
  const futureCpu = synthetic('unsupported-generation', 'Процессоры', {
    kind: 'cpu', socket: 'LGA1700', platform: 'intel-mainstream', generation: 15, maxPowerW: 180, memoryStandards: ['DDR5']
  });
  const result = compatibility.evaluateAssembly(new Map([
    ['Процессоры', futureCpu], ['Материнские платы', byId('mb-001')]
  ]));
  assert.equal(result.state, 'bad');
  assert.ok(hasCode(result, 'cpu-board-generation'));
});

test('SO-DIMM is rejected by a desktop motherboard', () => {
  const result = compatibility.evaluateAssembly(assembly(['cpu-012', 'mb-001', 'ram-002']));
  assert.equal(result.state, 'bad');
  assert.ok(hasCode(result, 'memory-form-factor'));
});

test('a video card that is too long for the case is rejected', () => {
  const shortCase = synthetic('short-case', 'Корпуса', {
    kind: 'case', boardFormFactors: ['ATX'], maxGpuLengthMm: 300, maxGpuHeightMm: 160,
    maxCpuCoolerHeightMm: 160, psuFormFactors: ['ATX'], expansionSlots: 4, casePowerW: 10
  });
  const result = compatibility.evaluateAssembly(new Map([['Видеокарты', byId('gpu-10')], ['Корпуса', shortCase]]));
  assert.equal(result.state, 'bad');
  assert.ok(hasCode(result, 'gpu-case-length'));
});

test('an oversized air cooler is rejected by the selected case', () => {
  const tallCooler = synthetic('tall-cooler', 'Охлаждение', {
    kind: 'cooling', coolingType: 'air', socketSupport: ['LGA1700'], heightMm: 180, capacityW: 300, powerW: 5
  });
  const result = compatibility.evaluateAssembly(new Map([
    ['Процессоры', byId('cpu-012')], ['Корпуса', byId('cases-010')], ['Охлаждение', tallCooler]
  ]));
  assert.equal(result.state, 'bad');
  assert.ok(hasCode(result, 'cooling-height'));
});

test('a high memory heat spreader is checked against cooler clearance', () => {
  const cooler = synthetic('low-clearance-cooler', 'Охлаждение', {
    kind: 'cooling', coolingType: 'air', socketSupport: ['LGA1700'], heightMm: 150, capacityW: 300,
    ramClearanceMm: 35, powerW: 5
  });
  const result = compatibility.evaluateAssembly(new Map([
    ['Процессоры', byId('cpu-012')], ['Материнские платы', byId('mb-001')],
    ['Оперативная память', byId('ram-005')], ['Охлаждение', cooler]
  ]));
  assert.equal(result.state, 'bad');
  assert.ok(hasCode(result, 'cooling-memory-clearance'));
});

test('an unsupported radiator size is rejected', () => {
  const smallCase = synthetic('small-radiator-case', 'Корпуса', {
    kind: 'case', boardFormFactors: ['Micro-ATX'], maxGpuLengthMm: 350, maxCpuCoolerHeightMm: 160,
    radiatorSizesMm: [120, 240], psuFormFactors: ['ATX'], expansionSlots: 4, driveBays25: 2, driveBays35: 2, casePowerW: 10
  });
  const result = compatibility.evaluateAssembly(new Map([
    ['Корпуса', smallCase], ['Охлаждение', byId('cooling-003')]
  ]));
  assert.equal(result.state, 'bad');
  assert.ok(hasCode(result, 'cooling-radiator'));
});

test('an unsupported storage interface is rejected', () => {
  const sas = synthetic('sas-drive', 'SSD', { kind: 'storage', storageInterface: 'SAS', formFactor: '2.5', mountType: '2.5', powerW: 8 });
  const result = compatibility.evaluateAssembly(new Map([
    ['Материнские платы', byId('mb-001')], ['SSD', sas]
  ]));
  assert.equal(result.state, 'bad');
  assert.ok(hasCode(result, 'storage-interface'));
});

test('M.2/SATA port sharing is surfaced when the board documents it', () => {
  const board = synthetic('shared-port-board', 'Материнские платы', {
    kind: 'motherboard', socket: 'LGA1700', platform: 'intel-mainstream', supportedCpuGenerations: [14],
    memoryType: 'DDR5', memoryFormFactor: 'DIMM', formFactor: 'Micro-ATX', memorySlots: 2, maxMemoryGB: 96,
    memorySpeeds: [4800, 5600], gpuSlot: 'x16', m2Slots: 1, m2Keys: ['M'], m2Lengths: [2280], sataPorts: 4,
    m2SataPortConflict: true, boardPowerW: 55
  });
  const result = compatibility.evaluateAssembly(new Map([
    ['Материнские платы', board], ['SSD', byId('ssd-002')], ['HDD', byId('hdd-001')]
  ]));
  assert.equal(result.state, 'limited');
  assert.ok(hasCode(result, 'storage-port-sharing'));
});

test('a memory kit exceeding motherboard slots is rejected', () => {
  const board = synthetic('two-slot-board', 'Материнские платы', {
    kind: 'motherboard', socket: 'LGA1700', platform: 'intel-mainstream', supportedCpuGenerations: [14],
    memoryType: 'DDR5', memoryFormFactor: 'DIMM', formFactor: 'Micro-ATX', memorySlots: 2, maxMemoryGB: 128,
    memorySpeeds: [4800, 5600], gpuSlot: 'x16', m2Slots: 1, sataPorts: 4, boardPowerW: 55
  });
  const kit = synthetic('four-module-kit', 'Оперативная память', {
    kind: 'memory', memoryType: 'DDR5', formFactor: 'DIMM', capacityGB: 16, moduleCount: 4, speedMTs: 5600, powerW: 4
  });
  const result = compatibility.evaluateAssembly(new Map([['Материнские платы', board], ['Оперативная память', kit]]));
  assert.equal(result.state, 'bad');
  assert.ok(hasCode(result, 'memory-slots'));
});

test('missing GPU power connectors block completion even when wattage is sufficient', () => {
  const weakConnectors = synthetic('connector-limited-psu', 'Блоки питания', {
    kind: 'psu', wattage: 1600, formFactor: 'ATX', mainPowerConnector: '24-pin', eps8Count: 2, pcie8Count: 1, powerW: 4
  });
  const result = compatibility.evaluateAssembly(new Map([
    ['Материнские платы', byId('mb-001')], ['Видеокарты', byId('gpu-10')], ['Блоки питания', weakConnectors]
  ]));
  assert.equal(result.state, 'bad');
  assert.ok(hasCode(result, 'psu-gpu-native'));
});

test('a fully specified high-end assembly can pass without considering price', () => {
  const fullCase = synthetic('full-case', 'Корпуса', {
    kind: 'case', boardFormFactors: ['Micro-ATX'], maxGpuLengthMm: 400, maxGpuLengthWithFrontRadiatorMm: 360,
    maxGpuHeightMm: 160, maxCpuCoolerHeightMm: 170, radiatorSizesMm: [120, 240, 360], psuFormFactors: ['ATX'],
    maxPsuLengthMm: 160, expansionSlots: 4, driveBays25: 2, driveBays35: 2, casePowerW: 10
  });
  const fullPsu = synthetic('full-psu', 'Блоки питания', {
    kind: 'psu', wattage: 1200, formFactor: 'ATX', mainPowerConnector: '24-pin', eps8Count: 2,
    pcie8Count: 3, native12V2x6: true, native16PinW: 600, lengthMm: 140, powerW: 4
  });
  const result = compatibility.evaluateAssembly(new Map([
    ['Процессоры', byId('cpu-007')], ['Материнские платы', byId('mb-006')], ['Оперативная память', byId('ram-005')],
    ['Видеокарты', byId('gpu-10')], ['SSD', byId('ssd-002')], ['HDD', byId('hdd-001')],
    ['Корпуса', fullCase], ['Блоки питания', fullPsu], ['Охлаждение', byId('cooling-011')]
  ]));
  assert.equal(result.state, 'ok');
  assert.ok(result.power.recommendedW <= 1200);
});

test('changing CPU or GPU re-evaluates the existing selection', () => {
  const board = byId('mb-001'); const psu = byId('psu-006'); const cpu = byId('cpu-012');
  const highGpu = compatibility.evaluateCandidate(byId('gpu-10'), 'Видеокарты', new Map([['Процессоры', cpu], ['Материнские платы', board], ['Блоки питания', psu]]));
  const lowGpu = compatibility.evaluateCandidate(byId('gpu-007'), 'Видеокарты', new Map([['Процессоры', cpu], ['Материнские платы', board], ['Блоки питания', psu]]));
  assert.equal(highGpu.state, 'bad');
  assert.notEqual(lowGpu.state, 'bad');
});


test('new ASUS boards expose their platform and memory to the builder', () => {
  const z790 = compatibility.spec(byId('mb-020'));
  const z890 = compatibility.spec(byId('mb-021'));
  assert.equal(z790.socket, 'LGA1700');
  assert.equal(z890.socket, 'LGA1851');
  assert.equal(z790.memoryType, 'DDR5');
  assert.equal(z890.memoryType, 'DDR5');
  assert.equal(z790.formFactor, 'ATX');
  assert.equal(z890.formFactor, 'ATX');
});
