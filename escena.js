function drawActor(a){return conTraje54(a,()=>actorBase54(a))}
function actorBase54(a){
 if(a.attack==='power'&&!a.stun&&!a.down&&!a.bind&&!a.cage&&!a.y&&!a.split&&!clinch&&!a.pose29){
  if(impulso29(a))return
 }
 if(!a.previo26&&!a.previo22&&a.attack==='sweep'&&!a.down&&!a.stun&&!a.y&&!a.bind&&!clinch){
  const t=a.age,vuelo=win(t,5,14,20,33)
  const baja=win(t,4,8,10,14)-win(t,20,23,25,31)
  const carga=win(t,4,10,24,33)
  // El apoyo entra primero. El talón recorre el último tramo antes del contacto.
  const dx=vuelo*6-10*baja,ang=.038*baja
  g.save();g.translate(a.x+dx*a.d,641);g.rotate(ang*a.d);g.translate(-a.x,-641)
  drawActor({...a,previo26:true});g.restore()
  if(carga&&t<26)glow(a.x+a.d*(98+141*vuelo),639,68,6,'#100c11',carga*.69)
  return
 }
 if(a.lana&&a.bind)return atrapado13(a)
 if(a.who===2&&a.attack==='power'&&a.alt)return tiro13(a)
 if(drawGrip10(a)||reaccion33(a)||enlace32(a)||apoyo26(a)||transicion25(a)||salto25(a)||ataque24(a)||pasos23(a)||continuidad22(a)||pose12(a)||reaccion19(a))return
 if(a.glare9&&a.bind){drawActor({...a,glare9:0,bind:0,stun:14,shock8:21,hurt:'head'});return}
 if(a.who===18&&a.attack==='power'&&a.alt&&!a.stun&&!a.bind&&!a.cage&&!a.down)return billetes31(a)
 if(a.who===8&&a.attack==='power'&&!a.alt&&!a.arrow&&!a.bind){drawVictoria9(a);return}
 if(!a.who&&!a.cage&&!a.bind)drawSarmiento(a)
 else if(!elenco9(a))drawLegacy(a)}
