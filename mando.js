let listen9=false
// Las teclas internas conservan los códigos de J1 y J2. Cada fuente mantiene
// su pulsación hasta que se suelta, sin anular entradas de otro dispositivo.
let sources9=new Map(),pads9=[null,null],using9=[false,false],padWarning='',focus9=true
function press9(source,code,player=-1){
 if(!code||sources9.has(source))return
 if(player>=0)using9[player]=true
 else if(screenName==='duelo')for(let side of [0,1])if(keys[side].includes(code)||code===(side?'KeyY':'KeyE'))using9[side]=false
 sources9.set(source,code)
 // Dos fuentes pueden mantener el mismo botón sin dispararlo dos veces.
 if(held.has(code))return
 held.add(code);press(code)
}
function releaseKey9(source){
 const code=sources9.get(source);sources9.delete(source)
 if(![...sources9.values()].includes(code))held.delete(code)
}
function physical9(code){
 if(screenName==='duelo'&&mode!==1)return ({KeyU:'KeyF',KeyI:'KeyG',KeyJ:'KeyH',KeyK:'KeyV',KeyO:'KeyR',KeyP:'KeyE'})[code]||code
 return code
}
function padCode9(btn,side){
 if(enMapa27())return side?undefined:({0:'Enter',1:'Escape',9:'Enter',12:'ArrowUp',13:'ArrowDown',14:'ArrowLeft',15:'ArrowRight'})[btn]
 if(screenName==='inicio'&&btn===10)return 'KeyH'
 if(screenName==='inicio'&&btn===6)return 'KeyB'
 if(screenName==='inicio'&&btn===5)return 'KeyR'
 if(screenName==='seleccion'&&btn===2&&mode===2&&!pick&&disponible27(cursor))return 'Space'
 const row=keys[side]
 if(screenName==='duelo'){
  if(side===1&&mode!==1)return
  return ({12:row[2],13:row[3],14:row[0],15:row[1],0:row[4],1:row[5],2:row[6],3:row[8],4:'KeyZ',5:'KeyB',6:row[7],7:mode===3?'Digit5':undefined,8:mode===3?'Space':'KeyB',9:'Escape',11:side===0?"KeyE":"KeyY",10:mode===3?'KeyT':undefined})[btn]
 }
 let move=({12:'ArrowUp',13:'ArrowDown',14:'ArrowLeft',15:'ArrowRight'})[btn]
 if(move)return move
 if(screenName==='galeria')return ({0:'Enter',1:'Escape',2:'Space',3:'KeyI',9:'Escape'})[btn]
 if(screenName==='estudio')return ({0:'Space',1:'Escape',2:'KeyS',3:'KeyR',4:'Comma',5:'Period',9:'Escape'})[btn]
 if(screenName==='tecnicas')return ({0:'Enter',1:'Escape',2:'Space',4:'Escape',9:'Escape'})[btn]
 if(btn===4)return 'KeyZ'
 if(screenName==='indice')return ({0:'Enter',1:'Escape',2:'Space',3:'KeyX',9:'Escape'})[btn]
 if(screenName==='controles')return btn===2?'KeyB':btn<2||btn===9?'Escape':undefined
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
  if(screenName==='duelo'&&(!i||mode===1))goTo('pausa')
  pads9[i]=null;using9[i]=false
 }
 for(let p of all){
  let i=pads9.findIndex(v=>v&&v.index===p.index)
  if(i<0){
   i=pads9.indexOf(null);if(i<0)continue
   pads9[i]={index:p.index,down:new Set()}
  }
  const slot=pads9[i],down9=botones28(p,slot.down)
  for(let k of slot.down)if(!down9.has(k))releaseKey9('p'+i+'_'+k)
  let before=screenName
  for(let k of down9)if(!slot.down.has(k)){
   const code=padCode9(k,i)
   if(code){unlock();press9('p'+i+'_'+k,code,i)}
   if(before!==screenName)break
  }
  slot.down=down9
 }
}
function hint9(symbol){
 if(using9[winIndex]&&pads9[winIndex]){
  const d=actors[winIndex].d
  return ({'>':d>0?'DER':'IZQ','<':d>0?'IZQ':'DER',v:'ABAJO',P:'A',K:'B',E:'X'})[symbol]
 }
 let code=codes9()[symbol]
 if(mode!==1)code=({KeyF:'KeyU',KeyG:'KeyI',KeyH:'KeyJ'})[code]||code
 return code.replace('Key','').replace('ArrowLeft','IZQ').replace('ArrowRight','DER').replace('ArrowDown','ABAJO')
}
