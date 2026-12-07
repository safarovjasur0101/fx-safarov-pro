(() => {
 const base=sections[0];
 sections[0]=p=>{
   base(p);
   const panel=card(p,'Indikatorlar','TradingView indikatorlari grafikning o‘z menyusida mavjud.');
   const fx=add(panel,'p','FX4 Algo — asl Pine Script yoki indikator havolasi hali mavjud emas.');
   const detail=add(panel,'div'); detail.hidden=true;
   btn(panel,'Session Indicator',()=>{detail.hidden=!detail.hidden;});
   sessions(detail);
 };
 const aiTitle='AI tahlil';
 register14('brain',aiTitle,'AI analysis','ИИ-анализ','Tarixiy shamlar · AI izohi',p=>{
   const c=card(p,aiTitle,'Tarixiy shamlar tuzilishini o‘rganish. CSV: open,high,low,close. Haqiqiy savdo signallari berilmaydi.');
   const input=add(c,'textarea');input.placeholder='open,high,low,close\n100,105,98,103\n103,106,101,102';
   const out=add(c,'p','');out.setAttribute('role','status');
   btn(c,'Shamlarni tushuntirish',()=>{
     const rows=input.value.trim().split(/\r?\n/).filter(x=>x.trim()&&!/^open\s*,/i.test(x)).map(x=>x.split(',').map(Number));
     if(!rows.length||rows.length>5000||rows.some(r=>r.length!==4||r.some(n=>!Number.isFinite(n))||r[1]<Math.max(r[0],r[3])||r[2]>Math.min(r[0],r[3]))){out.textContent='CSV formatini tekshiring.';return;}
     const up=rows.filter(r=>r[3]>r[0]).length,down=rows.filter(r=>r[3]<r[0]).length;
     out.textContent=`${rows.length} sham: ${up} ko‘tarilgan, ${down} pasaygan, ${rows.length-up-down} o‘zgarmagan. Eng yuqori: ${Math.max(...rows.map(r=>r[1]))}. Eng past: ${Math.min(...rows.map(r=>r[2]))}. Bu avtomatik statistik izoh, AI modeli emas.`;
   });
   add(c,'p','AI API hozir ulanmagan.','muted');
 });
 const prev=render;render=function(){prev();const host=$('tiles');const tile=[...host.children].find(e=>e.querySelector('strong')?.textContent===tr(aiTitle)||e.querySelector('strong')?.textContent===aiTitle);const first=host.querySelector('.feature');if(tile&&first){first.after(tile);tile.style.gridColumn='1 / -1';}};render();
})();
