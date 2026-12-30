'use strict'
;(()=>{
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const {base,pics,devices,marks,names}=JSON.parse($('#review-data').textContent)
const local=location.protocol==='file:',notice=$('#notice')
let sign='g1',size='w',picked=false,timer
const pairDefault=()=>innerWidth<960?'m':'w'
const parameters=(page)=>{
 const u=new URLSearchParams()
 if(sign!=='g1')u.set('sign',sign)
 if(page==='pair'||(page==='all'&&(size==='m'||picked)))u.set('screen',size)
 return u.size?'?'+u.toString():''
}
const href=(page,real)=>((real?base:'./')+(page==='all'||page==='pair'?'':page+'/')+(real||!local?'':'index.html')+parameters(page))
const read=()=>{
 const query=new URLSearchParams(location.search)
 sign=Object.hasOwn(marks,query.get('sign'))?query.get('sign'):'g1'
 picked=['m','w'].includes(query.get('screen'))
 size=picked?query.get('screen'):location.hash.startsWith('#pair-')?pairDefault():'w'
}
function refresh(change){
 document.documentElement.dataset.device=size
 $('#name').src=pics[sign].logo
 $('#stamp').src=pics[sign].logo
 $('#icon').href=pics[sign].favicon
 for(const x of all('[data-mark]'))x.setAttribute('aria-pressed',String(x.dataset.mark===sign))
 for(const x of all('[data-size]'))x.setAttribute('aria-pressed',String(x.dataset.size===size))
 for(const p of all('[data-proposal]')){
  const id=p.dataset.proposal
  const screen=p.querySelector('img')
  screen.alt=names[id]+', '+marks[sign]+', '+devices[size].toLowerCase()
  screen.src=pics[sign][id][size]
  for(const a of p.querySelectorAll('a'))a.href=href(id,false)
 }
 if(change){
  const u=new URL(location.href)
  u.search=parameters('all')
  try{history.replaceState(null,'',u.href)}catch{}
 }
}
async function clip(page){
 const url=page==='pair'?href('pair',true)+pairHash():href(page,true)
 clearTimeout(timer)
 notice.replaceChildren()
 try{
  await navigator.clipboard.writeText(url)
  notice.textContent=(page==='pair'?'Ссылка на сравнение':page==='all'?'Ссылка на три версии':'Ссылка на сайт «'+names[page]+'»')+' скопирована'
  notice.hidden=false
  timer=setTimeout(()=>notice.hidden=true,2400)
 }catch{
  const input=document.createElement('input'),close=document.createElement('button')
  input.type='text';input.readOnly=true;input.value=url;input.setAttribute('aria-label','Ссылка для копирования')
  close.textContent='Готово'
  close.onclick=()=>notice.hidden=true
  notice.append('Скопируйте ссылку',input,close)
  notice.hidden=false;input.focus();input.select()
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 if(b.dataset.clip){clip(b.dataset.clip);return}
 if(b.dataset.mark)sign=b.dataset.mark
 else if(b.dataset.size){size=b.dataset.size;picked=true}
 else return
 refresh(true)
})
window.addEventListener('popstate',()=>{
 if(preserveMark){preserveMark=false;refresh(true)}else{read();refresh(false)}
 followPair()
})
if(local)$('#district').href=new URL('../city/',base)
else $('#district').href='../city/'
const panel=$('#duet'),pairStart=$('#pair-start'),panes=all('.spread')
const pairHash=()=>'#pair-'+pair.join('-')
let pair=['city','office'],restore='',preserveMark=false
const setURL=(hash,push=false)=>{
 try{
  const a=new URL(location.href)
  a.search=parameters(hash.startsWith('#pair-')?'pair':'all')
  a.hash=hash
  if(push)history.pushState({duet:true},'',a.href)
  else history.replaceState(history.state,'',a.href)
 }catch{}
}
function frameSize(){
 if(!panel.open)return
 const full=size==='m'?390:1440
 for(const holder of all('.spread-view')){
  const w=holder.clientWidth,h=holder.clientHeight
  const factor=Math.min(w/full,1)
  if(!w||!h)continue
  const content=holder.firstElementChild
  if(!content)continue
  content.style.width=full+'px'
  content.style.height=Math.ceil(h/factor)+'px'
  content.style.transform='scale('+factor+')'
 }
}
function drawPair(){
 if(!panel.open)return
 $('.pair-brand img').src=pics[sign].favicon
 $('.pair-brand select').value=sign
 for(const b of all('[data-viewport]'))b.setAttribute('aria-pressed',String(b.dataset.viewport===size))
 panes.forEach((root,i)=>{
  const key=pair[i],link=root.querySelector('a'),address=href(key,false)
  root.querySelector('select').value=key
  link.href=address
  link.setAttribute('aria-label','Открыть сайт «'+names[key]+'» в новой вкладке')
  const box=root.querySelector('.spread-view')
  if(box.querySelector('iframe')?.getAttribute('src')===address)return
  const frame=document.createElement('iframe')
  frame.src=address;frame.title='Сайт «'+names[key]+'»'
  frame.allow='fullscreen'
  box.replaceChildren(frame)
 })
 frameSize()
}
function showPair(){
 if(!panel.open){
  clearTimeout(timer);notice.hidden=true
  panel.append(notice)
  document.documentElement.classList.add('dialog-open')
  panel.showModal()
  $('.pair-end').focus({preventScroll:true})
 }
 drawPair()
}
function hidePair(){
 if(!panel.open)return
 panel.close()
 for(const box of all('.spread-view'))box.replaceChildren()
 document.documentElement.classList.remove('dialog-open')
 clearTimeout(timer);notice.hidden=true
 document.body.append(notice)
 pairStart.focus({preventScroll:true})
}
function followPair(){
 const found=/^#pair-(city|office|depth)-(city|office|depth)$/.exec(location.hash)
 if(!found||found[1]===found[2]){hidePair();return}
 pair=found.slice(1)
 showPair()
}
function endPair(){
 hidePair()
 if(history.state?.duet){preserveMark=true;history.back()}else setURL(restore)
}
function remember(){
 refresh(false)
 setURL(pairHash())
 drawPair()
}
pairStart.addEventListener('click',()=>{
 restore=location.hash
 if(!picked)size=pairDefault()
 setURL(pairHash(),true)
 refresh(false);showPair()
})
panes.forEach((root,i)=>root.querySelector('select').addEventListener('change',e=>{
 const key=e.target.value
 if(key===pair[1-i])pair[1-i]=pair[i]
 pair[i]=key
 remember()
}))
$('.pair-brand select').addEventListener('change',e=>{sign=e.target.value;remember()})
for(const b of all('[data-viewport]'))b.addEventListener('click',()=>{size=b.dataset.viewport;picked=true;remember()})
panel.addEventListener('cancel',e=>{e.preventDefault();endPair()})
$('.pair-end').addEventListener('click',endPair)
window.addEventListener('hashchange',followPair)
window.addEventListener('resize',frameSize,{passive:true})
if('ResizeObserver'in window){
 const watch=new ResizeObserver(frameSize)
 for(const box of all('.spread-view'))watch.observe(box)
}
read();refresh(false);followPair()
})()
