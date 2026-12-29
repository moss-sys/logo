'use strict';
(()=>{
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const root='https://moss-sys.github.io/logo/city/final/';
const posters=$$('.poster'),films=$$('article video'),names=$$('article h2 b'),notes=$$('article p');
const small=matchMedia('(max-width:849px)'),dialog=$('#viewer'),big=$('#big'),hold=$('#hold');
const sources=films.map(v=>v.dataset.src),urls=$$('article img').map(el=>el.getAttribute('src'));
const button=$('#run'),seek=$('#seek'),scrub=$('#scrub'),solo=$('#solo');
const D=12,frame=1/24,lastFrame=D-frame*.5;
let pos=D,one=D,run=false,playing=false,which=0,allAfter=false;
let seq=0,turn=0,tick=0,tock=0,tm,queued=0;
function icon(el,key){el.querySelector('use').setAttribute('href','#'+key)}
function clock(v){return '0:'+String(Math.min(D,Math.max(0,Math.floor(v+.001)))).padStart(2,'0')}
function slider(el,at,value){
 el.value=String(value);el.style.setProperty('--p',String(100*value/D)+'%');
 el.setAttribute('aria-valuetext',clock(value)+' из 0:12');at.textContent=clock(value)
}
function message(text){
 clearTimeout(tm);const el=$('#feedback');(dialog.open?dialog:document.body).append(el);
 el.textContent=text;el.hidden=false;tm=setTimeout(()=>{el.hidden=true},2600)
}
async function share(item=false){
 const url=root+(item?'#'+(which+1):'');
 try{
  if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(url)}
  else{throw new Error()}
  message(item?'Ссылка на этот вариант скопирована':'Ссылка на все три варианта скопирована');
 }catch(e){window.prompt('Скопируйте ссылку',url)}
}
function labelRun(){
 icon(button,run?'pause':pos>=D&&button.dataset.started?'repeat':'play');
 button.querySelector('span').textContent=small.matches?'Смотреть по очереди':run?'Пауза':pos<D?'Продолжить':button.dataset.started?'Ещё раз вместе':'Запустить вместе'
}
function labelSolo(){
 const name=playing?'Пауза':one>=D?'Смотреть с переходом':'Продолжить';
 icon(solo,playing?'pause':one>=D&&solo.dataset.started?'repeat':'play');
 solo.title=name;solo.setAttribute('aria-label',name);$('#toggle').setAttribute('aria-label',name)
}
function mount(v,i){
 v.muted=true;
 if(v.getAttribute('data-loaded')!==String(i)){
  v.setAttribute('data-loaded',String(i));v.src=sources[i];v.preload='auto';v.load()
 }
}
function go(v,x){
 const value=Math.min(lastFrame,Math.max(0,x));
 if(v.readyState>=1){if(Math.abs(v.currentTime-value)>.005)v.currentTime=value}
 else{
  v.dataset.jump=String(value)
  v.onloadedmetadata=()=>{v.onloadedmetadata=null;v.currentTime=Number(v.dataset.jump)}
 }
}
function stopGroup(){
 ++seq;run=false;films.forEach(v=>v.pause());cancelAnimationFrame(tick);labelRun()
}
function placeGroup(t,still=t>=D){
 pos=t;
 films.forEach((v,i)=>{
  if(!still){mount(v,i);go(v,pos)}
  posters[i].classList.toggle('moving',!still)
 });
 slider(seek,$('#at'),pos);labelRun()
}
function endGroup(){stopGroup();placeGroup(D)}
const ready=v=>new Promise((resolve,reject)=>{
 if(v.readyState>=3)return resolve();
 const onready=()=>{clear();resolve()},onerror=()=>{clear();reject(new Error('video'))}
 const timer=setTimeout(onerror,35000)
 function clear(){clearTimeout(timer);v.removeEventListener('canplay',onready);v.removeEventListener('error',onerror)}
 v.addEventListener('canplay',onready);v.addEventListener('error',onerror)
})
async function startAll(from){
 stopGroup();button.dataset.started='1';
 const state=seq
 pos=from;run=true;labelRun()
 films.forEach((v,i)=>{mount(v,i);go(v,from)});
 let loading=setTimeout(()=>{if(seq===state)button.querySelector('span').textContent='Загружаем…'},400)
 try{
  await Promise.all(films.map(ready));
  clearTimeout(loading)
  if(seq!==state)return;
  labelRun()
  posters.forEach(x=>x.classList.add('moving'))
  await Promise.all(films.map(v=>v.play()))
  if(seq!==state)return;
  function move(){
   if(!run||state!==seq)return;
   pos=films[0].currentTime;slider(seek,$('#at'),pos);
   if(films[0].ended||pos>=D-.014){endGroup();return}
   for(let i=1;i<films.length;i++){
    const v=films[i];if(!v.seeking&&v.readyState>=2&&Math.abs(v.currentTime-pos)>.082)go(v,pos)
   }
   tick=requestAnimationFrame(move)
  }
  move()
 }catch(err){
  clearTimeout(loading);if(seq!==state)return;
  endGroup();message('Не удалось запустить три видео. Откройте один вариант.')
 }
}
function toggleGroup(){
 if(small.matches){open(0,0,true,true);return}
 if(run)stopGroup();else startAll(pos>=D-.025?0:pos)
}
function stopOne(){
 ++turn;playing=false;big.pause();cancelAnimationFrame(tock);labelSolo()
}
function placeOne(t){
 one=t;
 if(t<D){mount(big,which);go(big,t);hold.hidden=true}
 else{hold.hidden=false}
 slider(scrub,$('#pos'),t);labelSolo()
}
async function playOne(t){
 stopOne();solo.dataset.started='1';const at=turn;
 placeOne(t);playing=true;labelSolo()
 try{
  await big.play()
  if(at!==turn)return
  function move(){
   if(!playing||at!==turn)return;
   one=big.currentTime;slider(scrub,$('#pos'),one);
   if(!big.ended)tock=requestAnimationFrame(move)
  }
  move()
 }catch(e){
  if(at!==turn)return;stopOne();placeOne(D);message('Нажмите воспроизведение ещё раз')
 }
}
function toggleOne(){if(playing){stopOne()}else playOne(one>=D-.025?0:one)}
function replaceHash(value){
 try{history.replaceState(null,'',location.pathname+location.search+value)}catch(error){}
}
function show(index,t,play,sequence=false){
 stopOne();which=(index+3)%3;allAfter=sequence;
 $('#counter').textContent='0'+(which+1)+' / 03';$('#modalName').textContent=names[which].textContent;
 $('#oneText').textContent=notes[which].textContent;
 hold.src=urls[which];hold.alt=$$('article img')[which].alt;
 big.poster=urls[which];big.setAttribute('aria-label',names[which].textContent);
 const save=$('#download');save.href=sources[which];save.download='ТКО — '+names[which].textContent+'.mp4';
 const full=films[which].dataset.full,link=$('#fullMovie');
 link.hidden=!full;if(full)link.href=full;
 replaceHash('#'+(which+1));delete solo.dataset.started
 if(play)playOne(t>=D?0:t);else placeOne(t)
}
function open(index,t,play,sequence=false){
 stopGroup();clearTimeout(queued)
 if(!dialog.open){dialog.showModal();dialog.focus({preventScroll:true});document.body.classList.add('fixed')}
 show(index,t,play,sequence)
}
function close(){
 if(!dialog.open)return
 stopOne();clearTimeout(queued);allAfter=false;
 dialog.close();$('#feedback').hidden=true;document.body.classList.remove('fixed');replaceHash('');
 big.removeAttribute('src');big.removeAttribute('data-loaded');big.onloadedmetadata=null;big.load()
}
function step(n){
 clearTimeout(queued)
 show(which+n,one,playing)
}
function hashChanged(){
 const match=location.hash.match(/^#([1-3])$/)
 if(match)open(Number(match[1])-1,D,false);else if(dialog.open)close()
}
big.addEventListener('ended',()=>{
 if(!dialog.open||!playing)return;
 const more=allAfter&&which<2;stopOne();placeOne(D);
 if(more)queued=setTimeout(()=>{if(dialog.open&&allAfter)show(which+1,0,true,true)},350)
})
button.onclick=toggleGroup
$('#toEnd').onclick=endGroup;$('#restart').onclick=()=>startAll(0)
$('#shareAll').onclick=()=>share();$('#copyOne').onclick=()=>share(true)
seek.oninput=()=>{stopGroup();placeGroup(Number(seek.value))}
scrub.oninput=()=>{allAfter=false;stopOne();placeOne(Number(scrub.value))}
solo.onclick=$('#toggle').onclick=toggleOne
$('#last').onclick=()=>{allAfter=false;stopOne();placeOne(D)}
$('#prev').onclick=()=>step(-1);$('#next').onclick=()=>step(1)
$('#fullMovie').onclick=()=>{allAfter=false;stopOne()}
$('#closeView').onclick=close
dialog.oncancel=e=>{e.preventDefault();close()}
dialog.addEventListener('click',e=>{if(e.target===dialog)close()})
posters.forEach((el,i)=>{
 const zoom=()=>open(i,pos,run);
 el.onclick=zoom;$$('.zoom')[i].onclick=zoom;$$('.showFilm')[i].onclick=()=>open(i,0,true)
})
const sheet=$('.sheet')
if(!sheet.requestFullscreen&&!big.webkitEnterFullscreen)$('#fs').hidden=true
$('#fs').onclick=async()=>{
 try{
  if(document.fullscreenElement)await document.exitFullscreen();
  else if(sheet.requestFullscreen)await sheet.requestFullscreen()
  else if(big.webkitEnterFullscreen){mount(big,which);go(big,one);await ready(big);big.webkitEnterFullscreen()}
 }catch(e){message('Поверните телефон для просмотра крупным планом')}
}
document.addEventListener('fullscreenchange',()=>$('#fs').setAttribute('aria-label',document.fullscreenElement?'Выйти из полноэкранного режима':'На весь экран'))
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||e.target.matches('input,textarea'))return;
 if(['1','2','3'].includes(e.key)){e.preventDefault();if(dialog.open)show(Number(e.key)-1,one,playing);else open(Number(e.key)-1,pos,run);return}
 if(dialog.open&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){e.preventDefault();step(e.key==='ArrowLeft'?-1:1);return}
 if(e.code==='Space'&&!e.target.matches('button,a,summary')){e.preventDefault();if(dialog.open)toggleOne();else toggleGroup()}
})
small.addEventListener('change',()=>{if(small.matches)endGroup();labelRun()})
window.addEventListener('pagehide',()=>{if(run)stopGroup();if(playing)stopOne()})
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(run)stopGroup();if(playing)stopOne()}})
window.addEventListener('hashchange',hashChanged);labelRun();hashChanged()
})();
