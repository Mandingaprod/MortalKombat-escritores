// Los dos duelos secretos se juegan entre fechas. No ocupan un lugar en la ruta.
const clave27='letramuerta.arcade.palmares.v1'
const ediciones27={7:'La fotógrafa',10:'El inventor'}
const acceso27={2:7,4:10}
let mapa27=false,oferta27=0,secreto27=0,edicion27=0,run27=null,nuevo27=false,archivoLocal27=true
const cuenta27=n=>Number.isSafeInteger(n)&&n>0?n:0
function historial27(){
 let data
 try{data=JSON.parse(localStorage.getItem(clave27)||'null')}catch{}
 return levels.map((_,j)=>{
  const r=data?.[j]
  return {ganados:cuenta27(r?.ganados),perdidos:cuenta27(r?.perdidos),coronas:cuenta27(r?.coronas),
   puntos:cuenta27(r?.puntos),autor:Number.isInteger(r?.autor)&&roster[r.autor]?r.autor:0,
   7:cuenta27(r?.[7]),10:cuenta27(r?.[10])}
 })
}
const records27=historial27()
function disponible27(i){return !!ediciones27[i]&&records27.some(r=>r[i])}
function variante27(a){return mode===2&&(a.side?secreto27:edicion27)===a.who&&!!ediciones27[a.who]}
function arranque27(v={}){
 secreto27=v.secreto27===acceso27[leg]?v.secreto27||0:0
 oferta27=!secreto27&&v.oferta27===acceso27[leg]?v.oferta27||0:0
 edicion27=v.edicion27===p1&&disponible27(p1)?p1:0
 run27=v.run27?{puntos:cuenta27(v.run27.puntos),derrotas:cuenta27(v.run27.derrotas)}:null
 nuevo27=false
}
function antes27(repeticion){
 if(mode!==2){secreto27=oferta27=edicion27=0}
 mapa27=mode===2&&round===1&&!secreto27&&!repeticion
 if(mapa27||secreto27&&round===1&&!repeticion)intro=151
}
function cerrar27(v){
 const h=records27[difficulty],gano=winIndex===0
 run27??={puntos:0,derrotas:0}
 if(secreto27){
  if(gano){h[secreto27]++;run27.puntos+=500}
 }else if(gano){
  h.ganados++
  run27.puntos+=1000+(score[1]===0?250:0)+actors[0].hp
  v.leg++
  if(score[1]===0&&acceso27[v.leg])v.oferta27=acceso27[v.leg]
  if(champion()){
   h.coronas++
   nuevo27=run27.puntos>h.puntos
   if(nuevo27){h.puntos=run27.puntos;h.autor=p1}
  }
 }else{h.perdidos++;run27.derrotas++;run27.puntos=Math.max(0,run27.puntos-200)}
 try{localStorage.setItem(clave27,JSON.stringify(records27));archivoLocal27=true}catch{archivoLocal27=false}
 v.score=[0,0];v.place=otroFondo20()
}
function enMapa27(){return screenName==='duelo'&&mode===2&&mapa27&&intro>0}
function jugar27(extra){
 if(!enMapa27())return
 mapa27=false
 if(extra&&oferta27){
  secreto27=oferta27;oferta27=0;p2=secreto27;newDuel()
 }else{
  oferta27=0;goTo('duelo');intro=leg===4?280:151;guardar20()
 }
 tone(290,.37,.12,'triangle',690)
}
function teclas27(k){
 if(k==='KeyM'||k==='KeyN')return false
 if(screenName==='inicio'&&k==='KeyR'){goTo('records');return true}
 if(screenName==='records'){
  if(['KeyR','Enter','NumpadEnter','Escape','Space'].includes(k)){goTo('inicio');cursor=2}
  return true
 }
 if(screenName==='seleccion'&&mode===2&&!pick&&k==='Space'&&disponible27(cursor)){
  edicion27=cursor;enter();return true
 }
 if(!enMapa27())return false
 if(k==='Escape'){goTo('inicio');cursor=2}
 else if(['Enter','NumpadEnter','Space'].includes(k))jugar27(!cursor)
 else if(oferta27&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','KeyA','KeyD'].includes(k))cursor=1-cursor
 return true
}
function recorrido27(){
 title(true)
 const reto=oferta27,actual=leg===4?'Jefe final':'Duelo '+(leg+1)+' de 5'
 textAt(reto?'Duelo secreto':actual,640,151,52,cream,'center',true)
 textAt(shortName(p1).toUpperCase()+'    /    '+levels[difficulty].toUpperCase()+'    /    '+(run27?.puntos||0)+' PUNTOS',640,188,17,gold,'center',false,2)
 line([202,221,1078,221],1,'#705644')
 for(let j=0;j<5;j++){
  const x=202+219*j,i=tour[j],a=j===leg,col=a?blue:j<leg?gold:'#998377'
  diamond(x,221,a?8:5,col)
  if(j>leg)diamond(x,221,3,ink)
  if(a)glow(x,360,164,176,'#2990af',.53)
  rect(x-96,244,192,200,a?'#18465a':'#26232b')
  face(i,x-96,249,192,151)
  rect(x-96,244,192,156,'#0b0912',a?0:j<leg?.71:.28)
  rect(x-96,398,192,46,'#0a0c16')
  border(x-96,244,192,200,col,a?3:1)
  textAt(shortName(i),x,429,22,a?blue:cream,'center',true,0,180)
  textAt(j<leg?'SUPERADO':a?'PRÓXIMO':j===4?'JEFE FINAL':'0'+(j+1),x,474,16,col,'center',false,2)
 }
 if(reto){
  textAt('Venciste 2 a 0. Derrotá a '+shortName(reto)+' para desbloquear «'+ediciones27[reto]+'».',640,521,24,cream,'center',true,0,1100)
  textAt('Si perdés, seguís con '+shortName(p2)+'.',640,554,19,blue)
  btn(462,609,320,'Aceptar el desafío',!cursor,()=>jugar27(true))
  btn(818,609,320,'Seguir la ruta',!!cursor,()=>jugar27(false))
 }else{
  textAt(places[place][0],640,537,32,cream,'center',true)
  btn(640,609,390,leg===4?'Enfrentar a Borges':'Empezar el duelo',true,()=>jugar27(false))
 }
 textAt((reto?'← →   ELEGIR      ·      ':'')+'ENTER / A   CONFIRMAR      ·      ESC / B   SALIR Y CONTINUAR DESPUÉS',640,673,15,gold,'center',false,1)
}
function palmares27(){
 title(true)
 textAt('Récords de Arcade',640,148,49,cream,'center',true)
 textAt('DUELOS DE LA RUTA PRINCIPAL     /     MEJOR PUNTAJE AL VENCER A BORGES',640,187,16,blue,'center',false,2)
 levels.forEach((nivel,j)=>{
  const h=records27[j],x=286+j*354
  rect(x-160,218,320,232,'#0d101b',.93);border(x-160,218,320,232,'#826542')
  textAt(nivel.toUpperCase(),x,255,19,gold,'center',false,3)
  textAt(h.puntos||'—',x,316,53,cream,'center',true)
  textAt(h.puntos?shortName(h.autor):'Sin récord',x,350,20,blue)
  line([x-127,368,x+127,368],1,'#624a35')
  textAt(h.ganados+' ganados   /   '+h.perdidos+' perdidos',x,400,18,cream)
  textAt('Títulos    '+h.coronas,x,429,18,gold)
 })
 textAt('Borges    ·    '+(openBoss?'Disponible':'Completá Arcade para desbloquearlo'),640,493,23,cream,'center',true)
 for(const i of [7,10]){
  const ok=disponible27(i)
  textAt(shortName(i)+'    /    '+ediciones27[i]+'    ·    '+(ok?'Elegí con Espacio o X en Arcade':'Ganá 2 a 0 el duelo '+(i===7?2:4)+' y superá el desafío'),640,i===7?533:566,19,ok?blue:gold)
 }
 btn(640,620,302,'Volver   ·   Esc',true,()=>press('Escape'))
 textAt(archivoLocal27&&local20?'Guardado en este navegador':'Almacenamiento limitado a esta sesión',640,676,16,cream)
}
