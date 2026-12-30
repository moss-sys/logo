/* Небольшие расчётные примеры для семи сюжетов. Только исходные данные условного квартала. */
;(function(host){
'use strict'
const paper='#fafbfd',soft='#b5c0c8',ink='#161a1f',line='#475159',warm='#ff786f',gold='#ffc367',blue='#6accff',green='#88dbb0'
const svg=(body,desc)=>`<svg viewBox="0 0 540 360" role="img" aria-label="${desc}" xmlns="http://www.w3.org/2000/svg"><defs>
 <pattern id="graph-paper" patternUnits="userSpaceOnUse" width="36" height="36"><path d="M36 0H0V36" stroke="#424c55" stroke-width=".8" opacity=".48" fill="none"/></pattern>
 </defs><rect width="540" height="360" fill="${ink}"/><rect width="540" height="360" fill="url(#graph-paper)"/>${body}</svg>`
const text=(x,y,s,color=paper,size=20,side='start',weight=500)=>`<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="${side}" font-weight="${weight}" letter-spacing="-.02em">${s}</text>`
const path=(d,c=line,w=1.5,dash='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none" stroke-dasharray="${dash||'none'}"/>`
const disk=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const box=(x,y,w,h,c,edge='none',r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${edge}" stroke-width="2"/>`
const each=(n,make)=>Array.from({length:n},(_,i)=>make(i)).join('')
const fmt=(n,d=0)=>n.toLocaleString('ru-RU',{minimumFractionDigits:d,maximumFractionDigits:d})
const title=(s)=>text(28,42,s,soft,19)
const right=(y,s,c=paper,size=21)=>text(508,y,s,c,size,'end',550)
function discharge(percent){
 const d=1.2,slope=.003,n=.013
 const a=Math.acos(1-2*percent/100)
 const area=d*d*(a-Math.sin(a)*Math.cos(a))/4
 const radius=area/(d*a)
 return area*Math.pow(radius,2/3)*Math.sqrt(slope)/n*1000
}
function volume(p){return 3.6*209/(4.18*p)}
function heat(dt){
 const x=p=>70+(p-12)*33,y=m=>288-(m-6)*20
 let g=title('Расход воды, т/ч')
 for(const v of [6,8,10,12,14,16]){
  g+=path(`M70 ${y(v)}H500`)+text(51,y(v)+6,v,soft,18,'end')
 }
 for(const v of [12,15,20,25])g+=text(x(v),320,v,soft,18,'middle')
 const curve='M'+each(131,i=>`${x(12+i*.1)} ${y(volume(12+i*.1))} `)
 g+=path(`M${x(dt)} 288V${y(volume(dt))}H70`,warm,1.8,'5 5')+path(curve,paper,3.8)
 g+=disk(x(dt),y(volume(dt)),10,warm)+disk(x(dt),y(volume(dt)),4,ink)
 const top=-20
 g+=text(x(dt)+(dt>=23?-17:17),y(volume(dt))+top,fmt(volume(dt),1),warm,26,dt>=23?'end':'start',600)
 g+=text(286,347,'Разность температур, °С',soft,17,'middle')
 return svg(g,`Разность ${dt} °C. Расход ${fmt(volume(dt),1)} т/ч.`)
}
function water(point,loss){
 const start=point?40:35,end=start-14-loss,c=end<20?warm:green
 let g=title('Дом на пять этажей')
 g+=box(49,83,166,202,'#20272d','#85949f')+path('M42 83H222M22 285H241','#95a3af',2.4)
 for(let i=0;i<5;i++){
  const y=95+40*i
  g+=box(65,y,37,18,'#46525e')+box(171,y,26,18,'#46525e')
  g+=path(`M50 ${y+28}H214`,'#65727c',1.25)
 }
 g+=path('M47 309H133V105H156V114',blue,5)
 g+=disk(47,309,9,blue)+disk(47,309,4,ink)
 for(let i=0;i<3;i++)g+=path(`M126 ${150+i*64}l7 -8l7 8`,paper,2.4)
 g+=disk(156,119,2.8,blue)
 g+=path('M228 105h22m-10 0v180m-11 0h21',soft,1.45)
 g+=text(64,341,`Ввод ${point?'Б':'А'}`,blue,18)
 g+=text(282,110,'На вводе',soft,19)+right(110,fmt(start)+' м',blue)
 g+=text(282,157,'Подъём',soft,19)+right(157,'−14 м')
 g+=text(282,204,'Потери',soft,19)+right(204,'−'+fmt(loss)+' м')
 g+=path('M282 226H508','#77818a',1.5)+text(282,270,'У крана',paper,21)+right(270,fmt(end)+' м',c,28)
 return svg(g,`Подъём 14 метров. ${start} минус 14 минус ${loss} равно ${end} метров.`)
}
function sewer(fill){
 const h=12*fill,y=294-2.22*fill,target=294-2.22*70
 let g=title('Сечение коллектора')
 g+=disk(158,183,120,'#77838f')+disk(158,183,113,'#0e1114')
 g+=`<clipPath id="wet-section"><circle cx="158" cy="183" r="111"/></clipPath><g clip-path="url(#wet-section)">
 ${box(46,y,224,297-y,'#24789d')+path(`M44 ${y}H276`,blue,5)}</g>`
 g+=path(`M43 ${target}H302`,gold,1.7,'6 5')
 g+=path(`M158 ${y}V294M151 ${y}H165M151 294H165`,paper,1.8)
 g+=text(307,104,'Ориентир',soft,18)+text(307,144,'70 %  ·  840 мм',gold,21)
 g+=text(307,218,'Глубина потока',soft,18)+text(307,261,fmt(h)+' мм',blue,32,'start',600)
 g+=text(158,336,'Ø 1 200 мм',soft,19,'middle')
 return svg(g,`Внутренний диаметр 1200 мм. Заполнение ${fill} процентов, глубина ${h} мм.`)
}
function grate(x){
 let g=box(x,245,32,24,'#0b0e11','#bbc7cf')
 for(let j=0;j<4;j++)g+=path(`M${x+6+j*6.6} 248v18`,'#6a747d',2)
 return g
}
function rain(more,flow,after){
 let g=title('Сток идёт справа налево')
 g+=box(0,51,540,27,'#333b42')+box(0,276,540,29,'#333b42')
 g+=path('M0 78H540M0 276H540','#87959d',2)
 // Улица 6,60 м, вдоль неё ширина перехода 4 м. Масштаб одинаковый по обеим осям.
 for(let i=0;i<6;i++)g+=box(210,96+30*i,120,12,'#e1e6e9')
 g+=path('M4 177h44m47 0h44m262 0h44m47 0h44','#88939b',3)
 for(let x of [115,388,456])g+=path(`M${x+26} 112l-31 80m9 -4l-9 4l-4 -9`,'#6692a9',2)
 g+=path('M534 257H410',blue,9.5)+path('M421 257H130',blue,more?3.2:9.5)
 g+=path('M128 257H6',blue,more?1.6:3)
 for(let x of [59,191,271,347,477])g+=path(`M${x+7} 251l-7 6l7 6`,paper,2.8)
 g+=grate(102)
 if(more)g+=grate(393)
 g+=text(270,299,fmt(after,2)+' л/с',blue,20,'middle',650)
 g+=text(28,334,'Решётка за переходом',soft,17)
 g+=right(334,more?'Новая решётка':'Со стороны притока',more?green:blue,17)
 return svg(g,`К краю перехода подходит ${fmt(after,2)} литра в секунду.`)
}
function gas(add){
 const base=120,sum=base+add
 let g=title('Расход за один час, м³')
 g+=path('M48 204H312V112H431',gold,5)
 g+=path('M48 204H312',gold,4+add/20)
 g+=path('M312 204V289H431',add?gold:'#67747f',add?3+add/27:2,'8 7')
 g+=path('M195 195l9 9l-9 9M370 104l8 8l-8 8',paper,3)
 if(add)g+=path('M370 281l8 8l-8 8',paper,3)
 g+=box(33,185,69,39,ink,gold)+path('M36 187l31 17l-31 17M98 187L67 204l31 17',gold,2)
 g+=disk(312,204,9,gold)+disk(312,204,3.5,ink)
 g+=text(68,257,'ГРПБ',soft,19,'middle')
 g+=text(204,178,fmt(sum),gold,32,'middle',600)
 g+=text(204,239,'Общая линия',soft,17,'middle')
 g+=text(338,91,fmt(base),paper,23)+text(338,267,add,paper,23)
 g+=box(430,80,74,47,'#586471',paper)+box(484,55,11,25,ink,paper)
 g+=text(505,159,'Котельная',soft,19,'end')
 g+=box(430,259,74,44,'#364049','#aebbc3')+path('M430 259l37 -25l37 25',paper,2)
 g+=text(505,337,'Новый участок',soft,19,'end')
 return svg(g,`Из регуляторного пункта в котельную ${base}, на участок ${add}. Вместе ${sum} кубометров в час.`)
}
function lights(hours){
 let g=title('Три светильника по 80 Вт')
 g+=`<defs><linearGradient id="light-cone" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#ffe4ac" stop-opacity=".42"/><stop offset="1" stop-color="#ffe4ac" stop-opacity=".08"/></linearGradient></defs>`
 for(let x of [78,237,396]){
  g+=path(`M${x} 223v-126l23 -12h14`,'#a6b0bd',4.2)
  g+=`<path d="M${x+23} 87h30l56 136h-119Z" fill="url(#light-cone)"/>`
  g+=box(x+19,81,38,7,'#ffecbc','none',2)+box(x-5,196,10,28,'#a8b2bc')
 }
 g+=path('M26 224H514','#8d979f',2)
 g+=text(26,270,'Время работы за сутки',soft,18)
 g+=each(24,i=>box(26+i*20.36,286,17,12,(i<hours/2||i>=24-hours/2)?gold:'#424b55'))
 for(const i of [0,6,12,18,24])g+=text(26+i*20.27,327,i+' ч',soft,16,i===0?'start':i===24?'end':'middle')
 return svg(g,`Линия освещения включена ${hours} ч в сутки.`)
}
function seasons(mode,rows){
 const value=a=>a[mode+2],digits=mode?1:2
 const max=mode?650:100
 let g=title('На жителя за сезон, '+(mode?'л':'кг'))
 for(const [i,row] of rows.entries()){
  const y=100+i*64,v=value(row)*row[1]
  g+=text(28,y,row[0],paper,20)
  g+=box(122,y-14,277,14,'#323c44')+box(122,y-14,v/max*277,14,mode?blue:green)
  g+=right(y,fmt(v,digits),paper,20)
 }
 g+=text(28,336,'В расчёте 365 дней',soft,18)
 return svg(g,'Сезонные вклады в годовое накопление. '+rows.map(row=>row[0]+' '+fmt(value(row)*row[1],digits)+(mode?' л':' кг')).join('. '))
}

const seg=(label,items,value=0)=>({label,items,min:0,max:items.length-1,step:1,value})
const dial=(label,unit,min,max,step,value,points=[])=>({label,unit,min,max,step,value,points})
const cases={
 heat:{
  name:'Расход воды на отопление',
  situation:'Нагрузка дома — 209 кВт. Измените разность температур между подачей и обратной линией.',
  controls:[dial('Разность температур','°C',12,25,1,20)],
  result:([dt])=>{
   const rate=volume(dt),diff=(rate/volume(20)-1)*100
   return [heat(dt),fmt(rate,1),'т/ч',dt===20?'При разности 20 °C требуется 2,50 кг воды в секунду.':`При той же нагрузке расход на ${fmt(Math.abs(diff),1)} % ${diff>0?'выше':'ниже'}, чем при разности 20 °C.`,
    `209 ÷ (4,18 × ${dt}) × 3,6 = ${fmt(rate,1)} т/ч`,
    'Тепловую нагрузку делим на удельную теплоёмкость воды и разность температур. Принимаем теплоёмкость 4,18 кДж/(кг·К). Коэффициент 3,6 переводит кг/с в т/ч. На реальной сети дополнительно проверяют потери напора и режимы источника.']
  }},
 water:{
  name:'Напор на пятом этаже',
  situation:'До крана нужно поднять воду на 14 м. Для примера на верхнем этаже требуется не менее 20 м напора.',
  controls:[seg('Подключение',['Точка А','Точка Б']),dial('Потери в доме','м',1,8,1,3)],
  result:([point,loss])=>{
   const inlet=point?40:35,end=inlet-14-loss
   return [water(point,loss),fmt(end),'м',end===20?'Требуемый напор обеспечен без запаса.':end<20?`До требуемого напора не хватает ${20-end} м.`:`Запас относительно цели составляет ${end-20} м.`,
    `${inlet} − 14 − ${loss} = ${end} м`,
    'В пиковый час на вводе по варианту А доступно 35 м напора, по варианту Б — 40 м. Оба значения приведены к полу первого этажа. Вычитаем высоту подъёма и потери в трубах и оборудовании дома. Для выбора подключения проверяют и напоры в соседних зданиях.']
  }},
 sewer:{
  name:'Наполнение коллектора',
  situation:'Сравните, сколько стоков пропустит одна и та же труба при разной глубине потока.',
  controls:[dial('Наполнение','%',35,70,1,54,[[46,'До застройки'],[54,'После застройки']])],
  result:([ratio])=>{
   const q=discharge(ratio),remain=840-ratio*12
   return [sewer(ratio),fmt(q),'л/с',remain?`До контрольной глубины 840 мм остаётся ${remain} мм.`:'Поток достиг контрольной отметки этого примера.',
    `Q = 1 000 × A × R²ᐟ³ × √i ÷ n ≈ ${fmt(q)} л/с`,
    'Применяем формулу Маннинга для установившегося равномерного потока. A — площадь живого сечения в м². Гидравлический радиус R равен площади этого сечения, делённой на смоченный периметр. Диаметр 1,20 м, уклон i = 0,003, коэффициент шероховатости n = 0,013. Расход из м³/с переводим в л/с. Отметка 70 % выбрана для сравнения. Ниже по течению возможен подпор.']
  }},
 rain:{
  name:'Вода у перехода',
  situation:'Вдоль бордюра течёт 5,85 л/с. Сравните, сколько воды пройдёт по краю «зебры», если добавить решётку перед переходом.',
  controls:[seg('Расположение решёток',['Только за переходом','До и после'])],
  result:([more],data)=>{
   const [roof,flow,catchOne]=data.rainBalance
   const coefficient=catchOne/flow,after=flow*(more?1-coefficient:1),residue=after*(1-coefficient),total=flow-residue+roof
   return [rain(more,flow,after),fmt(after,2),'л/с',more?'В этом примере до перехода доходит на 85 % меньше воды.':'Через край перехода проходит весь поток из лотка.',
    `${fmt(flow,2)} × ${more?'0,15':'1'} ≈ ${fmt(after,2)} л/с`,
    `Для сравнения каждая решётка перехватывает 85 % подходящего потока. Между решётками дополнительного притока нет. После последней остаётся ${fmt(residue,2)} л/с. Вместе с ${fmt(roof,2)} л/с с кровли в общий коллектор попадает ${fmt(total,2)} л/с. На объекте учитывают рельеф, характеристики решётки, возможный засор и пропускную способность сети.`]
  }},
 gas:{
  name:'Нагрузка на газопровод',
  situation:'Котельная расходует 120 м³ газа в час. Задайте потребность соседнего участка и проверьте, как изменится нагрузка на общую линию.',
  controls:[dial('Соседний участок','м³/ч',0,120,5,65)],
  result:([add])=>{
   const sum=120+add
   return [gas(add),fmt(sum),'м³/ч',add?`Расход на общем участке вырастет на ${fmt(add/1.2,1)} %.`:'В этом режиме работает только котельная.',
    `120 + ${add} = ${sum} м³/ч`,
    'Складываем часовые расходы при одновременной работе двух потребителей. Объёмы приведены к одинаковым условиям. Для оценки возможности подключения ещё нужны давление на входе, параметры регулятора, длина и диаметр труб, требования обоих потребителей.']
  }},
 power:{
  name:'Энергия на освещение',
  situation:'На трёх опорах по одному светильнику мощностью 80 Вт. Измените время работы освещения за сутки.',
  controls:[dial('Время работы','ч',6,18,2,12)],
  result:([hours])=>{
   const power=3*80/1000,use=hours*power
   return [lights(hours),fmt(use,2),'кВт·ч',`Расход электроэнергии за сутки. Мощность группы при включении остаётся ${fmt(power,2)} кВт.`,
    `3 × 80 ÷ 1 000 × ${hours} = ${fmt(use,2)} кВт·ч`,
    'Три светильника работают одновременно на полной мощности. Берём условный симметричный график относительно полуночи. Потери в линии, потребление шкафа и регулирование яркости не учитываем. Освещённость проезжей части проверяют отдельно.']
  }},
 waste:{
  name:'Накопление ТКО за год',
  situation:'Для пяти площадок у жилых домов получили средние суточные показатели по сезонам. Рассчитаем массу и объём отдельно.',
  controls:[seg('Показатель',['Масса','Объём'])],
  result:([mode],data)=>{
   const rows=data.wasteLedger
   const sum=rows.reduce((s,r)=>s+r[mode+2]*r[1],0)
   const expr=rows.map(r=>fmt(r[mode+2],mode?1:2)+' × '+r[1]).join(' + ')
   return [seasons(mode,rows),fmt(sum/(mode?1000:1),mode?2:1),mode?'м³':'кг','На одного жителя в год. Учебный пример для многоквартирных домов.',
    `${expr} = ${fmt(sum,mode?0:1)} ${mode?'л':'кг'}`,
    `В каждом сезоне замеры идут семь дней подряд. По каждой площадке делим сумму за неделю на семь и на число жителей. Усредняем пять значений за сезон, умножаем на число дней сезона и складываем результаты. ${mode?'Для перевода в кубометры делим литры на 1 000. ':''}Крупногабаритные отходы отдельно не измерялись. Это условные данные, официальный норматив устанавливает уполномоченный орган.`]
  }}
}
function mount(body,key,raw,data,onChange,ico){
 const spec=cases[key],controls=spec.controls
 const values=controls.map(({min,max,step,value},i)=>{
  const n=Number(raw[i])
  return (Number.isInteger(n)&&n>=min&&n<=max&&(n-min)%step===0)?n:value
 })
 function input(c,i){
  const n=values[i],id='setting-'+i
  const group=(pairs)=>`<div class="setting-options" role="group" aria-label="${c.label}">${pairs.map(([v,name])=>`<button data-index="${i}" data-amount="${v}" aria-pressed="${n===v}">${name}</button>`).join('')}</div>`
  if(c.items)return group(c.items.map((v,j)=>[j,v]))
  return `${c.points.length?group(c.points):''}
  <label for="${id}" class="setting-label"><span>${c.label}</span><b data-current="${i}">${n} ${c.unit}</b></label>
  <input id="${id}" data-track="${i}" type="range" min="${c.min}" max="${c.max}" value="${n}" step="${c.step}">
  <div class="limits"><span>${c.min}</span><span>${c.max}</span></div>`
 }
 body.innerHTML=`<article class="example example-${key}">
 <div class="example-fields">
 <h3>${spec.name}</h3>
 <p>${spec.situation}</p>
 <div class="settings">${controls.map(input).join('')}</div>
 <div class="example-total" aria-live="polite" aria-atomic="true"><div><strong></strong><span></span></div><p></p></div>
 </div>
 <figure class="example-drawing"></figure></article>
 <details class="derivation"><summary>Формула и допущения ${ico('down')}</summary>
 <div class="equation"><p class="expression"></p><p class="assumptions"></p></div>
 <a href="${new URL('../city/#info-'+key,data.base).href}" class="inline" target="_blank" rel="noopener noreferrer">Источники к сюжету ${ico('new')}</a>
 </details>`
 const q=s=>body.querySelector(s)
 function draw(report){
  let [graph,n,u,sub,math,notes]=spec.result(values,data)
  q('.example-total strong').textContent=n
  q('.example-total span').textContent=' '+u
  q('.example-total p').textContent=sub
  q('.example-drawing').innerHTML=graph
  q('.expression').textContent=math
  q('.assumptions').textContent=notes
  for(const node of body.querySelectorAll('[data-index]')){
   node.setAttribute('aria-pressed',values[Number(node.dataset.index)]===Number(node.dataset.amount))
  }
  for(const node of body.querySelectorAll('[data-track]')){
   const i=Number(node.dataset.track),c=controls[i],n=values[i]
   const value=fmt(n)+' '+c.unit
   node.value=String(n)
   node.style.setProperty('--pos',(n-c.min)/(c.max-c.min)*100+'%')
   node.setAttribute('aria-valuetext',value)
   q('[data-current="'+i+'"]').textContent=value
  }
  if(report)onChange(values)
 }
 for(const node of body.querySelectorAll('[data-index]'))node.addEventListener('click',()=>{
  values[Number(node.dataset.index)]=Number(node.dataset.amount);draw(true)
 })
 for(const node of body.querySelectorAll('[data-track]')){
  node.addEventListener('input',()=>{values[Number(node.dataset.track)]=node.valueAsNumber;draw(false)})
  node.addEventListener('change',()=>onChange(values))
 }
 draw(false)
 return values
}
host.GenshemaExamples={cases,mount,discharge,volume}
})(globalThis)
