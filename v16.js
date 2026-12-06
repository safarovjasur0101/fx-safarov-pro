/* V16: read-only educational market workspace and screenshot notebook. */
(()=>{
'use strict';
const t=(uz,en,ru)=>L(uz,en,ru);
const make=(p,tag,text,cls)=>add(p,tag,text,cls);
const action=(p,text,fn)=>btn(p,text,fn,'action');

function calendar(p){
 const work=make(p,'div',undefined,'v16-calendar');const top=make(work,'div',undefined,'v16-top');make(top,'strong','Investing.com · Economic Calendar');
 action(top,t('⛶ Keng ekran','⛶ Full screen','⛶ Полный экран'),()=>{work.classList.toggle('v16-fixed');tgCall('expand');});
 const hint=make(work,'p',t('Toshkent (UTC+5) soati: ','Tashkent (UTC+5) clock: ','Ташкент (UTC+5): '),'muted');const clockLabel=make(hint,'strong',clock());timer=setInterval(()=>{clockLabel.textContent=clock();},1000);
 make(work,'p',t('Kalendar vaqt zonasi va filtrlarini vidjetning o‘zida tekshiring. Ma’lumotlar makroiqtisodiy ta’lim uchun.','Check the calendar timezone and filters in the widget. For macroeconomic education.','Проверьте часовой пояс и фильтры в виджете. Для обучения.'),'muted');
 const frame=make(work,'iframe',undefined,'v16-calendar-frame');frame.title='Investing.com Economic Calendar';frame.src='https://sslecal2.investing.com/';frame.referrerPolicy='strict-origin-when-cross-origin';
 const credit=make(work,'p',undefined,'muted');credit.append('Real Time Economic Calendar provided by ');const a=make(credit,'a','Investing.com');a.href='https://www.investing.com/economic-calendar';a.target='_blank';a.rel='noopener noreferrer';
 action(top,t('Qayta yuklash','Reload','Обновить'),()=>{frame.src='https://sslecal2.investing.com/';});
}
function notebook(p){
 const c=card(p,t('Saqlanadigan o‘quv chizmalari','Saved study drawings','Учебные рисунки'),t('Tarixiy grafik skrinshotini tanlang. Chiziq va zonalar rasmga bog‘lanadi, jonli narxlarga emas.','Choose a historical chart screenshot. Marks attach to the image, not live prices.','Выберите снимок исторического графика. Отметки привязаны к изображению, не к текущим ценам.'));
 const bar=make(c,'div',undefined,'v16-top');const sym=select14(bar,symbols14,initialChartSymbol);const tf=select14(bar,intervals14,'15');const file=make(c,'input',undefined,'field13');file.type='file';file.accept='image/png,image/jpeg,image/webp';
 const controls=make(c,'div',undefined,'v16-top');const tool=select14(controls,[['line',t('Chiziq','Line','Линия')],['rect',t('Zona','Zone','Зона')]],'line');const color=make(controls,'input');color.type='color';color.value='#1761df';color.setAttribute('aria-label','Color');const status=make(c,'p','','muted');status.setAttribute('role','status');
 const canvas=make(c,'canvas',undefined,'v16-canvas');canvas.width=1200;canvas.height=675;const ctx=canvas.getContext('2d');const notes=make(c,'textarea');notes.placeholder=t('O‘quv izohi…','Study note…','Учебная заметка…');notes.maxLength=10000;
 let data={img:'',marks:[],notes:'',h:675},img=null,start=null,draft=null,generation=0;
 const key=()=>`fs_v16_sketch_${sym.value}_${tf.value}`;
 function persist(){data.notes=notes.value;status.textContent=writeLocal(key(),data)?t('✓ Shu qurilmada saqlandi','✓ Saved on this device','✓ Сохранено на устройстве'):t('Xotira to‘la yoki yopiq. Rasmni PNG qilib saqlang.','Storage full or unavailable. Export PNG.','Хранилище недоступно. Экспортируйте PNG.');}
 function paint(){ctx.fillStyle='#f5f9ff';ctx.fillRect(0,0,canvas.width,canvas.height);if(img)ctx.drawImage(img,0,0,canvas.width,canvas.height);else{ctx.fillStyle='#60748e';ctx.font='28px sans-serif';ctx.textAlign='center';ctx.fillText(t('Tarixiy grafik rasmini yuklang','Import a historical chart image','Загрузите снимок исторического графика'),600,canvas.height/2);}for(const m of [...data.marks,...(draft?[draft]:[])]){ctx.strokeStyle=m.color;ctx.lineWidth=3;ctx.beginPath();const x=m.a.x*canvas.width,y=m.a.y*canvas.height,w=(m.b.x-m.a.x)*canvas.width,h=(m.b.y-m.a.y)*canvas.height;if(m.tool==='rect'){ctx.strokeRect(x,y,w,h);}else{ctx.moveTo(x,y);ctx.lineTo(x+w,y+h);ctx.stroke();}}}
 function load(){generation++;const gen=generation;data=readLocal(key(),null)||{img:'',marks:[],notes:'',h:675};if(!Array.isArray(data.marks))data.marks=[];canvas.height=Math.max(160,Math.min(1800,Number(data.h)||675));notes.value=data.notes||'';img=null;draft=start=null;file.value='';status.textContent=t('Mahalliy daftar','Local notebook','Локальный блокнот');paint();if(data.img){const n=new Image();n.onload=()=>{if(gen===generation){img=n;paint();}};n.src=data.img;}}
 file.onchange=()=>{const f=file.files?.[0];if(!f)return;if(!['image/png','image/jpeg','image/webp'].includes(f.type)||f.size>15*1024*1024){status.textContent=t('PNG/JPEG/WebP, 15 MB gacha','PNG/JPEG/WebP up to 15 MB','PNG/JPEG/WebP до 15 МБ');return;}const gen=++generation;const r=new FileReader();r.onload=()=>{const n=new Image();n.onload=()=>{if(gen!==generation)return;const tmp=document.createElement('canvas');tmp.width=1200;tmp.height=Math.max(160,Math.min(1800,Math.round(n.height*1200/n.width)));tmp.getContext('2d').drawImage(n,0,0,tmp.width,tmp.height);data.img=tmp.toDataURL('image/jpeg',.78);data.h=tmp.height;data.marks=[];canvas.height=tmp.height;img=tmp;paint();persist();};n.onerror=()=>status.textContent='Image error';n.src=r.result;};r.readAsDataURL(f);};
 const pos=e=>{const r=canvas.getBoundingClientRect();return{x:Math.min(1,Math.max(0,(e.clientX-r.left)/r.width)),y:Math.min(1,Math.max(0,(e.clientY-r.top)/r.height))};};
 canvas.onpointerdown=e=>{if(!img||e.button!==0)return;start=pos(e);canvas.setPointerCapture(e.pointerId);draft={tool:tool.value,color:color.value,a:start,b:start};paint();};canvas.onpointermove=e=>{if(!draft)return;draft.b=pos(e);paint();};canvas.onpointerup=e=>{if(!draft)return;draft.b=pos(e);if(data.marks.length<300)data.marks.push(draft);draft=start=null;paint();persist();};canvas.onpointercancel=()=>{draft=start=null;paint();};
 action(controls,t('Bekor qilish','Undo','Отмена'),()=>{data.marks.pop();paint();persist();});action(controls,t('Chizmalarni tozalash','Clear marks','Удалить отметки'),()=>{if(confirm(t('Chizmalar o‘chirilsinmi?','Clear marks?','Удалить отметки?'))){data.marks=[];paint();persist();}});action(controls,'PNG',()=>canvas.toBlob(b=>{if(b)download14('FX-study-'+sym.value.replace(':','-')+'-'+tf.value+'.png',b);}));notes.oninput=persist;sym.onchange=tf.onchange=load;load();
}
const notebookIndex=register14('note','Chizma daftari','Study notebook','Учебный блокнот','Saved historical image annotations',notebook);
sections[9]=calendar;

const oldOpen=open;open=function(i){if(!menu[i]||typeof sections[i]!=='function')return;document.body.classList.toggle('v16-wide',i===9);oldOpen(i);};const oldHome=home;home=function(){document.body.classList.remove('v16-wide');oldHome();};$('back').addEventListener('click',()=>document.body.classList.remove('v16-wide'));try{tg?.BackButton?.onClick(()=>document.body.classList.remove('v16-wide'));}catch{}
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.v16-fixed,.v16-pane-focus').forEach(n=>n.classList.remove('v16-fixed','v16-pane-focus'));});render();
})();
