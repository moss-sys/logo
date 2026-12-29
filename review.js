(()=>{
'use strict';
const {brands,ids,variants,logo}=Identity;
const {surface,labels,icon}=Views;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)],byId=s=>document.getElementById(s);
const castID=x=>ids.includes(x)?x:'g1', modes=['light','dark','mono'], viewlist=Object.keys(labels);
const toneLabels=['На белом','На тёмном','Ч/б','Белый'];
function saved(k,def){try{return JSON.parse(localStorage.getItem('bureau.'+k))??def}catch{return def}}
function keep(k,val){try{localStorage.setItem('bureau.'+k,JSON.stringify(val))}catch{}}
const clean=d=>[...new Set((Array.isArray(d)?d:[]).filter(x=>ids.includes(x)))];
let favourites=clean(saved('stars',[])),loaded=[],filter='all',id='g1',last=['g1','e1','s1','i1'],medium='sign',tone='light',libTone='light',pair=[],pairMedium='flat',pairTone='light',exportTone='light',markOnly=false,hrefToShare='',originId='',toastTimer;
const pick=(v)=>variants[v].brand.name+' · '+variants[v].title;
const canonical='https://moss-sys.github.io/logo/';
const base=()=>location.protocol==='file:'?canonical:location.origin+location.pathname;
function address({one='',two='',media='',color='',set=null,section=''}={}){
 const x=new URL(base());
 if(one)x.searchParams.set('v',one);
 if(two)x.searchParams.set('pair',two);
 if(set)x.searchParams.set('list',set.join('-'));
 if(media&&media!==(two?'flat':'sign'))x.searchParams.set('view',media);
 if(color&&color!=='light')x.searchParams.set('color',color);
 if(section)x.hash=section;
 return x.href;
}
function setUrl(){
 if(location.protocol==='file:')return;
 let url=address({one:id,media:medium,color:tone,set:loaded.length?loaded:null});
 if($('#compareDialog').open)url=address({one:pair[0],two:pair[1],media:pairMedium,color:pairTone,set:loaded.length?loaded:null});
 history.replaceState(null,'',url);
}
function toast(message){
 const t=$('#toast');clearTimeout(toastTimer);
 const target=$$('dialog[open]').at(-1)||document.body;
 target.append(t);t.textContent=message;t.classList.add('show');
 toastTimer=setTimeout(()=>{t.classList.remove('show');},2250);
}
function hideMenu(){$('#mobileLinks').hidden=true;$('[data-action="mobile"]').setAttribute('aria-expanded','false')}
function jump(to){const el=byId(to);if(to==='viewer'){window.scrollTo({top:0,behavior:'instant'})}else el.scrollIntoView({block:'start',behavior:'instant'});hideMenu()}
function favAttr(x){let yes=favourites.includes(x);return ' data-fav="'+x+'" aria-pressed="'+yes+'" title="'+(yes?'Убрать из избранного':'В избранное')+'" aria-label="'+(yes?'Убрать из избранного':'В избранное')+' · '+pick(x)+'"'}
function syncFavs(){
 const count=favourites.length;
 $('#starCount').textContent=count;
 $('.starNav').classList.toggle('onHeart',count>0);$('.starNav').setAttribute('aria-label','Избранное, '+count);
 $$('[data-fav]').forEach(n=>{
   const x=n.dataset.fav,yes=favourites.includes(x);
   n.setAttribute('aria-pressed',String(yes));n.title=yes?'Убрать из избранного':'В избранное';n.setAttribute('aria-label',n.title+' · '+pick(x));
 });
}
function toggleFav(x){
 const yes=favourites.includes(x);favourites=yes?favourites.filter(y=>y!==x):[...favourites,x];keep('stars',favourites);
 if(filter==='mine') renderGrid();
 syncFavs();toast(yes?'Убрано из избранного':'В избранном · '+pick(x));
}
function tones(where,value){
 let el=byId(where);el.innerHTML=(where==='saveTones'?[...modes,'white']:modes).map((k,i)=>'<button data-tones="'+where+'" data-color="'+k+'" aria-pressed="'+(value===k)+'" title="'+(i===2?'В один цвет':toneLabels[i])+'">'+toneLabels[i]+'</button>').join('');
}
function tabs(where,value){
 const el=byId(where);
 if(!el.children.length)el.innerHTML=viewlist.map(k=>'<button data-tabs="'+where+'" data-medium="'+k+'">'+icon(k)+labels[k]+'</button>').join('');
 [...el.children].forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.medium===value)));
}
function renderMedia(){
 $('#heroMock').innerHTML=surface(id,medium,tone);tabs('media',medium);tones('heroTones',tone);$('#heroTones').hidden=medium!=='flat';
 if($('#zoomDialog').open){
  $('#bigMock').innerHTML=surface(id,medium,tone);$('#zoomTitle').textContent=pick(id);tabs('zoomTabs',medium);tones('zoomTones',tone);$('#zoomTones').hidden=medium!=='flat';
 }
}
function render(){
 const v=variants[id],b=v.brand;
 document.documentElement.style.setProperty('--accent',b.accent);
 document.title=pick(id)+' | Фирменный стиль бюро';
 $('#brandBar').innerHTML=brands.map((brand,i)=>'<button class="brandItem" data-company="'+i+'" aria-pressed="'+(i===v.ix)+'" aria-label="'+brand.name+'"><span class="brandLogo">'+logo(last[i])+'</span></button>').join('');
 $('#chosenName').textContent=b.name;$('#chosenFull').textContent=b.full;
 $('#signs').innerHTML=b.variants.map(([title],i)=>{
   const q=b.key+(i+1);
   return '<button class="markface" data-choice="'+q+'" aria-label="'+title+'" aria-pressed="'+(q===id)+'" title="'+title+'">'+logo(q,'light',true)+'</button>';
 }).join('');
 $('#variantTitle').textContent=v.title;$('#variantText').textContent=v.text;
 $('#palette').innerHTML=[[b.accent,b.tone],[b.ink,b.dark],['#FFFFFF','Белый']].map(([color,label])=>'<button class="swatch" data-copyhex="'+color+'" aria-label="Скопировать '+label+' '+color+'" title="'+label+' · Скопировать код"><b style="background:'+color+'"></b>'+color+'</button>').join('');
 $('#mainFav').dataset.fav=id;
 renderMedia();syncFavs();$$('.tile').forEach(tile=>tile.classList.toggle('active',tile.dataset.tile===id));
}
function choose(next,scroll=false){
 const old=id;
 id=castID(next);if(old!==id)originId=old;
 last[variants[id].ix]=id;
 render();
 if(scroll)jump('viewer');
 setUrl();
}
function renderGrid(){
 const list=filter==='mine'?favourites:filter==='shared'?loaded:ids;
 $('#Libtitle').innerHTML=(filter==='mine'?'Избранное':filter==='shared'?'Подборка по ссылке':'Все логотипы')+' <sup>'+list.length+'</sup>';
 $('.filterBtn').setAttribute('aria-pressed',String(filter!=='all'));
 $('.filterBtn').innerHTML=filter==='all'?icon('heart')+'<span>Избранное</span>':icon('flat')+'<span>Все логотипы</span>';
 $('.filterBtn').setAttribute('aria-label',filter==='all'?'Показать избранное':'Все логотипы');
 tones('allTones',libTone);
 $('#grid').innerHTML=list.length?list.map(x=>{
  let v=variants[x];
  return '<article data-tile="'+x+'" style="--ink:'+v.brand.ink+'" class="tile '+libTone+(x===id?' active':'')+'"><button class="fullMark" data-see="'+x+'" aria-label="Посмотреть '+pick(x)+'"><span class="logoSlot">'+logo(x,libTone)+'</span><span class="tileFooter"><span>'+v.title+'</span><span class="index">'+v.brand.name.slice(0,1)+(v.ix===2?'С':v.ix===3?'И':'')+' · '+v.num+'</span></span></button><button class="favIcon" '+favAttr(x)+'>'+icon('heart')+'</button></article>'
 }).join(''):'<div class="empty">'+icon('heart',26)+'<h3>Здесь появятся выбранные знаки</h3><p>Нажмите на сердце рядом с понравившимся логотипом.</p><button class="btn" data-action="togglefilter">Показать все 16</button></div>';
 let cut=$('#shortCut');cut.hidden=filter==='all'&&!loaded.length||!list.length;
 cut.innerHTML=filter==='mine'?'<p>Ваш выбор сохраняется в этом браузере.</p><button class="inlineLink" data-action="sharelist">'+icon('share')+'Поделиться подборкой</button>':filter==='shared'?'<p>Можно добавить понравившиеся варианты в своё избранное.</p><button class="inlineLink" data-action="favorites">'+icon('heart')+'Моё избранное</button>':loaded.length?'<button class="inlineLink" data-action="shared">'+icon('layers')+'Подборка по ссылке · '+loaded.length+'</button>':'';
 syncFavs();
}
function options(x,z){
 return brands.map(b=>'<optgroup label="'+b.name+'">'+b.variants.map(([title],i)=>{
  let k=b.key+(i+1);
  return '<option value="'+k+'"'+(x===k?' selected':'')+(z===k?' disabled':'')+'>'+b.name+' · '+title+'</option>';
 }).join('')+'</optgroup>').join('');
}
function renderPair(){
 tabs('pairTabs',pairMedium);tones('pairTones',pairTone);$('#pairTones').hidden=pairMedium!=='flat';
 $('#pair').innerHTML=pair.map((x,j)=>{
  const v=variants[x];
  return '<article class="compareSlot"><div class="pick"><span class="picklogo">'+logo(x,'light',true)+'</span><div class="selectBox"><select aria-label="'+(j?'Второй вариант':'Первый вариант')+'" data-slot="'+j+'">'+options(x,pair[1-j])+'</select>'+icon('down',18)+'</div><button class="btn roundbtn largeheart" '+favAttr(x)+'>'+icon('heart')+'</button></div><div class="pairMock">'+surface(x,pairMedium,pairTone)+'</div><div class="pairDesc"><p>'+v.text+'</p><div class="pairBtns"><button class="inlineLink" data-see="'+x+'">Открыть вариант</button><button class="inlineLink" data-pairsave="'+x+'">Скачать</button></div></div></article>';
 }).join('');
}
function compare(a,b,fromURL=false){
 const activeList=filter==='shared'?loaded:favourites;
 const left=a||(filter!=='all'&&activeList.length>=2?activeList[0]:id);
 const right=[b,...activeList,originId,pair[1],left==='g1'?'s1':'g1','e1'].find(x=>ids.includes(x)&&x!==left);
 pair=[left,right];if(!fromURL){pairMedium=medium;pairTone=tone}
 renderPair();$('#compareDialog').showModal();setUrl();
}
function openSave(x){
 const v=variants[x];const dialog=$('#saveDialog');dialog.dataset.logo=x;exportTone=$('#compareDialog').open?pairTone:tone;markOnly=false;renderExport();dialog.showModal();
}
function renderExport(){
 const x=$('#saveDialog').dataset.logo;
 $('#sample').innerHTML=logo(x,exportTone,markOnly);
 $('#sample').classList.toggle('dark',exportTone==='dark'||exportTone==='white');
 $('#sample').style.setProperty('--ink',variants[x].brand.ink);
 tones('saveTones',exportTone);
 $$('[data-form]').forEach(e=>e.setAttribute('aria-pressed',String(e.dataset.form===(markOnly?'sign':'all'))));
}