function drawLegacy(a){
 if(a.who>=20){
  if(a.attack==='power'&&!a.stun&&!a.down&&!a.bind)return gesto51(a)
  return render9(a,'A'+a.who,0,tall9[a.who],2)
 }
let k=['01','poeta','mov20','mov10','mov11','mov04','mov05','mov07','mov08','mov15','mov06','mov09','mov17','mov19','fin03','fina16','fin18','arte17','arte18','arte19'][a.who],p=0,bottom=641-a.y,age=a.age,atk=a.attack,offset=0,unit=[.822,.793,.88,.794,.82,.834,.818,.79,.825,.837,.83,.833,.806,.834,.858,.839,.805,.861,.833,.823][a.who]
let sprite=(atlas,n)=>{if(a.who>=5&&atlas==='andar'){k='paso'+a.who;p=[0,1,2,1,0,2][n]}else{k=atlas+a.who;p=n}}
let walk=Math.floor(((a.walk%157+157)%157)/157*6),breathe=sin((tick+a.side*46)*.076)
if(a.cage){unit*=1-.661*win(80-a.cage,0,11,65,80);sprite("golpe",2)}else if(a.bind&&a.photo){p=0}else if(a.bind){sprite("caida",1)}else if(a.down){
let time=48-a.down
if(time<4)sprite('caida',0)
else if(time<16||a.y>8){sprite('caida',3);bottom+=33}
else if(time<33){sprite('caida',4);bottom+=14}
else if(time<44){sprite('caida',5);bottom+=a.who?12:5}
else sprite('paso',3)
}else if(a.stun){
if(a.stun<5)sprite('paso',3)
else if(a.hurt==='body')sprite('caida',1)
else if(a.stun>11)sprite('caida',0)
else sprite('golpe',2)
}else if(a.guard){
if(a.guard==='low')a.low<3?sprite('paso',3):sprite('caida',2)
else sprite('golpe',2)
if(a.guardHit)offset=-6
}else if(a.launch||a.land||(!atk&&a.low>1))sprite('paso',3)
else if(atk==='jab'||atk==='cross'){
if(age<4)sprite('golpe',2)
else if(age<(atk==='jab'?11:13)){sprite('golpe',0);offset=atk==='cross'?22:7}
else if(age<16)sprite('andar',3)
}else if(atk==='body'){
sprite(age<5||age>16?'caida':'golpe',age<5||age>16?2:1)
}else if(atk==='kick'){
if(age<4||age>29)sprite('paso',3)
else if(age<11||age>21)sprite('golpe',3)
else{sprite('golpe',4);offset=a.who?34:39}
}else if(atk==='sweep'){
if(age<6||age>32)sprite('paso',3)
else if(age<11||age>23)sprite('caida',2)
else{sprite('golpe',5);offset=34}
}else if(atk==='power'){
if(!a.who)p=age<13?3:age<32?4:5
else if(a.who===1&&a.alt)p=age<8?1:age<19?2:age<39?4:age<47?2:0
else if(a.who===2){p=age<9?1:age<17?2:age<29?4:age<38?2:5;if(age>=16&&age<23)return;if(age>=29&&age<=36)sprite('golpe',0)}
else if(a.who===3&&a.alt){k='jaula';p=age<7?0:age<12?1:age<20?2:age<32?3:age<44?4:5}
else if(a.who>=17)p=age<6?0:age<11?1:age<19?2:age<32?3:age<44?4:5
else if(a.who===14){if(age>7&&age<19)sprite('golpe',2);if(age>=20&&age<=33){sprite('golpe',0);offset=20}}
else if(a.who===15)p=age<8?0:age<15?1:age<23?2:age<33?3:age<40?4:5
else if(a.who===16)p=age<7?0:age<13?1:age<21?2:age<34?3:age<42?4:5
else if(a.who===10)p=age<8?0:age<15?1:age<27?2:age<36?3:age<42?4:5
else if(a.who===11)p=age<8?0:age<16?1:age<26?2:age<34?3:age<46?4:5
else if(a.who===12){if(a.alt)k='tunnel';p=age<7?0:age<13?1:age<20?2:age<30?3:age<41?4:5}
else if(a.who===13)p=age<7?0:age<15?1:age<21?2:age<29?3:age<36?4:5
else if(a.who===3)p=age<9?1:age<15?2:age<21?3:age<39?4:5
else if(a.who===4)p=age<8?1:age<15?2:age<21?3:age<42?4:5
else if(a.who===5)p=age<8?1:age<15?2:age<20?3:age<39?4:5
else if(a.who===6)p=age<13?0:age<20?1:age<31?2:age<43?1:0
else if(a.who===7)p=age<9?0:age<18?1:age<32?2:age<43?3:0
else if(a.who===8)p=a.alt?(age<10?0:age<21?1:age<36?2:age<43?3:5):age<9?1:age<17?2:age<23?3:age<41?4:5
else if(a.who===9){p=age<10?1:age<20?2:age<36?3:age<46?4:5
if(!a.alt&&age>=13&&age<27)return
if(!a.alt&&age>=28&&age<39)sprite('golpe',1)}
else{p=age<7?1:age<14?2:age<22?3:age<34?4:age<41?5:0;bottom-=46*win(age,12,19,34,44)}}
else if(a.y>0){sprite('paso',a.vy>7?5:a.vy>-7?4:5);if(p===4)bottom+=40}
else if(a.move){sprite('andar',walk);bottom+=2.6*sin(walk*pi/3)}
else {bottom-=1.6+1.6*breathe}
if(a.who===8&&atk==="power"&&a.alt)k="devuelve";let x=a.x+a.d*offset
if(a.down)x=Math.min(1075,Math.max(205,x))
glow(a.x,640,197-a.y*.29,22,'#03040a',.84-a.y*.0026)
if(!a.y)glow(x,642,136,11,'#01030a',.9)
if(a.split&&!a.stun&&!a.down&&!a.bind&&!a.y&&(!atk||atk==='power')){
 k='enciclopedia';p=a.guard?1:a.split.pinza?(a.split.wind<7?2:a.split.wind<12?3:4):atk==='power'?age<10?2:age<18?3:age<38?4:0:0}
// Registro de las tomas del especial con la guardia. Mover la figura
// completa sobre el apoyo de los zapatos, sin estirar la cara o el cuello.
if(atk==='power'&&!a.split&&!a.down&&!a.stun&&!a.bind&&!a.cage){
 if(k==='mov05'){
  unit=.793
  x+=a.d*[13,24,33][p]
  bottom+=3
 }else if(k==='mov19'){
  unit=.842
  x+=a.d*[-10,1,12,14,15,10][p]
 }else if(k==='arte18'){
  unit=.822
  x+=a.d*[3,9,7,16,9,4][p]
 }
}
person(k,p,x,a.d,unit,1,bottom,true)
if(a.who===1&&!a.alt&&atk==='power'){
let z=win(age,6,17,37,47)
if(z){
g.save();g.translate(a.x,639);g.scale(z*a.d,z)
glow(0,-25,293,72,'#8acbf6',.69)
function poly(coords,col){g.fillStyle=col;g.beginPath();for(let i=0;i<coords.length;i+=2)g.lineTo(coords[i],coords[i+1]);g.closePath();g.fill()}
poly([-142,-15,0,-160,143,-15],'#eee4ce');poly([0,-160,143,-15,0,-40],'#89869c')
poly([-222,-110,0,-49,222,-110,129,0,-124,0],'#e0ceba');poly([-222,-110,0,-49,-124,0],'#fff6de');poly([-124,0,0,-49,129,0],'#837c94')
for(let j=0;j<30;j++)oval(-220+j*15,-4-29*abs(sin(tick*.14+j)),3,2,blue,.8)
g.restore()}}
if(p1===p2)textAt(a.side?(mode===1?'J2':mode===3?'PRÁCTICA':'CPU'):'J1',a.x,Math.max(146,bottom-428),18,a.side?blue:gold)}
// Retrato fijo de Facundo. La estela de tinta se resuelve en un plano aparte.
function apparition(){
 for(let mark of sigils){
 const alpha=win(mark.t,-1,9,36,50),dir=mark.d
 rect(0,0,W,H,'#100d19',.36*alpha)
 glow(mark.x,338,398,362,'#cf8a3e',.77*alpha)
 g.save();g.globalAlpha=alpha;g.translate(mark.x,370);g.scale(dir,1)
 g.drawImage(images.facundo,-251,-256,510,510)
 g.restore()
 }}
