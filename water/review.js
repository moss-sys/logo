(()=>{
'use strict';
const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)];
const icon=(key,extra='')=>'<svg class="ic '+extra+'" aria-hidden="true"><use href="#'+key+'"/></svg>';
const all=[
 [
  "quarter",
  "Общий вид",
  "Ветвь водопровода под улицей между станцией и домом.",
  "Разрез квартала. Слева насосная станция, справа жилой дом. Под тротуаром видны водопроводная камера и ввод."
 ],
 [
  "evening",
  "Вечер",
  "Машинный зал и жилая улица в сумерках.",
  "Вечерний квартал с освещённой насосной, тёплыми окнами и разрезом грунта."
 ],
 [
  "station",
  "Насосная",
  "Четыре насоса и два коллектора в разрезе станции.",
  "В машинном зале четыре вертикальных насоса. Под передней стеной выходят две напорные линии."
 ],
 [
  "well",
  "Камера под тротуаром",
  "Водопроводная камера с ответвлением к дому.",
  "Тройник распределительной сети, задвижки и скобы для спуска от люка."
 ],
 [
  "inlet",
  "Ввод в дом",
  "Водомерный узел.",
  "В подвале видны фильтр, счётчик воды и закрытая обводная линия над ними."
 ],
 [
  "pump",
  "Насосы и коллекторы",
  "Технологический зал станции.",
  "Многоступенчатые насосы, манометры и общий напорный коллектор в машинном зале."
 ],
 [
  "tap",
  "На верхнем этаже",
  "Вода на кухне.",
  "Струя холодной воды из смесителя наполняет стакан."
 ]
];
const samples=all.slice(0,3);
const chapters=[
 [
  0.0,
  "Насосная станция",
  "Насосы повышают давление воды из городской сети. За подачей следит автоматика станции."
 ],
 [
  5.0,
  "Путь под улицей",
  "Вода из напорного коллектора поступает в сеть. Проследим одну ветвь до нового дома."
 ],
 [
  11.75,
  "В камере",
  "Часть воды идёт дальше по сети. Через ответвление вода поступает к дому. Здесь можно отключить ввод."
 ],
 [
  17.25,
  "Ввод в дом",
  "Фильтр задерживает частицы, счётчик измеряет объём. При обычной работе обводная линия закрыта."
 ],
 [
  22.75,
  "На верхнем этаже",
  "Вода поднимается по стояку к крану. Хватит ли напора, когда расход воды в квартале вырастет?"
 ],
 [
  28.75,
  "Выбор подключения",
  "При пиковом расходе в варианте А не хватает 2 м напора. Вариант Б оставляет запас 3 м на верхнем этаже."
 ],
 [
  36.0,
  "Итоги работы",
  "Сравниваем напор в час пик. В этом примере подходит точка Б."
 ]
];
const library=window.WATER_MEDIA||{};
const urlFor=(base)=>library[base]||'media/'+base+'?rev=5beca36229';
const img=i=>urlFor(all[i][0]+'.webp');
const publicURL='https://moss-sys.github.io/logo/water/';
const params=new URLSearchParams(location.search);
let jumpToStudy=location.hash==='#pressure';
const mode=['look','film','compare'].includes(params.get('tab'))?params.get('tab'):'look';
const ids=Identity.ids;
let tab=mode,index=Math.max(0,samples.findIndex(row=>row[0]===params.get('view'))),variant=ids.includes(params.get('v'))?params.get('v'):'g1',scheme=params.get('scheme')==='1';
let zIndex=0,zoom=1,xPan=0,yPan=0;
const zoomBox=$('#zoom'),zoomPic=$('#zoomPicture'),movie=$('#movie'),area=$('#canvasArea');
const safeNum=(x,min,max)=>Math.max(min,Math.min(x,max));
const pad=i=>String(i).padStart(2,'0');
function newSearch(){
 const s=new URLSearchParams();
 if(tab!=='look')s.set('tab',tab);
 if(tab==='look')s.set('view',all[index][0]);
 if(tab!=='film'&&scheme)s.set('scheme','1');
 s.set('v',variant);
 if(use!=='peak')s.set('use',use);
 if(point!=='b')s.set('point',point);
 return '?'+s.toString();
}
function historyUpdate(){
 try{if(location.protocol.startsWith('http'))history.replaceState(null,'',location.pathname+newSearch()+(jumpToStudy?'#pressure':''))}catch{}
 document.body.dataset.mode=tab;
 document.body.dataset.shot=all[index][0];
 document.title='Водоснабжение квартала · '+(tab==='film'?'Анимация':tab==='compare'?'Сравнение':all[index][1]);
}
const marker=(s,i,where,dir,ratio)=>{
 let xy=(a,b,t)=>a.map((v,k)=>v+(b[k]-v)*t);
 const len=s.map((p,j)=>j?Math.hypot(p[0]-s[j-1][0],p[1]-s[j-1][1]):0);
 const total=len.reduce((v,k)=>v+k,0);
 let pnt=where*total,start=0;
 for(let j=1;j<s.length;j++){
  if(start+len[j]>=pnt&&len[j]>.1){
   const q=xy(s[j-1],s[j],(pnt-start)/len[j]),ang=Math.atan2(s[j][1]-s[j-1][1],s[j][0]-s[j-1][0])*180/Math.PI;
   return '<path transform="translate('+q.join(' ')+')rotate('+ang+')scale('+ratio+')" d="M-9 -8 2 0 -9 8" stroke="#fff" stroke-width="4.3" fill="none"/>';
  }
  start+=len[j];
 }
 return '';
};
function pipes(i){
 if(i===6)return '';
 const spec=WATER_AXES[all[i][0]],w=[7.3,8.35,11.38,11.85,9.85,12.61][i],sky='#5dcaff',mint='#99e7d4';
 if(!spec)return '';
 // Выбираются только видимые фрагменты. Все координаты рассчитаны прямо в Blender.
 let legs=i===3?[[[spec.main.at(-3),spec.main.at(-1)],sky],[spec.continuation,mint],[spec.service.slice(0,4),sky]]
 :i===4?[[spec.service.slice(2),sky]]
 :i===5?[[spec.feed,sky],[spec.main,sky]]
 :[[spec.feed,sky],[spec.main,sky],[spec.service,sky],[spec.continuation,mint]];
 if(i===2)legs=legs.slice(0,2);
 const group=legs.map(([path,col],j)=>{
  const key=path.map(p=>p.join(',')).join(' ');
  const total=path.reduce((sum,p,k)=>k?sum+Math.hypot(p[0]-path[k-1][0],p[1]-path[k-1][1]):0,0);
  const count=Math.max(1,Math.min(62,Math.round(total/(i>=2?175:132))));
  const arrows=total>52?Array.from({length:count},(_,n)=>marker(path,i,(n+.52)/count,j,i>=2?1.38:1.04)).join(''):'';
  return '<g fill="none"><polyline stroke="#111a24" stroke-opacity=".86" stroke-width="'+(w+4.0)+'" points="'+key+'"/><polyline stroke="'+col+'" stroke-width="'+w+'" points="'+key+'"/><polyline class="stream" stroke="#fff" stroke-opacity=".88" stroke-width="'+(w*.46)+'" points="'+key+'"/>'+arrows+'</g>';
 }).join('');
 const points=i===3?['branch','valve']:i===4?['metered']:i<2?['inside','branch','metered']:['inside'];
 const pins=points.map(key=>{const [x,y]=spec[key][0];return '<circle cx="'+x+'" cy="'+y+'" r="'+(w*1.04+2)+'" fill="'+sky+'" stroke="#172c3a" stroke-width="4"/><circle cx="'+x+'" cy="'+y+'" r="'+(w*.54)+'" fill="#fff"/>'}).join('');
 return '<svg class="pipes" aria-hidden="true" viewBox="0 0 1920 1080" stroke-linejoin="round" stroke-linecap="round">'+group+pins+'</svg>';
}
function plate(i,lazy=true){return '<img draggable="false" alt="'+all[i][3]+'" src="'+img(i)+'" '+(lazy?'loading="lazy"':'fetchpriority="high"')+' width="1920" height="1080">'+pipes(i)}
function renderGallery(){
 $('#picks').innerHTML=samples.map((r,i)=>'<button class="pick" data-pick="'+i+'" aria-pressed="false"><img src="'+img(i)+'" alt=""><span><small>'+pad(i+1)+'</small>'+r[1]+'</span></button>').join('');
 const item=(r,i)=>'<article><button class="plate" data-zoom="'+i+'" aria-label="Увеличить. '+r[1]+'">'+plate(i)+'</button><div class="detailText"><h3>'+(i<3?'<span>0'+(i+1)+'</span>':'')+r[1]+'</h3>'+(i<3?'<button data-pick="'+i+'">Выбрать '+icon('arrow')+'</button>':'<button data-zoom="'+i+'" aria-label="Развернуть. '+r[1]+'">'+icon('expand')+'</button>')+'</div>'+(i<3?'<p>'+r[2]+'</p>':'')+'</article>';
 $('#compareGrid').innerHTML=samples.map(item).join('');
 $('#details').innerHTML=all.slice(3).map((r,i)=>item(r,i+3)).join('');
 $('#brandOptions').innerHTML=ids.map(id=>'<button data-logo="'+id+'" aria-pressed="false">'+Identity.logo(id,'dark')+'<span>'+Identity.variants[id].title+'</span></button>').join('');
 $('#chapters').innerHTML=chapters.map(([sec,title],i)=>'<button data-step="'+i+'"><span>0:'+pad(Math.floor(sec))+(sec%1?','+String(Math.round(sec%1*100)).padStart(2,'0').replace(/0$/,''):'')+'</span>'+title+'</button>').join('');
}
function changeVariant(id){
 variant=id;$('#brand').innerHTML=Identity.logo(id,'dark');
 const v=Identity.variants[id];
 $('#changeBrand').setAttribute('aria-label','Сменить логотип. '+v.brand.name+' · '+v.title);
 $$('[data-logo]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.logo===id)));
 historyUpdate();
}
function renderView(){
 $('#big').innerHTML=plate(index,false);
 $('#describe').textContent=all[index][2];
 $('#saveShot').href=img(index);$('#saveShot').download='Водоснабжение — '+all[index][1]+'.webp';
 $('#saveShot').setAttribute('aria-label','Скачать изображение без подсветки');
 $('#pos').textContent=pad(index+1)+' / 03';
 $$('.pick').forEach(el=>el.setAttribute('aria-pressed',String(Number(el.dataset.pick)===index)));
 historyUpdate();
}
function changeView(i){
 index=(i+3)%3;
 const switching=tab!=='look';
 changeTab('look',false);renderView();
 if(switching)window.scrollTo(0,0);
}
function setScheme(k){
 scheme=!!k;
 document.body.classList.toggle('withScheme',scheme);
 $$('[data-scheme]').forEach(btn=>btn.setAttribute('aria-pressed',String(scheme)));
 $$('.legend').forEach(el=>el.hidden=!scheme);
 historyUpdate();
}
function ensureFilm(){
 if(!movie.getAttribute('src')){
  movie.src=urlFor('water.mp4');movie.preload='metadata';
  $('#saveMovie').href=urlFor('water.mp4');movie.poster=img(5);
 }
}
function changeTab(next,scroll=true){
 if(!['look','compare','film'].includes(next))return;
 tab=next;if(scroll)jumpToStudy=false;
 for(const id of ['look','compare','film'])$('#'+id).hidden=tab!==id;
 $$('[data-tab]').forEach(b=>b.dataset.tab===tab?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
 if(tab==='film'){ensureFilm();showCue(movie.currentTime||0)}else if(!movie.paused)movie.pause();
 historyUpdate();if(scroll)window.scrollTo(0,0);
}
let current=-1;
function showCue(t){
 const i=chapters.reduce((n,a,idx)=>a[0]<=t?idx:n,0);
 if(i===current)return;current=i;screenNotes(i);
 $('#words').textContent=chapters[i][2];
 $$('[data-step]').forEach((el,k)=>{el.classList.toggle('active',k===i);if(k===i)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current')});
}
async function runMovie(sec){
 if(tab!=='film')changeTab('film');
 ensureFilm();
 if(typeof sec==='number'){movie.currentTime=sec;showCue(sec)}
 else if(movie.ended)movie.currentTime=0;
 $('#start').hidden=true;movie.controls=false;
 try{await movie.play()}catch{movie.controls=false;$('#start').hidden=true;playerState()}
}
movie.controls=false;
movie.addEventListener('timeupdate',()=>showCue(movie.currentTime));
movie.addEventListener('seeking',()=>showCue(movie.currentTime));
movie.addEventListener('playing',()=>{$('#start').hidden=true;movie.controls=false});
const playBtn=$('#playPause'),slider=$('#timeline'),block=$('#playerBlock');
function track(){
 const t=movie.currentTime||0;
 slider.value=t;slider.style.setProperty('--played',(t/Number(slider.max)*100)+'%');
 $('#movieClock').textContent='0:'+pad(Math.floor(t));slider.setAttribute('aria-valuetext','0:'+pad(Math.floor(t))+' из 0:'+slider.max);
}
function playerState(){
 playBtn.innerHTML=icon(movie.paused?'play':'pause');
 playBtn.setAttribute('aria-label',movie.ended?'Сначала':movie.paused?'Воспроизвести':'Пауза');
}
function playback(){
 if(movie.paused)runMovie();else movie.pause();
}
for(const ev of ['timeupdate','seeked','seeking','loadedmetadata'])movie.addEventListener(ev,track);
for(const ev of ['play','pause','ended'])movie.addEventListener(ev,playerState);
let resumeOnSeek=false;
slider.onpointerdown=()=>{resumeOnSeek=!movie.paused;movie.pause()};
slider.oninput=()=>{$('#start').hidden=true;movie.currentTime=Number(slider.value);showCue(movie.currentTime);track()};
slider.onchange=()=>{if(resumeOnSeek)runMovie();resumeOnSeek=false};
slider.onpointercancel=()=>{resumeOnSeek=false};
const rateFilm=$('#paceFilm');
function setFilmRate(){movie.playbackRate=Number(rateFilm.value)}
rateFilm.addEventListener('change',setFilmRate);
movie.addEventListener('loadedmetadata',setFilmRate);
slider.addEventListener('keydown',e=>{
 if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
 e.preventDefault();
 slider.value=String(Math.max(0,Math.min(Number(slider.max),movie.currentTime+(e.key==='ArrowRight'?1:-1))));
 slider.oninput();
});
playBtn.onclick=movie.onclick=playback;
const closingBenefit="Расчёт напора и выбор точки подключения";
/* На телефоне сохраняем крупный текст и управление, даже если API полного экрана недоступен. */
const fullFilm=$('#fullMovie');
const isCinema=()=>document.fullscreenElement||document.webkitFullscreenElement||block.classList.contains('large-mode');
function screenName(){
 fullFilm.setAttribute('aria-label',isCinema()?'Выйти из полноэкранного режима':'Видео на весь экран');
}
function insideFrame(on){
 block.classList.toggle('large-mode',on);
 document.documentElement.classList.toggle('cinema-on',on);
 for(const el of $$('body a,body button,body input,body select,body summary')){
  if(block.contains(el))continue;
  if(on){if(!el.inert){el.inert=true;el.dataset.dimmed='on'}}
  else if(el.dataset.dimmed==='on'){el.inert=false;delete el.dataset.dimmed}
 }
 screenName();
 fullFilm.focus({preventScroll:true});
}
fullFilm.onclick=async()=>{
 if(block.classList.contains('large-mode')){insideFrame(false);return}
 try{
  if(document.fullscreenElement||document.webkitFullscreenElement)await (document.exitFullscreen||document.webkitExitFullscreen).call(document);
  else if(block.requestFullscreen||block.webkitRequestFullscreen)await (block.requestFullscreen||block.webkitRequestFullscreen).call(block);
  else insideFrame(true);
 }catch{if(!isCinema())insideFrame(true)}
};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&block.classList.contains('large-mode')){e.preventDefault();insideFrame(false)}});
document.addEventListener('fullscreenchange',screenName);
document.addEventListener('webkitfullscreenchange',screenName);
for(const b of $$('[data-move-cue]')){
 b.addEventListener('click',()=>{const item=chapters[Math.max(0,current)+Number(b.dataset.moveCue)];if(item)runMovie(item[0])});
}
function screenNotes(i){
 const final=i===chapters.length-1,inside=$('#noteFilm');
 $('#noteTitle').textContent=chapters[i][1];
 $('#noteBody').textContent=final?closingBenefit:chapters[i][2];
 $('#notePoints').hidden=!final;
 $('[data-move-cue="-1"]').disabled=i===0;
 $('[data-move-cue="1"]').disabled=final;
 inside.scrollTop=0;
}
movie.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey)return;
 if(e.code==='Space'||e.code==='Enter'){e.preventDefault();playback()}
 if(e.code==='ArrowRight'||e.code==='ArrowLeft'){
  e.preventDefault();if(!movie.readyState)return;
  movie.currentTime=Math.max(0,Math.min(movie.duration,movie.currentTime+(e.code==='ArrowRight'?3:-3)));
 }
});

