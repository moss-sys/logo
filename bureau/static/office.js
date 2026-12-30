(()=>{
 const {$,all,event,topics,stamp}=window.GS
 const select=(n)=>{
  all('[data-record]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.record===n))
  all('[data-document]').forEach(x=>x.hidden=x.dataset.document!==n)
 }
 all('[data-record]').forEach((el,i,group)=>{
  event(el,'click',()=>select(el.dataset.record))
  event(el,'keydown',e=>{
   if(!['ArrowDown','ArrowUp'].includes(e.key))return
   e.preventDefault()
   const next=group[(i+group.length+(e.key==='ArrowDown'?1:-1))%group.length]
   next.focus();select(next.dataset.record)
  })
 })
 let active='heat'
 const choose=k=>{
  if(k===active)return
  active=k
  all('[data-object]').forEach(btn=>{
   btn.setAttribute('aria-pressed',btn.dataset.object===k)
   btn.closest('li').classList.toggle('chosen',btn.dataset.object===k)
  })
  all('.volume-model').forEach(btn=>btn.hidden=btn.dataset.model!==k)
  $('#subject-question').textContent=topics[k].question
  $('.screening').dataset.film=k
  $('.screening time').textContent=stamp(topics[k].seconds)
 }
 for(const el of all('[data-object]')){
  event(el,'focus',()=>{if(el.matches(':focus-visible'))choose(el.dataset.object)})
  event(el,'pointerenter',e=>{if(e.pointerType==='mouse'&&matchMedia('(hover:hover) and (min-width:761px)').matches)choose(el.dataset.object)})
  event(el,'click',()=>{
   choose(el.dataset.object)
   if(matchMedia('(max-width:760px)').matches&&$('.exhibit').getBoundingClientRect().top<0){
    $('.exhibit').scrollIntoView({block:'start'})
   }
  })
 }
})()
