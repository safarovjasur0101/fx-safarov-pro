/* FX SAFAROV PRO V15 — layout-only compatibility patch for existing V14. */
(() => {
  'use strict';
  if (window.__fxV15) return;
  window.__fxV15 = true;
  const style = document.createElement('style');
  style.textContent = `
  .fx15-hide{display:none!important}
  .fx15-controls{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:8px 0;}
  .fx15-controls button,.fx15-controls select{background:#1e293e;color:#9abaff;border:1px solid #3a4b67;border-radius:9px;padding:8px 11px;font:inherit;cursor:pointer;}
  .fx15-controls label{display:flex;align-items:center;gap:6px;color:inherit;font-size:13px;}
  .fx15-controls input{max-width:145px;accent-color:#739fff;}
  .fx15-grid{display:grid!important;grid-template-columns:minmax(0,var(--fx15-left,1fr)) minmax(0,var(--fx15-right,1fr))!important;gap:10px!important;align-items:stretch!important;width:100%!important;max-width:none!important;}
  .fx15-pane{min-width:0!important;min-height:0!important;width:100%!important;max-width:none!important;box-sizing:border-box;}
  .fx15-host{height:var(--fx15-chart-height,560px)!important;min-height:var(--fx15-chart-height,560px)!important;width:100%!important;max-width:none!important;box-sizing:border-box;}
  .fx15-host .tradingview-widget-container__widget{height:calc(100% - 30px)!important;min-height:0!important;width:100%!important;}
  .fx15-host iframe{height:100%!important;width:100%!important;min-height:0!important;max-height:none!important;display:block;}
  iframe.fx15-host{height:var(--fx15-chart-height,560px)!important;}
  .fx15-calendar{--fx15-chart-height:clamp(640px,82dvh,1100px);}
  .fx15-overlay{position:fixed!important;inset:0!important;z-index:2147483000!important;background:var(--bg,#131827);padding:10px!important;overflow:auto!important;box-sizing:border-box!important;width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;}
  .fx15-overlay.fx15-pane{--fx15-chart-height:max(280px,calc(100dvh - 145px))!important;}
  .fx15-overlay.fx15-calendar{--fx15-chart-height:max(400px,calc(100dvh - 65px))!important;}
  body.fx15-open{overflow:hidden!important;}
  .fx15-exit{position:fixed;right:14px;top:14px;z-index:2147483001;background:#1e293e;color:#fff;border:1px solid #6f91c9;border-radius:9px;padding:10px 14px;font:inherit;cursor:pointer;}
  .fx15-exit[hidden]{display:none!important;}
  body.fx15-multi #main,body.fx15-multi main,body.fx15-multi #detail,body.fx15-multi #content{max-width:none!important;width:100%!important;box-sizing:border-box;}
  @media(max-width:680px){.fx15-grid{grid-template-columns:minmax(0,1fr)!important}.fx15-ratio{display:none!important;}}
  `;
  document.head.append(style);
  const lang = () => document.documentElement.lang === 'en';
  const tr = (uz,en) => lang()?en:uz;
  const normalize = x => String(x||'').toLowerCase().replace(/[‘’ʻʼ`]/g,"'").replace(/\s+/g,' ').trim();
  const world = x => /^(jahon bozor(?:lari|i)?|bozor ko'rinishi|world markets|market overview|global markets)(?:\s*[—–:.-].*)?$/.test(normalize(x));
  const button = (p,label,fn) => {const b=document.createElement('button');b.type='button';b.textContent=label;b.addEventListener('click',fn);p.append(b);return b;};
  const bar = () => {const n=document.createElement('div');n.className='fx15-controls';return n;};
  let active = null, exitButton = null;
  function restore(){if(active){active.classList.remove('fx15-overlay');active=null;}if(exitButton)exitButton.hidden=true;document.body.classList.remove('fx15-open');}
  function focus(el){if(active===el){restore();return;}restore();active=el;el.classList.add('fx15-overlay');document.body.classList.add('fx15-open');if(!exitButton){exitButton=button(document.body,tr('✕ Qaytish','✕ Restore'),restore);exitButton.className='fx15-exit';}exitButton.hidden=false;try{window.Telegram?.WebApp?.expand();}catch{}}
  document.addEventListener('keydown',e=>{if(e.key==='Escape')restore();});
  function removeWorld(){
    document.querySelectorAll('#tiles button,#tiles a,#tiles .tile,#home button,#nav button').forEach(n=>{
      const label=n.querySelector('strong,h3,h4,.title,.tile-title,span')?.textContent||n.textContent;
      if(world(label)||world(n.getAttribute('aria-label')))n.classList.add('fx15-hide');
    });
  }
  const first = el => [...el.children];
  function common(nodes){let a=nodes[0]?.parentElement;while(a&&!nodes.every(n=>a.contains(n)))a=a.parentElement;return a;}
  function childOf(el,p){while(el.parentElement&&el.parentElement!==p)el=el.parentElement;return el;}
  function select(p,options,fn){const s=document.createElement('select');for(const [v,t] of options){const o=document.createElement('option');o.value=v;o.textContent=t;s.append(o);}s.addEventListener('change',()=>fn(s.value));p.append(s);return s;}
  function markHost(n){n.classList.add('fx15-host');}
  function hosts(content){
    const list=[...content.querySelectorAll('.tradingview-widget-container')];
    const result=list.map(n=>({n,info:[n.className,n.textContent,[...n.querySelectorAll('script,iframe')].map(x=>[x.src,x.title].join(' ')).join(' ')].join(' ')}));
    for(const f of content.querySelectorAll('iframe'))if(!list.some(n=>n.contains(f)))result.push({n:f,info:[f.src,f.title,f.parentElement?.textContent].join(' ')});
    return result;
  }
  function chartLayout(list){
    if(list.length<2)return;
    const grid=common(list);if(!grid||grid===document.body)return;
    const panes=list.map(n=>childOf(n,grid));if(new Set(panes).size!==list.length)return;
    // Existing selection controls and chart providers are not replaced.
    grid.classList.add('fx15-grid');document.body.classList.add('fx15-multi');
    panes.forEach((pane,i)=>{
      pane.classList.add('fx15-pane');markHost(list[i]);
      if(!pane.querySelector(':scope > .fx15-pane-controls')){
        const c=bar();c.classList.add('fx15-pane-controls');
        button(c,tr('⛶ Kattalashtirish / qaytish','⛶ Expand / restore'),()=>focus(pane));
        pane.prepend(c);
      }
    });
    if(!grid.previousElementSibling?.classList.contains('fx15-grid-controls')){
      const controls=bar();controls.classList.add('fx15-grid-controls');
      const l=document.createElement('label');l.className='fx15-ratio';l.textContent=tr('Kenglik','Width');
      const width=document.createElement('input');width.type='range';width.min='25';width.max='75';width.value='50';width.setAttribute('aria-label',tr('Grafiklar kengligi','Chart widths'));l.append(width);controls.append(l);
      const setRatio=v=>{grid.style.setProperty('--fx15-left',`${v}fr`);grid.style.setProperty('--fx15-right',`${100-v}fr`);width.value=v;};
      width.addEventListener('input',()=>setRatio(+width.value));
      for(const v of [50,70,30])button(controls,`${v}/${100-v}`,()=>setRatio(v));
      const h=document.createElement('label');h.textContent=tr('Balandlik','Height');controls.append(h);
      const mode=select(h,[['auto',tr('Avtomatik','Auto')],['420','420 px'],['650','650 px'],['850','850 px'],['1100','1100 px']],v=>{grid.dataset.fx15Height=v;sizeGrid(grid,list.length);});
      button(controls,'⛶ '+tr('To‘liq ekran','Full screen'),()=>focus(grid));
      grid.before(controls);grid.dataset.fx15Height=mode.value;
    }
    sizeGrid(grid,list.length);
  }
  function sizeGrid(grid,count){const full=grid.dataset.fx15Height||'auto';const rows=innerWidth<=680?1:Math.ceil(count/2);const height=full==='auto'?Math.max(360,Math.floor((innerHeight-120)/rows)-75):+full;const value=height+'px';if(grid.style.getPropertyValue('--fx15-chart-height')!==value)grid.style.setProperty('--fx15-chart-height',value);}
  function calendar(content,items){
    const n=items.find(x=>/economic.calendar|economic-calendar|economic calendar|iqtisodiy kalendar/i.test(x.info))?.n||items[0]?.n;
    if(!n)return;
    markHost(n);n.classList.add('fx15-calendar');
    if(n.tagName==='IFRAME')return; // direct iframe remains enlarged, no unsafe DOM relocation
    if(!n.previousElementSibling?.classList.contains('fx15-calendar-controls')){
      const c=bar();c.classList.add('fx15-calendar-controls');
      const l=document.createElement('label');l.textContent=tr('Yangiliklar oynasi','News window');c.append(l);
      select(l,[['auto',tr('Katta','Large')],['850','850 px'],['1100','1100 px'],['1400','1400 px']],v=>{if(v==='auto')n.style.removeProperty('--fx15-chart-height');else n.style.setProperty('--fx15-chart-height',v+'px');});
      button(c,'⛶ '+tr('Kattalashtirish','Expand'),()=>focus(n.parentElement));
      n.before(c);
    }
  }
  function apply(){
    if(active&&!active.isConnected)restore();removeWorld();
    const p=document.querySelector('#content');if(!p)return;
    const title=normalize(document.querySelector('#section-title')?.textContent);
    const items=hosts(p);
    const isCalendar=/calendar|kalendar|taqvim/.test(title)||!![...p.querySelectorAll('h2,h3,h4')].find(n=>/economic calendar/i.test(n.textContent));
    const charts=items.filter(x=>/advanced.chart|advanced-chart|chart-host|chart — tradingview|chart - tradingview|xauusd|symbol=/.test(x.info.toLowerCase())).map(x=>x.n);
    const multi=/multi.chart|multi chart|multi grafik|ko'p grafik|bir nechta grafik|ko'p oynali/.test(title)||charts.length>=2;
    if(!multi)document.body.classList.remove('fx15-multi');
    if(isCalendar)calendar(p,items);
    else if(multi)chartLayout(charts.length>=2?charts:items.map(x=>x.n));
  }
  let scheduled=false;const schedule=()=>{if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;apply();});};
  function start(){new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true,characterData:true});window.addEventListener('resize',schedule);try{window.Telegram?.WebApp?.onEvent('viewportChanged',schedule);}catch{}schedule();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
