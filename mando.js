// Teclas y botones físicos. Los códigos internos del combate se mantienen estables.
const clave39='letramuerta.controles.v1'
const accion39=['Izquierda','Derecha','Saltar','Bloqueo bajo','Puño alto','Patada alta','Puño bajo','Bloqueo alto','Patada baja','Agarre y escape']
const grupo39=['Individual','Local · J1','Local · J2','Mando 1','Mando 2']
const internos39=[keys[0].concat('KeyE'),keys[1].concat('KeyY')]
const pad39=[14,15,12,13,0,1,2,6,3,11]
const originales39=[['KeyA','KeyD','KeyW','KeyS','KeyU','KeyI','KeyJ','KeyO','KeyK','KeyP'],...internos39,pad39,pad39]
const copiar39=m=>m.map(a=>a.slice())
const libres39=c=>typeof c==='string'&&/^(Key[A-Z]|Arrow(Left|Right|Down|Up)|Digit[0789]|Numpad[0-9]|Space|ShiftLeft|ShiftRight|Comma|Period|Slash|Semicolon|Quote|BracketLeft|BracketRight|Minus|Equal|Backslash|IntlBackslash|Numpad(Add|Subtract|Multiply|Divide|Decimal))$/.test(c)&&!['KeyC','KeyM','KeyN','KeyQ','KeyT','KeyZ','KeyB'].includes(c)
function valido39(m){
 return Array.isArray(m)&&m.length===5&&m.every((r,i)=>Array.isArray(r)&&r.length===10&&new Set(r).size===10&&r.every((v,j)=>i<3?libres39(v):j<4?v===pad39[j]:pad39.slice(4).includes(v)))&&new Set([...m[1],...m[2]]).size===20
}
function leer39(){
 try{const m=JSON.parse(localStorage.getItem(clave39));if(valido39(m))return m}catch{}
 return copiar39(originales39)
}
let mapa39=leer39(),editor39=null,aviso39=''
const nombre39=c=>typeof c==='number'?({0:'A',1:'B',2:'X',3:'Y',6:'LT',11:'R3',12:'↑',13:'↓',14:'←',15:'→'})[c]:({ArrowUp:'↑',ArrowDown:'↓',ArrowLeft:'←',ArrowRight:'→',Space:'Esp',ShiftLeft:'May I',ShiftRight:'May D',Comma:',',Period:'.',Slash:'/',Semicolon:'Ñ/;',Quote:'´',BracketLeft:'[',BracketRight:']',Minus:'−',Equal:'=',Backslash:'\\',IntlBackslash:'<',NumpadAdd:'N+',NumpadSubtract:'N−',NumpadMultiply:'N×',NumpadDivide:'N÷',NumpadDecimal:'N.'})[c]||c.replace('Key','').replace('Digit','').replace('Numpad','N')
function tecla39(d,i){return nombre39(mapa39[d][i])}
function secuencia39(dev){return [1,0,3,4,5,6,8].map(i=>tecla39(dev,i))}
function codigo39(c){
 if(screenName!=='duelo'||enMapa27())return c
 if(mode===3&&c==='Backspace'&&mapa39[0].includes('Space'))return 'Space'
 const solo=mode!==1
 for(const d of solo?[0]:[1,2]){
  const k=mapa39[d].indexOf(c)
  if(k!==-1)return internos39[d===2?1:0][k]
 }
 if(solo&&mapa39[0].every((x,j)=>x===originales39[0][j]))return c
 return internos39.some(a=>a.includes(c))?null:c
}
function iniciar39(){
 silencio52()
 editor39={m:copiar39(mapa39),g:guia43?guia43+2:mode===1?1:0,k:4,captura:false,nota:''}
 aviso39='';limpiar39()
}
function limpiar39(){
 held.clear();sources9.clear();buttons=[];previousMenu=''
}
function cerrar39(guardar){
 if(guardar){
  if(!valido39(editor39.m))return
  mapa39=editor39.m
  try{localStorage.setItem(clave39,JSON.stringify(mapa39));aviso39='Cambios guardados en este navegador.'}
  catch{aviso39='Controles activos solo en esta sesión. El navegador no permite guardar.'}
 }else aviso39='Se descartaron los cambios.'
 editor39=null;limpiar39()
}
function cambiarGrupo39(g){
 const e=editor39;e.g=(g+5)%5;e.k=Math.max(e.g>=3?4:0,e.k);e.captura=false;e.nota='';limpiar39()
}
function elegir39(k){
 const e=editor39;e.k=k;e.captura=true;e.nota='';limpiar39()
}
function asignar39(c,lado=-1){
 const e=editor39,{m,g,k}=e
 if(g>=3){
  if(lado!==g-3||!pad39.slice(4).includes(c)){e.nota='Usá A, B, X, Y, LT o R3 en el mando '+(g-2)+'.';return}
 }else if(!libres39(c)){
  e.nota='Tecla reservada. Probá otra o pulsá Esc para cancelar.';return
 }
 const viejo=m[g][k]
 e.nota=accion39[k]+'   ·   '+nombre39(c)
 for(const d of g===1||g===2?[1,2]:[g]){
  const j=m[d].indexOf(c)
  if(j>=0&&c!==viejo){
   m[d][j]=viejo
   e.nota='Intercambio con '+grupo39[d]+' · '+accion39[j]+' pasa a '+nombre39(viejo)+'.'
  }
 }
 m[g][k]=c;e.captura=false;limpiar39()
}
function restaurar39(){
 const e=editor39
 for(const i of e.g===1||e.g===2?[1,2]:[e.g])e.m[i]=originales39[i].slice()
 e.captura=false;e.nota=(e.g===1||e.g===2?'J1 y J2':grupo39[e.g])+' · Valores originales. Guardá para aplicar.';limpiar39()
}
function manejar39(c){
 const e=editor39
 if(e.captura){
  if(c==='Escape'){e.captura=false;e.nota='';limpiar39()}
  else asignar39(c)
  return
 }
 if(c==='Escape')cerrar39(false)
 if(c==='KeyG')cerrar39(true)
 if(c==='KeyR')restaurar39()
 if(c==='ArrowLeft'||c==='ArrowRight')cambiarGrupo39(e.g+(c==='ArrowLeft'?-1:1))
 if(c==='ArrowUp'||c==='ArrowDown'){
  const lo=e.g>=3?4:0,n=10-lo
  e.k=lo+(e.k-lo+(c==='ArrowUp'?-1:1)+n)%n;e.nota=''
 }
 if(c==='Enter'||c==='NumpadEnter')elegir39(e.k)
}
function editarMando39(k,lado){
 if(editor39.captura){if(k===9)manejar39('Escape');else asignar39(k,lado);return}
 const c=({0:'Enter',1:'Escape',9:'KeyG',12:'ArrowUp',13:'ArrowDown',14:'ArrowLeft',15:'ArrowRight'})[k]
 if(c)manejar39(c)
}
function panel39(){
 const e=editor39,d=e.g
 title(true);textAt('Redefinir controles',640,135,38,cream,'center',true)
 grupo39.forEach((t,i)=>btn(208+i*216,183,204,t,d===i,()=>cambiarGrupo39(i),42))
 const pad=d>=3
 const guia=e.captura?(pad?'Pulsá un botón del mando '+(d-2):'Pulsá la nueva tecla')+'    ·    Esc cancela':pad?'Elegí una acción. La cruceta y la palanca mantienen el movimiento.':'Elegí una acción con las flechas y Enter, o hacé clic en su fila.'
 textAt(guia,640,238,20,e.captura?gold:cream)
 for(let i=0;i<10;i++){
  const col=i<5?0:1,x=112+col*540,y=260+(i%5)*53,on=e.k===i,fijo=pad&&i<4
  rect(x,y,514,46,on?'#56242b':'#151b26',.98);border(x,y,514,46,on?gold:'#403848',on?2:1)
  textAt(accion39[i],x+22,y+30,21,fijo?'#aca5a0':cream,'left')
  textAt(on&&e.captura?'…':fijo?'Fijo':nombre39(e.m[d][i]),x+480,y+30,23,fijo?'#aca5a0':gold,'right')
  if(!fijo)buttons.push([x,y,514,46,()=>elegir39(i)])
 }
 textAt(e.nota||'Si elegís una tecla o botón en uso, las dos acciones intercambian sus controles.',640,562,20,blue,'center',false,0,1120)
 textAt(pad?'A · B · X · Y · LT · R3      /      Los menús conservan sus botones.':'C, M, N, Q, T, Z, B y 1–6 quedan reservadas. En Práctica, Retroceso reinicia si reasignás Espacio.',640,596,17,cream)
 btn(277,650,320,'Restaurar   ·   R',false,restaurar39)
 btn(640,650,320,'Cancelar   ·   Esc',false,()=>cerrar39(false))
 btn(1003,650,320,'Guardar   ·   G',true,()=>cerrar39(true))
}
let listen9=false
// Las teclas internas conservan los códigos de J1 y J2. Cada fuente mantiene
// su pulsación hasta que se suelta, sin anular entradas de otro dispositivo.
let sources9=new Map(),pads9=[null,null],using9=[false,false],padWarning='',focus9=true
function press9(source,code,player=-1){
 if(red40){boton40(source,code,player);return}
 if(!code||sources9.has(source))return
 if(player>=0)using9[player]=true
 else if(screenName==='duelo')for(let side of [0,1])if(keys[side].includes(code)||code===(side?'KeyY':'KeyE'))using9[side]=false
 sources9.set(source,code)
 // Dos fuentes pueden mantener el mismo botón sin dispararlo dos veces.
 if(held.has(code))return
 held.add(code);press(code)
}
function releaseKey9(source){
 if(red40){soltar40(source);return}
 const code=sources9.get(source);sources9.delete(source)
 if(![...sources9.values()].includes(code))held.delete(code)
}
function physical9(code){return codigo39(code)}
function padCode9(btn,side){
 if(screenName==='controles'){
  if(btn===8)return 'KeyJ'
  if(guia43)return btn===9?'Escape':undefined
 }
 if(screenName==='duelo'&&repetir54)return ({0:'Enter',9:'Escape'})[btn]
 if(screenName==='seleccion'&&btn===3)return 'KeyX'
 if(pagina53()||['fantastica','lista55','babel','proyeccion'].includes(screenName))return ({0:'Enter',1:'Escape',9:'Enter',12:'ArrowUp',13:'ArrowDown',14:'ArrowLeft',15:'ArrowRight'})[btn]
 if(enMapa27())return side?undefined:({0:'Enter',1:'Escape',9:'Enter',12:'ArrowUp',13:'ArrowDown',14:'ArrowLeft',15:'ArrowRight'})[btn]
 if(screenName==='inicio'&&btn===11)return 'KeyP'
 if(screenName==='inicio'&&btn===10)return 'KeyH'
 if(screenName==='inicio'&&btn===6)return 'KeyB'
 if(screenName==='inicio'&&btn===5)return 'KeyR'
 if(screenName==='seleccion'&&btn===2&&mode===2&&!pick&&disponible27(cursor))return 'Space'
 if(screenName==='duelo'){
  if(side===1&&mode!==1)return
  const k=mapa39[side+3].indexOf(btn)
  if(k>=0)return internos39[side][k]
  return ({4:'KeyZ',5:'KeyB',7:mode===3?'Digit5':undefined,8:mode===3?'Space':'KeyB',9:'Escape',10:mode===3?'KeyT':undefined})[btn]
 }
 let move=({12:'ArrowUp',13:'ArrowDown',14:'ArrowLeft',15:'ArrowRight'})[btn]
 if(move)return move
 if(screenName==='galeria')return ({0:'Enter',1:'Escape',2:'Space',3:tiene56('f'+(inicio57+gallery11.n))?'KeyR':'KeyI',4:'KeyI',9:'Escape'})[btn]
 if(screenName==='estudio')return ({0:'Space',1:'Escape',2:'KeyS',3:'KeyR',4:'Comma',5:'Period',9:'Escape'})[btn]
 if(screenName==='tecnicas')return ({0:'Enter',1:'Escape',2:'Space',3:'KeyV',4:'Escape',9:'Escape'})[btn]
 if(btn===4)return 'KeyZ'
 if(screenName==='indice')return ({0:'Enter',1:'Escape',2:'Space',3:'KeyX',9:'Escape'})[btn]
 if(screenName==='controles')return btn===0?'KeyR':btn===2?'KeyB':btn<2||btn===9?'Escape':undefined
 if(screenName==='pausa'&&btn===2)return 'KeyB'
 if(screenName==='inicio'&&btn===2)return 'KeyG'
 if(screenName==='inicio'&&btn===7)return 'KeyQ'
 if(screenName==='inicio'&&btn===3)return 'KeyV'
 return ({0:'Enter',1:'Escape',2:'KeyB',8:'KeyC',9:'Enter'})[btn]
}
// La cruceta tiene prioridad. Una diagonal voluntaria admite ambos ejes.
// Al soltar se usa un umbral menor para que el temblor no repita pulsaciones.
function botones28(p,prev){
 const pulsado=b=>p.buttons[b]?.pressed||p.buttons[b]?.value>.57
 const digital=[12,13,14,15].some(pulsado)
 const x=p.axes?.[0]||0,y=p.axes?.[1]||0
 const estado=new Set()
 for(const b of [13,12,14,15]){
  const vertical=b<14,eje=vertical?y:x,otro=vertical?x:y
  if(digital?pulsado(b):eje*(b%2?1:-1)>Math.max(prev.has(b)?.30:.49,abs(otro)*.59))estado.add(b)
 }
 for(const par of [[12,13],[14,15]])if(par.every(b=>estado.has(b)))for(const b of par)estado.delete(b)
 for(const b of [6,0,1,2,3,4,5,7,8,9,10,11])if(pulsado(b))estado.add(b)
 return estado
}
function poll9(){
 if(!focus9||typeof navigator==='undefined'||!navigator.getGamepads)return
 let all
 try{all=Array.from(navigator.getGamepads()).filter(p=>p&&p.connected!==false)}
 catch(e){padWarning='MANDO NO DISPONIBLE';return}
 for(let i=0;i<2;i++){
  const v=pads9[i]
  if(!v||all.some(p=>p.index===v.index))continue
  for(let k of v.down)releaseKey9('p'+i+'_'+k)
  if(!red40&&screenName==='duelo'&&(!i||mode===1))goTo('pausa')
  parar52(i);avisar52(i,'')
  pads9[i]=null;using9[i]=false
 }
 for(let p of all){
  let i=pads9.findIndex(v=>v&&v.index===p.index)
  if(i<0){
   i=pads9.indexOf(null);if(i<0)continue
   avisar52(i,'')
   pads9[i]={index:p.index,down:new Set()}
  }
  const slot=pads9[i],down9=botones28(p,slot.down)
  for(let k of slot.down)if(!down9.has(k))releaseKey9('p'+i+'_'+k)
  let before=screenName
  for(let k of down9)if(!slot.down.has(k)){
   if(editor39){editarMando39(k,i);break}
   if(before==='controles'&&guia43&&k!==8&&k!==9&&guia43!==i+1)vista43(i+1)
   if(before==='controles'&&guia43&&down9.has(7)){
    if(k===0){prueba52(i);continue}
    if(k===14||k===15){intensidad52(i,niveles52[i]+(k===15?1:-1));continue}
   }
   if(!i&&before==='duelo'&&mode===3&&lesson<0&&!finish9&&down9.has(6)){
    if(k===7){press('Borde57');continue}
    if(k===4||k===5){press(k===4?'PageUp':'PageDown');continue}
   }
   if(!i&&before==='duelo'&&mode===3&&lesson<0&&k===8&&down9.has(6)){press('Digit6');continue}
   const code=padCode9(k,i)
   if(code){unlock();press9('p'+i+'_'+k,code,i)}
   if(before!==screenName)break
  }
  if(screenName==='controles'&&guia43&&(down9.size!==slot.down.size||[...down9].some(b=>!slot.down.has(b))))previousMenu=''
  slot.down=down9
 }
}
function hint9(symbol){
 const d=red40?(red40.mando?3:0):using9[winIndex]&&pads9[winIndex]?3+winIndex:mode===1?1+winIndex:0
 return tecla39(d,internos39[winIndex].indexOf(codes9()[symbol]))
}

