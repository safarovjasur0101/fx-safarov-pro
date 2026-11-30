'use strict';
const $ = id => document.getElementById(id);
const config = window.FS_CONFIG || {};
const words = {home:'Asosiy panel',back:'Orqaga',notice:'Ma’lumotlar ta’lim uchun. Ilova savdo bitimlarini ochmaydi.',tiles:['XAUUSD grafigi','Bozor tahlili','Bozor sessiyalari','YouTube darslari','Sozlamalar'],sub:['Oltin narxi · TradingView','Muallifning o‘quv izohlari','Jahon bozor markazlari','Video darslar','Ilova ko‘rinishi']};
let current=null, timer=null;
try{if(localStorage.getItem('fs_theme')==='contrast')document.documentElement.dataset.theme='contrast';}catch{}
const t=()=>words;
function add(p,tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;p.append(n);return n;}
function card(p,title,body){const n=add(p,'article',undefined,'item');add(n,'h3',title);if(body!==undefined)add(n,'p',body);return n;}
function button(p,text,fn,cls='action'){const b=add(p,'button',text,cls);b.type='button';b.addEventListener('click',fn);return b;}
function stop(){if(timer!==null){clearInterval(timer);timer=null;}}
function render(){document.querySelectorAll('[data-i]').forEach(n=>n.textContent=t()[n.dataset.i]);$('tiles').replaceChildren();const icons=['📊','📈','🌐','▶️','⚙️'];t().tiles.forEach((name,i)=>{const b=button($('tiles'),'',()=>i===3?openYouTube():open(i),'tile'+(i===0?' feature':''));add(b,'span',icons[i],'emoji');add(b,'strong',name);add(b,'small',t().sub[i]);});}
function home(){stop();current=null;document.body.classList.remove('chart-page');$('content').replaceChildren();$('home').hidden=false;$('detail').hidden=true;window.Telegram?.WebApp?.BackButton?.hide();window.scrollTo(0,0);}
function open(i){stop();current=i;document.body.classList.toggle('chart-page',i===0);$('home').hidden=true;$('detail').hidden=false;$('section-title').textContent=t().tiles[i];const p=$('content');p.replaceChildren();sections[i](p);window.Telegram?.WebApp?.BackButton?.show();window.scrollTo(0,0);}
function chart(p){
 const label=add(p,'div',undefined,'chart-label');add(label,'strong','XAUUSD');add(label,'span','Oltin / AQSh dollari · kunlik','muted');
 const host=add(p,'div',undefined,'tradingview-widget-container chart-host');
 add(host,'div',undefined,'tradingview-widget-container__widget');
 const credit=add(host,'div',undefined,'tradingview-widget-copyright');
 const creditLink=add(credit,'a','TradingView');creditLink.href='https://www.tradingview.com/';creditLink.target='_blank';creditLink.rel='noopener noreferrer';
 const script=document.createElement('script');script.type='text/javascript';script.src='https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js';script.async=true;
 script.textContent=JSON.stringify({allow_symbol_change:false,calendar:false,details:false,hide_side_toolbar:true,hide_top_toolbar:true,hide_legend:false,hide_volume:true,hotlist:false,interval:'D',locale:'en',save_image:false,style:'1',symbol:'OANDA:XAUUSD',theme:'dark',timezone:'Asia/Tashkent',backgroundColor:'#111722',gridColor:'rgba(255,255,255,0.06)',watchlist:[],withdateranges:false,compareSymbols:[],studies:[],autosize:true});
 script.onerror=()=>{if(host.isConnected)add(host,'p','Grafik yuklanmadi. Internet aloqasini tekshirib, bo‘limni qayta oching.','muted');};host.append(script);
 add(p,'small','TradingView tashqi vidjeti ichidagi ayrim yozuvlar inglizcha bo‘lishi mumkin.');
 add(p,'small','Bu faqat kuzatuv grafigi, buyurtma yoki brokerga ulanish yo‘q.');
}
function analysis(p){const entries=Array.isArray(config.analyses)?config.analyses:[];if(!entries.length){card(p,'Hozircha tahlillar yo‘q','Muallifning bozor haqidagi o‘quv izohlari shu yerda chiqadi.');return;}entries.forEach(x=>{if(!x||typeof x.title!=='string'||typeof x.text!=='string')return;const c=card(p,x.title,x.text);if(x.date)add(c,'small',String(x.date));});}
function inWindow(minute,start,end){return start<end?minute>=start&&minute<end:minute>=start||minute<end;}
function sessions(p){
 const head=add(p,'div',undefined,'session-head');add(head,'small','Toshkent vaqti · UTC+5');const clock=add(head,'div','—','clock');
 const zones=[['🇬🇧 London','12:00','21:00',720,1260],['🇺🇸 Nyu-York','17:00','02:00',1020,120],['🇦🇺 Sidney','02:00','11:00',120,660],['🇯🇵 Tokio','04:00','13:00',240,780]];
 const rows=zones.map(([name,from,to,start,end])=>{const n=add(p,'article',undefined,'session-card');const left=add(n,'div');add(left,'h3',name);add(left,'p',`${from} – ${to}`,'session-time');const status=add(n,'span','—','session-status');return {n,status,start,end};});
 const fmt=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Tashkent',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
 function tick(){const parts=fmt.formatToParts(new Date());const get=k=>Number(parts.find(x=>x.type===k).value);const h=get('hour'),m=get('minute');clock.textContent=[h,m,get('second')].map(x=>String(x).padStart(2,'0')).join(':');const minute=h*60+m;rows.forEach(({n,status,start,end})=>{const on=inWindow(minute,start,end);n.classList.toggle('active-session',on);status.textContent=on?'✓ Vaqti keldi':'○ Hozir emas';});}
 tick();timer=setInterval(tick,1000);add(p,'p','Belgilar siz kiritgan doimiy vaqt jadvaliga asoslanadi. Dam olish kunlari, bayramlar va yozgi vaqt o‘zgarishlarini hisobga olmaydi; bozorning haqiqiy ochiqligini bildirmaydi.','muted session-note');
}
function openYouTube(){
 let url;try{const u=new URL(config.youtubeUrl);if(u.protocol==='https:'&&['youtube.com','www.youtube.com','m.youtube.com','youtu.be'].includes(u.hostname)&&!u.username&&!u.password)url=u.href;}catch{}
 if(!url){open(3);return;}
 if(window.Telegram?.WebApp?.initData&&window.Telegram.WebApp.openLink){try{window.Telegram.WebApp.openLink(url);return;}catch{}}
 window.open(url,'_blank','noopener,noreferrer');
}
function lessons(p){const c=card(p,'FX SAFAROV · YouTube','Video darslar va bozor haqida ta’limiy materiallar.');button(c,'YouTube kanalini ochish',openYouTube,'action youtube');}
function settings(p){card(p,'Til','O‘zbekcha');const theme=card(p,'Ko‘rinish');button(theme,'Qora-oltin',()=>setTheme('default'),'action secondary');button(theme,'Yuqori kontrast',()=>setTheme('contrast'),'action secondary');add(p,'small','FX SAFAROV PRO · 5.0');}
function setTheme(v){document.documentElement.dataset.theme=v;try{localStorage.setItem('fs_theme',v);}catch{}}
const sections=[chart,analysis,sessions,lessons,settings];
$('back').addEventListener('click',home);render();try{const tg=window.Telegram?.WebApp;tg?.ready();tg?.expand();tg?.BackButton?.onClick(home);}catch{}
