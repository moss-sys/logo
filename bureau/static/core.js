/* Единая механика семи разборов, ракурсов, просмотра и подготовки задания. */
;(()=>{
'use strict'
const $=(s,root=document)=>root.querySelector(s),all=(s,root=document)=>[...root.querySelectorAll(s)]
const event=(node,name,cb,opt)=>node.addEventListener(name,cb,opt)
const data=JSON.parse($('#model').textContent)
const {topics,assets,titles,extras,clients,curves}=data,ids=Object.keys(topics)
const has=(o,k)=>Object.prototype.hasOwnProperty.call(o,k)
const ico=name=>`<svg class="ic" aria-hidden="true" focusable="false"><use href="#i-${name}"/></svg>`
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const base=new URL('.',document.currentScript.src)
const sign=new URL(location.href).searchParams.get('sign')
const variant=/^g[1-4]$/.test(sign)?sign:'g1'
if(variant!=='g1'){
 for(const tag of all('[data-logo]'))tag.src=new URL(variant+'-'+tag.dataset.logo+'.svg',base)
 $('#icon').href=new URL(variant+'-light-mark.svg',base)
}
for(const a of all('[data-report]'))a.href=data.report[variant]
for(const a of all('[data-overview]'))a.href=data.overview[variant]
const selectedPage=document.documentElement.dataset.view
const locallink=location.protocol==='file:'
function urlFor(h){
 const addr=new URL(data.base+selectedPage+'/')
 if(variant!=='g1')addr.searchParams.set('sign',variant)
 addr.hash=h;return addr.href
}
const stamp=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0')
const chapter=n=>stamp(n)+(n%1?','+String(Math.round(n%1*100)).padStart(2,'0').replace(/0$/,''):'')
const menu=$('.menu'),nav=$('#navigation')
function menuToggle(on){
 document.body.classList.toggle('nav-open',on)
 menu.setAttribute('aria-expanded',on)
 menu.setAttribute('aria-label',on?'Закрыть меню':'Открыть меню')
}
event(menu,'click',()=>menuToggle(menu.getAttribute('aria-expanded')!=='true'))
event(document,'click',e=>{if(!menu.contains(e.target))menuToggle(false)})
event(document,'keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){menuToggle(false);menu.focus()}})
event(document,'focusin',e=>{if(!menu.contains(e.target)&&!nav.contains(e.target))menuToggle(false)})
event(matchMedia('(min-width: 981px)'),'change',()=>menuToggle(false))
const detail=$('#detail'),brief=$('#brief'),body=$('#case-content')
const notice=$('.announce',detail)
let active=null,role='public',lastTrigger=null,baseHash='',returnPage=false,timer,custom=false
let wordLib=null,exporting=false,examples=new Map()
function preset(hash){
 if(hash==='#brief')return {}
 const parts=/^#brief\/([a-z]+)\/([a-z]+(?:,[a-z]+){0,8})$/.exec(hash)
 if(!parts||!has(clients,parts[1]))return null
 const keys=parts[2].split(',')
 if(new Set(keys).size!==keys.length||keys.some(k=>!has(extras,k)&&!has(topics,k)))return null
 return {role:parts[1],keys}
}
function type(hash){
 const m=/^#(case|watch|view|result|overview|calc)-([a-z]+)((?:\/[0-9]{1,3}){0,2})$/.exec(hash)
 if(!m)return null
 const [_,mode,name,parameters]=m
 if(parameters&&mode!=='calc')return null
 const k=mode==='view'?ids.find(id=>topics[id].views.includes(name)):name
 if(!has(topics,k)||mode==='overview'&&k!=='gas')return null
 return {mode,k,id:name,params:parameters.split('/').slice(1)}
}
let syncPlayback=null
event(document,'visibilitychange',()=>syncPlayback?.())
function quiet(){
 syncPlayback=null
 all('video',body).forEach(v=>{v.pause();v.removeAttribute('src');v.load()})
}
function hide(clear=true){
 quiet();active=null;examples.clear()
 if(detail.open)detail.close()
 if(brief.open)brief.close()
 document.body.classList.remove('dialog-open')
 document.documentElement.classList.remove('dialog-open')
 if(clear){
  const t=lastTrigger
  lastTrigger=null
  if(t&&t.isConnected)t.focus({preventScroll:true})
 }
}
function end(){
 if(!detail.open&&!brief.open)return
 const dest=baseHash||location.pathname+location.search
 hide()
 if(returnPage){
  returnPage=false;history.back()
 }else history.replaceState(null,'',dest)
}
function setMode(mode,key,user=false){
 if(mode==='calc'&&examples.has(key))key+='/'+examples.get(key).join('/')
 const hash='#'+mode+'-'+key
 if(!type(hash))return
 link(hash,user)
}
function link(hash,user=true){
 const opened=detail.open||brief.open
 if(!opened){
  baseHash=location.hash
  lastTrigger=document.activeElement
  returnPage=true
  history.pushState({gs:true},'',hash)
 }else history.replaceState({gs:true},'',hash)
 openURL(hash,user)
}
function openURL(hash,user=false){
 const input=type(hash)
 const plan=preset(hash)
 const next=plan?brief:input?detail:null
 if(!next){hide();return}
 const prev=brief.open?brief:detail.open?detail:null
 if(prev&&prev!==next)hide(false)
 document.body.classList.add('dialog-open')
 document.documentElement.classList.add('dialog-open')
 if(!next.open)next.showModal()
 if(next===brief){
  $('.announce',brief).classList.remove('show')
  if(plan?.role){
   custom=true
   showRole(plan.role)
   startForm(plan.role,plan.keys)
  }else if(!$('#requirements').dataset.ready)startForm(role,[])
  $('.brief-body',brief).scrollTop=0;$('#requirements').scrollTop=0
  return
 }
 const was=active
 active=input
 const {k,id,mode}=active,topic=topics[k]
 notice.classList.remove('show');notice.replaceChildren()
 const view=mode==='result'||mode==='overview'?'watch':mode
 $('#case-label').textContent=topic.title
 $('#case-output').textContent=topic.output
 $('#detail [data-brief]').dataset.brief=k
 all('[data-mode]',detail).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===view)))
 quiet()
 let scroll=$('.d-scroll',detail)
 if(!was||was.k!==k||was.mode!==mode||mode!=='view')scroll.scrollTop=0
 if(view==='case')caseStudy(k)
 if(view==='calc'){
  const values=window.GenshemaExamples.mount(body,k,input.params,data,values=>{
   examples.set(k,[...values])
   const next='#calc-'+k+'/'+values.join('/')
   if(next!==location.hash)history.replaceState(history.state,'',next)
  },ico)
  examples.set(k,[...values])
 }
 if(view==='view')angles(k,id)
 if(view==='watch')theater(k,mode,user)
}
for(const modal of [brief,detail]){
 event(modal,'cancel',e=>{
  e.preventDefault()
  const back=modal.querySelector('.inside-wide .expand-film')
  if(back)back.click()
  else end()
 })
 event(modal,'click',e=>{if(e.target===modal){const b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)end()}})
}
event(window,'popstate',()=>{returnPage=!!history.state?.gs;openURL(location.hash)})
event(window,'hashchange',()=>{if(!preset(location.hash)&&!type(location.hash))hide();else if(!brief.open&&!detail.open)openURL(location.hash)})
function source(k,id,cls=''){
 return `<img class="${cls}" src="${assets[id]}" alt="${topics[k].title}. ${titles[id]||topics[k].object}" width="1920" height="1080">`
}
function linework(){
 return `<svg class="route-lines" fill="none" viewBox="0 0 1920 1080" aria-hidden="true">${['feed','back'].map((a,i)=>`<g data-pipe="${i}"><path stroke="${i?'#3DABF5':'#F74033'}" stroke-linecap="round" stroke-width="10" d="${curves[a]}"/><path class="pulse-water" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-dasharray="17 93" d="${curves[a]}"/></g>`).join('')}</svg>`
}
const demos={
 heat:[['Подача','heat','В дом','Вода из теплообменника движется к узлу ввода.'],['Обратная линия','heat','В тепловой пункт','Вода из здания возвращается по второй трубе.']],
 water:[['Точка А','water','18 м','Дефицит 2 м до расчётного напора.'],['Точка Б','water','23 м','Запас 3 м в той же контрольной точке.']],
 sewer:[['До застройки','sewer','46 %','Глубина 552 мм при расходе 925 л/с.'],['После застройки','sewer','54 %','Глубина 648 мм при расходе 1 214 л/с.']],
 rain:[['До дождя','dry','Край проезда','Решётка расположена за переходом.'],['Во время дождя','rain','Поверхностный сток','Вода доходит до решётки через край перехода.']],
 gas:[['Пункт','gasstation','Регулятор','Поддерживает заданное давление газа после узла.'],['Котельная','gasinlet','Конечный участок','Проверяем давление на подходе к котельной.']],
 power:[['Без освещения','off','0 кВт','Уличные светильники выключены.'],['Включить свет','on','0,24 кВт','Три светильника по 80 Вт.']],
 waste:[['С отходами','wastescale','184 кг','Показание весов включает тару.'],['Без тары','waste','74 кг','184 кг − 110 кг тары = 74 кг отходов.']]
}
function caseStudy(k){
 const t=topics[k],rows=demos[k]
 const parameters=examples.get(k)
 const start=k==='water'&&parameters?parameters[0]:k==='sewer'&&parameters?.[0]===46?0:
   ['rain','power','sewer','water'].includes(k)?1:0
 body.innerHTML=`<article class="case-essay"><div class="case-focus" data-demo="${k}">
 <div class="demonstrator">${[...new Set(rows.map(r=>r[1]))].map(id=>source(k,id,'demo-image')).join('')}${k==='heat'?linework():''}
 <button class="watch-link" data-film="${k}">${ico('play')}Смотреть фильм <time>${stamp(t.seconds)}</time></button>
 </div>
 <div class="switch" role="group" aria-label="Сравнить варианты">${rows.map(([name],i)=>`<button data-compare="${i}">${name}</button>`).join('')}</div>
 <div class="demo-value" aria-live="polite"><strong></strong><span></span></div></div>
 <div class="case-copy"><h3>${t.question}</h3><p>${t.method}</p><p>${t.finding}</p>
 <div class="read-results"><button class="inline" data-result="${k}">Смотреть выводы ${ico('r')}</button>${k==='heat'?`<a class="inline" data-report href="${data.report[variant]}" target="_blank" rel="noopener">Расчёт в PDF ${ico('new')}</a>`:''}</div></div></article>
 <section class="actions-taken"><h3>Состав работ</h3><p>${t.intro}</p>
 <img src="${t.illustrations}" loading="lazy" alt="" width="1800" height="600">
 <ul>${t.end.items.map(([p,q])=>`<li>${p} ${q}</li>`).join('')}</ul></section>`
 const switchTo=(n,user=true)=>{
  const row=rows[n]
  if(user||!parameters){
   if(k==='water')examples.set(k,[n,3])
   if(k==='sewer')examples.set(k,[n?54:46])
  }
  all('[data-compare]',body).forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.compare===n)))
  all('.demo-image',body).forEach(im=>im.classList.toggle('muted',im.getAttribute('src')!==assets[row[1]]))
  all('[data-pipe]',body).forEach(g=>g.classList.toggle('muted',Number(g.dataset.pipe)!==n))
  $('.demo-value strong',body).textContent=row[2]
  $('.demo-value span',body).textContent=row[3]
 }
 all('[data-compare]',body).forEach(b=>event(b,'click',()=>switchTo(Number(b.dataset.compare))))
 switchTo(start,false)
}
function angles(k,id){
 const t=topics[k],label=titles[id],focused=document.activeElement?.hasAttribute('data-photo')
 body.innerHTML=`<div class="angles">
 <div class="angle-frame" tabindex="0" aria-label="Изображение. После увеличения используйте прокрутку">${source(k,id)}</div>
 <button class="plain enlarge" aria-label="Увеличить изображение" aria-pressed="false">${ico('expand')}</button>
 <div class="angle-choice" role="group" aria-label="Выберите ракурс">${t.views.map(slug=>`<button data-photo="${slug}" aria-pressed="${slug===id}">${titles[slug]}</button>`).join('')}</div></div>`
 const area=$('.angle-frame',body),btn=$('.enlarge',body)
 function zoom(){
  const on=area.classList.toggle('zoomed')
  btn.setAttribute('aria-label',on?'Уменьшить изображение':'Увеличить изображение')
  btn.setAttribute('aria-pressed',on);btn.innerHTML=ico(on?'minus':'expand')
  area.scrollLeft=on?(area.scrollWidth-area.clientWidth)/2:0
  area.scrollTop=on?(area.scrollHeight-area.clientHeight)/2:0
 }
 event(btn,'click',zoom)
 event(area,'dblclick',zoom)
 if(focused) $('[data-photo][aria-pressed="true"]',body).focus({preventScroll:true})
}
let selectedSpeed=1
function controls(vid,topic,short,seek){
 const player=vid.parentNode
 const play=$('.run',player),wide=$('.expand-film',player),range=$('.movie-slider',player)
 const elapsed=$('.movie-now',player),end=$('.movie-end',player),time=$('.movie-guide',player)
 const speed=$('.pace',body)
 let frame=0,second=-1
 vid.controls=false
 const stampBtn=(btn,word,symbol)=>{
  if(btn.title===word)return
  btn.title=word;btn.setAttribute('aria-label',word);btn.innerHTML=ico(symbol)
 }
 function progress(){
  const t=vid.currentTime||0,max=Number(range.max)
  const perc=Math.min(100,t/max*100)
  if(vid.readyState&&Math.abs(Number(range.value)-t)>.005)range.value=t
  time.style.setProperty('--pos',perc+'%')
  const s=Math.floor(t)
  if(s!==second){
   second=s;elapsed.textContent=stamp(t)
   range.setAttribute('aria-valuetext',stamp(t)+' из '+stamp(max))
  }
 }
 function update(){
  progress()
  if(!vid.paused&&vid.isConnected&&!vid.ended&&!document.hidden)frame=requestAnimationFrame(update)
 }
 function status(){
  cancelAnimationFrame(frame)
  const on=!vid.paused&&!vid.ended
  stampBtn(play,on?'Пауза':vid.ended?'Смотреть сначала':'Воспроизвести',on?'pause':vid.ended?'alt':'play')
  update()
 }
 const estimate=short?18:topic.seconds
 function loaded(){
  const max=Number.isFinite(vid.duration)&&vid.duration>0?vid.duration:estimate
  range.max=max;end.textContent=stamp(max)
  speed.value=String(selectedSpeed)
  vid.playbackRate=selectedSpeed
  second=-1;progress()
 }
 function toggle(){
  if(!vid.paused&&!vid.ended)vid.pause()
  else if(vid.ended)seek(0,true)
  else vid.play().catch(()=>{})
 }
 function shift(delta){seek(Math.max(0,Math.min(Number(range.max)-.05,vid.currentTime+delta)),false)}
 function keyboard(e){
  if(e.ctrlKey||e.altKey||e.metaKey)return
  if(e.key===' '||e.key==='Enter'){e.preventDefault();toggle()}
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();shift(e.key==='ArrowLeft'?-3:3)}
 }
 event(play,'click',toggle)
 event(vid,'click',toggle);event(vid,'keydown',keyboard)
 event(speed,'change',()=>{selectedSpeed=Number(speed.value);vid.playbackRate=selectedSpeed})
 for(const name of ['play','pause','ended','playing'])event(vid,name,status)
 for(const name of ['timeupdate','seeked','seeking'])event(vid,name,progress)
 event(vid,'loadedmetadata',loaded)
 syncPlayback=status
 event(range,'input',()=>{seek(Number(range.value),false)})
 event(range,'keydown',e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault();shift(e.key==='ArrowLeft'?-1:1)
  }
 })
 const screen=()=>!!(document.fullscreenElement||document.webkitFullscreenElement||player.classList.contains('inside-wide'))
 const resize=()=>stampBtn(wide,screen()?'Свернуть':'На весь экран',screen()?'shrink':'expand')
 const fallback=on=>{
  player.classList.toggle('inside-wide',on)
  resize()
  wide.focus({preventScroll:true})
 }
 event(player,'fullscreenchange',resize);event(player,'webkitfullscreenchange',resize)
 event(wide,'click',async()=>{
  if(player.classList.contains('inside-wide')){fallback(false);return}
  try{
   if(screen())await (document.exitFullscreen||document.webkitExitFullscreen).call(document)
   else if(player.requestFullscreen||player.webkitRequestFullscreen)await (player.requestFullscreen||player.webkitRequestFullscreen).call(player)
   else fallback(true)
  }catch{if(!screen())fallback(true)}
 })
 loaded();status();resize()
}
function theater(k,mode,play){
 const t=topics[k],short=mode==='overview',last=t.cues.at(-1)[0]
 const url=short?data.gasSummary:t.movie
 body.innerHTML=`<div class="theater">
 <div class="projector">
 <div class="portrait-title" aria-hidden="true">${t.title}</div>
 <video id="main-film" muted playsinline tabindex="0" preload="metadata" width="1920" height="1080" aria-label="${t.title}, фильм без звука" poster="${assets[t.stage]}">Для видео нужен браузер с поддержкой MP4.</video>
 <div class="portrait-copy" aria-hidden="true"><p>${short?'Краткий обзор газопровода от регулятора до котельной.':''}</p><ul hidden>${t.end.items.map(lines=>`<li>${lines.join(' ')}</li>`).join('')}</ul></div>
 ${short?'':`<div class="portrait-steps"><button data-shift="-1">${ico('l')} Назад</button><button data-shift="0">Ещё раз</button><button data-shift="1">Дальше ${ico('r')}</button></div>`}
 <div class="movie-tools">
  <button class="run" type="button" aria-label="Воспроизвести">${ico('play')}</button>
  <span class="movie-now">0:00</span>
  <div class="movie-guide">
    <i aria-hidden="true">${short?'':t.cues.slice(1).map(([time])=>`<b style="left:${time/t.seconds*100}%"></b>`).join('')}</i>
    <input type="range" class="movie-slider" min="0" max="${short?18:t.seconds}" value="0" step="0.01" aria-label="Позиция в фильме">
  </div>
  <span class="movie-end">${stamp(short?18:t.seconds)}</span>
  <button class="expand-film" type="button" aria-label="На весь экран">${ico('expand')}</button>
 </div>
 </div>
 <div class="fallback" hidden>Не удалось загрузить фильм. <a href="${url}">Открыть MP4</a></div>
 <div class="film-sub">${short?'Краткий обзор газопровода от регулятора до котельной.':''}</div>
 <div class="film-keys">
 <button data-from="0">${ico('alt')}Сначала</button>
 ${short?'':`<button data-from="${last}">К итогам ${ico('r')}</button>`}
 ${k==='gas'?`<button data-to-gas="${short?'watch':'overview'}">${short?'Полная версия':'Краткий обзор'}</button>`:''}
 <label>Скорость<select class="pace" aria-label="Скорость воспроизведения"><option value="0.75">0,75×</option><option value="1" selected>1×</option><option value="1.25">1,25×</option><option value="1.5">1,5×</option></select></label>
 </div>
 ${short?'':`<details class="transcript"><summary>Текст и главы фильма ${ico('down')}</summary>
 ${t.cues.map(([n,s],i)=>`<button data-from="${n}" class="cue"><time>${chapter(n)}</time><span>${i===t.cues.length-1?'Итоги работы. ':''}${s}</span></button>`).join('')}
 <div class="film-list"><p>Состав работ</p><ul>${t.end.items.map(lines=>`<li>${lines.join(' ')}</li>`).join('')}</ul></div>
 </details>`}</div>`
 const vid=$('#main-film')
 const sub=$('.film-sub',body)
 const rows=all('.cue',body)
 let before=-1,pending=0
 event(vid,'loadedmetadata',()=>{if(pending){vid.currentTime=Math.min(pending,vid.duration-.05);pending=0}},{once:true})
 function seek(n,run){
  if(vid.readyState>=1)vid.currentTime=Math.min(n,Math.max(0,vid.duration))
  else pending=n
  if(run)vid.play().catch(()=>{})
 }
 function update(){
  if(short)return
  const i=t.cues.reduce((a,[n],j)=>n<=vid.currentTime+.012?j:a,0)
  if(i===before)return
  before=i
  const msg=t.cues[Math.max(0,i)][1]
  if(msg!==sub.textContent)sub.textContent=msg
  const over=i===t.cues.length-1
  $('.portrait-copy p',vid.parentNode).textContent=over?t.end.benefit:msg
  $('.portrait-copy ul',vid.parentNode).hidden=!over
  $('.portrait-copy',vid.parentNode).scrollTop=0
  $('[data-shift="-1"]',vid.parentNode).disabled=i<=0
  $('[data-shift="1"]',vid.parentNode).disabled=over
  rows.forEach((b,j)=>{b.classList.toggle('is-playing',j===i);if(j===i)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')})
 }
 for(const evt of ['timeupdate','seeked','loadedmetadata','ended'])event(vid,evt,update)
 event(vid,'error',()=>{if(vid.hasAttribute('src')&&vid.isConnected)$('.fallback',body).hidden=false})
 all('[data-shift]',body).forEach(b=>event(b,'click',()=>{
  const next=before+Number(b.dataset.shift)
  if(t.cues[next])seek(t.cues[next][0],true)
 }))
 controls(vid,t,short,seek)
 const autoplay=play||!reduced.matches
 vid.src=url
 update()
 seek(mode==='result'?last+(autoplay?0:3.1):0,autoplay)
 all('[data-from]',body).forEach(b=>event(b,'click',()=>{
  const n=+b.dataset.from;seek(n,true);$('.d-scroll',detail).scrollTop=0
  if(b.classList.contains('cue'))vid.focus({preventScroll:true})
 }))
}
const form=$('#requirements')
const everything={...extras,...topics}
const messages=$('#export-message'),standard=messages.textContent
const chosen=()=>all('input[name=topic]:checked',form).map(el=>el.value)
const selectAll=$('#check-all')
function showRole(id){
 if(!has(clients,id))return
 role=id
 all('[data-role]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.role===id))
 all('[data-summary]').forEach(x=>x.hidden=x.dataset.summary!==id)
}
function printList(){
 const selected=chosen()
 selectAll.textContent=selected.length===Object.keys(everything).length?'Снять все отметки':'Выбрать все'
 $('button[type=submit]',form).disabled=exporting||!selected.length
 $('[data-copy-job]',brief).disabled=!selected.length
 $('.announce',brief).classList.remove('show')
 if(brief.open&&location.hash.startsWith('#brief/')){
  const h=selected.length?'#brief/'+$('#customer').value+'/'+selected.join(','):'#brief'
  if(h!==location.hash)history.replaceState(history.state,'',h)
 }
 messages.textContent=selected.length?standard:'Для выгрузки выберите хотя бы одно направление.'
 $('#checklist').innerHTML=clients[$('#customer').value].input.map(s=>`<li>${s}</li>`).join('')
}
function startForm(id,keys,keep=false){
 const initial=keys.length?keys:clients[id].selected
 $('#customer').value=id
 all('input[name=topic]',form).forEach(el=>{el.checked=initial.includes(el.value)||(keep&&el.checked)})
 form.dataset.ready='true';printList()
}
function job(keys,userRole){
 const id=userRole||role
 const edits=custom&&form.dataset.ready&&!userRole
 if(!edits||keys.length)startForm(edits?$('#customer').value:id,keys,!!edits)
 if(userRole)custom=false
 if(keys.length)custom=true
 link('#brief')
}
event($('#customer'),'change',e=>{role=e.target.value;if(!custom)startForm(role,[]);else printList()})
event(selectAll,'click',()=>{
 const on=chosen().length!==Object.keys(everything).length
 all('[name=topic]',form).forEach(el=>el.checked=on)
 custom=true;printList()
})
event(form,'change',e=>{if(e.target.name==='topic'){custom=true;printList()}})
function engine(){
 return wordLib||=(new Promise((resolve,reject)=>{
  const tag=document.createElement('script')
  const unavailable=()=>{wordLib=null;tag.remove();reject(Error('Загрузка'))}
  tag.onload=()=>window.docx?resolve(window.docx):unavailable()
  tag.onerror=unavailable
  tag.src=data.word;document.head.append(tag)
 }))
}
function clean(s){return String(s||'').replace(/[\x00-\x1F\x7F\uFFFE\uFFFF]/gu,' ').trim().replace(/\s+/gu,' ').slice(0,130).replace(/[\uD800-\uDFFF]/gu,'')}
function saveBlob(blob,name){
 const link=document.createElement('a')
 link.href=URL.createObjectURL(blob);link.download=name
 document.body.append(link);link.click();link.remove()
 setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}
event(form,'submit',async e=>{
 e.preventDefault()
 if(exporting)return
 const button=$('button[type=submit]',form)
 const items=chosen().map(k=>everything[k])
 if(!items.length){printList();return}
 const client=clients[$('#customer').value]
 const subject=clean($('#location').value)
 const state={subject,client,items}
 exporting=true;button.disabled=true;messages.textContent='Подготавливаем файл…'
 try{
  const d=await engine()
  state.logo=window.GenshemaMarks?.[variant]
  const file=await d.Packer.toBlob(window.GenshemaWord(d,state))
  if(file.size<6000)throw Error('Размер')
  saveBlob(file,'ГЕНСХЕМА — перечень работ.docx')
  messages.textContent='Документ подготовлен. Его можно отредактировать в Word.'
 }catch(err){
  const txt=['ГЕНСХЕМА — центр развития коммунальной инфраструктуры','Перечень работ для обсуждения задания','',
   'Заказчик — '+client.name,'Территория — '+(subject||'уточняется'),'','Задача',client.brief,'','Что подготовить',...client.input.map(s=>'• '+s),
   ...items.flatMap(t=>['',t.title,'Работы — '+t.action,'Исходные данные — '+t.input,'Результат — '+t.output]),'',
   'Границы работ, сроки и требования к результатам стороны определяют в техническом задании.'].join('\r\n')
  saveBlob(new Blob(['\ufeff',txt],{type:'text/plain;charset=utf-8'}),'ГЕНСХЕМА — перечень работ.txt')
  messages.textContent='Word недоступен. Перечень подготовлен в текстовом формате.'
 }finally{exporting=false;button.disabled=!chosen().length}
})
async function share(job=false){
 const notice=$('.announce',job?brief:detail)
 const h=job?'#brief/'+$('#customer').value+'/'+chosen().join(','):location.hash
 if(job&&!preset(h))return
 const addr=urlFor(h)
 clearTimeout(timer)
 notice.replaceChildren()
 try{
  await navigator.clipboard.writeText(addr)
  notice.textContent=job?'Ссылка скопирована. В ней только тип заказчика и направления работ.':'Ссылка скопирована'
  timer=setTimeout(()=>notice.classList.remove('show'),job?4200:2100)
 }catch{
  const inp=document.createElement('input');inp.value=addr;inp.readOnly=true;inp.setAttribute('aria-label','Ссылка для копирования')
  const x=document.createElement('button');x.textContent='Готово'
  event(x,'click',()=>notice.classList.remove('show'))
  notice.append(job?'Скопируйте ссылку с типом заказчика и направлениями работ. Название объекта останется на вашем устройстве.':'Скопируйте ссылку',inp,x)
  requestAnimationFrame(()=>{inp.focus();inp.select()})
 }
 notice.classList.add('show')
}
event(document,'click',e=>{
 const b=e.target.closest('button,a')
 if(!b)return
 const d=b.dataset
 if('dismiss'in d){end();return}
 if('share'in d){share();return}
 if('copyJob'in d){share(true);return}
 if(d.role){showRole(d.role);return}
 if(d.roleBrief){job([],d.roleBrief);return}
 if('brief'in d){job(d.brief.split(',').filter(x=>has(everything,x)));return}
 if(d.calc){
  let key=d.calc
  if(key==='water'&&document.querySelector('[data-point="b"][aria-pressed=true]'))key+='/1/3'
  setMode('calc',key,true);return
 }
 if(d.case){e.preventDefault();setMode('case',d.case,true);return}
 if(d.film){e.preventDefault();setMode('watch',d.film,true);return}
 if(d.result){setMode('result',d.result,true);return}
 if(d.photo){setMode('view',d.photo,true);return}
 if(!active)return
 const {k,mode}=active
 if(d.mode){setMode(d.mode,d.mode==='view'?topics[k].views[0]:k,true);return}
 if(d.toGas){setMode(d.toGas,'gas',true);return}
 if(d.change){
  const next=ids[(ids.indexOf(k)+Number(d.change)+ids.length)%ids.length]
  const to=mode==='overview'?'watch':mode
  setMode(to,to==='view'?topics[next].views[0]:next,true)
 }
})
event(document,'keydown',e=>{
 if(!detail.open||!active||e.altKey||e.ctrlKey||e.metaKey||!['ArrowLeft','ArrowRight'].includes(e.key))return
 if(e.target.closest('video,input,select,.angle-frame'))return
 if(active.mode==='view'){
  e.preventDefault()
  const list=topics[active.k].views
  const id=list[(list.indexOf(active.id)+list.length+(e.key==='ArrowLeft'?-1:1))%list.length]
  setMode('view',id,true)
 }
})
event(document,'visibilitychange',()=>{if(document.hidden)$('#main-film')?.pause()})
if(preset(location.hash)||type(location.hash))openURL(location.hash)
window.GS={$,all,event,data,topics,ids,assets,role:()=>role,showRole,setMode,stamp,ico,reduced,linework,source}
})()
