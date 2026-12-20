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
const options=['Contra la computadora','Dos jugadores','Arcade','Práctica','Controles']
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
const headX=[0,.45,.445,.329,.51,.447,.445,.452,.435,.47,.43,.44,.49,.46,.455,.464,.471,.466,.49,.458,.49]
function face(i,x,y,w,h){
let n=roster[i][4],im=images['ficha'+n],srcH=im.height*(n===3?.39:.262),srcW=srcH*w/h
g.drawImage(im,im.width*headX[n]-srcW/2,0,srcW,srcH,x,y,w,h)}
function title(small=false){
g.drawImage(home,0,0);rect(0,0,W,H,'#070911',small?.83:.53)
if(small){textAt('LETRA  MUERTA',640,65,38,gold,'center',true,4);ribbon(84);frameEdge();return}
glow(202,310,433,547,'#803926',.76);glow(1077,290,408,570,'#165166',.73)
figure(2,155,902,807,1);figure(3,1146,895,771,-1)
rect(0,0,W,H,grad(g.createLinearGradient(0,0,W,0),['#0d0b1555','#0d0b1500','#0b0a11ed','#0c0a11ff','#0c0a11fc','#0d0b1500','#0d0b1555']))
rect(0,514,W,212,grad(g.createLinearGradient(0,515,0,726),['#0f0c1200','#0f0c1295','#0d0c12ff']))
for(let i=0;i<45;i++){let x=(rand(i)*1278+screenTicks*.24)%1280,y=654-(rand(i+70)*594+screenTicks*.38)%604
oval(x,y,1+rand(i)*1.5,1.1,'#ffdf8c',.39)}
textAt('DUELO DE ESCRITORES ARGENTINOS',640,73,18,gold,'center',false,4)
ribbon(94,640,368)
for(let [s,y,z] of [['LETRA',179,107],['MUERTA',264,116]]){
for(let j=5;j>=1;j--)textAt(s,640,y+j,z,'#752825','center',true,2)
textAt(s,640,y,z,grad(g.createLinearGradient(0,y-80,0,y),['#fff4d7','#f4d298','#d6974a']),'center',true,2)}
ribbon(289,640,390)
for(let i=0;i<options.length;i++)btn(640,333+i*52,396,i===2&&partida20?"Arcade   ·   Continuar":options[i],cursor===i,()=>{cursor=i;enter()},44)
btn(1056,574,283,'Récords   ·   R / RB',false,()=>press('KeyR'),42)
let l=cursor===0||cursor===2
textAt(cursor===2&&partida20?shortName(partida20.p1)+(partida20.secreto27?'   ·   Duelo secreto':'   ·   Duelo '+(partida20.leg+1)+' de 5')+'   ·   '+levels[partida20.difficulty]:l?'‹   Nivel   ·   '+levels[difficulty]+'   ›':cursor===1?'Dos personas en un teclado':cursor===3?'Sin reloj y con vida recargable':'Guía de movimientos',640,595,21,gold)
if(l&&!(cursor===2&&partida20))for(let d of [-1,1])buttons.push([640+(d<0?-145:0),567,145,39,()=>{difficulty=(difficulty+3+d)%3}])
textAt('Q    /    PRÁCTICA GUIADA     ·     SARMIENTO Y HERNÁNDEZ',640,626,16,blue,'center',false,1);buttons.push([353,608,574,29,start10])
textAt(pads9.some(Boolean)?'MANDO CONECTADO     ·     CRUCETA   ELEGIR     ·     A   CONFIRMAR':padWarning||'FLECHAS   ELEGIR     ·     ENTER   CONFIRMAR',640,660,15,cream,'center',false,1)
for(let [x,k,fn] of [[250,'V    /    MOVIMIENTOS',openLab],[516,'Z    /    ESPECIALES',list9],[770,'B    /    REMATES',indexToggle9],[1030,'G    /    ESCENARIOS',galleryOpen11]]){
 textAt(k,x,690,17,blue,'center',false,1);buttons.push([x-123,669,246,31,fn])
}
frameEdge()}
function selection(){
g.drawImage(home,0,0);rect(0,0,W,H,'#080b14',.87)
let active=!bossLock(cursor),co=pick?blue:gold,n=roster[cursor]
textAt(options[mode].toUpperCase(),66,66,19,gold,'left',false,2)
textAt(pick?(mode===1?'Jugador 2, elegí tu personaje':'Elegí a tu rival'):'Elegí tu personaje',640,79,47,cream,'center',true)
textAt(pick?'J1   ·   '+shortName(p1):'20 PERSONAJES',1214,66,19,blue,'right',false,1)
ribbon(102,640,1148)
glow(270,359,280,307,active?'#6a3624':'#293544',.9)
figure(cursor,270,520,399,1)
textAt((n[0]+' '+n[1]).trim(),270,557,37,cream,'center',true,0,446)
ficha11(cursor,active)
if(mode===2&&!pick&&disponible27(cursor))btn(270,481,408,ediciones27[cursor]+'   ·   Espacio / X',true,()=>press('Space'),43)
line([503,130,503,642],1,gold,.46)
textAt('DISPONIBLES',545,137,16,co,'left',false,2)
textAt(bossLock(6)?'19   /   20':'20   /   20',1200,137,16,co,'right',false,2)
for(let i=0;i<20;i++){
let r=Math.floor(i/5),x=545+i%5*133,y=153+r*120,w=123,h=111,focus=cursor===i
rect(x,y,w,h,focus?'#804637':'#38485a')
face(i,x,y,w,92)
if(bossLock(i)){rect(x,y,w,86,ink,.58);textAt('JEFE FINAL',x+w/2,y+52,17,gold,'center',false,1)}

rect(x,y+86,w,25,focus?co:'#151621')
let surname=i===7?'S. Ocampo':i===8?'V. Ocampo':roster[i][1]
textAt(surname,x+w/2,y+105,18,focus?ink:cream,'center',false,0,96)
border(x,y,w,h,focus?co:'#b08d64',focus?3:1)
if(!pick&&mode===2&&disponible27(i))diamond(x+106,y+15,7,gold)
if(i===p1&&pick){rect(x,y,32,23,gold);textAt('J1',x+16,y+18,17,ink)}
buttons.push([x,y,w,h,()=>{cursor=i;enter()}])}

textAt(pick&&mode===2&&cursor===p1?'Elegí otro escritor como primer rival.':'FLECHAS  MOVER     ·     Z  ESPECIALES     ·     ENTER  ELEGIR     ·     ESC  VOLVER',640,671,18,active?gold:cream,'center',false,1)
frameEdge()}
function help(){
title(true);textAt('Controles',640,134,41,cream,'center',true)
let rows=[
 ['Acción','Solo','J1  /  J2','Mando'],
 ['Movimiento','A    D','A D   /   Izq. Der.','Palanca o cruceta'],
 ['Salto  ·  Guardia baja','W    S','W S   /   Arr. Ab.','Arriba  ·  Abajo'],
 ['Puño alto   /   bajo','U   /   J','F H    /    J L','A   /   X'],
 ['Patada alta   /   baja','I   /   K','G V    /    K I','B   /   Y'],
 ['Bloqueo alto','O','R    /    U','LT'],
 ['Agarre y escape','P','E    /    Y','Palanca derecha (clic)'],
 ['Gancho ascendente','S + U','Abajo + F   /   ↓ + J','Abajo + A'],
 ['Barrida','S + I','Abajo + G   /   ↓ + K','Abajo + B'],
 ['Cruzado','Adelante + J','Adelante + H o L','Adelante + X'],
 ['Esquiva','Atrás + O','Atrás + R o U','Atrás + LT'],
 ['Especiales y combos   /   Remates','Z   /   B','Z    /    B','LB   /   RB']]
rows.forEach((row,i)=>{
 let y=169+i*31
 rect(101,y-24,1078,29,i%2?'#111b2a':'#24232a',.94)
 row.forEach((s,k)=>textAt(s,[125,511,733,1013][k],y,19,i?cream:gold,k?'center':'left',false,0,k?257:340))
})
textAt('Combos     U, I, J     /     J, J, S + I        ·        Q   Práctica guiada        ·        Esc   Pausa',640,553,19,gold)
textAt('En el aire, usá J o K para atacar en picada. En Práctica, pulsá 5 o RT para ensayar el remate.',640,589,18,cream)
btn(448,644,307,'Remates   ·   B',false,indexToggle9);btn(818,644,276,'Volver  ·  Esc',true,()=>closeHelp())}
function goTo(name){
screenName=name;if(name==='resultado')unlockBoss();if(name==='inicio'||name==='seleccion')lesson=-1;screenTicks=0;held.clear();sources9.clear();cursor=0;buttons=[];for(const a of actors)a.queue=[]}
function closeHelp(){goTo(lastScreen);cursor=saveCursor}
function openHelp(){
if(screenName==='controles'){closeHelp();return}
if(screenName==='remate'||screenName==='archivo')return
saveCursor=screenName==='duelo'?0:cursor;lastScreen=screenName==='duelo'?'pausa':screenName;goTo('controles')}
function newDuel(){score=[0,0];round=1;roundOnly=false;begin()}
function startTour(){
tour=[p2,...[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19].filter(x=>x!==6&&x!==p1&&x!==p2)];leg=0
for(let j=tour.length-1;j>1;j--){let h=1+Math.floor(Math.random()*j);[tour[h],tour[j]]=[tour[j],tour[h]]}
tour=tour.slice(0,4).concat(6);arranque27({edicion27});newDuel()}
function champion(){return mode===2&&!secreto27&&!roundOnly&&winIndex===0&&leg===tour.length-1}
function resultAction(){

if(mode===2&&partida20&&(secreto27||winIndex===0)&&!champion()){reanudar20();return}
if(mode===2&&winIndex===0){if(champion()){edicion27=0;pick=0;goTo('seleccion');cursor=p1;return}p2=tour[++leg]}
newDuel()}
function enter(){
tone(434,.12)
if(screenName==='inicio'){
if(cursor===4){openHelp();return}
edicion27=0;mode=cursor;pick=0;drill=0;goTo(mode===2&&partida20?'archivo':'seleccion')}
else if(screenName==='archivo'){
 if(cursor===0)reanudar20()
 else if(cursor===1){edicion27=0;pick=0;goTo('seleccion')}
 else {goTo('inicio');cursor=2}
}
else if(screenName==='seleccion'){
if(bossLock(cursor)||cursor>=20||pick&&mode===2&&cursor===p1){tone(97,.24);invalid=34;return}
if(!pick){if(edicion27!==cursor)edicion27=0;p1=cursor;pick=1;
 if(typeof web20!=='undefined'&&web20)cargarLote20(recursosActor20(p1),()=>{},2).catch(()=>{})
 cursor=(p1+1)%20;if(bossLock(cursor))cursor++}
else{p2=cursor;if(mode===2)startTour();else newDuel()}}
else if(screenName==='pausa'||screenName==='resultado'){
if(cursor===0){if(screenName==='pausa')goTo('duelo');else resultAction()}
else if(cursor===1){edicion27=0;pick=0;if(mode===2&&partida20){goTo('archivo');cursor=1}else{goTo('seleccion');cursor=p1}}
else goTo('inicio')}
else if(screenName==='controles')closeHelp()}
function toggleSound(){sound=!sound;if(!sound)for(const src of fuentes26)try{src.stop()}catch{};el('sound').textContent=(sound?'Silenciar':'Activar sonido')+' [M]';tone(530)}
function press(code){
if(typeof carga20!=="undefined"&&carga20){entradaCarga20(code);return}
if(teclas27(code))return
if(screenName==='galeria'&&code!=='KeyM'&&code!=='KeyN'){galleryInput11(code);return}
if(screenName==='inicio'&&code==='KeyG'){galleryOpen11();return}
if(screenName==='duelo'&&mode===3&&lesson<0&&!finish9&&['PageUp','PageDown'].includes(code)){
 place=(place+places.length+(code==='PageUp'?-1:1))%places.length
 ground=decor(places[place]);escenaTick=0;ondas23=[];note10(actors[0],places[place][0],80);return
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
else if(screenName==='seleccion'&&pick){edicion27=0;pick=0;cursor=p1}
else if(screenName!=='remate')goTo('inicio')
return}
if(screenName==='remate'&&['Enter','NumpadEnter'].includes(code)){finalTick=finLength()*2;if(mode===3)begin(true);else goTo('resultado');return}
if(screenName==='duelo'){
if(mode===3&&code==='Space'){if(lesson>=0)reset10();else begin(true);return}
if(mode===3&&code==='KeyQ'&&!finish9){if(lesson>=0){lesson=-1;drill=0;begin(true)}else{lesson=0;reset10()}return}
if(lesson>=0&&['KeyT','Digit1','Digit2','Digit3','Digit4','Digit5','Numpad1','Numpad2','Numpad3','Numpad4','Numpad5'].includes(code))return
if(finish9){stepInput9(code);return}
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
if(intro>10||ending)return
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
else if(screenName==='seleccion'){cursor=h?cursor-cursor%5+(cursor%5+d+5)%5:(cursor+d*5+20)%20;invalid=0}
else if(screenName==='inicio'&&h&&(cursor===0||cursor===2)){if(!cursor||!partida20)difficulty=(difficulty+3+d)%3}
else {let n=screenName==='inicio'?5:3;cursor=(cursor+d+n)%n}
tone(310,.075)}