movie.addEventListener('ended',()=>{$('#start').hidden=true;movie.controls=false;showCue(movie.duration);track()});
movie.addEventListener('error',()=>{$('#words').textContent='Если браузер не воспроизводит ролик, откройте файл MP4.'});
function share(asStudy=false){
 if(!movie.paused)movie.pause();
 const v=Identity.variants[variant];
 $('#shareWhat').textContent=[v.brand.name+' · '+v.title,tab==='look'?all[index][1]:tab==='compare'?'Три ракурса':'Анимация',scheme&&tab!=='film'?'с движением воды':''].filter(Boolean).join(' — ');
 if(asStudy===true)$('#shareWhat').textContent='Напор на верхнем этаже · '+(use==='peak'?'Пиковый расход':'Обычный расход')+' · Точка '+labels[point];
 const url=publicURL+newSearch()+(asStudy===true?'#pressure':'');$('#link').value=url;
 $('#telegram').href='https://t.me/share/url?url='+encodeURIComponent(url)+'&text='+encodeURIComponent('Водоснабжение квартала');
 $('#result').textContent='';$('#copyLink span').textContent='Скопировать ссылку';
 $('#send').showModal();
}
async function copy(){
 let ok=false;
 try{await navigator.clipboard.writeText($('#link').value);ok=true}catch{
  $('#link').focus();$('#link').select();
  try{ok=document.execCommand('copy')}catch{}
 }
 $('#result').textContent=ok?'Ссылка скопирована.':'Ссылка выделена. Скопируйте её вручную.';
 if(ok)$('#copyLink span').textContent='Скопировано';
}
function updateZoom(){
 const rx=Math.max(0,(zoomPic.offsetWidth*zoom-area.clientWidth)/2),ry=Math.max(0,(zoomPic.offsetHeight*zoom-area.clientHeight)/2);
 xPan=safeNum(xPan,-rx,rx);yPan=safeNum(yPan,-ry,ry);
 zoomPic.style.transform='translate3d('+xPan+'px,'+yPan+'px,0) scale('+zoom+')';
 $('#resetZ').textContent=Math.round(zoom*100)+'%';
 $('#minusZ').disabled=zoom<=1;$('#plusZ').disabled=zoom>=6;
 zoomPic.classList.toggle('moving',zoom>1);
}
function setZoom(next,x=0,y=0){
 const before=zoom;zoom=safeNum(next,1,6);
 xPan=x-(x-xPan)*zoom/before;yPan=y-(y-yPan)*zoom/before;
 updateZoom();
}
function resetZoom(){zoom=1;xPan=yPan=0;updateZoom()}
function zoomShot(i){
 zIndex=(i+all.length)%all.length;
 if(!movie.paused)movie.pause();
 $('#zoomName').textContent=all[zIndex][1];
 zoomPic.innerHTML=plate(zIndex,false);
 if(!zoomBox.open)zoomBox.showModal();
 resetZoom();
}
let pts=new Map(),initial=null,suppress=false,gestureStart=null;
const localP=e=>{
 const b=area.getBoundingClientRect();
 return {x:e.clientX-b.left-b.width/2,y:e.clientY-b.top-b.height/2};
};
function pinch(){
 const [a,b]=[...pts.values()];
 return {dist:Math.hypot(a.x-b.x,a.y-b.y)||1,x:(a.x+b.x)/2,y:(a.y+b.y)/2};
}
area.addEventListener('pointerdown',e=>{
 if(e.button!==0)return;
 const q=localP(e);pts.set(e.pointerId,q);
 area.setPointerCapture(e.pointerId);
 if(pts.size===1){initial=q;suppress=false}
 if(pts.size===2){gestureStart=pinch();suppress=true}
});
area.addEventListener('pointermove',e=>{
 if(!pts.has(e.pointerId))return;
 const prev=pts.get(e.pointerId),now=localP(e);pts.set(e.pointerId,now);
 if(pts.size===2&&gestureStart){
  const next=pinch();
  xPan+=next.x-gestureStart.x;yPan+=next.y-gestureStart.y;
  setZoom(zoom*next.dist/gestureStart.dist,next.x,next.y);gestureStart=next;return;
 }
 if(initial&&Math.hypot(now.x-initial.x,now.y-initial.y)>5)suppress=true;
 if(pts.size===1&&zoom>1){xPan+=now.x-prev.x;yPan+=now.y-prev.y;updateZoom()}
});
function endPointer(e){
 if(!pts.has(e.pointerId))return;
 const n=localP(e);
 if(pts.size===1&&!suppress&&e.type==='pointerup'){
  if(zoom>1)resetZoom();else setZoom(2.4,n.x,n.y);
 }
 pts.delete(e.pointerId);gestureStart=null;
 if(!pts.size)initial=null;
}
area.addEventListener('pointerup',endPointer);area.addEventListener('pointercancel',endPointer);
area.addEventListener('wheel',e=>{
 e.preventDefault();const p=localP(e);setZoom(zoom*Math.exp(-e.deltaY*.002),p.x,p.y);
},{passive:false});
zoomBox.addEventListener('close',()=>{pts.clear();zoomPic.innerHTML=''});
window.addEventListener('resize',()=>{if(zoomBox.open)updateZoom()});
$('#minusZ').onclick=()=>setZoom(zoom/1.5);$('#plusZ').onclick=()=>setZoom(zoom*1.5);
$('#resetZ').onclick=resetZoom;
$('#prevZ').onclick=()=>zoomShot(zIndex-1);$('#nextZ').onclick=()=>zoomShot(zIndex+1);
$('#big').onclick=$('#expandShot').onclick=()=>zoomShot(index);
$('#changeBrand').onclick=()=>$('#brands').showModal();
$('#share').onclick=share;$('#copyLink').onclick=copy;$('#link').onclick=e=>e.target.select();
$('#nextShot').onclick=()=>changeView(index+1);$('#backShot').onclick=()=>changeView(index-1);
$('#start').onclick=()=>runMovie();
document.addEventListener('click',e=>{
 const bt=e.target.closest('button');
 if(!bt)return;
 const a=bt.dataset;
 if('tab'in a)changeTab(a.tab);
 if('play'in a)runMovie(0);
 if('pick'in a)changeView(+a.pick);
 if('step'in a){
  runMovie(chapters[+a.step][0]);
  if(innerWidth<961&&$('.player').getBoundingClientRect().top<0)$('.player').scrollIntoView({block:'start'});
 }
 if('zoom'in a)zoomShot(+a.zoom);
 if('scheme'in a)setScheme(!scheme);
 if('logo'in a){changeVariant(a.logo);$('#brands').close()}
 if('close'in a)bt.closest('dialog').close();
});
document.addEventListener('keydown',e=>{
 if(e.metaKey||e.altKey||e.ctrlKey)return;
 const step=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
 if(zoomBox.open){
  if(step)zoomShot(zIndex+step);
  if(e.key==='+'||e.key==='=')setZoom(zoom*1.5);
  if(e.key==='-')setZoom(zoom/1.5);
  if(e.key==='0')resetZoom();return;
 }
 if($('dialog[open]'))return;
 if(tab==='look'&&step&&!e.target.closest('#pressure'))changeView(index+step);
 if(tab==='film'&&e.code==='Space'&&document.activeElement===document.body){e.preventDefault();playback()}
});
for(const el of document.querySelectorAll('.popup'))el.addEventListener('click',e=>{if(e.target!==el)return;const b=el.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)el.close()});
// Два заданных режима условной сети. Их результат переносится на кран верхнего этажа.
const headData={base:{a:40,b:41,loss:2},peak:{a:35,b:40,loss:3}};
const study=$('#pressure'),rise=14,goal=20;
let use=params.get('use')==='base'?'base':'peak',point=params.get('point')==='a'?'a':'b';
const labels={a:'А',b:'Б'};
function drawCase(write=true){
 const d=headData[use],h=k=>d[k]-rise-d.loss;
 study.dataset.selected=point;
 for(const t of ['point','use']){
  $$('[data-'+t+']').forEach(el=>el.setAttribute('aria-pressed',el.dataset[t]===(t==='point'?point:use)));
 }
 $('#bars').innerHTML=['a','b'].map(k=>{
  const y=h(k),difference=y-goal;
  return '<button type="button" class="bar leg-'+k+(y<goal?' deficit':'')+'" data-key="'+k+'" aria-pressed="'+(k===point)+'"><span class="bTop"><span>Точка '+labels[k]+'</span><strong>'+y+' м</strong></span><span class="ruler"><i style="--width:'+y/30*100+'%"></i></span></button>'
 }).join('');
 const state=h(point),margin=state-goal;
 $('#math').textContent='Точка '+labels[point]+'. Из '+d[point]+' м напора, приведённого к полу первого этажа, вычитаем '+rise+' м подъёма до крана и '+d.loss+' м потерь внутри дома. Остаётся '+state+' м.';
 $('#readout').textContent=(use==='peak'?'При пиковом расходе':'При обычном расходе')+' в точке '+labels[point]+(margin<0?' не хватает '+(-margin)+' м.':' запас составляет '+margin+' м.')+(use==='peak'&&point==='a'?' У точки Б остаётся запас 3 м.':use==='peak'?' В точке А не хватает 2 м.':' Обе точки подходят по напору.');
 if(write)historyUpdate();
}
study.addEventListener('click',e=>{
 const mapped=e.target.closest('[data-map]');
 if(mapped){point=mapped.dataset.map;drawCase();return}
 const hit=e.target.closest('button');
 if(!hit)return;
 const focused=hit.dataset.key;
 if(focused)point=focused;
 else if(hit.dataset.point)point=hit.dataset.point;
 else if(hit.dataset.use)use=hit.dataset.use;
 else return;
 drawCase();
 if(focused)$('[data-key="'+focused+'"]').focus({preventScroll:true});
});
drawCase(false);
for(const button of $$('[data-go-pressure]')){
 button.onclick=()=>{
  if(!movie.paused)movie.pause();
  jumpToStudy=true;
  historyUpdate();
  study.focus({preventScroll:true});
  study.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
 };
}
$('#shareStudy').onclick=()=>share(true);
renderGallery();renderView();changeVariant(variant);setScheme(scheme);changeTab(mode,false);
if(jumpToStudy)requestAnimationFrame(()=>study.scrollIntoView({block:'start'}));
})();
