const cards=[{"id":"city","title":"Карта района","sub":"Как связаны семь городских служб","desc":"Семь точек ведут к отдельным примерам. Выберите здание, улицу или двор, чтобы увидеть оборудование и подземные сети в разрезе.","img":"media/city.webp?v=3de5e5690a"},{"id":"heat","title":"Теплоснабжение","sub":"От теплового пункта к дому и обратно","desc":"В действующем квартальном пункте вода второго контура нагревается и по одной трубе идёт к дому. По другой она возвращается. В модели проверяем, выдержит ли сеть нагрузку ещё одного здания.","img":"../heat/media/quarter.webp","film":"https://moss-sys.github.io/logo/heat/","pin":[1193,865],"xy":[1148.57,761.47],"view":"quarter","angles":{"heat":"Днём","heatpm":"Вечером","heatstation":"Тепловой пункт","heatinlet":"Ввод в дом","heatfacade":"Фасад"},"duration":24,"video":"../heat/media/heat.mp4","cues":[[0,"В действующем тепловом пункте вода городской сети нагревает воду контура квартала. Потоки разделены пластинами теплообменника."],[4,"По подающему трубопроводу нагретая вода идёт под улицей к узлу ввода в подвале дома."],[8.5,"Вода проходит через радиатор и отдаёт часть тепла воздуху и поверхностям комнаты."],[12.5,"Охлаждённая вода возвращается в тепловой пункт. Насосы поддерживают непрерывную циркуляцию."],[16.5,"Инженеры добавляют нагрузку нового дома в модель и проверяют расход воды и располагаемый напор."],[20,"Инженеры сравнивают варианты подключения и отмечают на схеме участки, где нужна реконструкция."]]},{"id":"water","title":"Водоснабжение","sub":"Хватит ли напора на верхнем этаже","desc":"Насосная станция повышает давление. Под тротуаром от сети отходит ввод в дом. В подвале вода проходит через фильтр и счётчик.","img":"media/water.webp?v=04dce1c29d","pin":[721,826],"xy":[795.4,885.23],"view":"quarter","angles":{"water":"Днём","waterpm":"Вечером","waterstation":"Станция","waterpump":"Насосы","waterwell":"Камера","waterinlet":"Узел учёта","watertap":"Кран"}},{"id":"sewer","title":"Водоотведение","sub":"Как работает самотечный коллектор","desc":"Бытовые стоки самотёком уходят по наклонной трубе от здания к коллектору. Смотровые колодцы дают доступ к подземной сети.","img":"media/sewer.webp?v=838be28816","pin":[782,549],"xy":[817.51,617.26],"angles":{"sewer":"Общий вид","sewerwell":"Колодец"}},{"id":"rain","title":"Ливневая канализация","sub":"Куда уходит дождь с улицы и крыши","desc":"Вода стекает по уклону к бордюру и через решётку попадает в дождеприёмник. На разрезе видно, как дождевой коллектор отводит сток.","img":"media/rain.webp?v=c3574a6be5","pin":[1336,311],"xy":[1350.37,390.71],"angles":{"dry":"До дождя","rain":"Во время дождя"},"duration":24,"video":"media/rain.mp4?v=158fef9455","cues":[[0,"Поперечный уклон направляет воду к лотку у правого бордюра."],[4,"По лотку вода стекает к решётке и попадает в приёмную камеру."],[9,"Вода с крыши спускается по стояку и под тротуаром идёт в ту же камеру."],[13,"Через смотровой колодец вода уходит в отдельный дождевой коллектор."],[18,"При одинаковом дожде сравниваем ширину потока у перехода и проверяем, справится ли сеть."]]},{"id":"gas","title":"Газоснабжение","sub":"От регуляторного пункта до котельной","desc":"Газорегуляторный пункт поддерживает нужное давление. В разрезе показан участок газопровода между ним и котельной.","img":"media/gas.webp?v=b46e0dabc6","pin":[1689,651],"xy":[1619.58,558.1],"angles":{"gas":"Общий вид","gasstation":"Регулятор","gasroad":"Под улицей","gasinlet":"Котельная"},"short":"media/gas-short.mp4?v=42b100760a","shortDuration":12,"duration":23,"video":"media/gas.mp4?v=7badcb28dc","cues":[[0,"В газорегуляторном пункте давление газа снижают и поддерживают на нужном уровне."],[4,"Газопровод пересекает улицу под землёй. Под дорогой трубу защищает футляр."],[9,"У котельной газопровод выходит из земли и проходит через стену в зал с котлами."],[14,"В этом примере газ проходит через регулятор, подземный переход и ввод в котельную."],[18,"Добавляем ветвь к соседнему участку. Хватит ли пропускной способности общей линии?"]]},{"id":"power","title":"Электроснабжение и освещение","sub":"Как загораются фонари и окна","desc":"От подстанции идут отдельные линии к дому и шкафу наружного освещения. Вечером фонари освещают тротуар и проезжую часть.","img":"media/power.webp?v=16f87f2bd0","pin":[1166,433],"xy":[1172.31,508.07],"angles":{"power":"Линии","off":"Сумерки","on":"Свет включён","powerstation":"Подстанция","powerbox":"Шкаф","powerpole":"Опоры","powerroad":"Улица"},"duration":22,"video":"media/power.mp4?v=237f1d0138","cues":[[0,"От подстанции идут две линии. Одна питает дом, вторая — шкаф освещения."],[4,"Кабель проходит под дорогой в защитной трубе и входит в распределительный щит дома."],[8,"Отдельная линия питает шкаф. От него кабель идёт к трём опорам."],[12,"Шкаф включает три светильника одной группой. В квартирах свет загорается независимо."],[17,"Сверяем опоры на карте с перечнем светильников. Для этой группы суммарная мощность — 0,24 кВт."]]},{"id":"waste","title":"Обращение с ТКО","sub":"Как измеряют количество отходов","desc":"На площадке учитывают объём отходов и их массу без тары. Для оценки сезонных изменений замеры повторяют в разное время года.","img":"media/waste.webp?v=741b2243b0","pin":[1567,340],"xy":[1502.19,407.07],"angles":{"waste":"Площадка","wastescale":"Весы"},"duration":24,"video":"media/waste.mp4?v=0f05b88666","cues":[[0,"Сколько отходов накопилось в контейнере № 03?"],[3,"По уровню заполнения с учётом формы бака определяют объём отходов. В примере это 0,78 м³."],[7,"Поднимают заполненный бак на стропах и снимают показание крановых весов. Получилось 184 кг."],[11,"Стропы снимают. Штатный загрузчик мусоровоза опорожняет бак."],[14,"Пустой бак весит 110 кг. На отходы приходится 184 − 110 = 74 кг."],[18,"В примере на пяти площадках замеры повторяют минимум семь дней подряд в каждом сезоне."],[21,"По сезонным ведомостям обосновывают годовой норматив накопления отходов на одного жителя."]]},{"id":"dry","title":"До дождя","sub":"Сухая улица","desc":"Вода с перекрёстка и кровли уходит в отдельную дождевую сеть. Сравните с кадром во время ливня.","img":"media/dry.webp?v=d17e9d9335","parent":"rain"},{"id":"off","title":"До включения фонарей","sub":"Улица в сумерках","desc":"Освещение улицы и квартир включается независимо. Сравните тот же ракурс после включения света.","img":"media/off.webp?v=4a57d4515a","parent":"power"},{"id":"on","title":"После включения фонарей","sub":"Улица после включения света","desc":"Освещаются проезжая часть и тротуары. В окнах домов свет загорается в разное время.","img":"media/on.webp?v=b841187523","parent":"power"},{"id":"heatpm","title":"Теплоснабжение вечером","sub":"Тепловой пункт и дом","desc":"Тот же фрагмент сети в сумерках.","img":"../heat/media/evening.webp","parent":"heat","view":"evening"},{"id":"waterpm","title":"Водоснабжение вечером","sub":"Насосная и дом","desc":"Тот же квартал в сумерках. Под улицей видны участок распределительной сети, ввод в дом и камера.","img":"media/waterpm.webp?v=fc31e7d4b0","parent":"water","view":"evening"},{"id":"gasstation","title":"Газорегуляторный пункт","sub":"Две линии редуцирования","desc":"Внутри модуля видны две линии с регуляторами и манометрами. Здесь давление газа снижается до уровня, необходимого котельной.","img":"media/gasstation.webp?v=9ad8aaaa51","parent":"gas"},{"id":"gasroad","title":"Газопровод под улицей","sub":"Защитный футляр в разрезе","desc":"На переходе под дорогой газопровод проходит внутри защитного футляра. Часть его стенки убрана, чтобы была видна труба.","img":"media/gasroad.webp?v=8418d9bad8","parent":"gas"},{"id":"gasinlet","title":"Ввод в котельную","sub":"Участок у наружной стены","desc":"У котельной труба выходит из земли, поднимается по фасаду и проходит сквозь стену в помещение с котлами.","img":"media/gasinlet.webp?v=df56e483d1","parent":"gas"},{"id":"sewerwell","title":"Соединение с коллектором","sub":"Внутри смотрового колодца","desc":"Из трубы меньшего диаметра стоки поступают в коллектор. На разрезе видно, что над потоком остаётся свободное пространство.","img":"media/sewerwell.webp?v=7c19f09414","parent":"sewer"},{"id":"wastescale","title":"Весы для взвешивания контейнера","sub":"Крановые весы над стропами","desc":"Весы показывают массу подвешенного груза. Чтобы определить массу отходов, учитывают тару и подвесную оснастку.","img":"media/wastescale.webp?v=3f40b85136","parent":"waste"},{"id":"powerstation","title":"Трансформаторная подстанция","sub":"Оборудование за фасадом","desc":"Слева виден трансформатор, справа — распределительные шкафы. Кабели к дому и к уличному освещению проложены отдельно.","img":"media/powerstation.webp?v=3c2e8a53cb","parent":"power"},{"id":"powerbox","title":"Шкаф наружного освещения","sub":"Отдельная линия до первой опоры","desc":"От подстанции линия идёт к шкафу наружного освещения. От него получают питание светильники вдоль улицы.","img":"media/powerbox.webp?v=cd90688805","parent":"power"},{"id":"powerpole","title":"Опоры вдоль проезда","sub":"Светильники над улицей","desc":"На общем плане можно сопоставить положение опор, направление светильников и освещённые участки улицы.","img":"media/powerpole.webp?v=f997778e7b","parent":"power"},{"id":"powerroad","title":"Свет на улице","sub":"Тротуар и проезжая часть","desc":"Фонари освещают тротуар и дорогу. В окнах жилого дома свет появляется независимо от уличного освещения.","img":"media/powerroad.webp?v=04c2388ace","parent":"power"},{"id":"heatstation","title":"Тепловой пункт","sub":"Теплообменник и насосы","desc":"В теплообменнике тепло от воды городской сети передаётся воде в контуре квартала. Потоки разделены металлическими пластинами.","img":"../heat/media/station.webp","parent":"heat","view":"station"},{"id":"heatinlet","title":"Тепловой ввод в дом","sub":"Трубопроводы в подвале","desc":"Две трубы связывают дом с тепловым пунктом. По одной поступает нагретая вода, по другой остывшая вода возвращается обратно.","img":"../heat/media/inlet.webp","parent":"heat","view":"inlet"},{"id":"heatfacade","title":"Фасад жилого дома","sub":"Вечерние окна крупным планом","desc":"Квартиры в вечернем свете. Видны рамы, откосы и отражения в стёклах.","img":"../heat/media/facade.webp","parent":"heat","view":"facade"},{"id":"waterstation","title":"Насосная станция","sub":"Подача воды в квартал","desc":"В машинном зале установлены четыре вертикальных насоса. Под разрезом фасада видны напорные линии.","img":"media/waterstation.webp?v=9d60c5442a","parent":"water","view":"station"},{"id":"waterpump","title":"Насосы и коллекторы","sub":"Крупный план машинного зала","desc":"Насосы повышают давление воды из городской сети. В машинном зале видны общий напорный коллектор и манометры.","img":"media/waterpump.webp?v=65841f1b49","parent":"water","view":"pump"},{"id":"waterwell","title":"Водопроводная камера","sub":"Ответвление от распределительной сети","desc":"От тройника в камере одна ветвь водопровода идёт к дому. Вторая продолжает трассу под улицей.","img":"media/waterwell.webp?v=e693b92bd8","parent":"water","view":"well"},{"id":"waterinlet","title":"Водомерный узел","sub":"Фильтр и счётчик воды","desc":"На вводе в дом вода проходит через фильтр и счётчик. Выше расположена обводная линия, которая при обычной работе закрыта.","img":"media/waterinlet.webp?v=98049fb7b9","parent":"water","view":"inlet"},{"id":"watertap","title":"Вода в квартире","sub":"Кран на верхнем этаже","desc":"Вода поднимается по стояку на пятый этаж. При большом расходе в квартале важно проверить, хватит ли здесь напора.","img":"media/watertap.webp?v=71b033d72c","parent":"water","view":"tap"}];
(()=>{
'use strict';
const q=s=>document.querySelector(s),qq=s=>Array.from(document.querySelectorAll(s));
const el=(tag,cls)=>Object.assign(document.createElement(tag),cls?{className:cls}:{});
const ico=(id)=>'<svg class="icon" aria-hidden="true"><use href="#'+id+'"/></svg>';
const pic=(s)=>Object.assign(el('img'),{alt:s.title,decoding:'async',loading:'lazy',src:s.img});
const modal=(id)=>{const d=q(id);if(!d.open)d.showModal()};
const movie=q('#watch'),showPlayer=q('#player'),counter=cards.filter(s=>!s.parent).length;
const byName=id=>cards.findIndex(s=>s.id===id);
const parentOf=s=>s.parent?cards[byName(s.parent)]:s;
const board=q('#detail'), city=cards[0], activeList=['map','all','pair'];
let v='g1',mode='map',current=1,pair=[1,2],over=false;
function setMode(){
 mode=activeList.includes(location.hash.slice(1))?location.hash.slice(1):'map';
 for(const id of activeList){
  q('#'+id).hidden=mode!==id;
  const item=q('nav [data-mode="'+id+'"]');
  if(mode===id)item.setAttribute('aria-current','page');else item.removeAttribute('aria-current');
 }
 if(mode==='pair')paintPair();
 if(mode==='map')focusCard('heat');
 document.querySelectorAll('dialog[open]').forEach(x=>x.close());
 document.documentElement.scrollTop=0;document.body.scrollTop=0;
}
addEventListener('hashchange',fromLink);
for(const d of qq('dialog')){
 d.querySelector('[data-close]').onclick=()=>d.close();
 d.addEventListener('click',e=>{if(e.target!==d)return;const b=d.getBoundingClientRect();
   if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close()});
}
function brand(id){
 if(!Identity.ids.includes(id))id='g1';
 v=id;q('#brand').innerHTML=Identity.logo(id,'dark');
 document.title='Инженерные системы города · '+Identity.variants[id].brand.name;
 q('#brand').setAttribute('aria-label',Identity.variants[id].brand.name+'. Сменить логотип');
 qq('[data-brand]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.brand===id)));
 for(const a of qq('[data-film]')){
  const linked=cards[+a.dataset.film];a.href=linked.redirect?linked.film+'?v='+v+(a.dataset.brief?'#short-':'#film-')+linked.id:linked.film+'?tab=film&v='+v;
 }
}
for(const id of Identity.ids){
 const btn=el('button');btn.dataset.brand=id;
 btn.innerHTML=Identity.logo(id,'dark')+'<small>'+Identity.variants[id].title+'</small>';
 btn.onclick=()=>{brand(id);q('#logos').close()};q('.brandList').append(btn);
}
q('#brand').onclick=q('#brandPick').onclick=()=>{modal('#logos');q('[data-brand][aria-pressed=true]').focus()};
q('.films').onclick=()=>modal('#movies');
q('#cityImage').src=city.img;
function focusCard(id){
 for(const pin of qq('[data-pin]'))pin.classList.toggle('live',pin.dataset.pin===id);
}
function marker(s,i){
 const [x,y]=s.pin, [a,b]=s.xy;
 const button=el('button','pin'+(x>1220||s.id==='power'?' left':''));
 button.dataset.pin=s.id;button.style.left=x/19.2+'%';button.style.top=y/10.8+'%';
 button.setAttribute('aria-label','Открыть. '+s.title);button.setAttribute('aria-haspopup','dialog');
 button.innerHTML=ico(s.id)+'<span class="bubble">'+s.title+ico('new')+'</span>';
 q('.leaders').insertAdjacentHTML('beforeend','<g data-pin="'+s.id+'"><line x1="'+x+'" y1="'+y+'" x2="'+a+'" y2="'+b+'"/><circle cx="'+a+'" cy="'+b+'" r="4.3"/></g>');
 button.onfocus=button.onpointerenter=()=>focusCard(s.id);
 button.onclick=()=>show(i);
 q('#pins').append(button);
}
function entry(s,i){
 const button=el('button','card');button.setAttribute('aria-haspopup','dialog');
 button.dataset.scene=s.id;
 const figure=el('span','cardPic');figure.append(pic(s));
 const open=el('i');open.innerHTML=ico('new');figure.append(open);
 if(s.duration){
  const badge=el('span','clipTime');badge.title='Смотреть ролик';badge.innerHTML=ico('play')+Math.floor(s.duration/60)+':'+String(s.duration%60).padStart(2,'0');figure.append(badge);
 }
 const title=el('b');title.textContent=s.title;
 const desc=el('small');desc.textContent=s.sub;
 button.append(figure,title,desc);
 button.onclick=e=>{
  show(i);
  if(e.target.closest('.clipTime')){
   if(s.video)watch(true);
   else if(s.redirect)q('#more').click();
  }
 };
 return button;
}
for(const [i,s] of cards.entries()){
 if(s.parent)continue;
 if(i)marker(s,i);
 q('#grid').append(entry(s,i));
 if(!s.video&&!s.film)continue;
 for(const brief of (s.shortDuration?[false,true]:[false])){
  const a=el(s.video?'button':'a');
  const duration=brief?s.shortDuration:s.duration;
  if(brief)a.dataset.brief=s.id;
  if(s.video){
   if(!brief)a.dataset.watch=s.id;
   a.onclick=()=>{q('#movies').close();show(i);watch(true,brief)}
  }else{a.dataset.film=i;a.target='_blank';a.rel='noopener'}
  const span=el('span');
  span.innerHTML='<b>'+s.title+'</b><small>'+(brief?'Короткий обзор без подписей':s.sub)+'</small>';
  const still=brief?cards.find(t=>t.id===s.id+'station')||s:s;
  const thumb=pic(still);thumb.alt='';
  a.append(thumb,span);
  if(duration){
   const t=el('span','runtime');t.innerHTML=ico(s.video?'play':'new')+Math.floor(duration/60)+':'+String(duration%60).padStart(2,'0');a.append(t);
  }else a.insertAdjacentHTML('beforeend',ico(s.video?'play':'new'));
  q('#films').append(a);
 }
}
const online=/^https?:$/.test(location.protocol);
q('#filmsNote').textContent=cards.some(c=>c.video)?'Все ролики без звука. В полных версиях есть пояснения.':'Ролики откроются на сайте. Для просмотра нужен интернет.';
function zoom(flag,u=.5,w=.5){
 const photo=q('#photo');photo.classList.toggle('large',flag);
 const x=photo.clientWidth,y=photo.clientHeight;
 photo.scrollLeft=(photo.scrollWidth-x)*u;photo.scrollTop=(photo.scrollHeight-y)*w;
 const btn=q('#zoomBtn');btn.title=flag?'Показать целиком':'Увеличить';btn.setAttribute('aria-label',btn.title);
 btn.setAttribute('aria-pressed',String(flag));
}
let shortMode=false;
const seek=q('#seek'),playKey=q('#playKey'),wide=q('#wide');
const stamp=x=>Number.isFinite(x)?Math.floor(x/60)+':'+String(Math.floor(x%60)).padStart(2,'0'):'–:––';
function syncText(){
 const s=showPlayer.hidden?cards[current]:parentOf(cards[current]);
 if(!s)return;
 const seq=s.cues||[],t=movie.currentTime||0;
 const chapter=(showPlayer.hidden||shortMode)?-1:seq.reduce((at,c,j)=>c[0]<=t+.012?j:at,-1);
 const text=chapter<0?s.desc:seq[chapter][1];
 const counterText=chapter<0?(shortMode?'Короткий обзор':'0'+(byName(parentOf(s).id)+1)+' / 0'+counter):'Этап '+(chapter+1)+' из '+seq.length;
 if(q('#description').textContent!==text)q('#description').textContent=text;
 if(q('#sort').textContent!==counterText)q('#sort').textContent=counterText;
}
function progress(){
 syncText();
 const duration=movie.duration;
 if(Number.isFinite(duration)&&duration>0)seek.max=String(duration);
 seek.value=String(movie.currentTime||0);q('#elapsed').textContent=stamp(movie.currentTime);
 q('#length').textContent=stamp(duration);
}
function displayPlay(){
 const on=!movie.paused&&!movie.ended;
 playKey.innerHTML=ico(on?'pause':'play');playKey.title=on?'Пауза':movie.ended?'Сначала':'Продолжить';playKey.setAttribute('aria-label',playKey.title)
}
function playback(){
 if(movie.paused||movie.ended){
  if(movie.ended)movie.currentTime=0;
  movie.play().catch(()=>{movie.controls=true});
 }else movie.pause();
}
for(const ev of ['timeupdate','durationchange','loadedmetadata','seeked'])movie.addEventListener(ev,progress);
for(const ev of ['play','pause','ended'])movie.addEventListener(ev,displayPlay);
movie.onclick=playKey.onclick=playback;
movie.onkeydown=e=>{
 if(e.code==='Space'||e.code==='Enter'){e.preventDefault();playback()}
 if(e.code==='ArrowRight'||e.code==='ArrowLeft'){
  e.preventDefault();movie.currentTime=Math.max(0,Math.min(movie.duration||0,movie.currentTime+(e.code==='ArrowRight'?3:-3)));
 }
};
seek.oninput=()=>{if(movie.readyState)movie.currentTime=Number(seek.value)};
wide.onclick=async()=>{
 try{
  if(document.fullscreenElement)await document.exitFullscreen();
  else if(showPlayer.requestFullscreen)await showPlayer.requestFullscreen();
  else if(movie.webkitEnterFullscreen)movie.webkitEnterFullscreen();
  else window.open(movie.src,'_blank','noopener');
 }catch{if(movie.webkitEnterFullscreen)movie.webkitEnterFullscreen();else window.open(movie.src,'_blank','noopener')}
};
document.addEventListener('fullscreenchange',()=>{wide.title=document.fullscreenElement?'Выйти из полноэкранного режима':'Во весь экран';wide.setAttribute('aria-label',wide.title)});
function stop(){
 movie.pause();
 if(movie.getAttribute('src')){movie.removeAttribute('src');movie.load()}
 q('#fileWarning').hidden=true;
}
function watch(on,short=false){
 const s=parentOf(cards[current]);
 if(!s.video)on=false;
 shortMode=!!(short&&s.short&&on);
 q('#shortCut').hidden=!s.short;
 q('#shortCut').textContent=shortMode?'Полный ролик':'Короткий обзор';
 showPlayer.hidden=!on;q('#photo').hidden=on;q('#zoomBtn').hidden=on;
 q('#views').hidden=on||!s.angles;
 if(s.film&&!s.redirect){
  const view=cards[current].view;
  const rel=on?'?tab=film':'?view='+(['quarter','evening','station'].includes(view)?view:'quarter');
  q('#more').href=s.film+rel+'&v='+v;
 }
 q('#openMovie').innerHTML=on?'К изображению':ico('play')+'Смотреть ролик';
 if(!on){stop();syncText();return}
 zoom(false);
 movie.poster=s.img;
 movie.setAttribute('aria-label',s.title+'. '+s.sub);
 movie.controls=false;movie.src=shortMode?s.short:s.video;progress();displayPlay();
 movie.play().catch(()=>{});
}
board.addEventListener('close',()=>{if(!board.open)stop()});
movie.addEventListener('error',()=>{
 if(!movie.getAttribute('src'))return;
 const issue=q('#fileWarning');issue.hidden=false;
 issue.textContent=online?'Обновите страницу для загрузки ролика.':'Для просмотра поместите папку «Ролики» рядом с файлом страницы.';
});
q('#openMovie').onclick=()=>watch(showPlayer.hidden);
q('#shortCut').onclick=()=>watch(true,!shortMode);
function updateAngles(main,at){
 const bar=q('#angles'),select=q('#angleMobile');
 if(!main.angles)return;
 const list=Object.entries(main.angles);
 if(bar.dataset.group!==main.id){
  bar.dataset.group=main.id;bar.replaceChildren();select.replaceChildren();
  for(const [id,title] of list){
   const b=el('button');b.type='button';b.textContent=title;b.dataset.view=id;
   b.setAttribute('aria-controls','photo');b.onclick=()=>show(byName(id));bar.append(b);
   select.add(new Option(title,id));
  }
 }
 select.value=at.id;
 for(const b of bar.children)b.setAttribute('aria-pressed',String(b.dataset.view===at.id));
 q('#angleCount').textContent='Ракурс '+(select.selectedIndex+1)+' из '+list.length;
}
q('#angleMobile').onchange=e=>show(byName(e.currentTarget.value));
function show(idx){
 current=idx<0?counter-1:idx;
 const s=cards[current],main=parentOf(s);
 updateAngles(main,s);
 q('#detailTitle').textContent=main.title;
 q('#sort').textContent='0'+(byName(main.id)+1)+' / 0'+counter;
 q('#description').textContent=s.desc;
 q('#scenePicture').src=s.img;q('#scenePicture').alt=s.sub;
 const c=q('#openMovie'),more=q('#more');
 c.hidden=!main.video;more.hidden=!main.film;
 if(main.film){
  if(main.redirect)more.href=main.film+'?v='+v+'#film-'+main.id;
  more.innerHTML=(main.video?'Подробнее':'Смотреть ролик')+ico('new');
 }else more.removeAttribute('href');
 watch(false);modal('#detail');zoom(false);
}
function jump(d){
 const s=cards[current],n=s.parent?byName(s.parent):current;
 show((n+d+counter)%counter);
}
q('#prev').onclick=()=>jump(-1);
q('#next').onclick=()=>jump(1);
q('#zoomBtn').onclick=()=>zoom(!q('#photo').classList.contains('large'));
q('#photo').onclick=e=>{
 const b=q('#photo').getBoundingClientRect();zoom(!q('#photo').classList.contains('large'),(e.clientX-b.x)/b.width,(e.clientY-b.y)/b.height);
};
board.onkeydown=e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||!showPlayer.hidden||e.target.matches('select'))return;
 if(e.target.closest('#angles')&&['ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault();
  const keys=Object.keys(parentOf(cards[current]).angles);
  const k=keys.indexOf(cards[current].id),next=(k+keys.length+(e.key==='ArrowRight'?1:-1))%keys.length;
  show(byName(keys[next]));q('#angles [aria-pressed=true]').focus();return;
 }
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();jump(e.key==='ArrowRight'?1:-1)}
};
let from;
q('#photo').addEventListener('touchstart',e=>{from=e.touches.length===1?[e.touches[0].clientX,e.touches[0].clientY]:null},{passive:true});
q('#photo').addEventListener('touchend',e=>{if(!from||q('#photo').classList.contains('large'))return;
 const [x,y]=from,dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;from=null;
 if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.6)jump(dx<0?1:-1)
},{passive:true});
const selects=[];
for(let i=0;i<2;i++){
 const label=el('div','pick'),select=el('select');select.setAttribute('aria-label',i?'Вторая сцена':'Первая сцена');
 const base=el('optgroup');base.label='Все сцены';
 for(const [j,s] of cards.entries())if(!s.parent)base.append(new Option(s.title,String(j)));
 select.append(base);
 for(const s of cards.filter(s=>s.angles)){
  const g=el('optgroup');g.label=s.title;
  for(const id of Object.keys(s.angles).filter(x=>x!==s.id)){
   const idx=byName(id);g.append(new Option(cards[idx].title,String(idx)));
  }
  select.append(g);
 }
 select.onchange=()=>{let idx=+select.value;if(idx===pair[1-i])pair[1-i]=pair[i];pair[i]=idx;paintPair()};
 label.appendChild(select);label.insertAdjacentHTML('beforeend',ico('d'));q('#selectors').appendChild(label);selects.push(select);
}
function paintPair(){
 const [a,b]=pair;
 for(const btn of qq('[data-pair]')){
   const [key1,key2]=btn.dataset.pair.split(' ').map(byName);
   btn.setAttribute('aria-pressed',String((a===key1&&b===key2)||(a===key2&&b===key1)));
 }
 selects[0].value=String(a);selects[1].value=String(b);
 q('#sides').hidden=over;q('#slider').hidden=!over;
 q('#side').setAttribute('aria-pressed',String(!over));q('#over').setAttribute('aria-pressed',String(over));
 if(!over)q('#sides').replaceChildren(entry(cards[a],a),entry(cards[b],b));
 else {
  for(const [name,index] of [['.top',a],['.bottom',b]]){
   const image=q('#slider '+name); image.src=cards[index].img;image.alt=cards[index].title;
  }
 }
 q('#pairTip').textContent=over?'Потяните разделитель, чтобы сравнить кадры.':'Нажмите на кадр, чтобы рассмотреть детали.';
}
for(const btn of qq('[data-pair]'))btn.onclick=()=>{
 pair=btn.dataset.pair.split(' ').map(byName);
 over=true;const u=q('#slider input');u.value='50';u.oninput();paintPair();
};
const handle=q('#slider input');handle.oninput=()=>{q('#slider').style.setProperty('--pct',handle.value+'%')};
q('#swap').onclick=()=>{pair.reverse();paintPair()};
q('#side').onclick=()=>{over=false;paintPair()};q('#over').onclick=()=>{over=true;paintPair()};
const publicPage='https://moss-sys.github.io/logo/city/';
function currentLink(){
 const link=new URL(publicPage);
 if(v!=='g1')link.searchParams.set('v',v);
 if(board.open)link.hash=showPlayer.hidden?'scene-'+cards[current].id:(shortMode?'short-':'film-')+parentOf(cards[current]).id;
 else if(q('#movies').open)link.hash='films';
 else if(mode==='all')link.hash='all';
 else if(mode==='pair'){
  link.searchParams.set('a',cards[pair[0]].id);
  link.searchParams.set('b',cards[pair[1]].id);
  if(over)link.searchParams.set('split',handle.value);
  link.hash='pair';
 }
 return link.href;
}
for(const btn of qq('.send'))btn.onclick=()=>{
 if(!movie.paused)movie.pause();
 const url=currentLink();
 const label=board.open?(showPlayer.hidden?'Кадр · '+cards[current].title:(shortMode?'Обзор · ':'Анимация · ')+parentOf(cards[current]).title):q('#movies').open?'Все анимации':mode==='map'?'Карта района':mode==='all'?'Все сцены':cards[pair[0]].title+' и '+cards[pair[1]].title.toLowerCase();
 q('#shareLabel').textContent=label;
 q('#shareLink').value=url;
 q('#tg').href='https://t.me/share/url?url='+encodeURIComponent(url)+'&text='+encodeURIComponent('Инженерные системы города · '+label);
 q('#copyStatus').textContent='';q('#copyBtn').textContent='Скопировать ссылку';
 modal('#shareBox');
};
q('#shareLink').onclick=e=>e.currentTarget.select();
q('#copyBtn').onclick=async()=>{
 let url=q('#shareLink'),good=false;
 try{await navigator.clipboard.writeText(url.value);good=true}catch{}
 if(!good){
  url.focus();url.select();try{good=document.execCommand('copy')}catch{}
 }
 if(good)q('#copyBtn').textContent='Ссылка скопирована';
 else q('#copyStatus').textContent='Ссылка выделена. Скопируйте её через меню браузера.';
};
function fromLink(){
 const url=new URL(location.href),p=url.searchParams;
 if(url.hash==='#pair'){
  let a=byName(p.get('a')),b=byName(p.get('b'));
  if(a>=0&&b>=0&&a!==b){
   pair=[a,b];over=p.has('split');
   handle.value=over?String(Math.min(100,Math.max(0,Number(p.get('split'))||0))):'50';
   handle.oninput();
  }
 }
 setMode();
 if(location.hash==='#films'){modal('#movies');return}
 const matches=location.hash.match(/^#(scene|film|short)-([a-z]+)$/);
 if(matches&&byName(matches[2])>=0){
  const n=byName(matches[2]);
  show(n);
  if(matches[1]==='film'||matches[1]==='short'){
   if(cards[n].video)watch(true,matches[1]==='short');
   else if(cards[n].film)q('#more').focus();
  }
 }
}
q('#movies').addEventListener('close',()=>{
 if(!q('#movies').open&&location.hash==='#films'){
  try{history.replaceState(null,'',location.pathname+location.search)}catch{}
 }
});
board.addEventListener('close',()=>{
 if(!board.open&&/^#(film|scene|short)-/.test(location.hash)){
  try{history.replaceState(null,'',location.pathname+location.search)}catch{}
 }
});
brand(new URLSearchParams(location.search).get('v')||'g1');
fromLink();
})();
