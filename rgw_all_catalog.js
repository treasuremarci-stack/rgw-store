(() => {
  "use strict";
  const grid=document.getElementById("productsGrid"), category=document.getElementById("allCategory"), brand=document.getElementById("allBrand");
  const sort=document.getElementById("sortSelect"), panel=document.getElementById("filtersPanel"), empty=document.getElementById("emptyState");
  let cards=[];
  const escape=value=>String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function apply(){
    let count=0;
    cards.forEach(card=>{
      const show=(!category.value||card.dataset.category===category.value)&&(!brand.value||card.dataset.brand===brand.value)&&window.AKSPriceFilter.matches(card);
      card.hidden=!show;card.style.display=show?"":"none";if(show)count++;
    });
    document.getElementById("resultCount").textContent=count;
    document.getElementById("toolbarCount").textContent=count;
    empty.hidden=count!==0;
  }
  function sortCards(){
    const mode=sort.value;
    [...cards].sort((a,b)=>{
      if(mode==="name")return a.dataset.name.localeCompare(b.dataset.name,"ru");
      if(mode.startsWith("price-")){
        const av=window.AKSCatalogData.get(a.dataset.productId).priceTjs, bv=window.AKSCatalogData.get(b.dataset.productId).priceTjs;
        if(av===null)return bv===null?0:1;if(bv===null)return -1;
        return mode==="price-asc"?av-bv:bv-av;
      }
      return 0;
    }).forEach(card=>grid.appendChild(card));
  }
  function reset(){
    const changedCategory=Boolean(category.value);
    category.value=brand.value="";
    if(changedCategory)window.AKSPriceFilter.refresh();
    apply();
  }
  function options(select,values){
    [...new Set(values.filter(Boolean))].sort((a,b)=>a.localeCompare(b,"ru")).forEach(value=>{
      const opt=document.createElement("option");opt.value=opt.textContent=value;select.appendChild(opt);
    });
  }
  const accessoryCategories=new Set(["Клавиатуры","Мыши","Наушники","Колонки","Веб-камеры","Флешки","Карты памяти","Внешние HDD/SSD","USB-хабы","Переходники","Сумки и рюкзаки","Кабели","Прочие аксессуары"]);
  function render(){
    const products=window.AKSCatalogData.products;
    options(category,products.map(p=>p.category));options(brand,products.map(p=>p.brand));
    const fragment=document.createDocumentFragment();
    for(const p of products){
      const card=document.createElement("article");card.className="product-card";
      Object.assign(card.dataset,{productId:p.id,category:p.category||"",brand:p.brand||"",name:p.name||"",price:""});
      const href="product.html?id="+encodeURIComponent(p.id);
      const cardFacts=accessoryCategories.has(p.category)&&p.verifiedSpecs?.length ? p.verifiedSpecs : (p.catalogFacts||[]);
      const facts=cardFacts.slice(0,3).map(f=>{
        const unit=typeof f.value==="number" && f.label?.match(/, ([^,]+)$/);
        return `<span class="spec">${escape(f.value+(unit ? " "+unit[1] : ""))}</span>`;
      }).join("");
      card.innerHTML=`<div class="product-image"><a class="product-page-link" href="${href}"><span class="product-badge">${escape(p.category)}</span><img src="${escape(p.image||"")}" alt="${escape(p.name)}" loading="lazy" decoding="async"></a></div>
        <div class="product-body"><h3 class="product-title"><a class="product-title-link" href="${href}">${escape(p.name)}</a></h3><div class="product-id">SKU: ${escape(p.sku||p.code_1c||"")}</div><div class="specs">${facts}</div>
        <div class="product-foot"><div><div class="product-price" hidden></div><div class="product-stock"></div></div><a class="btn btn-dark product-action" href="${href}">Подробнее</a></div></div>`;
      fragment.appendChild(card);cards.push(card);
    }
    grid.appendChild(fragment);
    window.AKSCatalogData.applyToCards(grid);
    window.AKSPriceFilter.refresh();apply();
  }
  category.addEventListener("change",()=>{window.AKSPriceFilter.clear(true);window.AKSPriceFilter.refresh();apply()});
  brand.addEventListener("change",apply);sort.addEventListener("change",()=>{sortCards();apply()});
  document.addEventListener("aks:price-filter-change",apply);
  document.getElementById("clearFilters").addEventListener("click",reset);
  document.getElementById("emptyReset").addEventListener("click",reset);
  document.querySelectorAll(".filter-toggle").forEach(b=>b.addEventListener("click",()=>b.parentElement.classList.toggle("collapsed")));
  document.getElementById("mobileFilterButton").addEventListener("click",()=>panel.classList.toggle("open"));
  document.getElementById("showFilteredProducts").addEventListener("click",()=>panel.classList.remove("open"));
  document.addEventListener("aks:catalog-data-ready",render,{once:true});
})();
