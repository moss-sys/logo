/* Локальный экспорт Word. Параметры передаются прямо из формы, запросов на сервер нет. */
(function(host){
'use strict'
function documentFor(d,state) {
 const {Document,Paragraph,TextRun,BorderStyle,Header,Footer,HeadingLevel,PageNumber,LevelFormat,AlignmentType}=d
 const red='C91C2B',ink='181D20',grey='52606A'
 const strip=s=>String(s||'').replace(/[\x00-\x1F\x7F\uFFFE\uFFFF]/g,' ').replace(/\s+/gu,' ').trim()
 const run=(s,size=23,bold=false,color=ink,extra={})=>new TextRun({text:strip(s),font:'Arial',size,bold,color,...extra})
 function row(children,{before=0,after=110,line=303,next=false,heading,extra={}}={}){
  return new Paragraph({children,spacing:{before,after,line},keepNext:next,keepLines:true,...(heading?{heading}:{}),...extra})
 }
 const hr=(where='bottom',tone='BCC2C4',space=7,size=7)=>({border:{[where]:{style:BorderStyle.SINGLE,color:tone,space,size}}})
 const {Table,TableRow,TableCell,WidthType,TableLayoutType,VerticalAlign}=d
 function mast(upper,left,right){
  const widths=upper?[3580,5891]:[7771,1700],w=size=>({size,type:WidthType.DXA})
  const no={style:BorderStyle.NONE,color:'FFFFFF',size:0}
  const borders={top:no,bottom:no,right:no,left:no,insideHorizontal:no,insideVertical:no}
  borders[upper?'bottom':'top']={style:BorderStyle.SINGLE,color:'BDC4C9',size:7}
  return new Table({columnWidths:widths,width:w(widths[0]+widths[1]),layout:TableLayoutType.FIXED,borders,
   margins:{top:upper?0:105,bottom:upper?92:0,left:0,right:0},
   rows:[new TableRow({children:[left,right].map((cell,i)=>new TableCell({width:w(widths[i]),verticalAlign:VerticalAlign.CENTER,
   children:[row([cell],{after:0,line:292,extra:{alignment:i?AlignmentType.RIGHT:AlignmentType.LEFT}})]}))})]})
 }
 const logo=state.logo
 const brandMark=logo?new d.ImageRun({type:'png',data:Uint8Array.from(atob(logo.png),ch=>ch.charCodeAt(0)),transformation:{width:Math.round(28*logo.width/logo.height),height:28},altText:{name:'ГЕНСХЕМА',title:'ГЕНСХЕМА',description:'Центр развития коммунальной инфраструктуры'}}):run('ГЕНСХЕМА',26,true,red,{characterSpacing:11})
 const pageHead=new Header({children:[mast(true,brandMark,run('Центр развития коммунальной инфраструктуры',18,false,grey))]})
 const pageFoot=new Footer({children:[mast(false,run('Рабочие материалы к обсуждению задания',18,false,grey),new TextRun({children:[PageNumber.CURRENT],font:'Arial',size:19,bold:true,color:ink}))]})
 const big=(s,newPage=false)=>row([run(s,44,true,ink,{characterSpacing:-10})],{heading:HeadingLevel.HEADING_1,line:563,after:162,next:true,extra:{pageBreakBefore:newPage}})
 const sub=(s,top=203)=>row([run(s,28,true,ink)],{heading:HeadingLevel.HEADING_2,before:top,after:92,line:350,next:true})
 const bullet=(s,style=false)=>row([run(s,style?22:23,style)],{after:56,line:293,extra:{numbering:{reference:'items',level:0}}})
 const label=(title,s)=>row([run(title,21,true,red),run('  '+s,22,false,ink,{text:'   '+strip(s)})],{line:300,after:80})
 const intro=(s)=>row([run(s,23,false,grey)],{after:130,line:314})
 const {subject,client,items}=state
 if(!items.length||items.length>9)throw Error('Выберите направления')
 const content=[big('Перечень работ'),label('Заказчик',client.name),label('Территория',strip(subject)||'Уточнить границы, населённый пункт и объекты.'),sub('Задача'),intro(client.brief)]
 function part(item,top=207) {
  return [sub(item.title,top),label('Работы',item.action),label('Исходные данные',item.input),label('Результат',item.output)]
 }
 if(items.length===1) content.push(...part(items[0]))
 else content.push(sub('Направления'),...items.map(t=>bullet(t.title,true)))
 content.push(sub('Что подготовить'),...client.input.map(s=>bullet(s)))
 content.push(sub('Перед согласованием'),intro('Уточнить сроки и этапы, состав исходных данных, форматы выдачи, порядок проверки и приёмки. Согласовать ответственных за передачу материалов.'))
 if(items.length>1){
  for(let i=0;i<items.length;){
   const take=Math.ceil((items.length-i)/Math.ceil((items.length-i)/3))
   const page=items.slice(i,i+take)
   content.push(big('Состав работ',true))
   for(const [j,item]of page.entries())content.push(...part(item,j?299:90))
   i+=take
  }
 }
 content.push(row([run('Перечень служит основой для обсуждения. Окончательный состав и требования к результатам стороны определяют в техническом задании.',19,false,grey)],{before:244,after:0,line:260,extra:hr('top','D2D7D9',8,6)}))
 return new Document({
  creator:'ГЕНСХЕМА',title:'Перечень работ по коммунальной инфраструктуре',description:'Материалы для обсуждения технического задания',
  styles:{default:{document:{run:{font:'Arial',size:23,color:ink,language:{value:'ru-RU'}},paragraph:{spacing:{after:100,line:306}}}}},
  numbering:{config:[{reference:'items',levels:[{level:0,format:LevelFormat.BULLET,text:'–',alignment:AlignmentType.LEFT,
   style:{paragraph:{indent:{left:352,hanging:347}},run:{color:red,bold:true,font:'Arial',size:24}}}]}]},
  sections:[{properties:{page:{size:{width:11906,height:16838},margin:{top:1540,bottom:1415,left:1275,right:1160,header:740,footer:657}}},
   headers:{default:pageHead},footers:{default:pageFoot},children:content}]
 })
}
host.GenshemaWord=documentFor
})(globalThis)
