/* Естественная прокрутка. Все координаты подробностей получены из 3D-камеры. */
;(()=>{
 const {$,all,event,data,reduced}=window.GS
 const light=$('#light')
 event(light,'click',()=>{
  const state=light.getAttribute('aria-checked')==='true'
  light.setAttribute('aria-checked',String(!state))
  $('.lamps').classList.toggle('unlit',state)
 })
 const plate=$('.axis'),cam=$('.camera'),block=$('.long-read'),sticky=$('.sticky')
 const sections=all('[data-level]'),pins=all('[data-pin]'),steps=all('[data-to]')
 const small=matchMedia('(max-width:760px)')
 const clamp=(n,a,b)=>Math.max(a,Math.min(n,b))
 let queued=0,previous=-1
 const update=()=>{
  queued=0
  const screen=document.documentElement.clientHeight,view=block.getBoundingClientRect()
  if(view.top>1.3*screen||view.bottom<-screen*.3)return
  const top=parseFloat(getComputedStyle(sticky).top)||0
  const mark=small.matches?Math.min(screen-48,top+sticky.offsetHeight+(screen-top-sticky.offsetHeight)*.43):top+sticky.offsetHeight/2
  const height=cam.clientHeight,canvas=plate.offsetHeight
  const centers=sections.map(el=>{const r=el.getBoundingClientRect();return r.top+r.height*.5})
  const keys=sections.map(el=>el.dataset.level)
  const distances=centers.map(y=>Math.abs(mark-y))
  const idx=distances.indexOf(Math.min(...distances))
  const margins=[.32,.46,.64,.65]
  const positions=keys.map((k,i)=>clamp(data.sectionPoints[k][1]*canvas/100-margins[i]*height,0,Math.max(0,canvas-height)))
  let at=centers.findIndex(x=>x>=mark)
  if(at<0)at=centers.length
  let offset=positions[idx]
  if(at>0&&at<centers.length&&!reduced.matches){
   const f=(mark-centers[at-1])/(centers[at]-centers[at-1])
   const v=clamp((f-.07)/.86,0,1)
   offset=positions[at-1]+(positions[at]-positions[at-1])*v*v*(3-2*v)
  }
  plate.style.transform='translate3d(0,'+(-offset).toFixed(2)+'px,0)'
  if(idx!==previous){
   pins.forEach((pin,i)=>pin.classList.toggle('seen',i===idx))
   steps.forEach((a,i)=>i===idx?a.setAttribute('aria-current','step'):a.removeAttribute('aria-current'))
   previous=idx
  }
 }
 const scroll=()=>{if(!queued)queued=requestAnimationFrame(update)}
 const reel=$('.previews'),bar=$('.film-line div'),prev=$('[data-skip="-1"]'),next=$('[data-skip="1"]')
 const frame=()=>{
  const w=reel.clientWidth,m=reel.scrollWidth-w,x=clamp(reel.scrollLeft,0,m)
  bar.style.width=(w/(m+w)*100)+'%'
  bar.style.transform='translateX('+(100*x/w)+'%)'
  prev.disabled=x<2;next.disabled=x>=m-2
 }
 for(const btn of [prev,next])event(btn,'click',()=>{
  const slides=all('.film-cover')
  const first=slides[0].getBoundingClientRect().left
  const stops=slides.map(s=>s.getBoundingClientRect().left-first)
  const x=reel.scrollLeft,d=+btn.dataset.skip,limit=reel.scrollWidth-reel.clientWidth
  const to=d>0?(stops.find(t=>t>x+4)??limit):(stops.findLast(t=>t<x-4)??0)
  reel.scrollTo({left:clamp(to,0,limit),behavior:reduced.matches?'instant':'smooth'})
 })
 event(reel,'scroll',frame,{passive:true})
 event(window,'scroll',scroll,{passive:true})
 event(window,'resize',()=>{scroll();frame()},{passive:true})
 event(window,'pageshow',()=>{scroll();frame()})
 event($('.axis img'),'load',scroll)
 if('ResizeObserver'in window){const obs=new ResizeObserver(scroll);[block,plate,cam].forEach(n=>obs.observe(n))}
 scroll();frame()
})()
