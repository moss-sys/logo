(()=>{
 const {$,all,event}=window.GS
 const stage=$('.district'),label=$('.alter>span')
 for(const b of all('[data-atlas]'))event(b,'click',()=>{
  const plan=b.dataset.atlas==='plan'
  stage.classList.toggle('ortho',plan)
  $('.plan-image').setAttribute('aria-hidden',!plan)
  $('.atlas-image').setAttribute('aria-hidden',plan)
  all('[data-atlas]').forEach(x=>x.setAttribute('aria-pressed',x===b))
  label.textContent=plan?'Выберите объект на плане':'Выберите объект на макете'
 })
 all('.pin,.names button').forEach(el=>{
  const id=el.dataset.case
  const mark=on=>{
   if(on){
    const pin=$('.pin-'+id),pos=pin.getBoundingClientRect()
    const mid=pos.left+pos.width/2,tip=pin.querySelector('span').offsetWidth/2+12
    const region=$('.pins').getBoundingClientRect()
    const safe=Math.min(Math.min(region.right,document.documentElement.clientWidth)-tip,Math.max(mid,tip+Math.max(region.left,0)))
    pin.style.setProperty('--tip-offset',Math.round(safe-mid)+'px')
   }
   all('.pin,.names button').forEach(b=>b.classList.toggle('is-same',b.dataset.case===id&&on))
  }
  event(el,'pointerenter',e=>{if(e.pointerType==='mouse')mark(true)})
  event(el,'pointerleave',()=>mark(false));event(el,'focus',()=>mark(true));event(el,'blur',()=>mark(false))
 })
 for(const b of all('[data-point]'))event(b,'click',()=>{
  all('[data-point]').forEach(x=>x.setAttribute('aria-pressed',b===x))
  const k=b.dataset.point,amount=k==='a'?18:23
  $('.test-meter').dataset.readout=k
  $('#head-value').textContent=amount+' м'
  $('#head-meaning').textContent=amount<20?'Не хватает '+(20-amount)+' м':'Запас '+(amount-20)+' м'
 })
})()
