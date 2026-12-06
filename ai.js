(() => {
  const key = 'fs_ai_last_summary';
  register14('brain','AI grafik tahlili','AI chart analysis','ИИ-анализ графика','Grafik · AI izohi · virtual mashq', page => {
    const panel = card(page,'Grafik tahlili','Grafikdan instrument va vaqt oralig‘ini tanlang. CSV orqali tarixiy shamlarni yuklash mumkin.');
    openJSFX(page);
    const frame = page.querySelector('iframe');
    const result = add(panel,'p',readLocal(key,''));
    result.setAttribute('role','status');
    btn(panel,'AI bilan tushuntirish',async event => {
      const button = event.currentTarget;
      try {
        const data = frame.contentWindow.studyBars();
        if (!data.rows.length) throw Error('Grafik yuklanishini kuting.');
        button.disabled = true;
        result.textContent = 'Shamlar tahlil qilinmoqda…';
        const response = await fetch('/api/analyze',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(40000)});
        if (!response.ok) throw Error('AI serverini va API kalitini tekshiring.');
        const info = await response.json();
        result.textContent = data.name+' · '+data.minutes+' min — '+info.text;
        writeLocal(key,result.textContent);
      } catch(error) { result.textContent = error instanceof TypeError ? 'Grafik yoki AI serveri tayyor emas.' : error.message; }
      finally {button.disabled=false;}
    });
    const sim = card(page,'Virtual TP / Stop-loss','Mashq ko‘rinayotgan oxirgi 60 shamda ishlaydi. Birinchi sham yopilishida virtual xarid ochiladi.');
    function percent(label,value){
      const wrap=add(sim,'label',label+' ');
      const input=add(wrap,'input'); input.type='number'; input.min='0.01'; input.max='99'; input.step='0.01'; input.value=value;return input;
    }
    const tp=percent('TP (%)','1'), sl=percent('Stop-loss (%)','0.5');
    const report=add(sim,'p','');report.setAttribute('role','status');
    btn(sim,'Mashqni hisoblash',()=>{
      const data=frame.contentWindow.studyBars?.();
      if(!data || data.rows.length<2){report.textContent='Kamida ikkita sham kerak.';return;}
      if(![tp,sl].every(el=>el.value && el.checkValidity())){report.textContent='0,01 dan 99 gacha foiz kiriting.';return;}
      const entry=data.rows[0].c, high=entry*(1+Number(tp.value)/100),low=entry*(1-Number(sl.value)/100);
      let outcome='Davr oxirida pozitsiya ochiq qoldi.';
      for(const bar of data.rows.slice(1)){
        if(bar.h>=high && bar.l<=low){outcome='Bir shamda ikkala chegara tegilgan. Qaysi biri avval bo‘lgani noma’lum.';break;}
        if(bar.l<=low || bar.h>=high){outcome=bar.l<=low?'Stop-lossga yetdi.':'TPga yetdi.';break;}
      }
      report.textContent=data.name+' · Kirish '+entry.toPrecision(6)+' · TP '+high.toPrecision(6)+' · SL '+low.toPrecision(6)+'. '+outcome;
    });
  });
  render();
})();
