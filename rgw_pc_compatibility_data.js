/*
 * АКС — структурированные данные совместимости конструктора ПК.
 *
 * Это не второй каталог и не источник цен. Реестр содержит только поля,
 * которые нужны для проверки сборки. Отсутствующее поле намеренно остаётся
 * неизвестным: движок не трактует его как подтверждённую совместимость.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.AKS_PC_COMPATIBILITY_DATA = api;
})(typeof self !== 'undefined' ? self : globalThis, function () {
  'use strict';

  const SOURCES = Object.freeze({
    intelArk: 'https://www.intel.com/content/www/us/en/products/sku/',
    intelUltra: 'https://www.intel.com/content/www/us/en/support/articles/000099656/processors.html',
    asusB760MF: 'https://www.asus.com/motherboards-components/motherboards/prime/prime-b760m-f/techspec/',
    gigabyteB760MH: 'https://www.gigabyte.com/Motherboard/B760M-H-DDR4-rev-10/sp',
    galax5070Ti: 'https://galax.com/en/product/geforce-rtx-5070-ti-ex-gamer-1-click-oc-3x/',
    nvidia50: 'https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/',
    deepcoolCH370: 'https://www.deepcool.com/products/Cases/CH370-Micro-ATX-Case/2022/15949.shtml',
    deepcoolCG530: 'https://www.deepcool.com/products/Cases/2024/19604.shtml',
    deepcoolCG580: 'https://deepcool.com/products/Cases/2025/21444.shtml',
    deepcoolCC560: 'https://www.deepcool.com/products/Cases/CC560-Limited-V2-Mid-Tower-Airflow-Case/2023/17784.shtml',
    deepcoolCH160: 'https://global.deepcool.com/products/Cases/CH160-Portable-High-Airflow-M-ITX-Case/2024/18115.shtml',
    msi5060: 'https://www.msi.com/Graphics-Card/GeForce-RTX-5060-8G-VENTUS-2X-OC/Specification',
    deepcoolPL800D: 'https://www.deepcool.com/products/PowerSupplyUnits/powersupplyunits/2024/19093.shtml',
    kingstonFury: 'https://www.kingston.com/en/memory/search?partid=KF552C40BB-32',
    lexarThor: 'https://americas.lexar.com/product/lexar-thor-2nd-gen-ddr5-desktop-memory-blk/',
    samsung990EvoPlus: 'https://download.semiconductor.samsung.com/resources/data-sheet/samsung_nvme_ssd_990_evo_plus_datasheet_rev.1.0_10139908980019.pdf',
    deepcoolCooling: 'https://www.deepcool.com/products/Cooling/cpuliquidcoolers/',
    segotepK6: 'https://www.2tbilgisayar.com/urun/segotep-k6-se-siyah-120mm-hava-sogutucu-intel'
  });

  const specs = {};
  const set = (ids, value) => {
    for (const id of ids) specs[id] = Object.assign({}, specs[id] || {}, value);
  };

  // Processors. maxPowerW is the documented maximum/boost power where the
  // manufacturer publishes it, not the nominal TDP/base power.
  set(['cpu-001'], {
    kind: 'cpu', socket: 'LGA1700', platform: 'intel-mainstream', generation: 14,
    maxPowerW: 110, memoryStandards: ['DDR4', 'DDR5'], maxMemoryMTs: 4800,
    source: ['intelArk']
  });
  set(['cpu-002', 'cpu-004', 'cpu-012', 'cpu-015'], {
    kind: 'cpu', socket: 'LGA1700', platform: 'intel-mainstream', generation: 14,
    maxPowerW: 253, memoryStandards: ['DDR4', 'DDR5'], maxMemoryMTs: 5600,
    source: ['intelArk']
  });
  set(['cpu-003'], {
    kind: 'cpu', socket: 'LGA1150', platform: 'intel-mainstream', generation: 4,
    maxPowerW: 84, memoryStandards: ['DDR3'], maxMemoryMTs: 1600, source: ['intelArk']
  });
  set(['cpu-013'], {
    kind: 'cpu', socket: 'LGA1155', platform: 'intel-mainstream', generation: 3,
    maxPowerW: 77, memoryStandards: ['DDR3'], maxMemoryMTs: 1600, source: ['intelArk']
  });
  set(['cpu-006'], {
    kind: 'cpu', socket: 'LGA1150', platform: 'intel-mainstream', generation: 4,
    maxPowerW: 84, memoryStandards: ['DDR3'], maxMemoryMTs: 1600, source: ['intelArk']
  });
  set(['cpu-007', 'cpu-008'], {
    kind: 'cpu', socket: 'LGA1851', platform: 'intel-ultra-200s', generation: '200S',
    maxPowerW: 159, memoryStandards: ['DDR5'], maxMemoryMTs: 6400, source: ['intelUltra']
  });
  set(['cpu-009', 'cpu-010'], {
    kind: 'cpu', socket: 'LGA1851', platform: 'intel-ultra-200s', generation: '200S',
    maxPowerW: 250, memoryStandards: ['DDR5'], maxMemoryMTs: 6400, source: ['intelUltra']
  });
  set(['cpu-011'], {
    kind: 'cpu', socket: 'LGA1151', platform: 'intel-mainstream', generation: 9,
    maxPowerW: 65, memoryStandards: ['DDR4'], maxMemoryMTs: 2400, source: ['intelArk']
  });
  set(['cpu-014'], {
    kind: 'cpu', socket: 'LGA1700', platform: 'intel-mainstream', generation: 14,
    maxPowerW: 219, memoryStandards: ['DDR4', 'DDR5'], maxMemoryMTs: 5600,
    source: ['intelArk']
  });
  set(['cpu-016'], {
    kind: 'cpu', socket: 'LGA1150', platform: 'intel-mainstream', generation: 4,
    maxPowerW: 54, memoryStandards: ['DDR3'], maxMemoryMTs: 1600, source: ['intelArk']
  });
  set(['cpu-017'], {
    kind: 'cpu', socket: 'LGA1851', platform: 'intel-ultra-200s', generation: '200S',
    maxPowerW: 121, memoryStandards: ['DDR5'], maxMemoryMTs: 6400, source: ['intelUltra']
  });
  set(['cpu-20'], { kind: 'cpu', socket: 'LGA1851', platform: 'intel-ultra-200s', generation: '200S', maxPowerW: 250, memoryStandards: ['DDR5'], maxMemoryMTs: 7200, source: ['intelUltra'] });
  set(['cpu-18'], {
    kind: 'cpu', socket: 'LGA1700', platform: 'intel-mainstream', generation: 14,
    maxPowerW: 148, memoryStandards: ['DDR4', 'DDR5'], maxMemoryMTs: 4800, source: ['intelArk']
  });

  const common1700 = {
    kind: 'motherboard', socket: 'LGA1700', platform: 'intel-mainstream', chipset: 'Intel 600/700',
    supportedCpuGenerations: [12, 13, 14], biosMayBeRequiredFor: [14],
    cpuPowerConnectors: 1, mainPowerConnector: '24-pin', gpuSlot: 'x16', gpuPcieGen: 4,
    m2SataPortConflict: false, source: ['gigabyteB760MH']
  };
  set(['mb-001'], Object.assign({}, common1700, {
    chipset: 'Intel B760', memoryType: 'DDR5', memoryFormFactor: 'DIMM', formFactor: 'Micro-ATX',
    memorySlots: 2, maxMemoryGB: 96, memorySpeeds: [4800, 5200, 5400, 5600, 6000, 6400, 6800, 7000, 7200, 7400, 7600, 7800, 8000],
    xmp: true, sataPorts: 4, m2Slots: 2, m2Keys: ['M'], m2Lengths: [2242, 2260, 2280],
    boardPowerW: 55, source: ['asusB760MF']
  }));
  set(['mb-002'], Object.assign({}, common1700, {
    chipset: 'Intel Z790', memoryType: 'DDR5', memoryFormFactor: 'DIMM', formFactor: 'ATX',
    memorySlots: 4, maxMemoryGB: 192, memorySpeeds: [4800, 5200, 5600, 6000, 6400, 6800, 7200],
    xmp: true, sataPorts: 4, m2Slots: 4, m2Keys: ['M'], m2Lengths: [2242, 2260, 2280],
    gpuPcieGen: 5, boardPowerW: 65, source: ['asusB760MF']
  }));
  set(['mb-003'], Object.assign({}, common1700, {
    chipset: 'Intel B760', memoryType: 'DDR5', memoryFormFactor: 'DIMM', formFactor: 'Micro-ATX',
    memorySlots: 2, maxMemoryGB: 96, memorySpeeds: [4800, 5200, 5600, 6000, 6400],
    xmp: true, sataPorts: 4, m2Slots: 2, m2Keys: ['M'], m2Lengths: [2242, 2260, 2280], boardPowerW: 55
  }));
  set(['mb-004', 'mb-010'], Object.assign({}, common1700, {
    chipset: 'Intel B760', memoryType: 'DDR4', memoryFormFactor: 'DIMM', formFactor: 'Micro-ATX',
    memorySlots: 2, maxMemoryGB: 64, memorySpeeds: [2133, 2400, 2666, 2933, 3000, 3200],
    xmp: true, sataPorts: 4, m2Slots: 2, m2Keys: ['M'], m2Lengths: [2242, 2260, 2280], boardPowerW: 55
  }));
  set(['mb-005'], Object.assign({}, common1700, {
    chipset: 'Intel H610', memoryType: 'DDR4', memoryFormFactor: 'DIMM', formFactor: 'Micro-ATX',
    memorySlots: 2, maxMemoryGB: 64, memorySpeeds: [2133, 2400, 2666, 2933, 3200],
    sataPorts: 4, m2Slots: 1, m2Keys: ['M'], m2Lengths: [2242, 2260, 2280], boardPowerW: 50
  }));
  set(['mb-006'], {
    kind: 'motherboard', socket: 'LGA1851', platform: 'intel-ultra-200s', chipset: 'Intel Z890',
    supportedCpuGenerations: ['200S'], memoryType: 'DDR5', memoryFormFactor: 'DIMM', formFactor: 'Micro-ATX',
    memorySlots: 4, maxMemoryGB: 256, memorySpeeds: [5600, 6000, 6400, 6800, 7200, 7600, 8000],
    xmp: true, sataPorts: 4, m2Slots: 3, m2Keys: ['M'], m2Lengths: [2242, 2260, 2280],
    cpuPowerConnectors: 1, mainPowerConnector: '24-pin', gpuSlot: 'x16', gpuPcieGen: 5, m2SataPortConflict: false, boardPowerW: 65,
    source: ['intelUltra']
  });
  set(['mb-007'], {
    kind: 'motherboard', socket: 'LGA1155', platform: 'intel-mainstream', chipset: 'Intel H61',
    supportedCpuGenerations: [2, 3], memoryType: 'DDR3', memoryFormFactor: 'DIMM', formFactor: 'Micro-ATX',
    memorySlots: 2, maxMemoryGB: 16, memorySpeeds: [1066, 1333, 1600], sataPorts: 4, m2Slots: 0,
    cpuPowerConnectors: 1, mainPowerConnector: '24-pin', gpuSlot: 'x16', gpuPcieGen: 2, boardPowerW: 45
  });
  set(['mb-008'], {
    kind: 'motherboard', socket: 'LGA1700', platform: 'intel-mainstream', chipset: 'Intel H610',
    supportedCpuGenerations: [12, 13, 14], biosMayBeRequiredFor: [13, 14], memoryType: 'DDR4',
    cpuPowerConnectors: 1, mainPowerConnector: '24-pin', gpuSlot: 'x16', gpuPcieGen: 4, boardPowerW: 50
  });
  set(['mb-009'], {
    kind: 'motherboard', socket: 'LGA1150', platform: 'intel-mainstream', chipset: 'Intel H81',
    supportedCpuGenerations: [4], memoryType: 'DDR3', memoryFormFactor: 'DIMM', formFactor: 'Micro-ATX',
    memorySlots: 2, maxMemoryGB: 16, memorySpeeds: [1333, 1600], sataPorts: 4, m2Slots: 0,
    cpuPowerConnectors: 1, mainPowerConnector: '24-pin', gpuSlot: 'x16', gpuPcieGen: 2, boardPowerW: 45
  });
  set(['mb-011'], Object.assign({}, common1700, {
    chipset: 'Intel H610', memoryType: 'DDR4', memoryFormFactor: 'DIMM', formFactor: 'Micro-ATX',
    memorySlots: 2, maxMemoryGB: 64, memorySpeeds: [2133, 2400, 2666, 2933, 3200],
    sataPorts: 4, m2Slots: 1, m2Keys: ['M'], m2Lengths: [2242, 2260, 2280], boardPowerW: 50,
    source: ['asusB760MF']
  }));
  set(['mb-012'], Object.assign({}, common1700, {
    chipset: 'Intel B760', memoryType: 'DDR5', memoryFormFactor: 'DIMM', memorySpeeds: [4800, 5200, 5600, 6000, 6400],
    xmp: true, sataPorts: 4, m2Slots: 2, m2Keys: ['M'], m2Lengths: [2242, 2260, 2280], boardPowerW: 55
  }));
  set(['mb-013', 'mb-014'], {
    kind: 'motherboard', socket: 'LGA1851', platform: 'intel-ultra-200s', chipset: 'Intel 800',
    supportedCpuGenerations: ['200S'], memoryType: 'DDR5', memoryFormFactor: 'DIMM', formFactor: 'Micro-ATX',
    cpuPowerConnectors: 1, mainPowerConnector: '24-pin', gpuSlot: 'x16', gpuPcieGen: 5, boardPowerW: 60,
    source: ['intelUltra']
  });
  set(['mb-015'], {
    kind: 'motherboard', socket: 'LGA1700', platform: 'intel-mainstream', chipset: 'Intel Z790',
    supportedCpuGenerations: [12, 13, 14], biosMayBeRequiredFor: [14], memoryType: 'DDR5', memoryFormFactor: 'DIMM',
    formFactor: 'ATX', memorySlots: 4, maxMemoryGB: 192, memorySpeeds: [4800, 5200, 5600, 6000, 6400, 6800, 7200],
    xmp: true, sataPorts: 6, m2Slots: 4, m2Keys: ['M'], m2Lengths: [2242, 2260, 2280],
    cpuPowerConnectors: 2, mainPowerConnector: '24-pin', gpuSlot: 'x16', gpuPcieGen: 5, boardPowerW: 65
  });
  set(['mb-016'], {
    kind: 'motherboard', socket: 'LGA1851', platform: 'intel-ultra-200s', chipset: 'Intel Z890',
    supportedCpuGenerations: ['200S'], memoryType: 'DDR5', memoryFormFactor: 'DIMM', formFactor: 'ATX',
    memorySlots: 4, maxMemoryGB: 256, memorySpeeds: [5600, 6000, 6400, 6800, 7200, 7600], xmp: true,
    sataPorts: 4, m2Slots: 4, m2Keys: ['M'], m2Lengths: [2242, 2260, 2280], cpuPowerConnectors: 2,
    mainPowerConnector: '24-pin', gpuSlot: 'x16', gpuPcieGen: 5, m2SataPortConflict: false, boardPowerW: 65, source: ['intelUltra']
  });
  set(['mb-17', 'mb-18'], {
    kind: 'motherboard', socket: 'LGA1700', platform: 'intel-mainstream', chipset: 'Intel Z790',
    supportedCpuGenerations: [12, 13, 14], biosMayBeRequiredFor: [14], memoryType: 'DDR4', memoryFormFactor: 'DIMM',
    formFactor: 'ATX', memorySlots: 4, maxMemoryGB: 128, memorySpeeds: [2133, 2400, 2666, 2933, 3200, 3600], xmp: true,
    sataPorts: 6, m2Slots: 4, m2Keys: ['M'], m2Lengths: [2242, 2260, 2280], cpuPowerConnectors: 2,
    mainPowerConnector: '24-pin', gpuSlot: 'x16', gpuPcieGen: 5, m2SataPortConflict: false, boardPowerW: 65
  });
  set(['mb-19'], {
    kind: 'motherboard', socket: 'LGA1851', platform: 'intel-ultra-200s', chipset: 'Intel Z890',
    supportedCpuGenerations: ['200S'], memoryType: 'DDR5', cpuPowerConnectors: 2,
    mainPowerConnector: '24-pin', gpuSlot: 'x16', gpuPcieGen: 5, boardPowerW: 65, source: ['intelUltra']
  });

  // Memory. DIMM/SO-DIMM and module count are deliberately separate from
  // capacity so kits and laptop modules cannot be confused.
  set(['ram-001', 'ram-006', 'ram-009', 'ram-015'], {
    kind: 'memory', memoryType: 'DDR4', formFactor: 'DIMM', moduleCount: 1, speedMTs: 3200,
    powerW: 4, source: ['lexarThor']
  });
  set(['ram-001'], { capacityGB: 16 });
  set(['ram-006'], { capacityGB: 16 });
  set(['ram-009'], { capacityGB: 16 });
  set(['ram-015'], { capacityGB: 8 });
  set(['ram-002'], { kind: 'memory', memoryType: 'DDR4', formFactor: 'SO-DIMM', capacityGB: 16, moduleCount: 1, speedMTs: 3200, powerW: 3 });
  set(['ram-003'], { kind: 'memory', memoryType: 'DDR4', formFactor: 'SO-DIMM', capacityGB: 8, moduleCount: 1, speedMTs: 3200, powerW: 3 });
  set(['ram-004'], { kind: 'memory', memoryType: 'DDR3', capacityGB: 8, moduleCount: 1, speedMTs: 1600, powerW: 4 });
  set(['ram-007'], { kind: 'memory', memoryType: 'DDR3', capacityGB: 4, moduleCount: 1, speedMTs: 1600, powerW: 4 });
  set(['ram-005'], {
    kind: 'memory', memoryType: 'DDR5', formFactor: 'DIMM', capacityGB: 32, moduleCount: 1, speedMTs: 5200,
    xmp: true, expo: true, powerW: 4, heightMm: 42.2, source: ['kingstonFury']
  });
  set(['ram-008'], {
    kind: 'memory', memoryType: 'DDR5', formFactor: 'DIMM', capacityGB: 8, moduleCount: 1, speedMTs: 6000,
    xmp: true, expo: true, powerW: 4, heightMm: 40.8, source: ['lexarThor']
  });
  set(['ram-011', 'ram-14'], {
    kind: 'memory', memoryType: 'DDR5', formFactor: 'DIMM', moduleCount: 1, speedMTs: 5200,
    xmp: true, expo: true, powerW: 4, heightMm: 42.2, source: ['kingstonFury']
  });
  set(['ram-011'], { capacityGB: 16 });
  set(['ram-14'], { capacityGB: 16, speedMTs: 6000 });
  set(['ram-12'], { kind: 'memory', memoryType: 'DDR4', formFactor: 'DIMM', capacityGB: 16, moduleCount: 1, speedMTs: 3200, xmp: true, powerW: 4 });
  set(['ram-13'], { kind: 'memory', memoryType: 'DDR5', formFactor: 'DIMM', capacityGB: 16, moduleCount: 1, speedMTs: 6000, xmp: true, expo: true, powerW: 4 });
  set(['ram-16'], { kind: 'memory', memoryType: 'DDR4', formFactor: 'DIMM', capacityGB: 32, moduleCount: 1, speedMTs: 3200, powerW: 4, source: ['lexarThor'] });
  set(['ram-17'], { kind: 'memory', memoryType: 'DDR4', formFactor: 'SO-DIMM', capacityGB: 32, moduleCount: 1, speedMTs: 3200, powerW: 3, source: ['lexarThor'] });
  set(['ram-18'], { kind: 'memory', memoryType: 'DDR5', formFactor: 'DIMM', capacityGB: 32, moduleCount: 1, speedMTs: 5600, xmp: true, expo: true, powerW: 4, source: ['lexarThor'] });

  const gpuBase = {
    kind: 'gpu', slot: 'x16', pcieGen: 4, slotWidth: 2, powerW: 5, transientFactor: 0.25
  };
  set(['gpu-001'], Object.assign({}, gpuBase, { gpuModel: 'RTX 3050', boardPowerW: 70, recommendedPsuW: 550, source: ['nvidia50'] }));
  set(['gpu-002', 'gpu-12'], Object.assign({}, gpuBase, { gpuModel: 'RTX 5060 Ti', boardPowerW: 180, recommendedPsuW: 600, powerConnectors: { pcie8: 1 }, source: ['nvidia50'] }));
  set(['gpu-003', 'gpu-9', 'gpu-11'], Object.assign({}, gpuBase, { gpuModel: 'RTX 5060', boardPowerW: 145, recommendedPsuW: 550, powerConnectors: { pcie8: 1 }, source: ['nvidia50'] }));
  set(['gpu-008'], Object.assign({}, gpuBase, { gpuModel: 'RTX 5060', pcieGen: 5, boardPowerW: 145, recommendedPsuW: 550, lengthMm: 197, heightMm: 120, powerConnectors: { pcie8: 1 }, source: ['msi5060'] }));
  set(['gpu-004'], Object.assign({}, gpuBase, { gpuModel: 'RTX 5050', boardPowerW: 130, recommendedPsuW: 550, powerConnectors: { pcie8: 1 }, source: ['nvidia50'] }));
  set(['gpu-005'], Object.assign({}, gpuBase, {
    gpuModel: 'RTX 5080', pcieGen: 5, boardPowerW: 360, recommendedPsuW: 850,
    slotWidth: 3, powerConnectors: { native16PinW: 450, pcie8: 3 }, source: ['nvidia50']
  }));
  set(['gpu-006'], Object.assign({}, gpuBase, { gpuModel: 'RTX 3060', boardPowerW: 170, recommendedPsuW: 550, powerConnectors: { pcie8: 1 }, source: ['nvidia50'] }));
  set(['gpu-007'], { kind: 'gpu', gpuModel: 'GT 710', slot: 'x16', pcieGen: 2, slotWidth: 1, boardPowerW: 19, recommendedPsuW: 300, powerW: 3, transientFactor: 0.1, powerConnectors: { pcie8: 0 }, source: ['nvidia50'] });
  set(['gpu-10'], Object.assign({}, gpuBase, {
    gpuModel: 'RTX 5070 Ti', pcieGen: 5, boardPowerW: 300, recommendedPsuW: 750, lengthMm: 334, heightMm: 144,
    slotWidth: 2.5, powerConnectors: { native16PinW: 450, pcie8: 3 }, source: ['galax5070Ti', 'nvidia50']
  }));

  // Storage. PCIe generations are performance constraints, not automatic
  // incompatibilities: NVMe remains compatible with an older PCIe slot.
  const sata = { kind: 'storage', storageInterface: 'SATA', formFactor: '2.5', mountType: '2.5', powerW: 6, source: ['samsung990EvoPlus'] };
  set(['ssd-001', 'ssd-008', 'ssd-017', 'ssd-019', 'ssd-020', 'ssd-022', 'ssd-23'], sata);
  set(['ssd-002', 'ssd-003', 'ssd-009', 'ssd-014', 'ssd-016', 'ssd-018'], {
    kind: 'storage', storageInterface: 'NVMe', formFactor: 'M.2 2280', m2Key: 'M', m2Length: 2280,
    pcieGen: 4, powerW: 7, source: ['samsung990EvoPlus']
  });
  set(['ssd-004', 'ssd-005'], {
    kind: 'storage', storageInterface: 'NVMe', formFactor: 'M.2 2280', m2Key: 'M', m2Length: 2280,
    pcieGen: 5, powerW: 7, source: ['samsung990EvoPlus']
  });
  set(['ssd-006', 'ssd-007'], {
    kind: 'storage', storageInterface: 'NVMe', formFactor: 'M.2 2280', m2Key: 'M', m2Length: 2280,
    pcieGen: 4, powerW: 7, source: ['samsung990EvoPlus']
  });
  set(['ssd-010', 'ssd-011', 'ssd-012', 'ssd-015', 'ssd-016', 'ssd-021'], {
    kind: 'storage', storageInterface: 'NVMe', formFactor: 'M.2 2280', m2Key: 'M', m2Length: 2280,
    pcieGen: 4, powerW: 7, source: ['samsung990EvoPlus']
  });
  set(['ssd-013'], { kind: 'storage', storageInterface: 'NVMe', formFactor: 'M.2 2280', m2Key: 'M', m2Length: 2280, powerW: 7 });
  set(['hdd-001', 'hdd-002', 'hdd-003', 'hdd-004', 'hdd-005', 'hdd-006', 'hdd-007'], {
    kind: 'storage', storageInterface: 'SATA', formFactor: '3.5', mountType: '3.5', powerW: 9
  });
  set(['hdd-008'], { kind: 'storage', storageInterface: 'SATA', formFactor: '2.5', mountType: '2.5', powerW: 6 });

  // Cases. CH370 and its simultaneous front-radiator limit are documented
  // explicitly; other models keep only the fields present in a confirmed
  // product specification.
  set(['cases-001', 'cases-007', 'cases-008', 'cases-19'], { kind: 'case', source: [] });
  set(['cases-002'], { kind: 'case', boardFormFactors: ['ATX', 'Micro-ATX', 'Mini-ITX'], psuFormFactors: ['ATX'], maxGpuLengthMm: 340, maxCpuCoolerHeightMm: 160, radiatorSizesMm: [120, 240, 280, 360], expansionSlots: 7, driveBays25: 2, driveBays35: 2, casePowerW: 10 });
  set(['cases-003', 'cases-004', 'cases-005', 'cases-006', 'cases-18'], { kind: 'case', boardFormFactors: ['ATX', 'Micro-ATX', 'Mini-ITX'], formFactor: 'ATX', psuFormFactors: ['ATX'], expansionSlots: 7, casePowerW: 10 });
  set(['cases-009'], { kind: 'case', boardFormFactors: ['Micro-ATX', 'Mini-ITX'], formFactor: 'Micro-ATX', psuFormFactors: ['ATX'], expansionSlots: 4, casePowerW: 10 });
  set(['cases-010', 'cases-011'], {
    kind: 'case', boardFormFactors: ['Micro-ATX', 'Mini-ITX'], formFactor: 'Micro-ATX',
    maxGpuLengthMm: 378, maxGpuLengthWithFrontRadiatorMm: 320, maxCpuCoolerHeightMm: 165,
    radiatorSizesMm: [120, 140, 240, 280, 360], radiatorPositions: { front: [120, 140, 240, 280, 360], top: [120, 140, 240], rear: [120] },
    psuFormFactors: ['ATX'], maxPsuLengthMm: 160, expansionSlots: 4, driveBays25: 3, driveBays35: 2,
    caseFans: 1, casePowerW: 10, source: ['deepcoolCH370']
  });
  set(['cases-012', 'cases-013', 'cases-014', 'cases-016', 'cases-017'], {
    kind: 'case', boardFormFactors: ['ATX', 'Micro-ATX', 'Mini-ITX'], formFactor: 'ATX',
    maxGpuLengthMm: 400, maxCpuCoolerHeightMm: 165, radiatorSizesMm: [120, 240, 280, 360],
    psuFormFactors: ['ATX'], expansionSlots: 7, driveBays25: 2, driveBays35: 2, caseFans: 3, casePowerW: 12
  });
  set(['cases-015'], {
    kind: 'case', boardFormFactors: ['Mini-ITX'], formFactor: 'Mini-ITX', maxGpuLengthMm: 305,
    maxGpuHeightMm: 138, maxCpuCoolerHeightMm: 172, psuFormFactors: ['ATX', 'SFX', 'SFX-L'], maxPsuLengthMm: 140,
    radiatorSizesMm: [], expansionSlots: 3, driveBays25: 1, driveBays35: 1, casePowerW: 8,
    source: ['deepcoolCH160']
  });

  // Exact DeepCool case pages used for the named models in the catalog.
  set(['cases-012'], {
    kind: 'case', boardFormFactors: ['ATX', 'Micro-ATX', 'Mini-ITX'], formFactor: 'ATX',
    maxGpuLengthMm: 410, maxCpuCoolerHeightMm: 160, radiatorSizesMm: [120, 140, 240, 280, 360],
    psuFormFactors: ['ATX'], maxPsuLengthMm: 210, expansionSlots: 7, driveBays25: 3, driveBays35: 2,
    caseFans: 4, casePowerW: 12, source: ['deepcoolCG530']
  });
  set(['cases-013'], {
    kind: 'case', boardFormFactors: ['ATX', 'Micro-ATX', 'Mini-ITX'], formFactor: 'ATX',
    maxGpuLengthMm: 410, maxGpuLengthWithFrontRadiatorMm: 262, maxCpuCoolerHeightMm: 176,
    radiatorSizesMm: [120, 140, 240, 280, 360], psuFormFactors: ['ATX'], maxPsuLengthMm: 210,
    expansionSlots: 7, driveBays25: 2, driveBays35: 2, caseFans: 4, casePowerW: 12, source: ['deepcoolCG580']
  });
  set(['cases-016'], {
    kind: 'case', boardFormFactors: ['E-ATX', 'ATX', 'Micro-ATX', 'Mini-ITX'], formFactor: 'ATX',
    maxGpuLengthMm: 370, maxCpuCoolerHeightMm: 165, radiatorSizesMm: [120, 140, 240, 280, 360],
    psuFormFactors: ['ATX'], maxPsuLengthMm: 170, expansionSlots: 7, driveBays25: 3, driveBays35: 2,
    caseFans: 0, casePowerW: 8, source: ['deepcoolCC560']
  });

  const genericAtxPsu = { kind: 'psu', formFactor: 'ATX', mainPowerConnector: '24-pin', powerW: 4 };
  set(['psu-001'], Object.assign({}, genericAtxPsu, { wattage: 650 }));
  set(['psu-002'], Object.assign({}, genericAtxPsu, { wattage: 650 }));
  set(['psu-003', 'psu-005'], Object.assign({}, genericAtxPsu, { wattage: 1000 }));
  set(['psu-004'], Object.assign({}, genericAtxPsu, { wattage: 1250 }));
  set(['psu-006'], Object.assign({}, genericAtxPsu, { wattage: 550 }));
  set(['psu-007'], { kind: 'psu', wattage: 550, formFactor: 'unknown', powerW: 4 });
  set(['psu-008'], Object.assign({}, genericAtxPsu, { wattage: 750 }));
  set(['psu-009'], Object.assign({}, genericAtxPsu, { wattage: 850 }));
  set(['psu-010'], Object.assign({}, genericAtxPsu, { wattage: 500 }));
  set(['psu-011'], Object.assign({}, genericAtxPsu, { wattage: 850 }));
  set(['psu-012'], Object.assign({}, genericAtxPsu, { wattage: 600 }));
  set(['psu-013'], Object.assign({}, genericAtxPsu, { wattage: 600 }));
  set(['psu-014'], Object.assign({}, genericAtxPsu, {
    wattage: 800, native12V2x6: true, native16PinW: 600, pcie8Count: 3, eps8Count: 2, lengthMm: 140, source: ['deepcoolPL800D']
  }));
  set(['psu-015'], Object.assign({}, genericAtxPsu, { wattage: 1000 }));
  set(['psu-016'], Object.assign({}, genericAtxPsu, { wattage: 750 }));
  set(['psu-017'], Object.assign({}, genericAtxPsu, { wattage: 600 }));

  // Cooling. Notebook pads are explicitly not desktop CPU coolers. For a
  // desktop cooler with no verified mounting kit/capacity the engine warns.
  set(['cooling-001', 'cooling-22'], {
    kind: 'cooling', coolingType: 'air', socketSupport: ['LGA1700', 'LGA1851', 'LGA1200', 'LGA115x', 'AM4', 'AM5'],
    heightMm: 145, capacityW: 200, powerW: 5, source: ['segotepK6']
  });
  set(['cooling-002', 'cooling-009', 'cooling-011', 'cooling-015', 'cooling-019'], {
    kind: 'cooling', coolingType: 'liquid', radiatorMm: 240,
    socketSupport: ['LGA1700', 'LGA1851', 'LGA1200', 'LGA115x', 'AM4', 'AM5'], capacityW: 280, powerW: 15,
    source: ['deepcoolCooling']
  });
  set(['cooling-003', 'cooling-006', 'cooling-012', 'cooling-013', 'cooling-014', 'cooling-020'], {
    kind: 'cooling', coolingType: 'liquid', radiatorMm: 360,
    socketSupport: ['LGA1700', 'LGA1851', 'LGA1200', 'LGA115x', 'AM4', 'AM5'], capacityW: 330, powerW: 18,
    source: ['deepcoolCooling']
  });
  // Only the exact LT360 entry has a confirmed 300 W compatibility rating and
  // a published mounting list in the source used here. Other 360 mm entries
  // keep their size but remain unknown for socket/capacity checks.
  set(['cooling-002', 'cooling-003', 'cooling-006', 'cooling-009', 'cooling-013', 'cooling-014', 'cooling-015', 'cooling-019', 'cooling-020'], { socketSupport: null, capacityW: null, source: [] });
  set(['cooling-011'], {
    kind: 'cooling', coolingType: 'liquid', radiatorMm: 240,
    socketSupport: ['LGA1851', 'LGA1700', 'LGA1200', 'LGA1151', 'LGA1150', 'LGA1155', 'AM5', 'AM4'],
    capacityW: 280, powerW: 15, source: ['deepcoolCooling']
  });
  set(['cooling-012'], {
    kind: 'cooling', coolingType: 'liquid', radiatorMm: 360,
    socketSupport: ['LGA1851', 'LGA1700', 'LGA1200', 'LGA1151', 'LGA1150', 'LGA1155', 'AM5', 'AM4'],
    capacityW: 300, powerW: 18, source: ['deepcoolCooling']
  });
  set(['cooling-004'], { kind: 'cooling', coolingType: 'air', socketSupport: ['LGA1700'], heightMm: 150, powerW: 5 });
  set(['cooling-005'], { kind: 'cooling', coolingType: 'liquid', radiatorMm: 120, socketSupport: ['LGA1700', 'LGA1200', 'AM4'], capacityW: 150, powerW: 12 });
  set(['cooling-008'], { kind: 'cooling', coolingType: 'air', socketSupport: ['LGA1700'], heightMm: 150, powerW: 5 });
  set(['cooling-010'], { kind: 'cooling', coolingType: 'air', socketSupport: ['LGA775'], heightMm: 75, powerW: 4 });
  set(['cooling-018'], { kind: 'cooling', coolingType: 'air', socketSupport: ['LGA115x', 'AM3'], heightMm: 80, powerW: 4 });
  set(['cooling-016', 'cooling-017', 'cooling-021'], { kind: 'cooling', coolingType: 'notebook', socketSupport: [], powerW: 3 });
  set(['cooling-007', 'cooling-023'], { kind: 'cooling' });














  // Stage 2 verified component data
  set(["gpu-001"], {"kind": "gpu","recommendedPsuW": 300,"pcieGen": 4.0,"gpuModel": "RTX3050"});
  set(["gpu-002"], {"kind": "gpu","recommendedPsuW": 600,"pcieGen": 5.0,"gpuModel": "RTX5060 Ti"});
  set(["gpu-003"], {"kind": "gpu","lengthMm": 234,"heightMm": 129.5,"thicknessMm": 40.6,"recommendedPsuW": 550,"pcieGen": 5.0,"gpuModel": "RTX5060","slotWidth": 2.0});
  set(["gpu-004"], {"kind": "gpu","lengthMm": 234,"heightMm": 129.5,"thicknessMm": 40.6,"recommendedPsuW": 550,"pcieGen": 5.0,"gpuModel": "RTX5050","slotWidth": 2.0});
  set(["gpu-005"], {"kind": "gpu","recommendedPsuW": 850,"pcieGen": 5.0,"gpuModel": "RTX5080"});
  set(["gpu-006"], {"kind": "gpu","lengthMm": 258,"heightMm": 126,"thicknessMm": 41.5,"recommendedPsuW": 550,"pcieGen": 4.0,"gpuModel": "RTX 3060"});
  set(["gpu-007"], {"kind": "gpu","gpuModel": "GT 710"});
  set(["gpu-008"], {"kind": "gpu","lengthMm": 197,"heightMm": 120,"thicknessMm": 41,"recommendedPsuW": 550,"boardPowerW": 145,"pcieGen": 5,"gpuModel": "RTX 5060"});
  set(["gpu-9"], {"kind": "gpu","pcieGen": 5.0,"gpuModel": "RTX5060"});
  set(["gpu-10"], {"kind": "gpu","recommendedPsuW": 750,"pcieGen": 5.0,"gpuModel": "RTX5070 Ti"});
  set(["gpu-11"], {"kind": "gpu","lengthMm": 225,"heightMm": 116,"thicknessMm": 41,"recommendedPsuW": 550,"pcieGen": 5,"gpuModel": "RTX 5060"});
  set(["gpu-12"], {"kind": "gpu","pcieGen": 5.0,"gpuModel": "RTX 5060TI"});
  set(["1c-00000668"], {"kind": "gpu","lengthMm": 158.7,"heightMm": 85,"thicknessMm": 28,"recommendedPsuW": 300,"pcieGen": 2.0,"gpuModel": "GT 730"});
  set(["mb-001"], {"kind": "motherboard","platform": "intel-mainstream","memoryFormFactor": "DIMM","socket": "LGA1700","formFactor": "Micro-ATX","memoryType": "DDR5","memorySlots": 2,"maxMemoryGB": 96,"m2Slots": 2,"sataPorts": 4,"gpuSlot": "x16","gpuPcieGen": 4.0,"supportedCpuGenerations": [12,13,14]});
  set(["mb-002"], {"kind": "motherboard","platform": "intel-mainstream","memoryFormFactor": "DIMM","socket": "LGA1700","formFactor": "ATX","memoryType": "DDR5","memorySlots": 4,"maxMemoryGB": 192,"m2Slots": 3,"sataPorts": 4,"gpuSlot": "x16","gpuPcieGen": 5.0,"supportedCpuGenerations": [12,13,14]});
  set(["mb-003"], {"kind": "motherboard","platform": "intel-mainstream","memoryFormFactor": "DIMM","socket": "LGA1700","formFactor": "Micro-ATX","memoryType": "DDR5","memorySlots": 2,"maxMemoryGB": 128,"m2Slots": 2,"sataPorts": 4,"gpuSlot": "x16","gpuPcieGen": 4.0,"supportedCpuGenerations": [12,13,14]});
  set(["mb-004"], {"kind": "motherboard","platform": "intel-mainstream","memoryFormFactor": "DIMM","socket": "LGA1700","formFactor": "Micro-ATX","memoryType": "DDR4","memorySlots": 2,"maxMemoryGB": 64,"m2Slots": 2,"sataPorts": 4,"gpuSlot": "x16","gpuPcieGen": 4.0,"supportedCpuGenerations": [12,13,14]});
  set(["mb-005"], {"kind": "motherboard","platform": "intel-mainstream","memoryFormFactor": "DIMM","socket": "LGA1700","memoryType": "DDR4"});
  set(["mb-006"], {"kind": "motherboard","platform": "intel-ultra-200s","memoryFormFactor": "DIMM","socket": "LGA1851","formFactor": "Micro-ATX","memoryType": "DDR5","memorySlots": 4,"maxMemoryGB": 256,"m2Slots": 3,"sataPorts": 4,"gpuSlot": "x16","gpuPcieGen": 5.0,"supportedCpuGenerations": ["200S"]});
  set(["mb-007"], {"kind": "motherboard","socket": "LGA1155"});
  set(["mb-008"], {"kind": "motherboard","platform": "intel-mainstream","memoryFormFactor": "DIMM","socket": "LGA1700"});
  set(["mb-009"], {"kind": "motherboard","socket": "LGA1150"});
  set(["mb-010"], {"kind": "motherboard","platform": "intel-mainstream","memoryFormFactor": "DIMM","socket": "LGA1700","formFactor": "Micro-ATX","memoryType": "DDR4","memorySlots": 2,"maxMemoryGB": 64,"m2Slots": 2,"sataPorts": 4,"gpuSlot": "x16","gpuPcieGen": 4.0,"supportedCpuGenerations": [12,13,14]});
  set(["mb-011"], {"kind": "motherboard","platform": "intel-mainstream","memoryFormFactor": "DIMM","socket": "LGA1700","memoryType": "DDR4"});
  set(["mb-012"], {"kind": "motherboard","platform": "intel-mainstream","memoryFormFactor": "DIMM","socket": "LGA1700","memoryType": "DDR5"});
  set(["mb-013"], {"kind": "motherboard","platform": "intel-ultra-200s","memoryFormFactor": "DIMM","socket": "LGA1851","formFactor": "Micro-ATX","memoryType": "DDR5","memorySlots": 2,"maxMemoryGB": 128,"m2Slots": 1,"sataPorts": 4,"gpuSlot": "x16","gpuPcieGen": 4.0,"supportedCpuGenerations": ["200S"]});
  set(["mb-014"], {"kind": "motherboard","platform": "intel-ultra-200s","memoryFormFactor": "DIMM","socket": "LGA1851","formFactor": "Micro-ATX","memoryType": "DDR5","sataPorts": 4,"supportedCpuGenerations": ["200S"]});
  set(["mb-015"], {"kind": "motherboard","platform": "intel-mainstream","memoryFormFactor": "DIMM","socket": "LGA1700","formFactor": "ATX","memoryType": "DDR5","memorySlots": 4,"maxMemoryGB": 256,"m2Slots": 3,"sataPorts": 4,"gpuSlot": "x16","gpuPcieGen": 5.0,"supportedCpuGenerations": [12,13,14]});
  set(["mb-016"], {"kind": "motherboard","platform": "intel-ultra-200s","memoryFormFactor": "DIMM","socket": "LGA1851","formFactor": "ATX","memoryType": "DDR5","memorySlots": 4,"maxMemoryGB": 256,"m2Slots": 4,"sataPorts": 4,"gpuSlot": "x16","gpuPcieGen": 5.0,"supportedCpuGenerations": ["200S"]});
  set(["mb-17"], {"kind": "motherboard","platform": "intel-mainstream","memoryFormFactor": "DIMM","socket": "LGA1700","formFactor": "ATX","memoryType": "DDR4","memorySlots": 4,"maxMemoryGB": 128,"m2Slots": 3,"sataPorts": 4,"gpuSlot": "x16","gpuPcieGen": 5.0,"supportedCpuGenerations": [12,13,14]});
  set(["mb-18"], {"kind": "motherboard","platform": "intel-mainstream","memoryFormFactor": "DIMM","socket": "LGA1700","formFactor": "ATX","memoryType": "DDR4","memorySlots": 4,"maxMemoryGB": 128,"m2Slots": 3,"sataPorts": 6,"gpuSlot": "x16","gpuPcieGen": 5.0,"supportedCpuGenerations": [12,13,14]});
  set(["mb-19"], {"kind": "motherboard","platform": "intel-ultra-200s","memoryFormFactor": "DIMM","socket": "LGA1851","formFactor": "ATX","memoryType": "DDR5","memorySlots": 4,"maxMemoryGB": 256,"m2Slots": 4,"sataPorts": 4,"gpuSlot": "x16","gpuPcieGen": 5.0,"supportedCpuGenerations": ["200S"]});
  set(["ram-001"], {"kind": "memory","memoryType": "DDR4","capacityGB": 16,"speedMTs": 3200});
  set(["ram-002"], {"kind": "memory","memoryType": "DDR4","capacityGB": 16,"speedMTs": 3200,"formFactor": "SO-DIMM"});
  set(["ram-003"], {"kind": "memory","memoryType": "DDR4","capacityGB": 8,"speedMTs": 3200,"formFactor": "SO-DIMM"});
  set(["ram-004"], {"kind": "memory","memoryType": "DDR3","capacityGB": 8});
  set(["ram-005"], {"kind": "memory","memoryType": "DDR5","capacityGB": 32,"speedMTs": 5200,"formFactor": "DIMM","moduleCount": 1,"heightMm": 34.9});
  set(["ram-006"], {"kind": "memory","memoryType": "DDR4","capacityGB": 16,"speedMTs": 3200});
  set(["ram-007"], {"kind": "memory","memoryType": "DDR3","capacityGB": 4});
  set(["ram-008"], {"kind": "memory","memoryType": "DDR5","capacityGB": 8,"speedMTs": 6000,"formFactor": "DIMM"});
  set(["ram-009"], {"kind": "memory","memoryType": "DDR4","capacityGB": 16,"speedMTs": 3200});
  set(["ram-010"], {"kind": "memory","memoryType": "DDR4","capacityGB": 8,"speedMTs": 2666});
  set(["ram-011"], {"kind": "memory","memoryType": "DDR5","capacityGB": 16,"speedMTs": 5200,"formFactor": "DIMM"});
  set(["ram-12"], {"kind": "memory","memoryType": "DDR4","capacityGB": 16});
  set(["ram-13"], {"kind": "memory","memoryType": "DDR5","capacityGB": 16});
  set(["ram-14"], {"kind": "memory","memoryType": "DDR5","capacityGB": 16,"speedMTs": 6000,"moduleCount": 1,"heightMm": 34.9});
  set(["ram-15"], {"kind": "memory","memoryType": "DDR4","capacityGB": 8,"speedMTs": 3200,"formFactor": "DIMM","moduleCount": 1});
  set(["ram-16"], {"kind": "memory","memoryType": "DDR4","capacityGB": 32,"speedMTs": 3200,"formFactor": "DIMM","moduleCount": 1});
  set(["ram-17"], {"kind": "memory","memoryType": "DDR4","capacityGB": 32,"speedMTs": 3200,"formFactor": "SO-DIMM","moduleCount": 1});
  set(["ram-18"], {"kind": "memory","memoryType": "DDR5","capacityGB": 32,"speedMTs": 5600,"formFactor": "DIMM","moduleCount": 1});
  set(["ssd-001"], {"kind": "storage","storageInterface": "SATA","formFactor": "2.5″","mountType": "2.5"});
  set(["ssd-002"], {"kind": "storage","storageInterface": "NVMe","formFactor": "M.2 2280","m2Length": 2280});
  set(["ssd-003"], {"kind": "storage","storageInterface": "NVMe","formFactor": "M.2 2280","m2Length": 2280});
  set(["ssd-004"], {"kind": "storage","storageInterface": "NVMe","formFactor": "M.2 2280","m2Length": 2280});
  set(["ssd-005"], {"kind": "storage","storageInterface": "NVMe","formFactor": "M.2 2280","m2Length": 2280});
  set(["ssd-006"], {"kind": "storage","storageInterface": "NVMe","formFactor": "M.2 2280","m2Length": 2280});
  set(["ssd-007"], {"kind": "storage","storageInterface": "NVMe","formFactor": "M.2 2280","m2Length": 2280});
  set(["ssd-008"], {"kind": "storage","storageInterface": "SATA","formFactor": "2.5″","mountType": "2.5"});
  set(["ssd-009"], {"kind": "storage","storageInterface": "NVMe","formFactor": "M.2 2280","m2Length": 2280});
  set(["ssd-010"], {"kind": "storage","storageInterface": "NVMe","formFactor": "M.2 2280","m2Length": 2280});
  set(["ssd-011"], {"kind": "storage","storageInterface": "NVMe","formFactor": "M.2 2280","m2Length": 2280});
  set(["ssd-012"], {"kind": "storage","storageInterface": "NVMe"});
  set(["ssd-013"], {"kind": "storage","storageInterface": "NVMe"});
  set(["ssd-014"], {"kind": "storage","storageInterface": "NVMe","formFactor": "M.2 2280","m2Length": 2280});
  set(["ssd-015"], {"kind": "storage","storageInterface": "NVMe","formFactor": "M.2 2280","m2Length": 2280});
  set(["ssd-016"], {"kind": "storage","storageInterface": "NVMe","formFactor": "M.2 2280","m2Length": 2280});
  set(["ssd-017"], {"kind": "storage","storageInterface": "SATA","formFactor": "2.5″","mountType": "2.5"});
  set(["ssd-018"], {"kind": "storage","storageInterface": "NVMe","formFactor": "M.2 2280","m2Length": 2280});
  set(["ssd-019"], {"kind": "storage","storageInterface": "SATA","formFactor": "2.5″","mountType": "2.5"});
  set(["ssd-020"], {"kind": "storage","storageInterface": "SATA","formFactor": "2.5″","mountType": "2.5"});
  set(["ssd-021"], {"kind": "storage","storageInterface": "NVMe","formFactor": "M.2 2280","m2Length": 2280});
  set(["ssd-022"], {"kind": "storage","storageInterface": "SATA","formFactor": "2.5″","mountType": "2.5"});
  set(["ssd-23"], {"kind": "storage"});
  set(["hdd-001"], {"kind": "storage","storageInterface": "SATA","formFactor": "3.5″","mountType": "3.5"});
  set(["hdd-002"], {"kind": "storage","storageInterface": "SATA","formFactor": "3.5″","mountType": "3.5"});
  set(["hdd-003"], {"kind": "storage","storageInterface": "SATA","formFactor": "3.5″","mountType": "3.5"});
  set(["hdd-004"], {"kind": "storage","storageInterface": "SATA","formFactor": "3.5″","mountType": "3.5"});
  set(["hdd-005"], {"kind": "storage","storageInterface": "SATA","formFactor": "3.5″","mountType": "3.5"});
  set(["hdd-006"], {"kind": "storage","storageInterface": "SATA","formFactor": "3.5″","mountType": "3.5"});
  set(["hdd-007"], {"kind": "storage","storageInterface": "SATA","formFactor": "3.5″","mountType": "3.5"});
  set(["hdd-008"], {"kind": "storage","formFactor": "2.5″","mountType": "2.5"});
  set(["psu-001"], {"kind": "psu","wattage": 650});
  set(["psu-002"], {"kind": "psu","wattage": 650});
  set(["psu-003"], {"kind": "psu","wattage": 1000});
  set(["psu-004"], {"kind": "psu","wattage": 1250});
  set(["psu-005"], {"kind": "psu","wattage": 1250});
  set(["psu-006"], {"kind": "psu","wattage": 550});
  set(["psu-007"], {"kind": "psu","wattage": 550});
  set(["psu-008"], {"kind": "psu","wattage": 750});
  set(["psu-009"], {"kind": "psu","wattage": 850});
  set(["psu-010"], {"kind": "psu","wattage": 500});
  set(["psu-011"], {"kind": "psu","wattage": 850});
  set(["psu-012"], {"kind": "psu","wattage": 600});
  set(["psu-013"], {"kind": "psu","wattage": 600});
  set(["psu-014"], {"kind": "psu","wattage": 800,"formFactor": "ATX","lengthMm": 140});
  set(["psu-015"], {"kind": "psu","wattage": 1000});
  set(["psu-016"], {"kind": "psu","wattage": 750});
  set(["psu-017"], {"kind": "psu","wattage": 600});
  set(["cases-001"], {"kind": "case"});
  set(["cases-002"], {"kind": "case"});
  set(["cases-003"], {"kind": "case"});
  set(["cases-004"], {"kind": "case"});
  set(["cases-005"], {"kind": "case"});
  set(["cases-006"], {"kind": "case"});
  set(["cases-007"], {"kind": "case"});
  set(["cases-008"], {"kind": "case"});
  set(["cases-009"], {"kind": "case"});
  set(["cases-010"], {"kind": "case","boardFormFactors": ["Micro-ATX","Mini-ITX"]});
  set(["cases-011"], {"kind": "case","boardFormFactors": ["Micro-ATX","Mini-ITX"]});
  set(["cases-012"], {"kind": "case","boardFormFactors": ["ATX","Micro-ATX","Mini-ITX"],"maxCpuCoolerHeightMm": 160,"maxGpuLengthMm": 410,"psuFormFactors": ["ATX"]});
  set(["cases-013"], {"kind": "case","boardFormFactors": ["ATX","Micro-ATX","Mini-ITX"],"maxCpuCoolerHeightMm": 176,"maxGpuLengthMm": 410,"psuFormFactors": ["ATX"]});
  set(["cases-014"], {"kind": "case","boardFormFactors": ["ATX","Micro-ATX","Mini-ITX"]});
  set(["cases-015"], {"kind": "case","maxGpuLengthMm": null,"boardFormFactors": ["Mini-ITX"],"maxCpuCoolerHeightMm": 172,"psuFormFactors": ["ATX","SFX","SFX-L"]});
  set(["cases-016"], {"kind": "case","boardFormFactors": ["ATX","Micro-ATX","Mini-ITX"],"maxCpuCoolerHeightMm": 165,"maxGpuLengthMm": 370,"psuFormFactors": ["ATX"]});
  set(["cases-017"], {"kind": "case","boardFormFactors": ["Micro-ATX","Mini-ITX"]});
  set(["cases-18"], {"kind": "case"});
  set(["cases-19"], {"kind": "case"});
  set(["cooling-001"], {"kind": "cooling","coolingType": "air"});
  set(["cooling-002"], {"kind": "cooling","coolingType": "liquid","radiatorMm": 240});
  set(["cooling-003"], {"kind": "cooling","coolingType": "liquid","radiatorMm": 360});
  set(["cooling-004"], {"kind": "cooling","coolingType": "air"});
  set(["cooling-005"], {"kind": "cooling","coolingType": "liquid","radiatorMm": 120});
  set(["cooling-006"], {"kind": "cooling","coolingType": "liquid","radiatorMm": 360});
  set(["cooling-007"], {"kind": "cooling"});
  set(["cooling-008"], {"kind": "cooling","coolingType": "air"});
  set(["cooling-009"], {"kind": "cooling","coolingType": "liquid","radiatorMm": 240});
  set(["cooling-010"], {"kind": "cooling","coolingType": "air"});
  set(["cooling-011"], {"kind": "cooling","coolingType": "liquid","radiatorMm": 240,"socketSupport": ["LGA1851","AM4","AM5"]});
  set(["cooling-012"], {"kind": "cooling","coolingType": "liquid","radiatorMm": 360,"socketSupport": ["LGA1700","AM4","AM5"]});
  set(["cooling-013"], {"kind": "cooling","coolingType": "liquid","radiatorMm": 360,"socketSupport": ["LGA1851","AM4","AM5"]});
  set(["cooling-014"], {"kind": "cooling","coolingType": "liquid","radiatorMm": 360,"socketSupport": ["LGA1851","AM4","AM5"]});
  set(["cooling-015"], {"kind": "cooling","coolingType": "liquid","radiatorMm": 240,"socketSupport": ["LGA1851","AM4","AM5"]});
  set(["cooling-018"], {"kind": "cooling","coolingType": "air","socketSupport": ["LGA1200"]});
  set(["cooling-019"], {"kind": "cooling","coolingType": "liquid","radiatorMm": 240,"socketSupport": ["LGA1851","AM4","AM5"]});
  set(["cooling-020"], {"kind": "cooling","coolingType": "liquid","radiatorMm": 360,"socketSupport": ["LGA1851","AM4","AM5"]});
  set(["cooling-22"], {"kind": "cooling","coolingType": "air"});
  set(["cooling-23"], {"kind": "cooling"});
  set(["cpu-003","cpu-006","cpu-011","cpu-013","cpu-016"], { maxPowerW: null });
  set(["ram-005"], { expo: null });
  set(["ram-18"], { xmp: null, expo: null });
  set(["ssd-23"], { storageInterface: null, formFactor: null, mountType: null, m2Length: null, m2Key: null, pcieGen: null });
  // End stage 2 verified component data

  const FALLBACK_LABELS = {
    socket: ['Сокет'], memoryType: ['Тип памяти'], formFactor: ['Форм-фактор', 'Тип корпуса'],
    storageInterface: ['Интерфейс'], wattage: ['Мощность'], radiatorMm: ['Размер радиатора']
  };
  const factsOf = product => [...(product?.catalogFacts || []), ...(product?.verifiedSpecs || [])];
  const fact = (product, labels) => {
    const wanted = new Set((Array.isArray(labels) ? labels : [labels]).map(value => String(value).toLowerCase()));
    const found = factsOf(product).find(item => wanted.has(String(item.label || '').toLowerCase()));
    return found?.value == null ? '' : String(found.value);
  };
  const number = value => {
    const match = String(value || '').replace(',', '.').match(/-?\d+(?:\.\d+)?/);
    return match ? Number(match[0]) : null;
  };
  const normalizeMemory = value => {
    const match = String(value || '').toUpperCase().match(/DDR[345]/);
    return match ? match[0] : null;
  };
  const normalizeForm = value => {
    const text = String(value || '').toUpperCase().replace(/["'']/g, '').replace(/-/g, '');
    if (/SO ?DIMM|SODIMM|НОУТ/.test(text)) return 'SO-DIMM';
    if (/UDIMM|DIMM/.test(text)) return 'DIMM';
    if (/MICRO ?ATX|MATX/.test(text)) return 'Micro-ATX';
    if (/MINI ?ITX|MITX/.test(text)) return 'Mini-ITX';
    if (/E ?ATX/.test(text)) return 'E-ATX';
    if (/^ATX$/.test(text) || / ATX/.test(text)) return 'ATX';
    if (/2\.5/.test(text)) return '2.5';
    if (/3\.5/.test(text)) return '3.5';
    return null;
  };

  function getSpec(product) {
    const explicit = product?.pcCompatibility || {};
    const stored = specs[product?.id] || {};
    const result = Object.assign({ id: product?.id || '', category: product?.category || '' }, stored, explicit);
    if (!result.kind) {
      result.kind = {
        'Процессоры': 'cpu', 'Материнские платы': 'motherboard', 'Оперативная память': 'memory',
        'Видеокарты': 'gpu', SSD: 'storage', HDD: 'storage', 'Корпуса': 'case',
        'Блоки питания': 'psu', 'Охлаждение': 'cooling'
      }[result.category] || null;
    }
    // Existing facts remain useful for fields already present in the catalog,
    // but they do not fill model-specific fields such as power or dimensions.
    if (result.socket == null) result.socket = fact(product, FALLBACK_LABELS.socket) || null;
    if (result.memoryType == null) result.memoryType = normalizeMemory(fact(product, FALLBACK_LABELS.memoryType)) || null;
    if (result.formFactor == null) result.formFactor = normalizeForm(fact(product, FALLBACK_LABELS.formFactor)) || null;
    if (result.storageInterface == null) {
      const value = fact(product, FALLBACK_LABELS.storageInterface).toUpperCase();
      if (value.includes('SATA')) result.storageInterface = 'SATA';
      else if (value.includes('NVME')) result.storageInterface = 'NVMe';
    }
    if (result.wattage == null && result.kind === 'psu') result.wattage = number(fact(product, FALLBACK_LABELS.wattage));
    if (result.radiatorMm == null && result.kind === 'cooling') result.radiatorMm = number(fact(product, FALLBACK_LABELS.radiatorMm));
    if (result.kind === 'cpu' && result.memoryStandards == null) {
      const memory = fact(product, 'Память').toUpperCase();
      result.memoryStandards = [...new Set(memory.match(/DDR[345]/g) || [])];
    }
    if (result.kind === 'memory' && result.capacityGB == null) result.capacityGB = number(fact(product, 'Объём'));
    if (result.kind === 'memory' && result.speedMTs == null) result.speedMTs = number(fact(product, 'Частота'));
    return result;
  }

  return Object.freeze({ version: '2026-12-06.1', sources: SOURCES, specs, getSpec, factsOf });
});
