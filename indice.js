// Índice de teclado. Usa exactamente las mismas recetas que el duelo.
let index9={device:0,page:0,reverse:false,back:'inicio',cursor:0}
function indexToggle9(){
 if(screenName==='indice'){
  goTo(index9.back);cursor=index9.cursor;return
 }
 if(!['inicio','controles','pausa','duelo','seleccion'].includes(screenName))return
 let live=screenName==='duelo'||screenName==='pausa',a=live?actors[0]:null
 index9={device:live&&using9[0]?2:(live?mode===1:cursor===1)?1:0,page:live?Math.floor(p1/5):screenName==='seleccion'?Math.floor(cursor/5):0,reverse:live&&a.d<0,back:screenName==='duelo'?'pausa':screenName,cursor:screenName==='duelo'?0:cursor}
 goTo('indice')
}
function indexKey9(code){
 if(['KeyB','KeyI','Escape','Enter','KeyC'].includes(code))indexToggle9()
 else if(code==='KeyX')index9.device=(index9.device+1)%3
 else if(code==='Space')index9.reverse=!index9.reverse
 else if(['ArrowLeft','ArrowRight','ArrowDown','ArrowUp'].includes(code))index9.page=(index9.page+(['ArrowLeft','ArrowUp'].includes(code)?4:1))%5
}
function indexDraw9(){
 const {page,reverse}=index9
 title(true)
 textAt('Remates',97,133,42,cream,'left',true)
 textAt(['SOLO','DOS JUGADORES','MANDO'][index9.device]+'    /    X    CAMBIAR',435,126,16,gold);buttons.push([294,99,294,36,()=>indexKey9('KeyX')])
 textAt('J1 A LA '+(reverse?'DERECHA':'IZQUIERDA')+'     /     ESPACIO PARA INVERTIR',1183,126,17,blue,'right',false,1)
 buttons.push([610,92,574,52,()=>indexKey9('Space')])
 let col=[105,354,762,950,1147]
 rect(83,150,1114,41,'#443333')
 for(let [i,t] of ['PERSONAJE','REMATE',index9.device===0?'SOLO':'J1',index9.device===0?'MANDO':'J2','DISTANCIA'].entries())textAt(t,col[i],177,16,gold,i<2?'left':'center',false,1)
 let y=191,n=finales9.slice(page*5,page*5+5).flat().length,h=Math.floor(337/n)
 for(let j=page*5;j<Math.min(roster.length,page*5+5);j++)for(let [s,[id,seq,range]] of finales9[j].entries()){
  let who=roster[j].slice(0,2).join(' ').trim()
  rect(83,y,1114,h-1,j%2?'#171925':'#25242a',.93)
  let cy=y+h/2+7
  if(!s)textAt(who,col[0],cy,19,gold,'left',false,0,231)
  textAt(finishes[id][0],col[1],cy,20,cream,'left',true,0,314)
  for(let side of [0,1]){
   const dev=index9.device===2?3+side:index9.device===1?1+side:side?3:0
   const vals=secuencia39(dev)
   if(side&&index9.device!==0)[vals[0],vals[1]]=[vals[1],vals[0]]
   if(reverse)[vals[0],vals[1]]=[vals[1],vals[0]]
   textAt([...seq].map(k=>vals['><vPKE'.indexOf(k)]).join('   '),col[side+2],cy,18,side?blue:cream,'center',false,.4,180)
  }
  textAt(['Libre','Cerca','Media'][range],col[4]-15,cy,18,cream)
  y+=h
 }
 const live=['duelo','pausa'].includes(index9.back)
 const t=live?pasajes57[place][2]:'Remate de escenario'
 const dispositivos=[[0,3],[1,2],[3,4]][index9.device]
 rect(83,535,1114,56,'#372627');border(83,535,1114,56,bronce28)
 textAt('ESCENARIO',105,569,17,gold,'left',false,1.4)
 textAt(t,354,570,20,cream,'left',true,0,305)
 dispositivos.forEach((dev,j)=>textAt(txt9(claveRemate57,1,dev),col[j+2],569,18,j?blue:cream,'center',false,0,180))
 textAt('Libre',1132,569,18,cream)
 btn(255,633,248,'‹   Anterior',false,()=>indexKey9('ArrowLeft'))
 textAt((page+1)+'   /   5',476,641,23,gold)
 btn(694,633,248,'Siguiente   ›',false,()=>indexKey9('ArrowRight'))
 btn(999,633,248,'Volver   ·   Esc',true,indexToggle9)
 frameEdge()
}
