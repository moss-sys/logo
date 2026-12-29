// Переключение между готовыми сценами. Исходная ссылка сохраняет вкладку, знак и ракурс.
(()=>{
'use strict';
const q=s=>document.querySelector(s),share=q('#share'),mast=q('header.mast');
if(!share||q('#networkMenu')||!mast)return;
const systems=[
 ['heat','Теплоснабжение','Тепло','От теплообменника к радиатору','evening.webp'],
 ['water','Водоснабжение','Вода','От насосной до крана','evening.webp']
];
const here=window.WATER_AXES?'water':'heat',info=systems.find(s=>s[0]===here);
const offline=!!(window.WATER_MEDIA||window.HEAT_MEDIA);
const base='https://moss-sys.github.io/logo/';
const make=(tag,cls)=>Object.assign(document.createElement(tag),{className:cls});
const sheet=make('style','netStyle');
sheet.textContent=`
#networkMenu .net-map{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:15px 19px;margin-top:16px;border:1px solid #44484e;border-radius:10px;font-size:17px;font-weight:550;letter-spacing:-.02em;color:#eef1f4}
#networkMenu .net-map:hover{background:#24272b;border-color:#78818a}#networkMenu .net-map b{font-weight:550}
#networkMenu .net-map .ic{width:20px;height:20px}#networkMenu .net-map small{display:block;color:#b4bdc8;margin-top:4px;font-size:14px;font-weight:400}#networkMenu .net-map span{min-width:0}#networkMenu .net-map small,#networkMenu .net-map b{line-height:1.32}
@media(max-width:670px){#networkMenu .net-map{margin-top:10px;padding:13px;font-size:15px}#networkMenu .net-map small{font-size:12px}}
.net-switch{display:flex;align-items:center;justify-self:end;gap:clamp(15px,1.8vw,33px)}.net-trigger{font-size:15px;min-height:40px;line-height:1.13;color:#e5e7eb;gap:7px;letter-spacing:-.02em}.net-trigger:hover{color:white}.net-trigger .ic{width:16px;height:16px;color:#b8bec5}
.net-trigger .brief{display:none}#networkMenu{width:min(780px,calc(100% - 32px));border-radius:16px;padding:clamp(20px,3vw,34px)}
#networkMenu h2{font-size:clamp(24px,2.4vw,36px);line-height:1.14}#networkMenu .dialogHead{margin:0 0 24px;padding:0;border:0}
#networkMenu .net-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.net-card{display:flex;flex-direction:column;text-align:left;align-items:start;color:#eceff3;background:#24272b;border:1px solid #44484e;border-radius:10px;overflow:hidden;padding:0 0 20px;gap:0;position:relative}
.net-card img{display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:contain;background:#15171a}.net-card strong{display:flex;gap:8px;align-items:center;justify-content:space-between;font-size:clamp(17px,1.54vw,21px);line-height:1.2;font-weight:550;letter-spacing:-.025em;margin:19px 0 0;padding:0 18px;width:100%}.net-card small{font-size:14px;color:#b4bdc8;margin:8px 18px 0;line-height:1.36}.net-card:hover,.net-card:focus-visible{background:#303438;border-color:#78818a}.net-card[aria-current=page]{border-color:#f04a52}.net-card[aria-current=page] strong>svg{color:#ff696e}
@media(max-width:1270px){.net-trigger .full{display:none}.net-trigger .brief{display:inline}.net-switch{gap:15px}}
@media(max-width:1030px){.mast .net-switch .share{font-size:0;gap:0;min-width:40px;min-height:40px;padding:0}.net-switch .share .ic{width:17px;height:17px}}
@media(max-width:860px) and (min-width:671px){.mast{gap:9px}.mast nav{gap:14px}.mast nav button{font-size:13px}.mast .net-switch{gap:9px}.mast .net-trigger{font-size:14px;gap:3px}.mast #brand svg{max-width:136px}}
@media(max-width:670px){.net-trigger{font-size:14px;gap:4px}.net-switch{gap:12px}#networkMenu .net-grid{grid-template-columns:minmax(0,1fr);gap:10px}.net-card{display:grid;grid-template-columns:33% 1fr;grid-template-rows:auto auto;align-items:center;gap:0 15px;padding:12px}.net-card strong{font-size:16px;margin:0;padding:0;align-self:end}.net-card strong>svg{display:none}.net-card img{grid-row:span 2;border-radius:6px;min-height:60px}.net-card small{font-size:12px;margin:6px 0 0;align-self:start}#networkMenu .dialogHead{margin-bottom:16px}}
@media(max-width:365px){#networkMenu{padding:14px}.net-switch{gap:9px}.net-trigger{font-size:13px}.net-card{gap:0 10px;padding:9px}.net-card strong{font-size:14px}.net-card small{font-size:11px}}
`;
document.head.append(sheet);
const sw=make('div','net-switch'),trigger=make('button','net-trigger'),dlg=make('dialog','net-modal');
dlg.id='networkMenu';dlg.setAttribute('aria-labelledby','networkTitle');
trigger.id='otherNetworks';trigger.type='button';trigger.title='Выбрать направление';trigger.setAttribute('aria-label','Выбрать направление. Сейчас — '+info[1]);trigger.setAttribute('aria-haspopup','dialog');
trigger.innerHTML='<span class="full">'+info[1]+'</span><span class="brief">'+info[2]+'</span><svg class="ic"><use href="#drop"/></svg>';
share.setAttribute('aria-label','Поделиться');share.before(sw);sw.append(trigger,share);
dlg.innerHTML='<div class="dialogHead"><h2 id="networkTitle">Направления</h2><button class="iconBtn" type="button" aria-label="Закрыть"><svg class="ic"><use href="#close"/></svg></button></div><div class="net-grid"></div>';
document.body.appendChild(dlg);
dlg.querySelector('button').onclick=()=>dlg.close();
dlg.addEventListener('click',e=>{if(e.target!==dlg)return;let r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()});
trigger.onclick=()=>{
 const video=q('#movie');if(video&&!video.paused)video.pause();
 const grid=dlg.querySelector('.net-grid');grid.replaceChildren();
 const selected=q('[data-logo][aria-pressed=true]')?.dataset.logo;
 const ss=new URLSearchParams(location.search);
 const tab=q('[data-tab][aria-current=page]')?.dataset.tab;
 if(tab&&tab!=='look')ss.set('tab',tab);else ss.delete('tab');
 const idx=Number(q('.pick[aria-pressed=true]')?.dataset.pick||0);
 if(!ss.has('tab'))ss.set('view',['quarter','evening','station'][idx]);else ss.delete('view');
 if(document.body.classList.contains('withScheme')&&tab!=='film')ss.set('scheme','1');else ss.delete('scheme');
 if(selected)ss.set('v',selected);
 for(const key of [...ss.keys()])if(!['tab','view','scheme','v'].includes(key))ss.delete(key);
 for(const [id,title,short,desc,image] of systems){
  const current=id===here;
  const card=make(current?'button':'a','net-card');
  if(current){card.type='button';card.setAttribute('aria-current','page');card.onclick=()=>dlg.close()}
  else card.href=(offline?base+id+'/':'../'+id+'/index.html')+'?'+ss;
  if(!current&&/^https?:/.test(location.protocol))card.href='../'+id+'/?'+ss;
  const cover=make('img','');
  cover.alt='';cover.loading='eager';
  if(current)cover.src=offline?(window.WATER_MEDIA||window.HEAT_MEDIA)[image]:'media/'+image+'?rev=6657ea5309';
  else if(offline&&window.NETWORK_COVER)cover.src=window.NETWORK_COVER;
  else if(offline){cover.hidden=true;card.style.display='flex';card.style.justifyContent='center';card.style.padding='18px';}
  else cover.src='../'+id+'/media/'+image+'?rev=6657ea5309';
  card.appendChild(cover);
  const titleEl=make('strong','');titleEl.textContent=title;
  titleEl.insertAdjacentHTML('beforeend',current?'<svg class="ic"><path d="M4 13l5 5 11-12"/></svg>':'<svg class="ic"><use href="#arrow"/></svg>');
  const small=make('small','');small.textContent=desc+(offline&&!current?' · Онлайн':'');card.append(titleEl,small);grid.appendChild(card);
 }
 let map=dlg.querySelector('.net-map');
 if(!map){
  map=make('a','net-map');map.innerHTML='<span><b>Карта района</b><small>Все семь направлений'+(offline?' · Онлайн':'')+'</small></span><svg class="ic"><use href="#arrow"/></svg>';
  dlg.append(map);
 }
 map.href=(offline?base+'city/':location.protocol==='file:'?'../city/index.html':'../city/')+'?v='+encodeURIComponent(ss.get('v')||'g1');
 dlg.showModal();
};
})();