let guia43=0
function vista43(n){silencio52();avisos52.fill('');guia43=n;aviso39='';limpiar39()}
function boton43(b){return ['A / ×','B / ○','X / □','Y / △','LB / L1','RB / R1','LT / L2','RT / R2','Select','Start','L3','R3','↑','↓','←','→'][b]}
function accion43(d,b){
 const k=mapa39[d].indexOf(b)
 return k>=0?accion39[k]:({4:'Ver especiales',5:'Ver remates',7:'Ensayar remate',10:'Cambiar conducta del rival'})[b]
}
function guiaMando43(){
 const d=guia43+2,p=pads9[guia43-1],down=p?.down||new Set(),m=mapa39[d],alto=m[7],cobre='#b18a58'
 const lit=b=>down.has(b)?blue:b===alto?gold:cream
 g.drawImage(home,0,0);rect(0,0,W,H,'#070911',.83);frameEdge()
 textAt('Controles',75,70,34,cream,'left',true)
 textAt('LETRA  MUERTA',530,66,24,gold,'center',true,4)
 for(let i=0;i<3;i++){
  const x=858+i*138
  rect(x-65,38,130,42,i===guia43?'#742923':'#171721')
  border(x-65,38,130,42,i===guia43?gold:cobre)
  textAt(['Tabla','Mando 1','Mando 2'][i],x,66,19,i===guia43?cream:gold)
  buttons.push([x-65,38,130,42,()=>vista43(i)])
 }
 textAt('XBOX   /   PLAYSTATION',640,118,15,gold,'center',false,2)
 function placa(x,y,w,b){
  rect(x-w/2,y-15,w,30,down.has(b)?blue:b===alto?'#703122':'#101420')
  border(x-w/2,y-15,w,30,lit(b),1.5)
  textAt(boton43(b),x,y+6,18,down.has(b)?ink:lit(b))
 }
 function ref(b,x,y,u,v,sub=''){
  const left=x<640,k=left?303:977,sign=left?1:-1
  line(b===2?[977,322,924,322,896,310,817,310,790,291,758,291]:[k,y-6,k+sign*39,y-6,u-sign*20,v,u,v],down.has(b)?3:1.5,down.has(b)?blue:b===alto?gold:cobre)
  diamond(k,y-6,3,lit(b))
  const a=left?'right':'left'
  textAt((b<4?boton43(b)+'    ':'')+accion43(d,b),x,y,22,lit(b),a,false,.35,231)
  if(sub)textAt(sub,x,y+22,17,gold,a)
 }
 ref(6,283,151,470,145,alto===6?'Mantené el gatillo':'')
 ref(4,283,202,470,186)
 ref(7,997,151,810,145,'Solo en Práctica')
 ref(5,997,202,810,186)
 for(const [x,b] of [[490,6],[790,7]]){
  placa(x,145,100,b);placa(x,186,120,b-2)
 }
 g.save();g.beginPath()
 g.moveTo(640,212);g.bezierCurveTo(539,212,454,172,422,240)
 g.bezierCurveTo(395,297,365,437,416,444)
 g.bezierCurveTo(453,453,477,372,525,360)
 g.bezierCurveTo(576,342,704,342,755,360)
 g.bezierCurveTo(803,372,827,453,864,444)
 g.bezierCurveTo(915,437,885,297,858,240)
 g.bezierCurveTo(826,172,741,212,640,212)
 g.fillStyle=grad(g.createLinearGradient(0,200,0,445),['#354355','#1d2534','#10131f']);g.fill()
 g.strokeStyle='#c29863';g.lineWidth=2;g.stroke();g.restore()
 const cara=[[2,736,282],[3,790,238],[1,844,282],[0,790,326]]
 for(const [b,x,y] of cara)ref(b,997,[375,284,328,240][b],x+23,y)
 for(const [b,x,y] of cara){
  const col=down.has(b)?blue:b===alto?gold:['#93e5ad','#ff978d','#8ac9ff','#ffcf76'][b]
  oval(x,y,25,25,down.has(b)?blue:ink);oval(x,y,25,25,col,1,2)
  textAt(boton43(b),x,y+6,18,down.has(b)?ink:col,'center',false,0,43)
 }
 textAt('Cruceta o palanca',283,258,23,cream,'right')
 textAt('←  →   Moverse',283,287,19,down.has(14)||down.has(15)?blue:cream,'right')
 textAt('↑   Saltar',283,313,19,down.has(12)?blue:cream,'right')
 textAt('↓   Bloqueo bajo',283,339,20,down.has(13)?blue:gold,'right')
 line([303,279,432,279],1.5,cobre);diamond(303,279,3,cream)
 line([337,279,390,365,533,365],1.5,cobre)
 rect(476,225,31,108,ink);rect(438,264,107,31,ink)
 for(const [b,x,y] of [[14,454,279],[15,529,279],[12,491,241],[13,491,317]]){
  if(down.has(b))rect(x-14,y-14,28,28,blue)
  textAt(boton43(b),x,y+7,21,down.has(b)?ink:b===13?gold:cream)
 }
 for(const [x,b] of [[570,10],[710,11]]){
  oval(x,354,37,37,ink);oval(x,354,34,34,down.has(b)?blue:cobre,1,2)
  const dx=b===10?7*(down.has(15)-down.has(14)):0,dy=b===10?7*(down.has(13)-down.has(12)):0
  oval(x+dx,354+dy,26,26,down.has(b)?blue:'#233343')
  textAt(boton43(b),x+dx,361+dy,19,down.has(b)?ink:lit(b))
 }
 pluma28(640,256,.58,gold)
 textAt('START   ·   PAUSA',640,294,15,cream,'center',false,1)
 line([710,392,710,417,743,417],1.5,cobre)
 textAt('R3   ·   '+accion43(d,11),755,424,20,lit(11),'left')
 textAt('Presioná la palanca derecha',755,445,16,cream,'left')
 textAt('L3   ·   Conducta del rival en Práctica',651,425,16,lit(10),'right')
 const prueba=[...down].filter(b=>b!==8&&b!==9).map(b=>boton43(b)+'  ·  '+accion43(d,b)).join('     +     ')
 textAt(prueba||aviso39||(p?'Probá los botones. Se iluminan al pulsarlos.':'Conectá el mando '+guia43+' y pulsá un botón para probarlo.'),640,480,20,blue,'center',false,.6,1090)
 rect(73,490,1134,62,'#101622',.98);border(73,490,1134,62,'#785b40')
 const tips=[['Bloqueo alto','Mantené '+boton43(alto)],['Bloqueo bajo','Mantené ↓'],['Esquiva','Atrás + '+boton43(alto)],['Gancho / Barrida','↓ + '+boton43(m[4])+'   /   ↓ + '+boton43(m[5])]]
 tips.forEach(([t,s],i)=>{
  const x=206+278*i
  if(i)line([x-139,499,x-139,543],1,cobre)
  textAt(t,x,514,20,gold,'center',true);textAt(s,x,540,19,cream,'center',false,0,261)
 })
 panel52(guia43-1)
 btn(237,643,317,'Cambiar vista   ·   J / Select',false,()=>vista43((guia43+1)%3),43)
 btn(640,643,317,'Redefinir   ·   R',true,iniciar39,43)
 btn(1043,643,317,'Volver   ·   Esc / Start',false,closeHelp,43)
 textAt('Vibración   RT + ← →    /    Probar   RT + A    ·    Práctica   LT + RT   Borde    /    LT + LB o RB   Escenario',640,684,17,cream)
}
