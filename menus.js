const secondMoves={1:"Pero hace tanta soledad…",0:"1420",11:"El hombrecito del azulejo",2:"No se culpe a nadie",5:"Rocambole",18:"Plata quemada",17:'Sargento Cruz',6:'El Aleph',14:'Malón ranquel',19:'Enero',3:'Hombre pequeñito',8:'Devolución de originales',9:'La novela interminable',12:'Los pichiciegos'}
const cream='#fff0d2',gold='#efbd74',blue='#83e0ec',red='#f7856b',ink='#100e16'
const roster=[
['Domingo F.','Sarmiento','Sombra terrible','Invocá a Facundo o llamá a las maestras.',1],
['Alejandra','Pizarnik','Barco de papel','Embestí con el barco o hacé llover palabras.',14],
['Julio','Cortázar','Pasaje','Cruzá a su espalda o atrapalo con el suéter.',20],
['Alfonsina','Storni','Ola marina','Lanzá una ola que derriba al rival.',10],
['David','Viñas','Bigotes','Inmovilizá al rival y acercate a golpear.',11],
['Roberto','Arlt','Rosa de cobre','Lanzá una rosa que se rompe al impactar.',4],
['Jorge Luis','Borges','El otro','Golpeá con el bastón. Tu doble repite el golpe.',5],
['Silvina','Ocampo','Instantánea','Inmovilizá al rival con el flash de la cámara.',7],
['Victoria','Ocampo','Mirada de Sur','Paralizá con la mirada o lanzá la flecha de Sur.',8],
['César','Aira','Desaparición','Reaparecé junto al rival o abrí un libro.',15],
['Adolfo','Bioy Casares','La máquina de Morel','Proyectá los tres últimos segundos del rival.',6],
['Manuel','Mujica Láinez','La casa','Abrí una puerta o dale vida al dibujo del azulejo.',9],
['','Fogwill','Línea blanca','Atacá de frente o desde el subsuelo.',17],
['Juan José','Saer','El limonero real','El limón estalla y derriba al rival. Si esquiva, queda la cáscara.',19],
['Lucio V.','Mansilla','Tiempo muerto','Detené el reloj y avanzá con el bastón.',3],
['Manuel','Puig','Telaraña','Atrapá al rival en una red y acercate.',16],
['Leopoldo','Marechal','Trampilla','Abrí una trampilla bajo los pies del rival.',18],
['José','Hernández','Payada de contrapunto','Rasgueá justo antes del golpe para devolverlo.',2],
['Ricardo','Piglia','La ciudad ausente','Repetí el último ataque rival desde atrás.',12],
['Sara','Gallardo','Jauría de galgos','Lanzá una jauría. También podés usar Enero.',13]]
const shortName=i=>i===7?'Silvina Ocampo':i===8?'Victoria Ocampo':roster[i][1]
const keys=[['KeyA','KeyD','KeyW','KeyS','KeyF','KeyG','KeyH','KeyR','KeyV'],['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','KeyJ','KeyK','KeyL','KeyU','KeyI']]
const options=['Contra la computadora','Dos jugadores · Local','Arcade','Práctica','Controles','Duelo online','Desafíos literarios','Entre amigos','La literatura fantástica','La biblioteca de Babel']
const orden56=[0,1,2,3,4,5,8,9,6,7]
const levels=['Fácil','Normal','Difícil'],training=['Libre','Guardia alta','Guardia baja','Salto']
let mode=0,screenName='inicio',lastScreen='inicio',cursor=0,pick=0,p1=0,p2=1,ground,home,place=-1,ready=false
let held=new Set(),buttons=[],actors=[],sparks=[],tick=0,roundTime=3600,freeze=0,shake=0,elapsed=0,winIndex=-1,ac=null,sound=true,ai={},intro=0,finalTick=0
let difficulty=1,series=3,score=[0,0],round=1,tour=[],leg=0,drill=0,saveCursor=0,roundOnly=false,screenTicks=0,invalid=0
let cpuMatch=()=>mode===0||mode===2
const textAt=(t,x,y,size,color=cream,align='center',serif=false,spacing=0,max=1260)=>{
g.save();g.font='700 '+size+'px '+(serif?'Edicion, Georgia, serif':'Cartel, Arial, sans-serif');g.fillStyle=color;g.textAlign=align;if('letterSpacing' in g)g.letterSpacing=spacing+'px';g.fillText(t,x,y,max);g.restore()}
function unlock(){let C=window.AudioContext||window.webkitAudioContext;if(C&&!ac)ac=new C();if(ac&&ac.state==='suspended')ac.resume()}
function diamond(x,y,z,color){g.save();g.translate(x,y);g.rotate(pi/4);rect(-z,-z,z*2,z*2,color);g.restore()}
function ribbon(y,x=640,w=426){
for(let d of [-1,1]){line([x+d*20,y,x+d*w/2,y],1.4,gold,.85);diamond(x+d*17,y,1.9,gold)}
diamond(x,y,5,gold);diamond(x,y,2,ink)}
function border(x,y,w,h,col=gold,n=1){g.save();g.strokeStyle=col;g.lineWidth=n;g.strokeRect(x,y,w,h);g.restore()}
function frameEdge(){
border(19,18,1242,684,'#c59860',1.4);border(25,24,1230,672,'#bb965088')
for(let x of [25,1255])for(let y of [24,696]){
g.save();g.translate(x,y);g.scale(x>700?-1:1,y>400?-1:1)
line([0,71,0,26,10,26,26,10,26,0,71,0],2,gold);diamond(10,10,3.8,gold)
for(let i=0;i<4;i++){oval(42+9*i,5,2,1,gold);oval(5,42+9*i,1,2,gold)}g.restore()}}
function btn(x,y,w,txt,on,fn,h=48){
let col=on?gold:'#352631'
rect(x-w/2,y-h/2,w,h,on?'#842d25':'#100f17',.96)
border(x-w/2,y-h/2,w,h,on?'#f1cc8a':'#765646',on?1.8:1)
if(on){for(let d of [-1,1])diamond(x+d*(w/2-22),y,4,gold)}
textAt(txt,x,y+8,23,on?'#ffefc9':'#e5d9c7','center',false,1,w-52)
buttons.push([x-w/2,y-h/2,w,h,fn])}
function figure(i,x,y,h,dir=1,a=1){
let im=images['ficha'+roster[i][4]],w=h*im.width/im.height
g.save();g.translate(x,y);g.scale(dir,1);g.globalAlpha=a;g.drawImage(im,-w/2,-h,w,h);g.restore()}
const headX=[0,.45,.445,.329,.51,.49,.445,.452,.435,.47,.43,.44,.484,.46,.455,.464,.471,.466,.49,.458,.49]
// Encuadres de las fotos a escala uniforme.
const encuadre30={3:.284,4:.222,5:.224,7:.224,8:.228,9:.23,11:.218,12:.218,13:.234,14:.239,15:.231,19:.225,20:.23}
function face(i,x,y,w,h){
let n=roster[i][4],im=images['ficha'+n],srcH=im.height*(encuadre30[n]??.25),srcW=srcH*w/h
g.drawImage(im,im.width*headX[n]+(n===17?im.height*.049:0)-srcW/2,0,srcW,srcH,x,y,w,h)}
function title(small=false){
if(!small)return portada28()
g.drawImage(home,0,0);rect(0,0,W,H,'#070911',.83)
textAt('LETRA  MUERTA',640,65,38,gold,'center',true,4);ribbon(84);frameEdge()}
function selection(){selector28()}
function help(){
 if(editor39){panel39();return}
 if(guia43){guiaMando43();return}
 title(true);textAt('Controles',640,129,39,cream,'center',true)
 const labels=['Movimiento','Salto y bloqueo bajo','Puño alto y bajo','Patada alta y baja','Bloqueo alto','Agarre y escape','Gancho ascendente','Barrida','Cruzado','Esquiva','Especiales y remates']
 const cols=[0,1,2,3,4].map(d=>{
  const k=mapa39[d].map(nombre39)
  return [k[0]+'  '+k[1],k[2]+'  '+k[3],k[4]+' / '+k[6],k[5]+' / '+k[8],k[7],k[9],k[3]+' + '+k[4],k[3]+' + '+k[5],'Adel. + '+k[6],'Atrás + '+k[7],d<3?'Z / B':'LB / RB']
 })
 for(let i=-1;i<labels.length;i++){
  const y=166+(i+1)*30
  rect(69,y-22,1142,28,i%2?'#111b2a':'#24232a',.96)
  textAt(i<0?'Acción':labels[i],88,y,18,i<0?gold:cream,'left',false,0,233)
  cols.forEach((a,d)=>textAt(i<0?grupo39[d]:a[i],413+175*d,y,18,i<0?gold:cream,'center',false,0,164))
 }
 textAt('Q   Práctica guiada     ·     Z   Especiales y combos     ·     Esc   Pausa',640,548,19,gold)
 textAt(aviso39||'Mantené abajo para el bloqueo bajo. Para el alto, mantené el botón de bloqueo.',640,585,19,blue)
 btn(205,644,252,'Joystick   ·   J',true,()=>vista43(1))
 btn(496,644,266,'Remates   ·   B',false,indexToggle9)
 btn(785,644,270,'Redefinir   ·   R',false,iniciar39)
 btn(1075,644,242,'Volver   ·   Esc',false,closeHelp)
}
function goTo(name){
if(name==='seleccion'||name==='llaves')limpiar54()
if(name==='inicio'){restablecer57();caos55=false;sucesos55=[];visor56=null;historia56=null;salirMesa53();reto54=-1;limpiar54();trajes54=[-1,-1];contar54=false}
if(name==='remate')remate54=true
if(name==='resultado'){const contar=contar54;cerrar54();if(contar)resultado56();limpiar54()}
if(name==='resultado')anotar53()
if(name!==screenName||name==='duelo')silencio52()
if(name!==screenName)cortar34()
if(screenName!==name)callar30()
cambio28(screenName,name)
screenName=name;if(name==='resultado')unlockBoss();if(name==='inicio'||name==='seleccion')lesson=-1;screenTicks=0;held.clear();sources9.clear();cursor=name==='seleccion'&&bossLock(0)?1:0;buttons=[];for(const a of actors)a.queue=[]}
function closeHelp(){goTo(lastScreen);cursor=saveCursor}
function openHelp(){
if(editor39){cerrar39(false);return}
aviso39=''
if(['fantastica','lista55','babel','proyeccion'].includes(screenName)||leyendo29()||pagina53()||['desafios','cifras'].includes(screenName))return
if(screenName==='controles'){closeHelp();return}
if(screenName==='remate'||screenName==='archivo')return
guia43=pads9[0]?1:pads9[1]?2:0
saveCursor=screenName==='duelo'?0:cursor;lastScreen=screenName==='duelo'?'pausa':screenName;goTo('controles')}
function newDuel(){pendiente53=!!mesa53;score=[0,0];round=1;roundOnly=false;begin()}
function startTour(){
tour=[p2,...roster.map((_,j)=>j).filter(x=>!jefes43.includes(x)&&x!==p1&&x!==p2)];leg=0
for(let j=tour.length-1;j>1;j--){let h=1+Math.floor(Math.random()*j);[tour[h],tour[j]]=[tour[j],tour[h]]}
tour=tour.slice(0,7).concat(jefes43);arranque27({edicion27});newDuel()}
function champion(){return mode===2&&!secreto27&&!roundOnly&&winIndex===0&&ruta43(tour,p1)&&ultimo43()&&p2===6&&score[0]===2}
function resultAction(){

if(mode===2&&partida20&&(secreto27||winIndex===0)&&!champion()){reanudar20();return}
if(mode===2&&winIndex===0){if(champion()){edicion27=0;pick=0;goTo('seleccion');cursor=p1;return}p2=tour[++leg]}
newDuel()}
function enter(){
if(red40){tecla40("Enter");return}
if(leyendo29()){cerrar29();return}
tone(434,.12)
if(screenName==='inicio'){
if(cursor===8)return abrir55()
if(cursor===9)return biblioteca56()
if(cursor===7){amigos53();return}
if(cursor===6){abrir54();return}
if(cursor===5){abrir40();return}
if(cursor===4){openHelp();return}
edicion27=0;mode=cursor;pick=0;drill=0;goTo(mode===2&&partida20?'archivo':'seleccion')}
else if(screenName==='archivo'){
 if(cursor===0)reanudar20()
 else if(cursor===1){edicion27=0;pick=0;goTo('seleccion')}
 else {goTo('inicio');cursor=2}
}
else if(screenName==='seleccion'){
if(cursor===roster.length)cursor=sorteo53()
if(bossLock(cursor)||cursor>=roster.length||pick&&mode===2&&cursor===p1){tone(97,.24);invalid=34;return}
guardarTraje54(pick,cursor)
if(!pick){if(edicion27!==cursor)edicion27=0;p1=cursor;pick=1;
 if(typeof web20!=='undefined'&&web20)cargarLote20(recursosActor20(p1),()=>{},2).catch(()=>{})
 cursor=(p1+1)%roster.length;while(bossLock(cursor))cursor=(cursor+1)%roster.length}
else{p2=cursor;if(mode===2)startTour();else newDuel()}}
else if(screenName==='pausa'||screenName==='resultado'){
if(reto54>=0)return accion54()
if(mesa53)return decidir53()
if(cursor===0){if(screenName==='pausa')goTo('duelo');else resultAction()}
else if(cursor===1){limpiar54();edicion27=0;pick=0;if(mode===2&&partida20){goTo('archivo');cursor=1}else{goTo('seleccion');cursor=p1}}
else goTo('inicio')}
else if(screenName==='controles')closeHelp()}
function toggleSound(){callar30();sound=!sound;if(!sound)for(const src of fuentes26)try{src.stop()}catch{};el('sound').textContent=(sound?'Silenciar':'Activar sonido')+' [M]';tone(530)}
function press(code){
if(screenName==='controles'&&guia43&&!editor39){
 const i=guia43-1
 if(code==='KeyV'){prueba52(i);return}
 if(code==='ArrowLeft'||code==='ArrowRight'){intensidad52(i,niveles52[i]+(code==='ArrowRight'?1:-1));return}
}
if(screenName==='controles'&&code==='KeyJ'){vista43((guia43+1)%3);return}
if(screenName==='inicio'&&code==='KeyO'){abrir40();return}
if(screenName==='controles'&&(code==='KeyR'||code==='Enter'||code==='NumpadEnter')){iniciar39();return}
if(screenName==='inicio'&&code==='KeyP'){mostrar43();return}
if(screenName==='avance'&&!['KeyM','KeyN','F2','KeyC'].includes(code)){hojear43(code);return}
if(code==='F2'){cambiarVoces30();return}
if(typeof carga20!=="undefined"&&carga20){entradaCarga20(code);return}
if(code!=='KeyM'&&code!=='KeyN'){
 if(screenName==='fantastica'||screenName==='lista55')return tecla55(code)
 if(screenName==='babel'||screenName==='proyeccion')return tecla56(code)
}
if(cruce57&&screenName==='duelo'&&!['Escape','KeyM','KeyN','KeyC'].includes(code))return
if(repetir54&&screenName==='duelo'){
 if(['Enter','NumpadEnter','Space'].includes(code))return terminar54()
 if(!['Escape','KeyM','KeyN'].includes(code))return
}
if(screenName==='seleccion'&&code==='KeyX')return cambiar54()
if(screenName==='records'&&['ArrowRight','ArrowLeft','KeyX'].includes(code))return goTo('cifras')
if(['desafios','cifras'].includes(screenName)&&!['KeyM','KeyN'].includes(code))return tecla54(code)
if(pagina53()&&!['KeyM','KeyN'].includes(code))return teclaAmigos53(code)
if(teclas29(code)||teclas27(code))return
if(screenName==='galeria'&&code!=='KeyM'&&code!=='KeyN'){galleryInput11(code);return}
if(screenName==='inicio'&&code==='KeyG'){galleryOpen11();return}
if(screenName==='duelo'&&mode===3&&lesson<0&&!finish9&&['PageUp','PageDown'].includes(code)){
 cortar34();beat=musicSteps=0
 place=(place+places.length+(code==='PageUp'?-1:1))%places.length
 restablecer57();ground=decor(places[place]);escenaTick=0;ondas23=[];note10(actors[0],places[place][0],80);return
}
if(screenName==='tecnicas'){browse9(code);return}
if(code==='KeyZ'){list9();return}
if(screenName==='indice'){indexKey9(code);return}
if(code==='KeyB'||(code==='KeyI'&&screenName==='inicio')){indexToggle9();return}
if(screenName==='estudio'&&code!=='KeyM'&&code!=='KeyN'){labKey(code);return}
if(screenName==='inicio'&&code==='KeyQ'){start10();return}
if(screenName==='inicio'&&code==='KeyV'){openLab();return}
if(code==='KeyM'){toggleSound();return}if(code==='KeyN'){toggleMusic();return}if(code==='KeyC'){openHelp();return}
if(code==='Escape'){
if(screenName==='archivo'){goTo('inicio');cursor=2}
else if(screenName==='duelo')goTo('pausa')
else if(screenName==='pausa')goTo('duelo')
else if(screenName==='controles')closeHelp()
else if(screenName==='resultado'&&reto54>=0)abrir54(reto54)
else if(screenName==='resultado'&&mesa53)cuadro53()
else if(screenName==='seleccion'&&!pick&&caos55)abrir55()
else if(screenName==='seleccion'&&!pick&&mesa53)cuadro53()
else if(screenName==='seleccion'&&pick){edicion27=0;pick=0;cursor=p1}
else if(screenName!=='remate')goTo('inicio')
return}
if(screenName==='remate'&&['Enter','NumpadEnter'].includes(code)){finalTick=finLength()*2;if(mode===3)begin(true);else goTo('resultado');return}
if(screenName==='duelo'){
if(cruce57)return
if(mode===3&&code==='Space'){if(lesson>=0)reset10();else begin(true);return}
if(mode===3&&code==='KeyQ'&&!finish9){if(lesson>=0){lesson=-1;drill=0;begin(true)}else{lesson=0;reset10()}return}
if(lesson>=0&&['KeyT','Digit1','Digit2','Digit3','Digit4','Digit5','Numpad1','Numpad2','Numpad3','Numpad4','Numpad5'].includes(code))return
if(finish9){stepInput9(code);return}
if(mode===3&&lesson<0&&['Digit7','Numpad7','Borde57'].includes(code)){
 drill=0;begin(true);actors[0].x=843;actors[1].x=1020
 const dev=code==='Borde57'?3:0
 consejo54(actors[0],'Gancho   ·   Mantené '+tecla39(dev,3)+' y pulsá '+tecla39(dev,4),gold,280)
 return
}
if(mode===3&&lesson<0&&['Digit6','Numpad6'].includes(code)){
 begin(true);actors[0].x=549;actors[1].x=731;drill=0;return
}
if(mode===3&&['Digit5','Numpad5'].includes(code)){winIndex=0;startFinish9();return}
if(mode===3&&p1===6&&['Digit4','Numpad4'].includes(code)){actors[0].hp=Math.min(35,actors[0].hp);splitBoss(actors[0]);return}
if(mode===3&&p1===6&&['Digit3','Numpad3'].includes(code)){winIndex=0;decisive='split';finalTick=0;shake=0;selectEnd();goTo('remate');return}
if(mode===3&&['Digit1','Digit2','Numpad1','Numpad2'].includes(code)){
winIndex=0;decisive=code.endsWith('2')?'power':'kick'
finalTick=0;shake=0;selectEnd();goTo('remate');return}
if(mode===3&&code==='KeyT'){drill=(drill+1)%training.length;tone(681);return}
if(intro>17||ending)return
if(code==='KeyE'||code==='KeyY'&&mode===1){grabKey10(code==='KeyY'?1:0);return}
if(clinch)return
keys.forEach((row,i)=>{
if(i===1&&mode!==1)return
if(!ending)register9(i,row.indexOf(code))
})
return}
if(code==='Enter'||code==='NumpadEnter'){enter();return}
if(screenName==='controles')return

let d=['ArrowLeft','KeyA','ArrowUp','KeyW'].includes(code)?-1:['ArrowRight','KeyD','ArrowDown','KeyS'].includes(code)?1:0
if(d===0)return
let h=['ArrowLeft','ArrowRight','KeyA','KeyD'].includes(code)
if(screenName==='archivo'&&h){if(cursor===1)difficulty=(difficulty+3+d)%3}
else if(screenName==='seleccion'){cursor=vecino51(cursor,h?d:d*6);invalid=0}
else if(screenName==='inicio'&&h&&(cursor===0||cursor===2)){if(!cursor||!partida20)difficulty=(difficulty+3+d)%3}
else if(screenName==='inicio')cursor=orden56[(orden56.indexOf(cursor)+d+orden56.length)%orden56.length]
else cursor=(cursor+d+3)%3
tone(310,.075)}
