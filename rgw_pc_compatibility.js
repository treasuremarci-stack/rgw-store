/* АКС — единый движок проверки совместимости конструктора ПК. */
(function (root, factory) {
  const data = typeof module === 'object' && module.exports
    ? require('./rgw_pc_compatibility_data.js')
    : root.AKS_PC_COMPATIBILITY_DATA;
  const api = factory(data);
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.AKSCompatibility = api;
})(typeof self !== 'undefined' ? self : globalThis, function (data) {
  'use strict';

  const CATEGORIES = Object.freeze([
    'Процессоры', 'Материнские платы', 'Оперативная память', 'Видеокарты',
    'SSD', 'HDD', 'Корпуса', 'Блоки питания', 'Охлаждение'
  ]);
  const STATES = Object.freeze({ OK: 'ok', LIMITED: 'limited', BAD: 'bad', UNKNOWN: 'unknown' });
  const PRIORITY = Object.freeze({ ok: 0, limited: 1, unknown: 2, bad: 3 });
  const CATEGORY_KIND = Object.freeze({
    'Процессоры': 'cpu', 'Материнские платы': 'motherboard', 'Оперативная память': 'memory',
    'Видеокарты': 'gpu', SSD: 'storage', HDD: 'storage', 'Корпуса': 'case',
    'Блоки питания': 'psu', 'Охлаждение': 'cooling'
  });

  const spec = product => data.getSpec(product || {});
  const kind = product => spec(product).kind || CATEGORY_KIND[product?.category] || '';
  const byCategory = (selected, category) => {
    const product = selected.get(category);
    return product || null;
  };
  const toNumber = value => {
    const match = String(value ?? '').replace(',', '.').match(/-?\d+(?:\.\d+)?/);
    return match ? Number(match[0]) : null;
  };
  const normalize = value => String(value || '').toUpperCase().replace(/Ё/g, 'Е').replace(/[^A-ZА-Я0-9]+/g, '');
  const socketMatches = (socket, supported) => {
    const actual = normalize(socket);
    const wanted = normalize(supported);
    return actual === wanted || (wanted === 'LGA115X' && /^LGA115/.test(actual));
  };
  const formRank = value => ({ 'MINIITX': 1, 'MICROATX': 2, ATX: 3, EATX: 4 }[normalize(value)] || null);
  const pciGen = value => {
    const match = String(value || '').match(/(?:PCI[E-]*)?\s*(\d+(?:\.\d+)?)/i);
    return match ? Number(match[1]) : null;
  };
  const slotWidth = value => {
    const match = String(value || '').match(/x\s*(\d+)/i);
    return match ? Number(match[1]) : null;
  };
  const hasValue = value => value !== null && value !== undefined && value !== '';
  const arrayHas = (values, value) => Array.isArray(values) && values.some(item => String(item) === String(value));
  const stateName = state => ({ ok: 'Совместимо', limited: 'С ограничениями', bad: 'Несовместимо', unknown: 'Недостаточно данных' }[state] || state);

  function selectedMap(selected) {
    if (selected instanceof Map) return new Map(selected);
    const map = new Map();
    if (Array.isArray(selected)) selected.forEach(product => product?.category && map.set(product.category, product));
    else if (selected && typeof selected === 'object') Object.keys(selected).forEach(category => selected[category] && map.set(category, selected[category]));
    return map;
  }

  function resultFor() {
    return { state: STATES.OK, reasons: [], checks: [] };
  }

  function add(result, state, code, message, details) {
    const key = `${code}|${message}`;
    if (result.reasons.some(reason => reason.key === key)) return;
    const reason = Object.assign({ key, state, code, message }, details || {});
    result.reasons.push(reason);
    result.checks.push(reason);
    if (PRIORITY[state] > PRIORITY[result.state]) result.state = state;
  }

  function okCheck(result, code, message, details) {
    result.checks.push(Object.assign({ state: STATES.OK, code, message }, details || {}));
  }

  function checkCpuBoard(result, cpuProduct, boardProduct) {
    const cpu = spec(cpuProduct); const board = spec(boardProduct);
    if (!hasValue(cpu.socket) || !hasValue(board.socket)) {
      add(result, STATES.UNKNOWN, 'cpu-board-socket', 'Сокет процессора или платы не подтверждён');
    } else if (!socketMatches(cpu.socket, board.socket)) {
      add(result, STATES.BAD, 'cpu-board-socket', 'Сокет процессора не подходит к материнской плате');
    } else okCheck(result, 'cpu-board-socket', 'Сокет совпадает');

    if (hasValue(cpu.platform) && hasValue(board.platform) && cpu.platform !== board.platform) {
      add(result, STATES.BAD, 'cpu-board-platform', 'Платформа процессора и чипсет платы не совпадают');
    } else if (!hasValue(cpu.platform) || !hasValue(board.platform)) {
      add(result, STATES.UNKNOWN, 'cpu-board-platform', 'Платформа или чипсет не подтверждены');
    }

    if (!hasValue(cpu.generation) || !Array.isArray(board.supportedCpuGenerations)) {
      add(result, STATES.UNKNOWN, 'cpu-board-generation', 'Поддерживаемое поколение процессора платой не подтверждено');
    } else if (!board.supportedCpuGenerations.some(generation => String(generation) === String(cpu.generation))) {
      add(result, STATES.BAD, 'cpu-board-generation', 'Это поколение процессоров не входит в список поддержки платы');
    } else okCheck(result, 'cpu-board-generation', 'Поколение процессора поддерживается чипсетом');

    if (Array.isArray(board.biosMayBeRequiredFor) && board.biosMayBeRequiredFor.some(generation => String(generation) === String(cpu.generation))) {
      add(result, STATES.LIMITED, 'cpu-board-bios', 'Для этого процессора может потребоваться обновление BIOS');
    }
    if (hasValue(board.cpuPowerLimitW) && hasValue(cpu.maxPowerW) && cpu.maxPowerW > board.cpuPowerLimitW) {
      add(result, STATES.LIMITED, 'cpu-board-power-limit', 'Материнская плата может ограничить питание процессора под длительной нагрузкой');
    }

    if (!Array.isArray(cpu.memoryStandards) || !hasValue(board.memoryType)) {
      add(result, STATES.UNKNOWN, 'cpu-board-memory', 'Поддерживаемый стандарт памяти процессором или платой не подтверждён');
    } else if (!cpu.memoryStandards.includes(board.memoryType)) {
      add(result, STATES.BAD, 'cpu-board-memory', `Процессор не поддерживает ${board.memoryType}`);
    } else okCheck(result, 'cpu-board-memory', 'Стандарт памяти процессора и платы совпадает');
  }

  function checkMemory(result, cpuProduct, boardProduct, memoryProduct) {
    const cpu = cpuProduct && spec(cpuProduct); const board = spec(boardProduct); const memory = spec(memoryProduct);
    if (!hasValue(memory.memoryType) || !hasValue(board.memoryType)) {
      add(result, STATES.UNKNOWN, 'memory-type', 'Тип оперативной памяти или платы не подтверждён');
    } else if (memory.memoryType !== board.memoryType) {
      add(result, STATES.BAD, 'memory-type', 'DDR-тип оперативной памяти не подходит к плате');
    } else okCheck(result, 'memory-type', 'DDR-тип памяти совпадает');

    if (!hasValue(memory.formFactor) || !hasValue(board.memoryFormFactor)) {
      add(result, STATES.UNKNOWN, 'memory-form-factor', 'DIMM/SO-DIMM не подтверждён');
    } else if (normalize(memory.formFactor) !== normalize(board.memoryFormFactor)) {
      add(result, STATES.BAD, 'memory-form-factor', 'Ноутбучная SO-DIMM и настольная DIMM несовместимы');
    } else okCheck(result, 'memory-form-factor', 'Форм-фактор памяти подходит');

    if (!hasValue(memory.capacityGB) || !hasValue(memory.moduleCount) || !hasValue(board.maxMemoryGB) || !hasValue(board.memorySlots)) {
      add(result, STATES.UNKNOWN, 'memory-capacity', 'Максимальный объём или количество слотов платы не подтверждены');
    } else if (memory.capacityGB * memory.moduleCount > board.maxMemoryGB) {
      add(result, STATES.BAD, 'memory-capacity', 'Комплект памяти превышает максимальный объём платы');
    } else if (memory.moduleCount > board.memorySlots) {
      add(result, STATES.BAD, 'memory-slots', 'Для комплекта памяти недостаточно свободных слотов');
    } else okCheck(result, 'memory-capacity', 'Объём и количество модулей помещаются в лимиты платы');

    if (!hasValue(memory.speedMTs) || !Array.isArray(board.memorySpeeds) || !board.memorySpeeds.length) {
      add(result, STATES.UNKNOWN, 'memory-speed', 'Поддерживаемая частота памяти не подтверждена');
    } else if (memory.speedMTs > Math.max(...board.memorySpeeds)) {
      add(result, STATES.LIMITED, 'memory-speed', 'Память будет работать на пониженной частоте или потребует профиль разгона');
    } else okCheck(result, 'memory-speed', 'Частота памяти входит в диапазон платы');

    if (memory.xmp === true && board.xmp !== true) add(result, STATES.LIMITED, 'memory-xmp', 'XMP-профиль памяти не подтверждён платой; базовый режим должен работать');
    if (memory.expo === true && board.expo !== true && cpu && String(cpu.platform).includes('amd')) add(result, STATES.LIMITED, 'memory-expo', 'EXPO-профиль памяти не подтверждён платой');
    if (cpu && hasValue(cpu.maxMemoryMTs) && hasValue(memory.speedMTs) && memory.speedMTs > cpu.maxMemoryMTs) {
      add(result, STATES.LIMITED, 'cpu-memory-speed', 'Контроллер памяти процессора может ограничить частоту');
    }
  }

  function checkGpuBoard(result, boardProduct, gpuProduct) {
    const board = spec(boardProduct); const gpu = spec(gpuProduct);
    const boardSlot = slotWidth(board.gpuSlot); const gpuSlot = slotWidth(gpu.slot);
    if (!boardSlot || !gpuSlot) add(result, STATES.UNKNOWN, 'gpu-slot', 'Размер PCIe-слота видеокарты или платы не подтверждён');
    else if (boardSlot < gpuSlot) add(result, STATES.BAD, 'gpu-slot', 'На плате нет подходящего PCIe x16 слота');
    else okCheck(result, 'gpu-slot', 'PCIe-слот подходит');
    const boardGen = pciGen(board.gpuPcieGen); const gpuGen = pciGen(gpu.pcieGen);
    if (!boardGen || !gpuGen) add(result, STATES.UNKNOWN, 'gpu-pcie', 'Поколение PCIe слота не подтверждено');
    else if (gpuGen > boardGen) add(result, STATES.LIMITED, 'gpu-pcie', 'PCIe совместим обратно, но видеокарта будет работать на поколении платы');
    else okCheck(result, 'gpu-pcie', 'Поколения PCIe совместимы');
  }

  function checkCaseBoard(result, boardProduct, caseProduct) {
    const board = spec(boardProduct); const selectedCase = spec(caseProduct);
    if (!hasValue(board.formFactor) || !Array.isArray(selectedCase.boardFormFactors)) {
      add(result, STATES.UNKNOWN, 'case-board-form-factor', 'Форм-фактор платы или поддержка корпуса не подтверждены');
      return;
    }
    if (!selectedCase.boardFormFactors.some(value => normalize(value) === normalize(board.formFactor))) {
      add(result, STATES.BAD, 'case-board-form-factor', 'Материнская плата не помещается в выбранный корпус');
    } else okCheck(result, 'case-board-form-factor', 'Форм-фактор платы поддерживается корпусом');
  }

  function checkGpuCase(result, gpuProduct, caseProduct, coolingProduct) {
    const gpu = spec(gpuProduct); const selectedCase = spec(caseProduct);
    let maxLength = selectedCase.maxGpuLengthMm;
    const cooling = coolingProduct && spec(coolingProduct);
    if (cooling?.coolingType === 'liquid' && cooling.radiatorMm >= 360 && hasValue(selectedCase.maxGpuLengthWithFrontRadiatorMm)) maxLength = selectedCase.maxGpuLengthWithFrontRadiatorMm;
    if (!hasValue(gpu.lengthMm) || !hasValue(maxLength)) add(result, STATES.UNKNOWN, 'gpu-case-length', 'Длина видеокарты или свободная длина корпуса не подтверждена');
    else if (gpu.lengthMm > maxLength) add(result, STATES.BAD, 'gpu-case-length', 'Видеокарта длиннее допустимой длины корпуса в этой конфигурации');
    else okCheck(result, 'gpu-case-length', 'Длина видеокарты помещается');
    if (!hasValue(gpu.heightMm) || !hasValue(selectedCase.maxGpuHeightMm)) add(result, STATES.UNKNOWN, 'gpu-case-height', 'Высота видеокарты или боковой зазор корпуса не подтверждены');
    else if (gpu.heightMm > selectedCase.maxGpuHeightMm) add(result, STATES.BAD, 'gpu-case-height', 'Видеокарта слишком высокая для корпуса');
    if (!hasValue(gpu.slotWidth) || !hasValue(selectedCase.expansionSlots)) add(result, STATES.UNKNOWN, 'gpu-case-slots', 'Толщина видеокарты или свободные слоты корпуса не подтверждены');
    else if (Math.ceil(Number(gpu.slotWidth)) > Number(selectedCase.expansionSlots)) add(result, STATES.BAD, 'gpu-case-slots', 'Видеокарте недостаточно свободных слотов корпуса');
  }

  function checkCasePsu(result, caseProduct, psuProduct) {
    const selectedCase = spec(caseProduct); const psu = spec(psuProduct);
    if (!hasValue(psu.formFactor) || !Array.isArray(selectedCase.psuFormFactors)) {
      add(result, STATES.UNKNOWN, 'case-psu-format', 'Форм-фактор или допустимая длина блока питания не подтверждены');
      return;
    }
    if (!selectedCase.psuFormFactors.some(value => normalize(value) === normalize(psu.formFactor))) add(result, STATES.BAD, 'case-psu-format', 'Форм-фактор блока питания не поддерживается корпусом');
    if (hasValue(psu.lengthMm) && hasValue(selectedCase.maxPsuLengthMm) && psu.lengthMm > selectedCase.maxPsuLengthMm) add(result, STATES.BAD, 'case-psu-length', 'Блок питания длиннее допустимого размера корпуса');
    else if (!hasValue(psu.lengthMm) || !hasValue(selectedCase.maxPsuLengthMm)) add(result, STATES.UNKNOWN, 'case-psu-length', 'Длина блока питания или лимит корпуса не подтверждены');
  }

  function checkCoolingCpu(result, cpuProduct, coolingProduct) {
    const cpu = spec(cpuProduct); const cooling = spec(coolingProduct);
    if (cooling.coolingType === 'notebook') {
      add(result, STATES.BAD, 'cooling-desktop', 'Охлаждение для ноутбука нельзя установить на процессор настольного ПК');
      return;
    }
    if (!Array.isArray(cooling.socketSupport) || !cooling.socketSupport.length || !hasValue(cpu.socket)) add(result, STATES.UNKNOWN, 'cooling-socket', 'Поддерживаемые крепления охлаждения не подтверждены');
    else if (!cooling.socketSupport.some(value => socketMatches(cpu.socket, value))) add(result, STATES.BAD, 'cooling-socket', 'У охлаждения нет крепления для сокета процессора');
    else okCheck(result, 'cooling-socket', 'Крепление охлаждения подходит');
    if (!hasValue(cooling.capacityW) || !hasValue(cpu.maxPowerW)) add(result, STATES.UNKNOWN, 'cooling-capacity', 'Эффективность охлаждения для этого процессора не подтверждена');
    else if (cooling.capacityW < cpu.maxPowerW) add(result, STATES.BAD, 'cooling-capacity', 'Заявленная мощность охлаждения ниже максимального энергопотребления процессора');
    else okCheck(result, 'cooling-capacity', 'Запас охлаждения подтверждён');
  }

  function checkCoolingCase(result, caseProduct, coolingProduct) {
    const selectedCase = spec(caseProduct); const cooling = spec(coolingProduct);
    if (cooling.coolingType === 'liquid') {
      if (!hasValue(cooling.radiatorMm) || !Array.isArray(selectedCase.radiatorSizesMm)) add(result, STATES.UNKNOWN, 'cooling-radiator', 'Размер радиатора или поддержка радиаторов корпусом не подтверждены');
      else if (!selectedCase.radiatorSizesMm.includes(Number(cooling.radiatorMm))) add(result, STATES.BAD, 'cooling-radiator', 'Корпус не поддерживает размер радиатора СЖО');
      else okCheck(result, 'cooling-radiator', 'Размер радиатора поддерживается корпусом');
    } else if (cooling.coolingType === 'air') {
      if (!hasValue(cooling.heightMm) || !hasValue(selectedCase.maxCpuCoolerHeightMm)) add(result, STATES.UNKNOWN, 'cooling-height', 'Высота кулера или лимит корпуса не подтверждены');
      else if (cooling.heightMm > selectedCase.maxCpuCoolerHeightMm) add(result, STATES.BAD, 'cooling-height', 'Процессорный кулер выше допустимого корпуса');
      else okCheck(result, 'cooling-height', 'Высота кулера помещается');
    } else add(result, STATES.UNKNOWN, 'cooling-type', 'Тип и размеры охлаждения не подтверждены');
  }

  function checkCoolingMemory(result, memoryProduct, coolingProduct) {
    const memory = spec(memoryProduct); const cooling = spec(coolingProduct);
    if (cooling.coolingType !== 'air' || !hasValue(memory.heightMm)) return;
    if (!hasValue(cooling.ramClearanceMm)) {
      if (memory.heightMm >= 40) add(result, STATES.UNKNOWN, 'cooling-memory-clearance', 'Зазор кулера над высокой оперативной памятью не подтверждён');
    } else if (memory.heightMm > cooling.ramClearanceMm) add(result, STATES.BAD, 'cooling-memory-clearance', 'Высокая оперативная память конфликтует с кулером');
  }

  function checkStorageBoard(result, boardProduct, storageProduct) {
    const board = spec(boardProduct); const storage = spec(storageProduct);
    if (storage.storageInterface === 'SATA') {
      if (!hasValue(board.sataPorts)) add(result, STATES.UNKNOWN, 'storage-sata', 'Количество SATA-портов платы не подтверждено');
      else if (board.sataPorts < 1) add(result, STATES.BAD, 'storage-sata', 'На плате нет свободного SATA-порта');
      else okCheck(result, 'storage-sata', 'SATA-порт доступен');
    } else if (storage.storageInterface === 'NVMe') {
      if (!hasValue(board.m2Slots)) add(result, STATES.UNKNOWN, 'storage-m2', 'Количество разъёмов M.2 платы не подтверждено');
      else if (board.m2Slots < 1) add(result, STATES.BAD, 'storage-m2', 'На плате нет разъёма M.2 для NVMe');
      else okCheck(result, 'storage-m2', 'Разъём M.2 доступен');
      if (!Array.isArray(board.m2Keys) || !hasValue(storage.m2Key)) add(result, STATES.UNKNOWN, 'storage-key', 'Ключ M.2 не подтверждён');
      else if (!board.m2Keys.includes(storage.m2Key)) add(result, STATES.BAD, 'storage-key', 'Ключ накопителя M.2 не подходит к плате');
      if (!Array.isArray(board.m2Lengths) || !hasValue(storage.m2Length)) add(result, STATES.UNKNOWN, 'storage-length', 'Поддерживаемая длина M.2 не подтверждена');
      else if (!board.m2Lengths.includes(Number(storage.m2Length))) add(result, STATES.BAD, 'storage-length', 'Плата не поддерживает размер M.2 накопителя');
      const boardGen = pciGen(board.m2PcieGen || board.gpuPcieGen); const storageGen = pciGen(storage.pcieGen);
      if (boardGen && storageGen && storageGen > boardGen) add(result, STATES.LIMITED, 'storage-pcie', 'NVMe будет работать на более низком поколении PCIe платы');
    } else add(result, STATES.BAD, 'storage-interface', 'Интерфейс накопителя не поддерживается конструктором платы');
  }

  function checkStorageCase(result, caseProduct, storageProduct) {
    const selectedCase = spec(caseProduct); const storage = spec(storageProduct);
    if (storage.storageInterface === 'NVMe') return;
    const bay = storage.mountType === '3.5' ? selectedCase.driveBays35 : storage.mountType === '2.5' ? selectedCase.driveBays25 : null;
    if (!hasValue(bay)) add(result, STATES.UNKNOWN, 'storage-case', 'Количество подходящих мест накопителей в корпусе не подтверждено');
    else if (bay < 1) add(result, STATES.BAD, 'storage-case', 'В корпусе нет места для выбранного накопителя');
    else okCheck(result, 'storage-case', 'Место накопителя доступно');
  }

  function checkStoragePortSharing(result, boardProduct, nvmeProduct, sataProduct) {
    if (!nvmeProduct || !sataProduct) return;
    const board = spec(boardProduct);
    if (board.m2SataPortConflict === true) add(result, STATES.LIMITED, 'storage-port-sharing', 'Использование M.2 может отключить один или несколько SATA-портов');
    else if (board.m2SataPortConflict == null) add(result, STATES.UNKNOWN, 'storage-port-sharing', 'Не подтверждено, отключаются ли SATA-порты при использовании M.2');
  }

  function roundUp(value, step) { return Math.ceil(value / step) * step; }

  function calculatePower(selected) {
    const components = []; const missing = []; const add = (label, value) => {
      if (hasValue(value)) components.push({ label, watts: Number(value) });
      else missing.push(label);
    };
    const cpuProduct = byCategory(selected, 'Процессоры');
    const boardProduct = byCategory(selected, 'Материнские платы');
    const gpuProduct = byCategory(selected, 'Видеокарты');
    const memoryProduct = byCategory(selected, 'Оперативная память');
    const caseProduct = byCategory(selected, 'Корпуса');
    const coolingProduct = byCategory(selected, 'Охлаждение');
    const gpu = gpuProduct && spec(gpuProduct); const cpu = cpuProduct && spec(cpuProduct);
    if (cpuProduct) add('максимальная мощность процессора', cpu.maxPowerW);
    if (gpuProduct) add('энергопотребление видеокарты', gpu.boardPowerW);
    if (boardProduct) add('материнская плата', spec(boardProduct).boardPowerW);
    if (memoryProduct) {
      const memory = spec(memoryProduct);
      add('оперативная память', hasValue(memory.powerW) && hasValue(memory.moduleCount) ? memory.powerW * memory.moduleCount : null);
    }
    for (const category of ['SSD', 'HDD']) {
      const driveProduct = byCategory(selected, category);
      if (driveProduct) add(category, spec(driveProduct).powerW);
    }
    if (caseProduct) add('вентиляторы корпуса и устройства', spec(caseProduct).casePowerW);
    if (coolingProduct) add('система охлаждения', spec(coolingProduct).powerW);
    if (components.length) components.push({ label: 'запас на USB и дополнительные устройства', watts: 15 });
    const steadyLoadW = components.reduce((sum, item) => sum + item.watts, 0);
    const cpuTransientW = cpu ? Math.ceil(cpu.maxPowerW * 0.05) : 0;
    const gpuTransientW = gpu ? Math.ceil(gpu.boardPowerW * (gpu.transientFactor ?? 0.2)) : 0;
    const transientW = cpuTransientW + gpuTransientW;
    const peakLoadW = steadyLoadW + transientW;
    const vendorRecommendedW = gpu?.recommendedPsuW || 0;
    const minimumW = peakLoadW ? roundUp(peakLoadW, 50) : null;
    const recommendedW = peakLoadW ? roundUp(Math.max(peakLoadW * 1.3, vendorRecommendedW), 50) : null;
    const psu = byCategory(selected, 'Блоки питания');
    const selectedW = psu ? spec(psu).wattage : null;
    return {
      components, missing, steadyLoadW, cpuTransientW, gpuTransientW, transientW, peakLoadW,
      vendorRecommendedW, minimumW, recommendedW, selectedW, complete: missing.length === 0
    };
  }

  function checkPower(result, selected) {
    const psuProduct = byCategory(selected, 'Блоки питания');
    if (!psuProduct) return;
    const hasLoad = ['Процессоры', 'Материнские платы', 'Видеокарты', 'Оперативная память', 'SSD', 'HDD', 'Корпуса', 'Охлаждение'].some(category => selected.has(category));
    if (!hasLoad) return;
    const power = calculatePower(selected); const psu = spec(psuProduct);
    if (power.missing.length) add(result, STATES.UNKNOWN, 'psu-calculation', `Расчёт мощности неполон: нет подтверждённых данных — ${power.missing.join(', ')}`);
    if (!hasValue(psu.wattage) || !power.minimumW) add(result, STATES.UNKNOWN, 'psu-wattage', 'Мощность блока питания или нагрузка сборки не подтверждены');
    else if (psu.wattage < power.minimumW) add(result, STATES.BAD, 'psu-wattage', `Блок питания ${psu.wattage} Вт слабее минимальных ${power.minimumW} Вт для сборки`);
    else if (psu.wattage < power.recommendedW) add(result, STATES.LIMITED, 'psu-reserve', `Запас блока питания ниже рекомендуемых 25–30% (рекомендуется ${power.recommendedW} Вт)`);
    else okCheck(result, 'psu-wattage', 'Мощность блока питания достаточна с расчётным запасом');
    const boardProduct = byCategory(selected, 'Материнские платы'); const gpuProduct = byCategory(selected, 'Видеокарты');
    const board = boardProduct && spec(boardProduct); const gpu = gpuProduct && spec(gpuProduct);
    if (boardProduct) {
      if (!hasValue(board.mainPowerConnector) || !hasValue(psu.mainPowerConnector)) add(result, STATES.UNKNOWN, 'psu-main-connector', 'Основной 24-pin разъём питания не подтверждён');
      else if (board.mainPowerConnector !== psu.mainPowerConnector) add(result, STATES.BAD, 'psu-main-connector', 'Разъём питания платы не подходит к блоку питания');
      if (!hasValue(board.cpuPowerConnectors) || !hasValue(psu.eps8Count)) add(result, STATES.UNKNOWN, 'psu-cpu-connector', 'Количество EPS-разъёмов питания процессора не подтверждено');
      else if (psu.eps8Count < board.cpuPowerConnectors) add(result, STATES.BAD, 'psu-cpu-connector', 'Блоку питания не хватает EPS-разъёмов для материнской платы');
    }
    if (gpuProduct && gpu?.powerConnectors) {
      const required = gpu.powerConnectors; const native = hasValue(psu.native16PinW) && psu.native16PinW >= (required.native16PinW || 0);
      if (required.native16PinW && !native) {
        if (hasValue(psu.pcie8Count) && psu.pcie8Count >= (required.pcie8 || 3)) add(result, STATES.LIMITED, 'psu-gpu-native', 'Видеокарта подключится через переходник; предпочтителен нативный 12V-2x6/12VHPWR');
        else if (!hasValue(psu.native16PinW) && !hasValue(psu.pcie8Count)) add(result, STATES.UNKNOWN, 'psu-gpu-native', 'Разъём 12V-2x6/12VHPWR или PCIe-адаптер не подтверждён');
        else add(result, STATES.BAD, 'psu-gpu-native', 'Блоку питания не хватает необходимого разъёма питания видеокарты');
      }
      if (required.pcie8 && !hasValue(psu.pcie8Count)) add(result, STATES.UNKNOWN, 'psu-gpu-pcie8', 'Количество PCIe 6/8-pin разъёмов не подтверждено');
      else if (required.pcie8 && psu.pcie8Count < required.pcie8 && !native) add(result, STATES.BAD, 'psu-gpu-pcie8', 'Блоку питания не хватает PCIe 6/8-pin разъёмов');
    }
  }

  function evaluateAssembly(selectedInput) {
    const selected = selectedMap(selectedInput); const result = resultFor();
    const cpu = byCategory(selected, 'Процессоры'); const board = byCategory(selected, 'Материнские платы');
    const memory = byCategory(selected, 'Оперативная память'); const gpu = byCategory(selected, 'Видеокарты');
    const selectedCase = byCategory(selected, 'Корпуса'); const psu = byCategory(selected, 'Блоки питания');
    const cooling = byCategory(selected, 'Охлаждение');
    for (const product of selected.values()) checkIntrinsic(result, product);
    if (cpu && board) checkCpuBoard(result, cpu, board);
    if (board && memory) checkMemory(result, cpu, board, memory);
    if (board && gpu) checkGpuBoard(result, board, gpu);
    if (board && selectedCase) checkCaseBoard(result, board, selectedCase);
    if (gpu && selectedCase) checkGpuCase(result, gpu, selectedCase, cooling);
    if (selectedCase && psu) checkCasePsu(result, selectedCase, psu);
    if (cpu && cooling) checkCoolingCpu(result, cpu, cooling);
    if (selectedCase && cooling) checkCoolingCase(result, selectedCase, cooling);
    if (memory && cooling) checkCoolingMemory(result, memory, cooling);
    for (const category of ['SSD', 'HDD']) {
      const drive = byCategory(selected, category);
      if (!drive) continue;
      if (board) checkStorageBoard(result, board, drive);
      if (selectedCase) checkStorageCase(result, selectedCase, drive);
    }
    const nvme = [byCategory(selected, 'SSD'), byCategory(selected, 'HDD')].find(product => product && spec(product).storageInterface === 'NVMe');
    const sata = [byCategory(selected, 'SSD'), byCategory(selected, 'HDD')].find(product => product && spec(product).storageInterface === 'SATA');
    if (board && nvme && sata) checkStoragePortSharing(result, board, nvme, sata);
    if (psu) checkPower(result, selected);
    return Object.assign(result, { power: calculatePower(selected), selected: Object.fromEntries(selected) });
  }

  function evaluateCandidate(product, category, selectedInput) {
    const selected = selectedMap(selectedInput); selected.set(category, product);
    const result = evaluateAssembly(selected);
    checkIntrinsic(result, product);
    return Object.assign(result, { product, category, stateLabel: stateName(result.state) });
  }

  const REQUIRED_FIELDS = Object.freeze({
    cpu: ['socket', 'generation', 'maxPowerW', 'memoryStandards'],
    motherboard: ['socket', 'supportedCpuGenerations', 'memoryType', 'formFactor', 'memorySlots', 'maxMemoryGB', 'gpuSlot', 'm2Slots', 'sataPorts'],
    memory: ['memoryType', 'formFactor', 'capacityGB', 'moduleCount', 'speedMTs'],
    gpu: ['gpuModel', 'pcieGen', 'slotWidth', 'boardPowerW', 'recommendedPsuW', 'lengthMm', 'heightMm'],
    storage: ['storageInterface', 'formFactor'],
    case: ['boardFormFactors', 'maxGpuLengthMm', 'maxCpuCoolerHeightMm', 'psuFormFactors'],
    psu: ['wattage', 'formFactor', 'mainPowerConnector', 'eps8Count'],
    cooling: ['coolingType', 'socketSupport', 'capacityW']
  });

  function checkIntrinsic(result, product) {
    const current = spec(product); const required = REQUIRED_FIELDS[current.kind] || [];
    const missing = required.filter(field => !hasValue(current[field]) && !(Array.isArray(current[field]) && current[field].length));
    if (missing.length) add(result, STATES.UNKNOWN, 'catalog-data', `Недостаточно подтверждённых характеристик: ${missing.join(', ')}`);
  }

  function auditProducts(products) {
    const rows = [];
    for (const product of products || []) {
      if (!CATEGORIES.includes(product.category)) continue;
      const current = spec(product); const required = REQUIRED_FIELDS[current.kind] || [];
      const missing = required.filter(field => !hasValue(current[field]) && !(Array.isArray(current[field]) && current[field].length));
      rows.push({ id: product.id, name: product.name, category: product.category, missing, source: current.source || [] });
    }
    return rows;
  }

  return Object.freeze({
    version: '2026-12-06.1', CATEGORIES, CATEGORY_KIND, STATES, stateName, spec,
    selectedMap, evaluateAssembly, evaluateCandidate, calculatePower, auditProducts
  });
});
