/* V16.2 — educational information panel, no brokerage or order integration. */
(()=>{
'use strict';
const tx=(u,e,r)=>L(u,e,r);
const crown='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m2 6 5 5 5-8 5 8 5-5-3 13H5zM5 22h14"/></svg>';
const arrow='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg>';
const sub='Hamkorlik xavflari · MT4 Robot (demo)';
function node(p,tag,s,cls){const el=document.createElement(tag);if(s!=null)el.textContent=s;if(cls)el.className=cls;p.append(el);return el;}
function vip(p){
 const root=node(p,'article',null,'vip162-page');
 const head=node(root,'div',null,'vip162-heading');node(head,'span','exness','vip162-wordmark');node(head,'small',tx('Mustaqil o‘quv bo‘limi · Rasmiy hamkorlik tasdiqlanmagan','Independent learning section · No official affiliation verified','Независимый учебный раздел · Партнёрство не подтверждено'));
 const h=node(root,'h2','FX SAFAROV VIP');h.insertAdjacentHTML('beforeend',crown);
 node(root,'p',tx('XAUUSD SCALP ROBOT · MetaTrader 4 · M1','XAUUSD SCALP ROBOT · MetaTrader 4 · M1','XAUUSD SCALP ROBOT · MetaTrader 4 · M1'),'vip162-kicker');
 const bonus=node(root,'section',null,'vip162-block vip163-bonus');
 node(bonus,'small',tx('HAMKORLIK HAQIDA AXBOROT','AFFILIATION INFORMATION','ИНФОРМАЦИЯ О ПАРТНЁРСТВЕ'),'vip163-eyebrow');
 node(bonus,'h3',tx('$12 bonus — shartlar haqida','$12 bonus — conditions','Бонус $12 — условия'));
 node(bonus,'p',tx('Hamkorlik dasturi doirasida $12 bonus taklifi aytilgan. Taklifning haqiqiyligi, shartlari va to‘lov muddati mustaqil tasdiqlanmagan.','A $12 affiliation bonus has been described. Its availability, conditions and payment timing have not been independently verified.','Упоминается партнёрский бонус $12. Доступность, условия и сроки выплаты независимо не подтверждены.'));
 node(bonus,'small',tx('Bu sahifa bonus olish yoki depozit kiritish uchun xizmat qilmaydi.','This page does not provide bonus claims or deposits.','На этой странице нельзя получить бонус или внести депозит.'),'vip163-note');
 const panel=node(root,'section',null,'vip162-block vip163-robot');node(panel,'small',tx('O‘QUV SIMULYATSIYASI','EDUCATIONAL SIMULATION','УЧЕБНАЯ СИМУЛЯЦИЯ'),'vip163-eyebrow');node(panel,'h3','XAUUSD SCALP ROBOT');node(panel,'p','MetaTrader 4 · M1');node(panel,'p',tx('Sun’iy namoyish. Haqiqiy robot, bitim yoki daromad ko‘rsatilmaydi.','Illustration only. No actual robot, trades or returns.','Иллюстрация. Не реальные сделки, робот или доход.'));
 const stage=node(panel,'div',null,'vip162-stage');node(stage,'div',tx('SIMULYATSIYA','SIMULATION','СИМУЛЯЦИЯ'),'vip162-label');
 const diagram=node(stage,'div',null,'vip163-diagram');
 diagram.setAttribute('aria-hidden','true');
 [31,45,29,57,48,36,64,41,55,35,60,44,51,29,49,38,54,32,47,36].forEach((n,i)=>{const bar=node(diagram,'span',null,'vip163-bar');bar.style.setProperty('--h',n+'%');bar.style.setProperty('--i',i);});
 const flow=node(stage,'div',null,'vip162-flow');
 const steps=[[tx('1. Ma’lumot','1. Data','1. Данные'),tx('Sun’iy grafik','Synthetic chart','Условный график')],[tx('2. Dastur','2. Program','2. Программа'),tx('Qoidalar tushunchasi','Rules concept','Понятие правил')],[tx('3. Natija','3. Output','3. Результат'),tx('Virtual misol','Virtual example','Учебный пример')]];
 steps.forEach(([a,b],i)=>{const d=node(flow,'div',null,'vip162-step');d.style.setProperty('--step',i);node(d,'strong',a);node(d,'small',b);});
 const controls=node(panel,'div',null,'vip162-controls');const play=node(controls,'button',tx('▶ Namoyishni boshlash','▶ Play illustration','▶ Запустить'),'vip162-play');play.type='button';play.setAttribute('aria-pressed','false');play.onclick=()=>{const active=stage.classList.toggle('playing');play.setAttribute('aria-pressed',String(active));play.textContent=active?tx('■ To‘xtatish','■ Stop','■ Остановить'):tx('▶ Namoyishni boshlash','▶ Play illustration','▶ Запустить');};
 const info=node(root,'section',null,'vip162-block');node(info,'h3',tx('MT4 va M1 haqida','About MT4 and M1','О MT4 и M1'));node(info,'p',tx('MT4 — bozor ma’lumotlarini ko‘rish va dasturlar bilan ishlash platformasi. M1 — grafikdagi bir daqiqalik vaqt oralig‘i. Take Profit — foyda maqsadiga oid buyruq turi; uning bajarilishi kafolatlanmaydi.','MT4 is a market-data and software platform. M1 is a one-minute chart interval. Take Profit is a profit-target order type; execution is not guaranteed.','MT4 — платформа рыночных данных и программ. M1 — минутный интервал графика. Take Profit — тип приказа для целевой прибыли; исполнение не гарантировано.'));
 const risk=node(root,'section',null,'vip162-block');node(risk,'h3',tx('Hamkorlik va moliyaviy xavflar','Affiliation and financial risks','Партнёрство и финансовые риски'));node(risk,'p',tx('Broker bonuslari shartli bo‘lishi mumkin. Depozit va avtomatik savdo zarar xavfini keltiradi. Bu sahifa bonus, robot yoki foydani va’da qilmaydi; hisob ochish, hamkor almashtirish yoki haqiqiy savdo funksiyasi yo‘q.','Broker bonuses can have conditions. Deposits and automated trading carry risk of loss. This page promises no bonus, robot or returns and has no account opening, referral switching or live trading.','Бонусы брокера могут иметь условия. Депозиты и автоматическая торговля несут риск убытков. Здесь нет обещаний бонуса, робота или дохода, открытия счетов, смены партнёра или реальной торговли.'));
}
const idx=register14('book','FX SAFAROV VIP','FX SAFAROV VIP','FX SAFAROV VIP',sub,vip);english[sub]='Affiliation risks · MT4 robot (demo)';russian[sub]='Риски партнёрства · Робот MT4 (демо)';
const prevRender=render;render=function(){prevRender();const host=$('tiles');const b=[...host.children].find(e=>e.querySelector('strong')?.textContent==='FX SAFAROV VIP');if(!b)return;b.className='vip162-tile';b.replaceChildren();node(b,'span','exness','vip162-wordmark');node(b,'span',null,'vip162-rule');const text=node(b,'span',null,'vip162-copy');const title=node(text,'strong','FX SAFAROV VIP');title.insertAdjacentHTML('beforeend',crown);node(text,'small',tr(sub));const end=node(b,'span',null,'vip162-arrow');end.innerHTML=arrow;const first=host.querySelector('.feature');if(first)first.after(b);else host.prepend(b);};render();
})();
