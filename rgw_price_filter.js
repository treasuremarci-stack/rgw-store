(() => {
  "use strict";
  const host = document.querySelector("[data-aks-price-filter]");
  if (!host) return;
  const grid = document.getElementById("productsGrid");
  const state = { min: null, max: null, low: null, high: null, ready: false };
  host.className = "aks-price-filter";
  host.innerHTML = `<button type="button" class="aks-price-toggle" aria-expanded="true" aria-controls="aksPriceBody"><span>Цена</span><span aria-hidden="true">⌄</span></button>
    <div class="aks-price-body" id="aksPriceBody">
      <div class="aks-price-fields"><label>От, сомони<input type="number" min="0" step="0.01" data-price-low aria-label="Цена от, сомони"></label><label>До, сомони<input type="number" min="0" step="0.01" data-price-high aria-label="Цена до, сомони"></label></div>
      <div class="aks-price-track"><div class="aks-price-rail"></div><div class="aks-price-fill"></div><input type="range" step="0.01" data-range-low aria-label="Минимальная цена"><input type="range" step="0.01" data-range-high aria-label="Максимальная цена"></div>
      <button type="button" class="aks-price-reset" hidden>Сбросить цену</button><div class="aks-price-message" role="status">Загрузка цен…</div>
    </div>`;
  const q = selector => host.querySelector(selector);
  const toggle=q(".aks-price-toggle"), body=q(".aks-price-body"), low=q("[data-price-low]"), high=q("[data-price-high]");
  const left=q("[data-range-low]"), right=q("[data-range-high]"), fill=q(".aks-price-fill"), reset=q(".aks-price-reset"), message=q(".aks-price-message");
  const fields=[low,high,left,right];
  const active=()=>state.ready && state.min !== null && (state.low > state.min || state.high < state.max);
  const price=card=>{const d=window.AKSCatalogData?.get(card.dataset.productId);return d?.inStock && d.hasPrice && Number.isFinite(d.priceTjs) && d.priceTjs>0 ? d.priceTjs : null};
  function matches(card){if(!active())return true;const value=price(card);return value!==null && value>=state.low && value<=state.high}
  function notify(){document.dispatchEvent(new CustomEvent("aks:price-filter-change"))}
  function paint(preserveInput=false){
    const available=state.min!==null;
    fields.forEach(el=>{el.disabled=!available;if(available){el.min=state.min;el.max=state.max}});
    q(".aks-price-track").hidden=!available || state.min===state.max;
    q(".aks-price-fields").hidden=!available;
    message.hidden=available;
    message.textContent=state.ready?"Нет доступных цен в этой категории.":"Загрузка цен…";
    if(!available){reset.hidden=true;return}
    if(!preserveInput || document.activeElement!==low)low.value=state.low;
    if(!preserveInput || document.activeElement!==high)high.value=state.high;
    left.value=state.low;right.value=state.high;
    const span=state.max-state.min;
    const a=span?(state.low-state.min)/span*100:0, b=span?(state.high-state.min)/span*100:100;
    fill.style.left=a+"%";fill.style.right=(100-b)+"%";
    left.style.zIndex=a>90?"3":"2";right.style.zIndex=a>90?"2":"3";
    reset.hidden=!active();
  }
  function refresh(){
    const category=document.getElementById("allCategory")?.value;
    const cards=Array.from(grid?.querySelectorAll(".product-card")||[]).filter(card=>!category || card.dataset.category===category);
    const values=cards.map(price).filter(v=>v!==null);
    const wasActive=active(), oldLow=state.low, oldHigh=state.high, oldMin=state.min, oldMax=state.max;
    state.ready=true;
    state.min=values.length?Math.min(...values):null;state.max=values.length?Math.max(...values):null;
    if(state.min!==null){
      state.low=wasActive && oldLow!==oldMin ? Math.max(state.min,Math.min(oldLow,state.max)) : state.min;
      state.high=wasActive && oldHigh!==oldMax ? Math.max(state.low,Math.min(oldHigh,state.max)) : state.max;
    } else state.low=state.high=null;
    paint();notify();
  }
  function clear(silent=false){state.low=state.min;state.high=state.max;paint();if(!silent)notify()}
  function change(which,value,commit){
    if(state.min===null)return;
    if(value==="" || !Number.isFinite(Number(value))){if(commit)paint();return}
    const n=Math.round(Number(value)*100)/100;
    if(!commit && (n<state.min||n>state.max||(which==="low"?n>state.high:n<state.low)))return;
    if(which==="low")state.low=Math.max(state.min,Math.min(n,state.high));
    else state.high=Math.min(state.max,Math.max(n,state.low));
    paint(!commit);notify();
  }
  toggle.addEventListener("click",()=>{body.hidden=!body.hidden;toggle.setAttribute("aria-expanded",String(!body.hidden))});
  left.addEventListener("input",()=>change("low",left.value,true));
  right.addEventListener("input",()=>change("high",right.value,true));
  // Handle pointer and touch dragging on the shared track, including overlapping handles.
  const track=q(".aks-price-track");let drag=null;
  function position(event){
    const rect=track.getBoundingClientRect();
    const fraction=Math.max(0,Math.min(1,(event.clientX-rect.left)/rect.width));
    return Math.round((state.min+fraction*(state.max-state.min))*100)/100;
  }
  track.addEventListener("pointerdown",event=>{
    if(state.min===null || state.min===state.max || event.button!==0)return;
    event.preventDefault();
    const value=position(event), same=state.low===state.high;
    const which=same && Math.abs(value-state.low)<(state.max-state.min)*0.025 ? null :
      Math.abs(value-state.low)<Math.abs(value-state.high)?"low":"high";
    drag={id:event.pointerId,which,start:event.clientX};
    track.setPointerCapture(event.pointerId);
    if(which){(which==="low"?left:right).focus();change(which,value,true)}
  });
  track.addEventListener("pointermove",event=>{
    if(!drag || drag.id!==event.pointerId)return;
    if(!drag.which){
      if(Math.abs(event.clientX-drag.start)<2)return;
      drag.which=event.clientX<drag.start?"low":"high";
      (drag.which==="low"?left:right).focus();
    }
    change(drag.which,position(event),true);
  });
  for(const type of ["pointerup","pointercancel","lostpointercapture"])track.addEventListener(type,()=>{drag=null});
  for(const [el,which] of [[low,"low"],[high,"high"]]){
    el.addEventListener("input",()=>change(which,el.value,false));
    el.addEventListener("change",()=>change(which,el.value,true));
    el.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();el.blur()}});
  }
  reset.addEventListener("click",()=>clear());
  for(const id of ["clearFilters","emptyReset"])document.getElementById(id)?.addEventListener("click",()=>clear(true),true);
  document.addEventListener("aks:catalog-data-ready",refresh);
  window.AKSPriceFilter={matches,refresh,clear};
  paint();
  if(window.AKSCatalogData?.liveCount)refresh();
})();
