// Un solo recorrido local. Nunca se serializan objetos del motor ni el reloj a medio asalto.
const ranura20='letramuerta.arcade.recorrido.v1'
let local20=true,partida20=null
// Las partidas de cinco combates siguen hasta el final sin cambiar de rival.
function ruta43(t,jugador){
 if(!Array.isArray(t)||![5,10].includes(t.length)||new Set(t).size!==t.length)return false
 const final=t.length===5?[6]:jefes43
 return final.every((j,k)=>t[t.length-final.length+k]===j)
  &&t.slice(0,-final.length).every(n=>Number.isInteger(n)&&n>=0&&n<roster.length&&n!==jugador&&(t.length===5||!jefes43.includes(n)))
}
function ultimo43(){return leg===tour.length-1&&tour[leg]===6}
function etapa43(i=leg,t=tour){
 const rango=t.length===10&&i>=7?10-i:0
 return i===t.length-1?'JEFE FINAL':rango?'JEFE '+rango:'DUELO '+(i+1)+' DE '+t.length
}
function valida20(v){
 const indice=(n,tope)=>Number.isInteger(n)&&n>=0&&n<tope
 return v&&indice(v.p1,roster.length)&&ruta43(v.tour,v.p1)&&indice(v.leg,v.tour.length)
  &&(v.version===1&&v.tour.length===5?(v.p1!==6||openBoss):v.version===2&&v.tour.length===10&&libre43(v.p1))
  &&indice(v.place,places.length)&&indice(v.difficulty,3)&&Array.isArray(v.tour)
  &&(!v.secreto27||v.secreto27===acceso27[v.leg])
  &&(!v.oferta27||!v.secreto27&&v.oferta27===acceso27[v.leg]&&v.score?.[0]===0&&v.score?.[1]===0)
  &&Array.isArray(v.score)&&v.score.length===2&&v.score.every(n=>indice(n,2))
}
function leer20(){
 try{
  const v=JSON.parse(localStorage.getItem(ranura20)||'null')
  return valida20(v)?v:null
 }catch(e){if(!(e instanceof SyntaxError))local20=false;return null}
}
function escribir20(v){
 partida20=v
 try{
  if(v)localStorage.setItem(ranura20,JSON.stringify(v))
  else localStorage.removeItem(ranura20)
  local20=true
 }catch{local20=false}
}
function guardar20(fin=false){
 if(mode!==2||!ruta43(tour,p1)||p2!==(secreto27||tour[leg]))return
 const v={version:tour.length===5?1:2,p1,tour:tour.slice(),place,leg,score:score.slice(),difficulty}
 if(fin&&!roundOnly){
  premio43();cerrar27(v)
  if(champion()){epilogo29=true;unlockBoss();escribir20(null);return}
 }else{
  if(secreto27)v.secreto27=secreto27
  if(oferta27&&!fin)v.oferta27=oferta27
 }
 if(edicion27)v.edicion27=edicion27
 if(trajes54[0]===p1)v.traje54=p1
 if(run27)v.run27={...run27}
 if(valida20(v))escribir20(v)
}
function otroFondo20(){
 return place<0?Math.floor(Math.random()*places.length):(place+1+Math.floor(Math.random()*(places.length-1)))%places.length
}
function reanudar20(){
 const v=partida20
 if(!valida20(v)){goTo('inicio');return}
 mode=2;p1=v.p1;trajes54=[p1>=20&&v.traje54===p1?p1:-1,-1];tour=v.tour.slice();leg=v.leg;arranque27(v);p2=secreto27||tour[leg];difficulty=v.difficulty
 score=v.score.slice();round=1+score[0]+score[1];pick=0;drill=0;lesson=-1
 place=v.place;ground=null;escenaTick=0;begin(true)
}
function menuArcade20(){
 const v=partida20
 title(true)
 textAt('Arcade',640,151,60,cream,'center',true)
 textAt(local20?'PARTIDA GUARDADA EN ESTE NAVEGADOR':'PARTIDA DISPONIBLE SOLO EN ESTA PESTAÑA',640,193,17,gold,'center',false,2)
 const rival=v.secreto27||v.tour[v.leg]
 for(const [i,x,d] of [[v.p1,207,1],[rival,1073,-1]]){
  glow(x,408,206,251,d===1?'#713728':'#15465a',.8)
  figure(i,x,557,327,d)
  textAt(shortName(i),x,610,31,cream,'center',true,0,310)
 }
 for(let i=0;i<v.tour.length;i++){
  const dx=v.tour.length===5?84:46,x=640+(i-(v.tour.length-1)/2)*dx
  if(i)line([x-dx+10,236,x-10,236],1,i<=v.leg?gold:'#776454')
  diamond(x,236,i===v.leg?10:6,i<=v.leg?gold:'#776454')
  if(i===v.leg)diamond(x,236,5,ink)
 }
 textAt((v.secreto27?'DUELO SECRETO':etapa43(v.leg,v.tour))+'    ·    '+levels[v.difficulty].toUpperCase(),640,283,19,blue,'center',false,2)
 textAt('Asalto '+(1+v.score[0]+v.score[1])+'     /     '+v.score.join(' – '),640,329,34,cream,'center',false)
 textAt(places[v.place][0],640,360,19,gold,'center',false,0,450)
 ;['Continuar partida','Nueva partida   ‹ '+levels[difficulty]+' ›','Volver'].forEach((s,i)=>btn(640,415+i*57,390,s,cursor===i,()=>{cursor=i;enter()}))
 textAt(cursor===1?'← → Cambiá el nivel. El primer duelo reemplaza la partida.':'Se guarda al terminar cada asalto.',640,601,18,cream,'center',false,0,490)
 textAt('↑ ↓    ELEGIR       ·       ENTER    CONFIRMAR       ·       ESC    VOLVER',640,663,16,gold,'center',false,1)
}