function tmpDownload(data,filename){
 const u=URL.createObjectURL(data);const link=document.createElement('a');link.href=u;link.download=filename;
 document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(u),12000);
}
async function download(format){
 const x=$('#saveDialog').dataset.logo,v=variants[x];
 const filename=[v.brand.name,v.title,markOnly?'знак':'логотип',{'light':'цвет','dark':'инверсия','mono':'монохром','white':'белый'}[exportTone]].join(' — ')+'.'+format;
 const svg=logo(x,exportTone,markOnly);
 const blob=new Blob([svg],{type:'image/svg+xml;charset=utf-8'});
 if(format==='svg'){tmpDownload(blob,filename);return}
 const src=URL.createObjectURL(blob);
 try{
  const im=new Image();im.src=src;await im.decode();
  const canvas=document.createElement('canvas');
  canvas.width=markOnly?1536:3200;canvas.height=Math.round(canvas.width*im.naturalHeight/im.naturalWidth);
  canvas.getContext('2d').drawImage(im,0,0,canvas.width,canvas.height);
  const png=await new Promise(r=>canvas.toBlob(r,'image/png'));if(!png)throw Error('PNG');
  tmpDownload(png,filename);
 }catch(e){toast('PNG не сохранился. Попробуйте SVG.')}
 finally{setTimeout(()=>URL.revokeObjectURL(src),1000)}
}
let shareTarget = {url:'',label:''};
function selectShareScope(what){
 const all=what==='all';
 hrefToShare=all?address({section:'collection'}):shareTarget.url;
 $('#shareURL').value=hrefToShare;
 $('#shareTxt').textContent=all?'Все четыре названия и 16 логотипов':shareTarget.label;
 $('#telegramShare').href='https://t.me/share/url?url='+encodeURIComponent(hrefToShare);
 $$('#shareScope button').forEach(button=>button.setAttribute('aria-pressed',String(what===button.dataset.scope)));
}
function share(list=false){
 let label,url;
 if(list&&favourites.length){label='Избранные логотипы · '+favourites.length;url=address({set:favourites,color:libTone})}
 else if($('#compareDialog').open){label=pair.map(pick).join(' и ');url=address({one:pair[0],two:pair[1],media:pairMedium,color:pairTone})}
 else if(window.scrollY+Math.max(145,innerHeight*.26)>=$('#insight').offsetTop||window.scrollY+innerHeight>=document.documentElement.scrollHeight-4){label='Визуальные ориентиры';url=address({section:'insight'})}
 else if(window.scrollY+Math.max(145,innerHeight*.26)>=$('#collection').offsetTop&&!$('#zoomDialog').open){
  let set=filter==='mine'?favourites:filter==='shared'?loaded:null;
  if(!set?.length)set=null;
  label=set?'Подборка логотипов · '+set.length:'Все 16 логотипов';url=address({set,color:libTone,section:set?undefined:'collection'});
 } else{label=pick(id)+' · '+labels[medium];url=address({one:id,media:medium,color:tone})}
 shareTarget={url,label};
 $('#shareScope').hidden=url===address({section:'collection'});
 $('#shareScope [data-scope=view]').textContent=$('#compareDialog').open?'Эта пара':url.includes('list=')?'Подборка':url.includes('#insight')?'Ориентиры':url.includes('#collection')?'Текущий фон':'Этот вариант';
 selectShareScope('view');
 $('#systemShare').hidden=!navigator.share;
 $('#shareDialog').showModal();$('#shareURL').focus();$('#shareURL').select();
}
async function copyText(s){
 try{await navigator.clipboard.writeText(s);return true}catch{}
 const node=document.createElement('textarea');node.value=s;node.setAttribute('readonly','');node.style.cssText='position:fixed;left:8px;top:8px;opacity:0;';
 ($$('dialog[open]').at(-1)||document.body).append(node);node.focus();node.select();let ok=false;
 try{ok=document.execCommand('copy')}catch{}node.remove();return ok;
}
async function act(type,b){
 switch(type){
 case 'mobile':{
  const opening=$('#mobileLinks').hidden;$('#mobileLinks').hidden=!opening;
  b.setAttribute('aria-expanded',String(opening));break;}
 case 'favorites':filter='mine';renderGrid();jump('collection');break;
 case 'shared':filter='shared';renderGrid();jump('collection');break;
 case 'togglefilter':filter=filter==='all'?'mine':'all';renderGrid();jump('collection');break;
 case 'share':share();break;
 case 'sharelist':share(true);break;
 case 'copy':{const ok=await copyText(hrefToShare);if(ok){$('#shareDialog').close();toast('Ссылка скопирована')}else{$('#shareURL').select();toast('Выделенная ссылка готова к копированию')}break}
 case 'system':if(navigator.share){try{await navigator.share({title:'Фирменный стиль бюро',text:$('#shareTxt').textContent,url:hrefToShare})}catch{}}break;
 case 'save':openSave(id);break;
 case 'close':b.closest('dialog').close();break;
 case 'compare':compare();break;
 case 'zoom':$('#zoomDialog').showModal();renderMedia();break;
 case 'demo':medium='web';choose('g1',true);break;
 }
}
function refocus(b){if(b&&document.activeElement===document.body)b.focus({preventScroll:true})}
document.addEventListener('click',async e=>{
 const b=e.target.closest('button,a');
 if(!b){if(!e.target.closest('#mobileLinks'))hideMenu();return}
 const d=b.dataset;
 if(d.action!=='mobile')hideMenu();
 if(b.matches('a[href^="#"]')){
  e.preventDefault();const pos=b.getAttribute('href').slice(1);
  if(pos==='collection'){filter='all';renderGrid()}jump(pos);return;
 }
 if(d.scope){selectShareScope(d.scope);return}
 if(d.company!=null){choose(last[Number(d.company)]);refocus($('[data-company="'+d.company+'"]'));return}
 if(d.choice){choose(d.choice);refocus($('[data-choice="'+d.choice+'"]'));return}
 if(d.see){
  if($('#compareDialog').open){medium=pairMedium;tone=pairTone;$('#compareDialog').close()}
  else if(libTone!=='light'){medium='flat';tone=libTone}
  choose(d.see,true);return;
 }
 if(d.fav){toggleFav(d.fav);return}
 if(d.medium){
  if(d.tabs==='pairTabs'){pairMedium=d.medium;renderPair()}
  else{medium=d.medium;renderMedia()}
  setUrl();return;
 }
 if(d.tones){
  if(d.tones==='pairTones'){pairTone=d.color;renderPair()}
  else if(d.tones==='allTones'){libTone=d.color;renderGrid()}
  else if(d.tones==='saveTones'){exportTone=d.color;renderExport()}
  else{tone=d.color;renderMedia()}
  setUrl();refocus($('[data-tones="'+d.tones+'"][data-color="'+d.color+'"]'));return;
 }
 if(d.copyhex){const ok=await copyText(d.copyhex);toast(ok?'Скопировано · '+d.copyhex:d.copyhex);return}
 if(d.pairsave){openSave(d.pairsave);return}
 if(d.form){markOnly=d.form==='sign';renderExport();return}
 if(d.fmt){download(d.fmt);return}
 if(d.action)act(d.action,b);
});
$('#pair').addEventListener('change',e=>{
 if(e.target.dataset.slot==null)return;
 const j=Number(e.target.dataset.slot),value=e.target.value;
 if(!ids.includes(value)||value===pair[1-j])return;
 pair[j]=value;renderPair();setUrl();
 $('[data-slot="'+j+'"]').focus({preventScroll:true});
});
$$('dialog').forEach(el=>{
 el.addEventListener('click',e=>{if(e.target!==el)return;let r=el.getBoundingClientRect();if(e.clientX<r.x||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)el.close()});
 el.addEventListener('close',()=>{if(el.contains($('#toast'))){$('#toast').classList.remove('show');document.body.append($('#toast'))}});
});
$('#compareDialog').addEventListener('close',()=>{if(!$('#compareDialog').open)setUrl()});
let startX=0,startY=0;
$('#heroMock').addEventListener('touchstart',e=>{startX=e.touches[0].clientX;startY=e.touches[0].clientY},{passive:true});
$('#heroMock').addEventListener('touchend',e=>{let dx=e.changedTouches[0].clientX-startX,dy=e.changedTouches[0].clientY-startY;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*2){const n=variants[id].num;choose(id[0]+((n+(dx<0?4:2))%4+1))}},{passive:true});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){hideMenu();return}
 if(e.altKey||e.ctrlKey||e.metaKey||!['ArrowRight','ArrowLeft'].includes(e.key))return;
 let node=e.target.closest('[role="group"],#signs,#brandBar,.tones');if(!node)return;
 let bs=[...node.querySelectorAll('button')],a=bs.indexOf(e.target);if(a<0)return;
 e.preventDefault();let next=bs[(a+(e.key==='ArrowRight'?1:-1)+bs.length)%bs.length];next.focus();next.click()
});
function init(){
 $$('[data-icon]').forEach(n=>{n.outerHTML=icon(n.dataset.icon)});
 const params=new URLSearchParams(location.search);
 id=castID(params.get('v'));last[variants[id].ix]=id;
 loaded=clean((params.get('list')||'').split('-'));filter=loaded.length?'shared':'all';
 const col=params.get('color');if(modes.includes(col))libTone=pairTone=tone=col;
 const env=params.get('view');const pairParam=params.get('pair');
 if(viewlist.includes(env))medium=pairMedium=env;
 render();renderGrid();syncFavs();
 if(ids.includes(pairParam)&&pairParam!==id)compare(id,pairParam,true);
 else if(loaded.length||location.hash==='#collection'||location.hash==='#insight')requestAnimationFrame(()=>jump(loaded.length?'collection':location.hash.slice(1)));
 const nav=$$('nav a');
 const watch=()=>{
 const y=scrollY+Math.max(145,innerHeight*.26);
 let active=(y>=$('#insight').offsetTop||innerHeight+scrollY>=document.documentElement.scrollHeight-4)?2:y>=$('#collection').offsetTop?1:0;
 nav.forEach((a,i)=>a.classList.toggle('navon',i===active))
 };
 addEventListener('scroll',watch,{passive:true});watch();
}
init();
})();


