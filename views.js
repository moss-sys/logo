/* Одни и те же размеры макетов для экрана, попарного сравнения и альбома. */
(function(host){
 const {logo,variants}=Identity;
 const labels={sign:'Вывеска',web:'Сайт',cards:'Визитки',paper:'Проект',flat:'Логотип'};
 const svgbase='xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"';
 const art={
 sign:'<path d="M3 20V4h18v16M1 20h22M8 20v-6h8v6M7 8h10"/>',
 web:'<rect x="2.5" y="4" width="19" height="13" rx="1.8"/><path d="M8 21h8m-4-4v4"/>',
 cards:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 10h4M6 14h8"/>',
 paper:'<path d="M5 3h10l4 4v14H5zM14 3v5h5M8 12h8M8 16h6"/>',
 flat:'<path d="M3 4h6v6H3zM15 4h6v6h-6zM3 15h6v6H3zM15 15h6v6h-6z"/>',
 compare:'<rect x="2" y="4" width="8" height="16" rx="1.5"/><rect x="14" y="4" width="8" height="16" rx="1.5"/>',
 heart:'<path d="M12 20.25 4.25 13C-2 6.75 6 0 11.25 5.4L12 6.3l.75-.9C18 0 26 6.75 19.75 13Z"/>',
 share:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7.1-7.1l-1.6 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7.1 7.1l1.6-1.7"/>',
 expand:'<path d="M9 3H3v6M15 3h6v6M21 15v6h-6M9 21H3v-6"/>',
 close:'<path d="m5 5 14 14m0-14L5 19"/>',
 tick:'<path d="m4 12 5 5L20 6"/>',
 file:'<path d="M6 2h11l3 3v17H6zM10 11h6m-6 4h5"/>',
 copy:'<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M15 5V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h1"/>',
 folder:'<path d="M2.5 18V5h7l3 3H21v10.5c0 .8-.7 1.5-1.5 1.5h-15a2 2 0 0 1-2-2Z"/><path d="M3 12h18"/>',
 export:'<path d="M4 5h16M6 5V3h12v2M4 9h16v12H4zM10 13h4"/>',
 save:'<path d="M4 4h13l3 3v13H4zM8 4v6h8V4M8 20v-6h8v6"/>',
 down:'<path d="m6 9 6 6 6-6"/>',
 layers:'<path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5"/>',
 menu:'<path d="M3 7h18M3 16h18"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.5v.25"/>'
 };
 const icon=(name,size=20)=>'<svg class="icon" aria-hidden="true" '+svgbase+' viewBox="0 0 24 24" width="'+size+'" height="'+size+'">'+art[name]+'</svg>';
 function plan(accent,reverse=false){
   let body='<svg class="plan" viewBox="0 0 480 338" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">';
   const ink=reverse?'white':'#283039';
   body+='<g transform="rotate(-20 240 169)" stroke="'+ink+'" opacity="'+(reverse?.36:.58)+'" stroke-width=".92">';
   let seed=213;
   const rand=(n)=>{seed=seed*16807%2147483647;return Math.floor(seed/2147483647*n)};
   for(let x=-110;x<610;x+=94)for(let y=-65;y<440;y+=84){
      let dx=x+rand(5),dy=y+rand(7),h=44+rand(11),w=53+rand(15);
      body+='<path d="M'+dx+' '+dy+'h'+w+'v'+h+'h-'+w+'z" opacity=".58"/>';
      if(rand(9)>3)body+='<path d="M'+(dx+5)+' '+(dy+5)+'h'+(w-10)+'v'+(h-10)+'h-'+(w-10)+'v-10h'+(w-21)+'v-'+(h-30)+'H'+(dx+5)+'Z"/>';
      else for(let j=0;j<3;j++)body+='<rect x="'+(dx+6+16*j)+'" y="'+(dy+6)+'" width="10" height="'+(h-12)+'"/>';
   }
   for(let j=0;j<5;j++)body+='<path d="M'+(j*94-36)+' -66v516 M-102 '+(j*84+5)+'h740" stroke-width=".5" stroke-dasharray="6 3"/>';
   body+='</g><g stroke="'+accent+'" stroke-width="4" stroke-linecap="square" stroke-linejoin="round" transform="rotate(-20 240 169)"><path d="M-68 166H189V83H378V166H548 M189 166V250H378V166H281V365 M281 83V0H376 M281 250H95V364 M94 166V-4 M471 167V260"/>';
   for(const [x,y] of [[189,83],[189,166],[189,250],[94,166],[281,250],[281,166],[281,83],[378,83],[378,166],[471,166],[378,250]])body+='<circle cx="'+x+'" cy="'+y+'" r="6" fill="'+(reverse?'#202124':'white')+'" stroke-width="3"/>';
   return body+'</g></svg>';
 }
 function sign(id){
   const snap=logo(id);
   return '<div class="sign-panel"><div class="relief"><div class="depth">'+snap+'</div><div class="face">'+snap+'</div></div></div>';
 }
 function business(id){
  const v=variants[id],b=v.brand;
  return '<div class="biz"><div class="cardboard"><div class="card black"><div class="ghost">'+logo(id,'white',true)+'</div><div class="blackHero">'+logo(id,['dark','white','light','dark'][v.num-1])+'</div><div class="accentBar"></div></div><div class="card white"><div class="bizTop">'+logo(id,v.num===3?'dark':'light')+'</div><div class="cardRow"><strong>ООО «'+b.name+'»</strong><span>Инженерное бюро</span></div><div class="bizTown">Санкт-Петербург</div><div class="bizPoint">'+logo(id,v.num===3?'dark':'light',true)+'</div></div></div></div>';
 }
 function website(id){
  const v=variants[id],b=v.brand;
  return '<div class="webframe"><div class="screen"><div class="webmenu"><span class="webmark">'+logo(id,v.num%2?'dark':'light')+'</span><span>Услуги</span><span>О бюро</span><span>Контакты</span><i>Обсудить проект</i></div><div class="webart">'+(v.num===2?plan(b.accent):v.num===3?'<div class="bigSymbol">'+logo(id,'dark',true)+'</div>':'')+'</div><div class="webcopy"><span class="webcaption"><b></b>Инженерное бюро</span><strong>'+b.pitch+'</strong><p>'+b.lead+'</p><i>Наши услуги</i></div><div class="webBottom">Санкт-Петербург</div></div></div>';
 }
 function paper(id){
  const v=variants[id],b=v.brand;
  return '<div class="paperdesk"><div class="paperbundle"><div class="drawing"><div class="drawingIn">'+plan(b.accent)+'<div class="motto">Схема тепловых сетей</div><div class="stamp"><span>'+logo(id,'mono')+'</span><span>Теплоснабжение<br>План сети</span><span>Лист<br>01</span></div></div></div><div class="binder"></div><div class="dossier"><div class="pageTop">'+logo(id,v.num===3?'dark':'light')+'</div><div class="pageRule"></div><div class="pageTitle">Схема<br>теплоснабжения</div><div class="pageSub">Обосновывающие материалы</div><div class="pageGraphic">'+(v.num===1?plan(b.accent):v.num===2?plan('#FFFFFF',true):v.num===3?logo(id,'dark',true):logo(id,'light',true))+'</div><div class="pageFoot"><span>ООО «'+b.name+'»</span><b>Том 1</b></div></div></div></div>';
 }
 function surface(id,media,tone='light'){
   const v=variants[id],b=v.brand;
   let interior=media==='web'?website(id):media==='cards'?business(id):media==='paper'?paper(id):media==='flat'?'<div class="flatCanvas '+tone+'">'+logo(id,tone)+'</div>':sign(id);
   return '<div role="img" aria-label="'+labels[media]+'. '+b.name+', '+v.title+'" class="mock '+media+' concept'+v.num+'" style="--brand:'+b.accent+';--ink:'+b.ink+'"><div aria-hidden="true" class="mock-art">'+interior+'</div></div>';
 }
 host.Views={surface,icon,labels,plan};
})(globalThis);

