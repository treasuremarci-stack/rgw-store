(()=>{
  'use strict';

  const root=document.getElementById('siteSearch');
  if(!root)return;

  const input=document.getElementById('siteSearchInput');
  const clearButton=document.getElementById('siteSearchClear');
  const resultsBox=document.getElementById('siteSearchResults');
  const state={products:[],prices:new Map(),loaded:false,activeIndex:-1};

  const normalize=value=>String(value||'')
    .toLocaleLowerCase('ru-RU')
    .replace(/ё/g,'е')
    .replace(/["“”]/g,'')
    .replace(/\u00a0/g,' ')
    .replace(/[^a-zа-я0-9]+/gi,' ')
    .trim();
  const compact=value=>normalize(value).replace(/\s+/g,'');

  function parseCsv(text){
    const rows=[];
    let row=[],field='',quoted=false;
    for(let index=0;index<text.length;index+=1){
      const char=text[index];
      if(char==='"'){
        if(quoted&&text[index+1]==='"'){field+='"';index+=1;}
        else quoted=!quoted;
      }else if(char===';'&&!quoted){
        row.push(field);field='';
      }else if((char==='\n'||char==='\r')&&!quoted){
        if(char==='\r'&&text[index+1]==='\n')index+=1;
        row.push(field);field='';
        if(row.some(cell=>cell.trim()!==''))rows.push(row);
        row=[];
      }else field+=char;
    }
    if(field!==''||row.length){
      row.push(field);
      if(row.some(cell=>cell.trim()!==''))rows.push(row);
    }
    return rows;
  }

  function collectPrices(text){
    const prices=new Map();
    parseCsv(text).slice(1).forEach(row=>{
      const name=normalize(row[0]);
      const price=String(row[1]||'').trim();
      if(name&&price)prices.set(name,price);
    });
    return prices;
  }

  function formatSomoni(rawPrice){
    const raw=String(rawPrice||'').trim();
    const numeric=Number(raw.replace(/\s/g,'').replace(',','.'));
    if(!Number.isFinite(numeric))return raw+' сомони';
    return new Intl.NumberFormat('ru-RU',{maximumFractionDigits:2}).format(numeric)+' сомони';
  }

  function productPrice(product){
    const direct=product.price_tjs??product.priceTjs??product.price_somoni??product.priceSomoni;
    if(direct!==undefined&&direct!==null&&String(direct).trim()!=='')return formatSomoni(direct);
    const sourcePrice=state.prices.get(normalize(product.name));
    return sourcePrice?formatSomoni(sourcePrice):'';
  }

  function productImage(product){
    return product.image||(Array.isArray(product.images)?product.images.find(Boolean):'');
  }

  function hideResults(){
    resultsBox.hidden=true;
    input.setAttribute('aria-expanded','false');
    state.activeIndex=-1;
  }

  function showResults(){
    resultsBox.hidden=false;
    input.setAttribute('aria-expanded','true');
  }

  function makeResult(product,index){
    const link=document.createElement('a');
    link.className='site-search-result';
    link.href='product.html?id='+encodeURIComponent(product.id);
    link.setAttribute('role','option');
    link.dataset.resultIndex=String(index);
    link.setAttribute('aria-label',product.name);

    const media=document.createElement('span');
    media.className='site-search-result-media';
    const imagePath=productImage(product);
    if(imagePath){
      const image=document.createElement('img');
      image.src=imagePath;
      image.alt='';
      image.loading='lazy';
      image.decoding='async';
      image.addEventListener('error',()=>{
        media.replaceChildren(document.createTextNode(product.placeholder||'🛒'));
        media.classList.add('site-search-result-placeholder');
      },{once:true});
      media.append(image);
    }else{
      media.textContent=product.placeholder||'🛒';
      media.classList.add('site-search-result-placeholder');
    }

    const copy=document.createElement('span');
    copy.className='site-search-result-copy';
    const name=document.createElement('strong');
    name.className='site-search-result-name';
    name.textContent=product.name||product.id;
    const category=document.createElement('span');
    category.className='site-search-result-category';
    category.textContent=product.category||'Каталог АКС';
    copy.append(name,category);

    const price=document.createElement('span');
    price.className='site-search-result-price';
    const displayPrice=productPrice(product);
    if(displayPrice)price.textContent=displayPrice;
    else{
      price.textContent='Цена уточняется';
      price.classList.add('is-pending');
    }

    link.append(media,copy,price);
    return link;
  }

  function updateActiveResult(){
    const options=[...resultsBox.querySelectorAll('.site-search-result')];
    options.forEach((option,index)=>{
      const active=index===state.activeIndex;
      option.classList.toggle('is-active',active);
      option.setAttribute('aria-selected',String(active));
    });
    const active=options[state.activeIndex];
    if(active)active.scrollIntoView({block:'nearest'});
  }

  function render(){
    const query=normalize(input.value);
    const compactQuery=compact(input.value);
    clearButton.hidden=!input.value;
    if(!query){
      hideResults();
      resultsBox.replaceChildren();
      return;
    }
    if(!state.loaded){
      resultsBox.replaceChildren();
      const loading=document.createElement('div');
      loading.className='site-search-message';
      loading.textContent='Загрузка каталога…';
      resultsBox.append(loading);
      showResults();
      return;
    }

    const matches=state.products.filter(product=>{
      const productName=normalize(product.name);
      return productName.includes(query)||compact(product.name).includes(compactQuery);
    });
    resultsBox.replaceChildren();
    state.activeIndex=-1;
    if(!matches.length){
      const empty=document.createElement('div');
      empty.className='site-search-message';
      empty.textContent='Товары не найдены';
      resultsBox.append(empty);
    }else{
      const count=document.createElement('div');
      count.className='site-search-count';
      count.textContent='Найдено товаров: '+matches.length;
      resultsBox.append(count);
      matches.forEach((product,index)=>resultsBox.append(makeResult(product,index)));
    }
    showResults();
  }

  const loadCatalog=Promise.all([
    fetch('products.json').then(response=>{if(!response.ok)throw new Error('products.json');return response.json()}),
    fetch('price.csv').then(response=>{if(!response.ok)throw new Error('price.csv');return response.text()}).catch(()=>''),
  ]).then(([products,priceCsv])=>{
    state.products=Array.isArray(products)?products:[];
    state.prices=collectPrices(priceCsv);
    state.loaded=true;
    render();
  }).catch(error=>{
    console.warn('Не удалось загрузить каталог для поиска',error);
    state.loaded=true;
    state.products=[];
    render();
  });

  input.addEventListener('input',render);
  input.addEventListener('focus',()=>{if(input.value)render()});
  clearButton.addEventListener('click',()=>{
    input.value='';
    render();
    input.focus();
  });
  input.addEventListener('keydown',event=>{
    const options=[...resultsBox.querySelectorAll('.site-search-result')];
    if(event.key==='Escape'){
      hideResults();
      return;
    }
    if(!options.length)return;
    if(event.key==='ArrowDown'){
      event.preventDefault();
      state.activeIndex=(state.activeIndex+1)%options.length;
      updateActiveResult();
    }else if(event.key==='ArrowUp'){
      event.preventDefault();
      state.activeIndex=(state.activeIndex-1+options.length)%options.length;
      updateActiveResult();
    }else if(event.key==='Enter'&&state.activeIndex>=0){
      event.preventDefault();
      options[state.activeIndex].click();
    }
  });
  document.addEventListener('click',event=>{
    if(!root.contains(event.target))hideResults();
  });
  loadCatalog.catch(()=>{});
})();