function oldApparition(){
if(!sigils.length)return
rect(0,0,W,H,'#100d19',.36)
for(let mark of sigils){
let X=mark.x,dir=mark.d
glow(X,338,398,362,'#cf8a3e',.77)
g.save();g.translate(X,370);g.scale(dir,1)
g.drawImage(images.facundo,-251,-256,510,510)
g.restore()
}}
function inkWave(p){
g.save();g.translate(p.x,633);g.scale(p.d,1)
glow(-63,-57,192,118,'#e08539',.57)
for(let i=0;i<13;i++){
let w=Math.min(352,p.t*16),h=127+33*sin(i*43+tick*.4)
g.beginPath();g.moveTo(-w,7);g.quadraticCurveTo(-56,-22,16+i*3,3);g.quadraticCurveTo(45,-h*.6,-34-rand(i)*115,-h);g.quadraticCurveTo(-2,-38,-w,7)
g.fillStyle=i===0?'#dfad65':i%2?'#100d1f':'#060614';g.globalAlpha=i? .86:1;g.fill()}
for(let j=0;j<45;j++){let v=(rand(j)+.028*tick)%1
oval(47-252*v,-16-145*rand(j+11)*sin(pi*v),1+6*(1-v),3,j%5?'#100c1a':'#f5c370',1-v)}
g.restore()}
function hud(){
rect(0,0,W,152,grad(g.createLinearGradient(0,0,0,152),['#090d13ff','#0d1118f0','#0c1016bf','#0a101600']))
for(let i=0;i<2;i++){
let a=actors[i],x=i?1220:60,d=i?-1:1,col=i?blue:gold,align=i?'right':'left'
barra28(a)
if(a.who===6&&mode!==3)textAt((a.split?'MONTONERO    ·    ':'')+(a.friendCD?'ALIADOS   '+Math.ceil(a.friendCD/60)+' s':red40?'ALIADOS LISTOS':i?(mode===1?'Z   ESPECIALES':'BIOY    /    SILVINA'):'Z   ESPECIALES'),x,caos55&&sucesos55.length===2?267:193,15,col,align,false,1)
let msg=a.lana&&a.bind?'SUÉTER   ·   '+(a.bind/60).toFixed(1).replace('.',',')+' s':clinch&&clinch.b===a&&clinch.t<=10?(i&&mode!==1?'AGARRE':'ESCAPE   ·   '+(red40?(red40.lado===i?tecla39(red40.mando?3:0,9):'RIVAL'):tecla39(using9[i]?3+i:mode!==1?0:1+i,9))):a.notice?a.note:a.answer>0?'CONTRAPUNTO':a.heat>0?'PISO ARDIENTE':a.bind?'INMOVILIZADO':a.guardHit?'BLOQUEO':a.combo>1&&a.show>0?a.combo+' GOLPES  ·  '+a.total+' DE DAÑO':a.down>26?'DERRIBO':''
if(msg){let y=mode===3&&lesson<0||caos55&&sucesos55.length===2?207:134;rect(x-8*d,y,296*d,43,'#090c17',.84);textAt(msg,x+5*d,y+28,20,col,align,false,1,270)}}
reloj28();rotulo55()
rect(0,646,W,74,grad(g.createLinearGradient(0,646,0,720),['#080a1200','#080a12be','#080a12fb']))
if(red40)return
textAt(lesson>=0?'ESPACIO   Repetir      ·      Q   Práctica libre':mode===3&&pads9[0]?'LT + RT   Borde     RT   Remate     LT + LB/RB   Escenario     LT + View   Combo     View   Reiniciar     L3   '+training[drill]:mode===3?'Q  Guía     T  '+training[drill]+'     6  Combo     7  Borde     5  Remate     Re / Av Pág  Escenario     Espacio  Reiniciar'+(p1===6?'     3   El Sur     4   Doble':''):reto54>=0?pruebas54[reto54][0]+'   ·   '+aviso54():caos55?'LA LITERATURA FANTÁSTICA   /   '+niveles55[nivel55].toUpperCase():reto29()||places[place][0].toUpperCase(),640,698,18,gold,'center',false,1.5,933)
textAt('C   CONTROLES',42,698,14,cream,'left',false,1);textAt('ESC   PAUSA',1238,698,14,cream,'right',false,1)}
function fight(){
if(repetir54&&screenName==='duelo')return ver54()
if(enMapa27())return recorrido27()
if(cruce57&&screenName==='duelo'&&cruce57.t>0)return dibujarCruce57()
if(screenName==='resultado'&&actors[winIndex]&&!roundOnly)return resultado42(actors[winIndex])
if(intro>=32&&screenName==='duelo'){
 if(intro>151&&mode===2&&p2===6)g.drawImage(ground,0,0)
 return apertura26()
}
g.save();rect(0,0,W,H,ink);const impulso=sparks.find(s=>s.m&&s.t<4)
const vibracion=reduce28?0:Math.min(shake,7)
g.translate(impulso?impulso.dir*vibracion*(freeze?1:-.45):vibracion*sin(tick*7),vibracion*cos((tick+freeze)*4)*.36)
const plano=screenName==='remate'||finish9||intro>=32?null:camara58()
if(screenName==='remate')g.drawImage(ground,-7,-5,W+14,H+10);else fondo23(place,escenaTick,ground,false,plano)

if(finish9&&screenName==='duelo'){finishDraw9();g.restore();return}
if(screenName==='remate'){
playFinish();g.restore();return}
const pulso30=sparks.find(s=>s.m&&s.t<10&&(s.firma||s.type==='heavy'||s.m==='kick'&&s.type!=='guard'))
const escala=plano25()+(reduce28||!pulso30?0:.022*(1-S(pulso30.t,0,10)))
const {z,dx,pie}=plano||neutral58
g.translate(640+dx,pie);g.scale(z*escala,z*escala);g.translate(-640,-641)
utileria54(plano);pintar55();blancos42();lluvia16(false);visitas14(false);packDraw9(false);verseDraw(false);drawBoss();otherPieces(false);setPieces(false);apparition();for(let gate of gates)drawGate(gate)
elenco23(place,escenaTick)
for(const e of ondas23)reaccionSuelo23(place,e.x,tick-e.inicio,e.peso)
for(let e of extras){if(e.kind==="roc")thiefDraw10(e);if(e.kind==="cash")burn10(e)}
visitas14(true)
for(let p of missiles)p.kind?drawShot(p):p.wave?drawWave(p):inkWave(p)
for(let p of foams)drawWave(p,true)
drawTies();drawExtra();setPieces(true);otherPieces(true);verseDraw(true);dibujar51();packDraw9(true);ray9()
for(let s of sparks){
if(s.m){contacto20(s);huella35(s);continue}
if(s.type==='suelo19'){if(s.limon35)restos35('limon',s.x,632,s.t,s.dir,.64);continue}
if(s.type==='dust'){sand(s.x,s.y,s.t,30);continue}
let heavy=s.type==='heavy',block=s.type==='guard',col=block?'#afe8ff':heavy?'#ff9752':'#ffce78'
burst(s.x,s.y,s.t,heavy?54:23,col,heavy?.9:.56)
if(block){oval(s.x,s.y,21+s.t*2,49+s.t*2,col,1-s.t/12,3)}
else for(let d of [-1,1])line([s.x-28,s.y+28*d,s.x+28,s.y-28*d],4,'#ffecbe',.8-s.t/6)}
lluvia16(true)
for(const a of actors)firmaVisual46(a)
g.restore();proyeccion59();captar54(plano,escala);if(!intro||intro<23){hud();avisoJefe12()}if(mode===3&&screenName==='duelo')drill9();for(let e of extras)if(e.kind==='cruz')cruzCaption9(e)
if(intro&&screenName==='duelo')apertura26()
if(roundOnly&&ending&&ending<83&&screenName==='duelo'){
 rect(285,253,710,152,'#0c0e17',.94);border(292,260,696,138,'#a78b5c',1)
 textAt(winIndex<0?'EMPATE':'GANA '+shortName(actors[winIndex].who).toUpperCase(),640,319,41,cream,'center',true,1,660)
 const next=winIndex<0?'SE REPITE EL ASALTO':score[0]===score[1]?'DESEMPATE':'SEGUNDO ASALTO'
 textAt(score.join('   –   ')+'      /      '+next,640,368,22,gold,'center',false,2)
}
if(ending&&!roundOnly&&!finishReady&&ending<32)textAt(roundTime?'K. O.':'TIEMPO',640,334,81,cream,'center',true,4)
if(screenName==='duelo')return
const result=screenName==='resultado'
rect(0,0,W,H,'#04060c',.63);rect(305,145,670,435,'#11141c',.95)
g.strokeStyle='#b38e56';g.strokeRect(316,156,648,413)
textAt(result?'EMPATE':'PAUSA',640,218,39,cream,'center',true)
textAt(result?score.join('  –  '):reto54>=0?pruebas54[reto54][0]:mesa53?formato53():options[mode],640,248,20,gold)
ribbon(266)
const opts=reto54>=0?controles54(result):mesa53?acciones53(result):[result?'Revancha':'Seguir jugando',mode===2&&partida20?'Menú de Arcade':'Elegir personajes','Volver al inicio']
for(let i=0;i<3;i++)btn(640,327+78*i,372,opts[i],cursor===i,()=>{cursor=i;enter()})
if(!result){
 const nombre=pasajes57[place][2]
 textAt('Remate de escenario     /     '+nombre+'     ·     ↓   ↓   ↓   +   Puño alto',640,541,18,gold,'center',false,0,591)
 if(!usado57&&lesson<0)textAt('Gancho al borde    →    '+places[pasajes57[place][0]][0],640,563,17,blue,'center',false,0,606)
}
if(mode===2&&!result)textAt(consejos21[p2],640,615,20,cream,'center',false,0,630)
}
// El retrato, la frase y las acciones tienen zonas separadas. Un solo sistema de coordenadas para ratón y teclado.
function resultado42(w){
 const arcade=mode===2,fin=champion(),co=w.side?blue:gold
 const cpu=w.side&&mode!==1,ganador=cpu?'CPU':w.side?'J2':'J1'
 const titulo=mesa53?'Victoria de '+nombre53((mesa53.ultimo||mesa53.orden)[winIndex]):secreto27&&cpu?'Duelo secreto perdido':fin?([1,3,7,8,19].includes(w.who)?'Campeona de Arcade':'Campeón de Arcade'):cpu?'Derrota':'Victoria de '+ganador
 g.drawImage(ground,0,0)
 rect(0,0,W,H,grad(g.createLinearGradient(0,0,W,0),['#0e0a159c','#090a13e9','#080a14ff']))
 g.save();g.translate(40,0);celebrar26(w);g.restore()
 const julio=w.who===2
 if(julio)rayuela46(reduce28?100:screenTicks,co)
 else{
  line([515,78,515,644],1,bronce28,.84)
  for(let y of [78,644])diamond(515,y,5,gold)
 }
 const x=julio?990:873,ancho=julio?462:638
 pluma28(x,76,.83,co)
 const etiqueta=caos55?'LA LITERATURA FANTÁSTICA':reto54>=0?'DESAFÍO    /    '+pruebas54[reto54][0].toUpperCase():mesa53?(mesa53.tipo?'EL GANADOR SE QUEDA':mesa53.ronda===1?'TÍTULO DEL TORNEO':'TORNEO LOCAL'):secreto27?'DUELO SECRETO':arcade?'ARCADE    /    DUELO '+(leg+1)+' DE '+tour.length:mode===1?'DOS JUGADORES':'CONTRA LA COMPUTADORA'
 textAt(etiqueta,x,121,17,co,'center',false,2.7,ancho)
 textAt(titulo,x,181,52,papel28,'center',true,.4,ancho)
 line([x-ancho*.44,210,x+ancho*.44,210],1,bronce28,.8)
 for(let i=0;i<2;i++){
  const d=i?1:-1
  textAt(shortName(actors[i].who),x+82*d,256,25,i===winIndex?co:cream,i?'left':'right',true,0,julio?157:207)
  textAt(score[i],x+d*35,260,37,i===winIndex?co:cream,'center',true)
 }
 diamond(x,248,4,gold)
 line([x-ancho*.44,283,x+ancho*.44,283],1,bronce28,.8)
 textAt('«'+historias29[w.who][4]+'»',x,326,24,cream,'center',true,.1,julio?ancho:610)
 const nota=reto54>=0?(cpu?pruebas54[reto54][6]:'¡Desafío superado!    ·    '+logros54.filter(Boolean).length+' de 6'):mesa53?(mesa53.tipo?'Racha de '+consecutiva53(mesa53.racha)+'   ·   Récord de '+mesa53.mejor:mesa53.ronda===1?'¡Ganaste la final!':'Sigue   ·   '+turno53(0)+' vs. '+turno53(1)):fin?'Borges desbloqueado'+(permanent?'':' en esta sesión')+'    ·    '+(nuevo27?'Récord de ':'')+(run27?.puntos||0)+' puntos    ·    '+(run27?.derrotas||0)+' derrotas':
  secreto27?(cpu?'Conservás tu lugar en el recorrido.':'Variante desbloqueada · '+ediciones27[p2]):
  arcade&&cpu?consejos21[p2]:arcade&&tour[leg+1]!=null?(avisoPremio43?avisoPremio43+'    /    ':'')+'Próximo rival · '+shortName(tour[leg+1]):places[place][0]
 textAt(nota,x,366,19,co,'center',false,.4,ancho)
 const opts=reto54>=0?controles54(true):mesa53?acciones53(true):[fin?'Nuevo Arcade':arcade&&(secreto27||!cpu)?'Siguiente rival':'Revancha',arcade&&partida20?'Menú de Arcade':'Elegir personajes','Volver al inicio']
 for(let i=0;i<3;i++)btn(x,431+68*i,408,opts[i],cursor===i,()=>{cursor=i;enter()},50)
 if(arcade&&partida20)textAt(local20?'Progreso guardado en este navegador':'Sin almacenamiento · El progreso se pierde al cerrar la pestaña',x,621,17,local20?blue:gold,'center',false,0,julio?ancho:620)
 textAt(pads9.some(Boolean)?'CRUCETA    ELEGIR      /      A    CONFIRMAR':'FLECHAS    ELEGIR      /      ENTER    CONFIRMAR',x,666,15,cream,'center',false,2,ancho)
 frameEdge();novedades56()
}
