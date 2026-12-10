/* АКС — интерфейс конструктора поверх единого движка совместимости. */
(() => {
  'use strict';

  const compatibility = window.AKSCompatibility;
  if (!compatibility) return;

  const steps = [
    { key: 'Процессоры', title: 'Процессор', note: 'Основа производительности сборки' },
    { key: 'Материнские платы', title: 'Материнская плата', note: 'Сокет, чипсет, BIOS и память' },
    { key: 'Оперативная память', title: 'Оперативная память', note: 'DDR-тип, DIMM/SO-DIMM и объём' },
    { key: 'Видеокарты', title: 'Видеокарта', note: 'PCIe, габариты и питание' },
    { key: 'SSD', title: 'SSD', note: 'SATA/NVMe, ключ и M.2' },
    { key: 'HDD', title: 'HDD', note: 'Интерфейс и место установки' },
    { key: 'Корпуса', title: 'Корпус', note: 'Форм-фактор, габариты и радиаторы' },
    { key: 'Блоки питания', title: 'Блок питания', note: 'Мощность и разъёмы' },
    { key: 'Охлаждение', title: 'Охлаждение', note: 'Сокет, высота и эффективность' }
  ];
  const iconMarkup = {
    'Процессоры': '<rect x="13" y="13" width="22" height="22" rx="3"/><rect x="19" y="19" width="10" height="10" rx="1"/><path d="M8 17h5M8 24h5M8 31h5M35 17h5M35 24h5M35 31h5M17 8v5M24 8v5M31 8v5M17 35v5M24 35v5M31 35v5"/>',
    'Материнские платы': '<rect x="8" y="7" width="32" height="34" rx="3"/><rect x="14" y="13" width="10" height="10" rx="1"/><path d="M28 13h7M28 18h7M14 29h21M14 34h21M28 23v6M34 23v6"/>',
    'Оперативная память': '<rect x="6" y="16" width="36" height="16" rx="3"/><path d="M12 20h4M19 20h4M26 20h4M33 20h3M10 32v5M15 32v5M20 32v5M25 32v5M30 32v5M35 32v5"/>',
    'Видеокарты': '<rect x="6" y="13" width="36" height="22" rx="3"/><circle cx="18" cy="24" r="6"/><circle cx="32" cy="24" r="6"/><path d="M6 18H3v12h3M42 20h3M42 28h3"/>',
    SSD: '<rect x="8" y="14" width="32" height="20" rx="4"/><path d="M14 19h12M14 25h8M34 19h.1M34 25h.1M8 18H5v12h3"/>',
    HDD: '<rect x="8" y="9" width="32" height="30" rx="5"/><circle cx="24" cy="24" r="8"/><circle cx="24" cy="24" r="2"/><path d="M24 16v6M17 31h14"/>',
    'Корпуса': '<rect x="14" y="6" width="20" height="36" rx="3"/><path d="M18 13h12M18 19h12M18 27h5M18 33h5"/><circle cx="29" cy="29" r="2"/>',
    'Блоки питания': '<rect x="6" y="10" width="36" height="28" rx="3"/><circle cx="18" cy="24" r="8"/><path d="M18 16v16M10 24h16M30 18h7M30 24h7M30 30h7"/>',
    'Охлаждение': '<circle cx="24" cy="24" r="15"/><circle cx="24" cy="24" r="3"/><path d="M24 21c-3-7 1-10 5-10 1 4-1 8-5 10ZM27 24c7-3 10 1 10 5-4 1-8-1-10-5ZM24 27c3 7-1 10-5 10-1-4-1-8 5-10ZM21 24c-7 3-10-1-10-5 4-1 8 1 10 5Z"/>'
  };
  const state = { selected: new Map(), data: new Map(), search: new Map(), active: steps[0].key, onlyCompatible: true, completed: false };
  const root = document.getElementById('builderSteps');
  const status = document.getElementById('builderStatus');
  const selectedCountNode = document.getElementById('builderSelectedCount');
  const readyNote = document.getElementById('builderReadyNote');
  const resetButton = document.getElementById('builderReset');
  const copyButton = document.getElementById('builderCopy');
  const finishButton = document.getElementById('builderFinish');
  const powerSummary = document.getElementById('builderPowerSummary');
  const modal = document.getElementById('builderModal');
  const modalTitle = document.getElementById('builderModalTitle');
  const modalNote = document.getElementById('builderModalNote');
  const modalSearch = document.getElementById('builderSearch');
  const modalCount = document.getElementById('builderResultCount');
  const modalGrid = document.getElementById('builderModalGrid');
  const onlyCompatible = document.getElementById('builderOnlyCompatible');
  const modalBack = document.getElementById('builderModalBack');
  const modalClose = document.getElementById('builderModalClose');
  let lastFocus = null;

  const facts = product => [...(product.catalogFacts || []), ...(product.verifiedSpecs || [])];
  const fact = (product, labels) => {
    const wanted = new Set((Array.isArray(labels) ? labels : [labels]).map(label => String(label).toLowerCase()));
    return facts(product).find(item => wanted.has(String(item.label || '').toLowerCase()))?.value || '';
  };
  const liveDetails = product => window.AKSCatalogData?.get(product) || { priceText: '', priceTjs: null, hasPrice: false, inStock: false, availability: 'Нет в наличии' };
  const make = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const formatW = value => value == null ? 'Недостаточно данных' : `${Math.round(value)} Вт`;
  const resultOf = (product, category) => compatibility.evaluateCandidate(product, category, state.selected);

  function liveInfo(product, className = 'builder-live-data') {
    const details = liveDetails(product); const node = make('div', className);
    const price = make('strong', 'builder-live-price', details.priceText); window.AKSCatalogData?.applyPriceNode(price, details);
    const stock = make('span', 'builder-live-stock', details.availability); window.AKSCatalogData?.applyStockNode(stock, details);
    node.append(price, stock); return node;
  }

  function componentIcon(step) {
    const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    icon.setAttribute('class', 'builder-component-icon'); icon.setAttribute('viewBox', '0 0 48 48'); icon.setAttribute('aria-hidden', 'true');
    icon.setAttribute('fill', 'none'); icon.setAttribute('stroke', 'currentColor'); icon.setAttribute('stroke-width', '2.2');
    icon.setAttribute('stroke-linecap', 'round'); icon.setAttribute('stroke-linejoin', 'round'); icon.innerHTML = iconMarkup[step.key] || iconMarkup['Процессоры']; return icon;
  }

  function productMedia(product, className, step) {
    const media = make('span', className || 'builder-selector-media');
    if (product.image) { const image = make('img'); image.src = product.image; image.alt = ''; image.loading = 'lazy'; image.decoding = 'async'; media.append(image); }
    else media.append(componentIcon(step));
    return media;
  }

  function factChips(product) {
    const current = compatibility.spec(product);
    const values = [
      current.socket && `Сокет: ${current.socket}`,
      current.memoryType && `Память: ${current.memoryType}`,
      current.formFactor && `Форм-фактор: ${current.formFactor}`,
      current.wattage != null && `Мощность: ${current.wattage} Вт`,
      current.boardPowerW != null && `GPU: ${current.boardPowerW} Вт`,
      current.storageInterface && `Интерфейс: ${current.storageInterface}`,
      current.capacityGB != null && `Объём: ${current.capacityGB} ГБ`,
      current.speedMTs != null && `Частота: ${current.speedMTs} MT/s`
    ].filter(Boolean);
    return values.slice(0, 3);
  }

  function statePill(result) { return make('span', `builder-state-pill state-${result.state}`, compatibility.stateName(result.state)); }

  function renderSelectedStatus(product, category) {
    const result = resultOf(product, category); const wrap = make('div', 'builder-row-status'); wrap.append(statePill(result));
    const reason = result.reasons[0]; if (reason) wrap.append(make('span', 'builder-row-reason', reason.message)); return wrap;
  }

  function renderRows() {
    root.replaceChildren();
    steps.forEach(step => {
      const product = state.selected.get(step.key);
      const row = make('article', `builder-component-row${product ? ' is-selected' : ' builder-row-empty'}`);
      const main = make('div', 'builder-row-main'); const media = product ? productMedia(product, 'builder-row-media', step) : make('span', 'builder-row-media');
      if (!product) media.append(componentIcon(step)); main.append(media);
      const copy = make('div', 'builder-row-copy'); copy.append(make('strong', '', product?.name || step.title));
      if (product) { copy.append(make('span', 'is-selected', factChips(product).join(' • ') || 'Характеристики загружены')); copy.append(renderSelectedStatus(product, step.key)); copy.append(liveInfo(product, 'builder-live-data builder-row-live')); }
      else copy.append(make('span', '', step.note));
      main.append(copy); row.append(main);
      const actions = make('div', 'builder-row-actions'); const choose = make('button', 'builder-row-button', product ? 'Изменить' : 'Добавить');
      choose.type = 'button'; choose.setAttribute('aria-label', `${product ? 'Изменить' : 'Добавить'} ${step.title}`); choose.addEventListener('click', () => openChooser(step.key, choose)); actions.append(choose);
      if (product) { const remove = make('button', 'builder-row-remove', 'Удалить'); remove.type = 'button'; remove.addEventListener('click', () => { state.selected.delete(step.key); state.completed = false; render(); }); actions.append(remove); }
      row.append(actions); root.append(row);
    });
  }

  function renderPower(result) {
    const power = result.power; powerSummary.hidden = state.selected.size === 0;
    if (powerSummary.hidden) return;
    powerSummary.replaceChildren(); powerSummary.append(make('div', 'builder-power-title', 'Расчёт питания сборки'));
    const grid = make('dl', 'builder-power-grid');
    const rows = [
      ['Расчётная нагрузка с учётом пиков', formatW(power.peakLoadW)],
      ['Минимальная допустимая мощность БП', formatW(power.minimumW)],
      ['Рекомендуемая мощность БП', formatW(power.recommendedW)],
      ['Мощность выбранного БП', formatW(power.selectedW)]
    ];
    if (power.selectedW != null && power.peakLoadW) rows.push(['Запас мощности', `${power.selectedW - power.peakLoadW >= 0 ? '+' : ''}${Math.round(power.selectedW - power.peakLoadW)} Вт (${Math.round((power.selectedW / power.peakLoadW - 1) * 100)}%)`]);
    rows.forEach(([label, value]) => { grid.append(make('dt', '', label), make('dd', '', value)); }); powerSummary.append(grid);
    if (power.missing.length) powerSummary.append(make('p', 'builder-power-warning', `Расчёт неполон: ${power.missing.join(', ')}.`));
  }

  function renderStatus() {
    const count = state.selected.size; const result = compatibility.evaluateAssembly(state.selected); const messages = result.reasons;
    selectedCountNode.textContent = `${count}/${steps.length}`; readyNote.textContent = `Выбрано ${count} из ${steps.length}`; status.className = 'builder-status';
    if (result.state === 'bad') { status.classList.add('state-bad'); status.textContent = `Исправьте несовместимость: ${messages.map(item => item.message).slice(0, 3).join('; ')}.`; readyNote.textContent += ' • есть ошибка'; }
    else if (result.state === 'unknown') { status.classList.add('state-unknown'); status.textContent = `Совместимость не подтверждена: ${messages.map(item => item.message).slice(0, 2).join('; ')}.`; readyNote.textContent += ' • нужна проверка'; }
    else if (result.state === 'limited') { status.classList.add('state-limited'); status.textContent = `Сборка возможна с ограничениями: ${messages.map(item => item.message).slice(0, 2).join('; ')}.`; readyNote.textContent += ' • есть ограничения'; }
    else if (count === 0) status.textContent = 'Начните с процессора. Проверка будет пересчитываться после каждого изменения.';
    else if (count === steps.length) status.textContent = 'Все категории выбраны. Совместимость подтверждена.';
    else { const next = steps.find(step => !state.selected.has(step.key)); status.textContent = `Следующий шаг: ${next?.title || 'проверка сборки'}.`; }
    resetButton.disabled = count === 0; finishButton.disabled = count < steps.length || result.state === 'bad' || result.state === 'unknown';
    finishButton.textContent = result.state === 'limited' ? 'Завершить с ограничениями' : 'Завершить проверку';
    renderPower(result);
  }

  function render() { renderRows(); renderStatus(); if (!modal.hidden) renderChooser(); }

  function closeChooser() {
    if (modal.hidden) return; modal.hidden = true; modal.setAttribute('aria-hidden', 'true'); document.body.classList.remove('builder-modal-open');
    const target = lastFocus; lastFocus = null; if (target && typeof target.focus === 'function') target.focus();
  }

  function selectorCard(product, step) {
    const check = resultOf(product, step.key); const selected = state.selected.get(step.key)?.id === product.id;
    const stock = liveDetails(product);
    const canSelect = stock.inStock === true;
    const card = make('article', 'builder-selector-card'); card.classList.add(`state-${check.state}`); card.classList.toggle('is-selected', selected); card.classList.toggle('is-disabled', check.state === 'bad');
    card.append(productMedia(product, 'builder-selector-media', step));
    const content = make('div', 'builder-selector-content');
    content.append(make('span', 'builder-selector-brand', product.brand || step.title), make('strong', 'builder-selector-name', product.name), statePill(check));
    const factsNode = make('div', 'builder-selector-facts'); factChips(product).forEach(value => factsNode.append(make('span', '', value))); if (factsNode.childElementCount) content.append(factsNode);
    content.append(liveInfo(product));
    const button = make('button', 'builder-selector-button', selected ? 'Выбрано' : !canSelect ? 'Нет в наличии' : check.state === 'bad' ? 'Недоступно' : 'Добавить'); button.type = 'button'; button.disabled = check.state === 'bad' || !canSelect;
    button.setAttribute('aria-label', `${selected ? 'Выбрано' : !canSelect ? 'Нет в наличии' : check.state === 'bad' ? 'Недоступно' : 'Добавить'}: ${product.name}`);
    button.addEventListener('click', () => { state.selected.set(step.key, product); state.completed = false; closeChooser(); render(); }); content.append(button); card.append(content);
    const footer = make('div', 'builder-selector-footer'); check.reasons.slice(0, 3).forEach(reason => footer.append(make('span', `builder-selector-reason state-${reason.state}`, reason.message)));
    const link = make('a', 'builder-selector-link', 'Открыть карточку →'); link.href = `product.html?id=${encodeURIComponent(product.id)}`; footer.append(link); card.append(footer); return card;
  }

  function renderChooser() {
    const step = steps.find(item => item.key === state.active); if (!step) return;
    const all = state.data.get(step.key) || []; const query = String(state.search.get(step.key) || '').trim().toLocaleLowerCase();
    const filtered = all.filter(product => {
      const check = resultOf(product, step.key); const text = `${product.name} ${product.brand || ''} ${facts(product).map(item => item.value).join(' ')}`.toLocaleLowerCase();
      const visibleByState = !state.onlyCompatible || check.state === 'ok' || check.state === 'limited';
      return liveDetails(product).inStock === true && visibleByState && (!query || text.includes(query));
    });
    modalTitle.textContent = step.title; modalNote.textContent = `${step.note}. Красное состояние блокирует добавление, серое требует ручной проверки.`; modalCount.textContent = `${filtered.length} из ${all.length} вариантов`;
    modalGrid.replaceChildren(); filtered.forEach(product => modalGrid.append(selectorCard(product, step)));
    if (!filtered.length) modalGrid.append(make('div', 'builder-empty', all.length ? state.onlyCompatible ? 'Нет подтверждённых совместимых вариантов. Снимите фильтр для просмотра ограничений и неизвестных данных.' : 'По вашему запросу ничего не найдено.' : 'В этой категории пока нет товаров.'));
  }

  function openChooser(key, focusTarget) {
    state.active = key; lastFocus = focusTarget || document.activeElement; modal.hidden = false; modal.setAttribute('aria-hidden', 'false'); document.body.classList.add('builder-modal-open');
    modalSearch.value = state.search.get(key) || ''; onlyCompatible.checked = state.onlyCompatible; renderChooser(); requestAnimationFrame(() => modalSearch.focus());
  }

  function copyBuild() {
    const result = compatibility.evaluateAssembly(state.selected); const lines = ['Сборка АКС'];
    steps.forEach(step => { const product = state.selected.get(step.key); if (product) lines.push(`${step.title}: ${product.name}`); });
    lines.push(`Состояние: ${compatibility.stateName(result.state)}`); if (result.power.peakLoadW) lines.push(`Расчётная нагрузка: ${Math.round(result.power.peakLoadW)} Вт; рекомендуется БП ${result.power.recommendedW || 'уточняется'} Вт`);
    if (!navigator.clipboard?.writeText) { copyButton.textContent = 'Скопируйте вручную'; return; }
    navigator.clipboard.writeText(lines.join('\n')).then(() => { const previous = copyButton.textContent; copyButton.textContent = 'Скопировано'; setTimeout(() => { copyButton.textContent = previous; }, 1400); }).catch(() => { copyButton.textContent = 'Не удалось скопировать'; });
  }

  function trapFocus(event) {
    if (modal.hidden || event.key !== 'Tab') return; const focusable = [...modal.querySelectorAll('button:not([disabled]),input:not([disabled]),a[href]')].filter(node => node.offsetParent !== null); if (!focusable.length) return;
    const first = focusable[0]; const last = focusable[focusable.length - 1]; if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); } else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }

  resetButton.addEventListener('click', () => { state.selected.clear(); state.search.clear(); state.completed = false; render(); });
  copyButton.addEventListener('click', copyBuild);
  finishButton.addEventListener('click', () => { const result = compatibility.evaluateAssembly(state.selected); if (finishButton.disabled) { status.textContent = result.state === 'bad' ? 'Нельзя завершить сборку: есть подтверждённая несовместимость.' : 'Нельзя завершить сборку: сначала подтвердите неизвестные характеристики.'; return; } state.completed = true; status.className = `builder-status state-${result.state}`; status.textContent = result.state === 'limited' ? 'Проверка завершена с отмеченными ограничениями. Перед заказом нужна консультация специалиста АКС.' : 'Проверка завершена: выбранная конфигурация совместима.'; });
  modalBack.addEventListener('click', closeChooser); modalClose.addEventListener('click', closeChooser);
  modal.addEventListener('click', event => { if (event.target === modal || event.target.matches('[data-builder-close]')) closeChooser(); });
  modalSearch.addEventListener('input', event => { state.search.set(state.active, event.target.value); renderChooser(); });
  onlyCompatible.addEventListener('change', event => { state.onlyCompatible = event.target.checked; renderChooser(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && !modal.hidden) closeChooser(); trapFocus(event); });
  render();

  const liveCatalogReady = window.AKSCatalogData?.ready || Promise.resolve();
  Promise.all([
    fetch('products.json').then(response => { if (!response.ok) throw new Error('products'); return response.json(); }),
    Promise.resolve(liveCatalogReady).catch(() => null)
  ]).then(([products]) => {
    steps.forEach(step => state.data.set(step.key, products.filter(product => product.category === step.key)));
    render();
  }).catch(() => { root.replaceChildren(make('div', 'builder-empty', 'Не удалось загрузить каталог. Обновите страницу.')); status.className = 'builder-status state-bad'; status.textContent = 'Каталог временно недоступен.'; });
})();
