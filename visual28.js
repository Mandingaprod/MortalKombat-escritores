// Edición de combate. Cada pantalla usa las fotos y tipografías locales.
const papel28='#faebca',bronce28='#ae8151',tinta28='#0c0c15'
const reduce28=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches
function forma28(puntos,relleno,borde,ancho=1){
 g.beginPath();g.moveTo(puntos[0],puntos[1])
 for(let i=2;i<puntos.length;i+=2)g.lineTo(puntos[i],puntos[i+1])
 g.closePath()
 if(relleno){g.fillStyle=relleno;g.fill()}
 if(borde){g.strokeStyle=borde;g.lineWidth=ancho;g.stroke()}
}
function metal28(y,h){
 return grad(g.createLinearGradient(0,y,0,y+h),['#fff7d9','#ffebb9','#eab974','#b36c33'])
}
function pluma28(x,y,k,col=gold){
 g.save();g.translate(x,y);g.scale(k,k)
 forma28([0,-27,14,6,7,14,-7,14,-14,6],col)
 line([0,-27,0,1],2.4,tinta28);oval(0,1,3.6,3.6,tinta28)
 line([-7,18,7,18],3,col);line([-5,22,5,22],2,col)
 g.restore()
}
function sello28(x,y,r,color){
 g.save();g.translate(x,y)
 for(let j=0;j<3;j++)oval(0,0,r-j*6,r-j*6,color,j===1?.67:.27,1)
 for(let j=0;j<72;j++){
  g.rotate(pi/36);line([0,r-14,0,r-(j%6?17:27)],j%6?1:2,color,.42)
  if(j%6===0)diamond(0,r-34,3,color)
 }
 g.restore()
}
function leyenda28(x,y,t,color=gold){
 textAt(t,x,y,16,color,'center',false,2)
}
let fondoInicio28=null
function cubierta28(){
 // La parte pintada del fondo no cambia entre cuadros.
 if(fondoInicio28&&g.canvas){g.drawImage(fondoInicio28,0,0);return}
 const anterior=g
 const cache=!!g.canvas&&typeof g.canvas.width==='number'
 if(cache){fondoInicio28=createCanvas(W,H);g=fondoInicio28.getContext('2d')}
 try{
  g.drawImage(home,0,0);rect(0,0,W,H,'#080712',.69)
  for(const [d,i,x,y] of [[1,0,204,262],[-1,1,1072,258]]){
   const c=d>0?'#b74124':'#156485'
   glow(x,y,435,504,c,.86);sello28(x,322,245,d>0?gold:blue)
   const alto=i?1068:1020
   figure(i,x+(i?-2:33),alto+(i?87:71),alto,d)
  }
  rect(0,0,W,H,grad(g.createLinearGradient(320,0,960,0),['#0a0a1300','#0b0a12d9','#0a0810fb','#0b0a12d9','#0a0a1300']))
  rect(0,406,W,314,grad(g.createLinearGradient(0,406,0,720),['#08091100','#0808118a','#070914fc','#070914']))
  rect(0,0,W,89,grad(g.createLinearGradient(0,0,0,89),['#060710ce','#06071000']))
  for(let d of [-1,1]){
   for(let i=0;i<3;i++)line([640+d*(24+7*i),68-i*5,640+d*(145-i*21),68-i*5],1,gold,.8-i*.24)
   diamond(640+d*148,68,3,gold)
  }
  pluma28(640,63,.85)
  for(const [t,y,size] of [['LETRA',166,106],['MUERTA',255,112]]){
   for(let j=7;j>0;j--)textAt(t,640,y+j,size,j===7?'#160a0b':'#792620','center',true,1,512)
   textAt(t,640,y,size,metal28(y-size*.75,size*.82),'center',true,1,512)
  }
  textAt('DUELO DE ESCRITORES ARGENTINOS',640,296,16,papel28,'center',false,3.6,462)
  line([439,311,841,311],1,bronce28,.72)
  frameEdge()
 }finally{g=anterior}
 if(cache)g.drawImage(fondoInicio28,0,0)
}
function portada28(){
 cubierta28()
 const t=reduce28?0:screenTicks
 for(let j=0;j<52;j++){
  let d=j%2?1:-1,x=640+d*(297+307*rand(j*8))+11*sin(t*.009+j),y=573-(rand(137+j)*517+t*(.12+rand(j)*.31))%531
  oval(x,y,1+rand(j+5),1+rand(j+5),d<0?gold:blue,.33+.21*sin(j+t*.04))
 }
 // Los nombres se componen fuera de la columna de navegación.
 for(const [x,j,c] of [[217,0,gold],[1063,1,blue]]){
  const ancho=294
  const fondo=grad(g.createLinearGradient(x-147,0,x+147,0),['#06071100','#090916ef','#090916fa','#090916ef','#06071100'])
  rect(x-147,473,ancho,85,fondo)
  for(const d of [-1,1])line([x+d*17,477,x+d*109,477],1,c,.67)
  diamond(x,477,4,c)
  textAt(roster[j][0].toUpperCase(),x,501,15,c,'center',false,3)
  textAt(shortName(j),x,538,35,papel28,'center',true,1,252)
 }
 for(const [fila,i] of orden56.entries()){
  const y=322+fila*27,on=cursor===i
  const str=i===2&&partida20?'Arcade   ·   Continuar':options[i]
  if(on){
   glow(640,y,281,46,'#c23420',.5)
   forma28([416,y,441,y-13,839,y-13,864,y,839,y+13,441,y+13],grad(g.createLinearGradient(410,0,870,0),['#532026','#a32d22','#792023','#582025']),gold,1.4)
   for(let d of [-1,1]){diamond(640+d*193,y,5,gold);diamond(640+d*193,y,2,'#892d1c')}
  }
  textAt(str,640,y+7,on?24:21,on?'#ffefce':'#ebd9bd','center',false,on?1.1:.4,353)
  buttons.push([420,y-13,440,27,()=>{cursor=i;enter()}])
 }
 const cambio=(cursor===0||cursor===2)&&!(cursor===2&&partida20)
 const detalle=cambio?(cursor===2?'10 duelos     /     ':'')+'‹    Dificultad    ·    '+levels[difficulty]+'    ›':cursor===2?
 shortName(partida20.p1)+(partida20.secreto27?'    ·    Duelo secreto':'    ·    Duelo '+(partida20.leg+1)+' de '+partida20.tour.length)+'    ·    '+levels[partida20.difficulty]:
 ['','Dos mandos o un teclado compartido','','Entrenador de combos    ·    Sin reloj','Guía de movimientos','Sala privada    ·    Dos equipos    ·    O','Seis obras   ·   Seis reglas de combate','Torneo local    /    El ganador se queda','15 obras alteran el duelo   ·   CPU o local','Autores   ·   Obras   ·   Colecciones   ·   Logros'][cursor]
 textAt(detalle,640,593,20,gold,'center',false,.65,640)
 if(cambio)for(let d of [-1,1])buttons.push([640+(d<0?-155:0),578,155,25,()=>{difficulty=(difficulty+3+d)%3}])
 const pad=pads9.some(Boolean)
 for(const d of [-1,1]){
  const x=640+d*239
  line([x,312,x,572],1,bronce28,.54)
  for(let i=0;i<options.length;i++)diamond(x,322+27*orden56.indexOf(i),i===cursor?5:2.2,i===cursor?gold:bronce28)
 }
 textAt(pad?'MANDO CONECTADO    ·    CRUCETA   ELEGIR    ·    A   CONFIRMAR':padWarning||'FLECHAS    ELEGIR      /      ENTER    CONFIRMAR',640,616,14,cream,'center',false,2)
 line([69,632,1211,632],1,bronce28,.73)
 const enlaces=[['Q','Guía',start10],['V','Movimientos',openLab],['Z','Especiales',list9],['B','Remates',indexToggle9],['G','Escenarios',galleryOpen11],['R','Récords',()=>press('KeyR')],['H','Voces y finales',abrir29],['P','Nuevos',mostrar43]]
 enlaces.forEach(([k,n,fn],i)=>{
  const x=57+148*i
  rect(x,648,36,28,'#231e22');border(x,648,36,28,bronce28)
  textAt(pad?['RT','Y','LB','LT','X','RB','L3','R3'][i]:k,x+18,669,17,gold)
  textAt(n,x+45,669,18,papel28,'left',false,.4,98)
  buttons.push([x-5,639,146,46,fn])
 })
}
function selector28(){
 if(cursor>=20&&cursor<roster.length&&trajes54[lado54()]===cursor)retrato54(cursor)
 const azar=cursor===roster.length,co=pick?blue:gold,n=roster[cursor],activo=!bossLock(cursor)
 const titulo=mesa53?'J'+(pick+1)+'   ·   '+turno53(pick):pick?(mode===1?'Elegí al segundo jugador':mode===2?'Elegí al primer rival':'Elegí a tu rival'):'Elegí tu personaje'
 g.drawImage(home,0,0);rect(0,0,W,H,'#070914',.86)
 glow(245,329,445,398,pick?'#135577':'#903a22',.75)
 sello28(246,337,213,co)
 const h=cursor===6?781:cursor===18?841:cursor>=20?845:903
 g.save();g.beginPath();g.rect(26,102,450,527);g.clip()
 if(azar)textAt('?',248,364,248,co,'center',true)
 else conTraje54({who:cursor,side:lado54()},()=>figure(cursor,cursor===6?247:cursor===18?245:248,h+(cursor===6?115:104),h))
 g.restore()
 rect(0,354,504,366,grad(g.createLinearGradient(0,354,0,648),['#0b0c1500','#0b0c15ed','#0b0c15']))
 rect(0,0,W,101,'#080a12',.96)
 pluma28(70,62,.66,co)
 textAt(caos55?'FANTÁSTICO':red40?'ONLINE    /    J'+(red40.lado+1):mode===1?'DOS JUGADORES':options[mode].toUpperCase(),105,68,19,co,'left',false,2)
 textAt(titulo,640,75,43,papel28,'center',true,0,554)
 textAt(red40?estadoRival40():pick?'J1   /   '+shortName(p1):roster.filter((_,i)=>libre43(i)).length+' DISPONIBLES',1214,68,17,co,'right',false,1.5,240)
 line([47,101,1233,101],1,bronce28)
 line([477,116,477,625],1,bronce28,.5)
 if(azar){
  textAt('Al azar',248,472,50,papel28,'center',true)
  textAt('Se sortea al confirmar',248,521,23,co)
  textAt('Solo participan los personajes disponibles.',248,563,19,cream)
 }else{
 const variante=mode===2&&!pick&&disponible27(cursor)
 if(cursor>=20&&activo){
  const alt=trajes54[lado54()]===cursor
  btn(248,406,383,(alt?variantes54[cursor-20]:'Traje original')+'   ·   '+(pads9.some(Boolean)?'Y':'X'),alt,cambiar54,42)
 }else if(!variante&&activo){
  const nombres=moveNames9(cursor),s=nombres.join('   ·   ')
  const texto=nombres.length>2?nombres.slice(0,2).join('   ·   '):s
  rect(52,384,393,46,'#080c17',.88)
  line([55,385,442,385],1,co,.8)
  textAt(texto,248,414,19,cream,'center',true,.1,367)
 }
 if(variante)btn(249,406,377,ediciones27[cursor]+'   ·   Espacio / X',true,()=>press('Space'),40)
 textAt(n[0].toUpperCase(),248,464,18,co,'center',false,3)
 textAt(n[1],248,510,48,papel28,'center',true,0,415)
 const p=perfiles[cursor]
 textAt(activo?p[0].toUpperCase():rango43(cursor),248,549,17,co,'center',false,1.9)
 textAt(activo?p[1]:mode===2&&pick?'Reservado para el duelo '+(8+jefes43.indexOf(cursor))+'.':'Vencelo en Arcade para poder elegirlo.',248,577,17,cream,'center',false,0,423)
 if(activo)for(let j=0;j<3;j++){
  const x=54+j*137,v=[(p[2]-4.6)/2.4,(p[3]-3.5)/3.2,(p[4]-13.35)/2.15][j]
  textAt(['AVANCE','RETROCESO','SALTO'][j],x,606,13,cream,'left',false,1)
  rect(x,614,114,5,'#544745');rect(x,614,114*clamp(v),5,co)
 }
 }
 for(let i=0;i<roster.length;i++){
  const x=494+i%6*124,y=122+Math.floor(i/6)*128,w=116,h=117,on=cursor===i
  rect(x,y,w,h,on?pick?'#24637b':'#94422c':'#293241')
  glow(x+w/2,y+65,101,93,on?co:'#8392aa',on?.61:.32)
  face(i,x,y+1,w,96)
  if(bossLock(i)){rect(x,y,w,94,ink,.67);pluma28(x+w/2,y+32,.66);textAt(rango43(i),x+w/2,y+76,16,gold,'center',false,1)}
  rect(x,y+92,w,25,on?co:'#14141f')
  textAt(i===7?'S. Ocampo':i===8?'V. Ocampo':roster[i][1],x+w/2,y+111,18,on?ink:cream,'center',false,.25,108)
  border(x,y,w,h,on?co:'#736153',on?3:1)
  if(on){for(const [u,v] of [[0,0],[1,0],[0,1],[1,1]]){const a=x+u*w,b=y+v*h;line([a+(u?-16:16),b,a,b,a,b+(v?-16:16)],4,cream)}border(x-3,y-3,w+6,h+6,co);for(const d of [0,1])diamond(x+d*w,y,4,co)}
  if(!pick&&mode===2&&disponible27(i))diamond(x+w-15,y+14,7,gold)
  if(i===p1&&pick){rect(x,y,32,23,gold);textAt('J1',x+16,y+18,17,ink)}
  buttons.push([x,y,w,h,()=>{if(red40&&red40.yo!==null)return;cursor=i;enter()}])
 }
 casilla53(co)
 line([48,640,1232,640],1,bronce28)
 const mismo=pick&&mode===2&&cursor===p1
 if(red40){leyenda28(640,673,red40.yo!==null?'ELECCIÓN CONFIRMADA    /    ESPERANDO AL RIVAL    /    ESC   SALIR':bossLock(cursor)?'VENCELO EN ARCADE PARA DESBLOQUEARLO    /    ESC   SALIR':'FLECHAS   MOVER     /     ENTER   CONFIRMAR     /     ESC   SALIR',co);frameEdge();return}
 leyenda28(640,673,mismo?'Elegí otro escritor como primer rival.':pads9.some(Boolean)?'CRUCETA   MOVER     /     LB   ESPECIALES     /     A   ELEGIR     /     B   VOLVER':'FLECHAS   MOVER     /     Z   ESPECIALES     /     ENTER   ELEGIR     /     ESC   VOLVER',mismo?red:co)
 frameEdge()
}
function retrato28(i,x,y,d){
 g.save();g.translate(x,y);g.scale(d,1)
 forma28([-40,-44,31,-44,45,-29,45,29,31,44,-40,44],d>0?'#502629':'#153341',d>0?gold:blue,2)
 g.clip();face(i,-47,-42,100,91)
 rect(-46,20,96,26,grad(g.createLinearGradient(0,20,0,46),['#0b101700','#0b1017c0']))
 g.restore()
}
function barra28(a){
 const d=a.side?-1:1,col=a.side?blue:gold,x=a.side?1160:120
 const baja=a.hp<=25&&mode!==3,t=reduce28?0:tick
 const leyenda=a.side?(mode===1?'J2':mode===3?'PRÁCTICA':'CPU'):'J1'
 const nombre=(mesa53?turno53(a.side)+'  ·  ':'')+shortName(a.who).toUpperCase()+(variante27(a)?'  ·  '+ediciones27[a.who]:'')
 conTraje54(a,()=>retrato28(a.who,a.side?1218:62,63,d))
 const align=a.side?'right':'left'
 textAt(leyenda,x,42,15,col,align,false,1,42)
 textAt(nombre,x+d*52,43,25,papel28,align,true,.6,300)
 g.save();g.translate(x,0);g.scale(d,1)
 for(let k=0;k<2;k++){
  const marca=400+k*30,on=score[a.side]>k
  if(mode===3)break
  if(on)glow(marca,34,33,24,col,.62)
  diamond(marca,34,8,on?papel28:bronce28)
  diamond(marca,34,6,on?col:tinta28)
  if(on)diamond(marca,34,2,'#592812')
 }
 const forma=[-1,53,451,53,437,81,-1,81]
 forma28(forma,'#27171b','#bf9d6d',1.3)
 if(baja)glow(215,66,263,35,'#ea382b',.38+.17*sin(t*.13))
 g.save();forma28([2,56,446,56,435,78,2,78]);g.clip()
 if(a.trailWaitOld&&a.trail>a.hp)rect(2,56,444*a.trail/100,22,'#cc563c')
 const valor=444*a.hp/100
 const tinte=baja?['#ffe0ac','#eb693b','#a92122']:a.side?['#c9f9ff','#63dce0','#167595']:['#fff6c5','#f2c256','#bf6625']
 rect(2,56,valor,22,grad(g.createLinearGradient(0,56,0,78),tinte))
 rect(2,56,valor,3,'#ffffff',.35)
 for(let j=1;j<10;j++)rect(2+44.4*j,56,1.5,22,'#19131c',.54)
 if(a.hp>0)rect(valor,56,2,22,'#fff4d9',.87)
 g.restore()
 rect(0,87,435,4,'#392f34')
 rect(0,87,435*clamp(1-a.cd/recarga28(a)),4,a.cd?'#ac9d8d':col)
 g.restore()
 const inv=a.who===6&&extras.find(e=>e.side===a.side&&e.kind==='friend'&&e.t<36)
 const activo=a.attack==='power'
 const especial=activo&&a.arrow&&a.who===8?'Flecha de Sur':activo&&a.alt&&secondMoves[a.who]||(!activo&&inv?moveNames9(6)[inv.who===10?2:3]:a.split?'Enciclopédico · Libros':roster[a.who][2])
 const usando=activo||inv
 if(usando){
  const ancho=358
  rect(x-(a.side?ancho:0),96,ancho,27,ink,.82)
  rect(x-2,96,4,27,col)
 }
 const texto=usando?especial.toUpperCase():especial+(a.cd?'    /    '+Math.ceil(a.cd/60)+' s':'    /    LISTO')
 textAt(texto,x+(usando?d*12:0),115,usando?18:16,usando?col:a.cd?cream:col,align,false,usando?1:.4,usando?335:430)
}
function reloj28(){
 const libre=mode===3,seg=Math.ceil(roundTime/60)
 forma28([575,47,594,13,686,13,705,47,680,100,600,100],'#0a0a13f5',bronce28,1.7)
 line([586,48,601,21,679,21,694,48],1,gold,.52)
 if(mode===2)textAt(secreto27?'SECRETO':etapa43(),640,41,13,gold,'center',false,1)
 else if(!libre)textAt('ASALTO '+round,640,41,13,gold,'center',false,1)
 textAt(libre?'LIBRE':String(seg).padStart(2,'0'),640,libre?66:83,libre?22:46,!libre&&seg<=10?red:papel28,'center',!libre)
 if(!libre)textAt(score.join('   –   '),640,121,17,gold)
 else pluma28(640,91,.44)
}
let pasar28=false
function cambio28(origen,destino){
 pasar28=!reduce28&&origen!==destino&&(['inicio','seleccion','archivo','records'].includes(destino)||destino==='duelo'&&['seleccion','archivo','resultado'].includes(origen))
}
function transicion28(){
 if(!pasar28)return
 if(screenTicks>=17){pasar28=false;return}
 const v=S(screenTicks,0,17),x=-90+870*v
 for(const lado of [-1,1]){
  g.save();g.translate(640,0);g.scale(lado,1)
  forma28([x-67,0,820,0,820,720,x+64,720],'#0c0b14')
  line([x-67,0,x+64,720],3,gold,1-v)
  line([x-58,0,x+73,720],1,bronce28,1-v)
  for(let k=0;k<6;k++)line([x-51+k*4,0,x+80+k*4,720],1,bronce28,(1-v)*.61)
  for(let i=1;i<16;i++)diamond(x-46+i*8.2,45*i,2.4,bronce28)
  if(lado>0&&v<.49)pluma28(x+126,360,1.32,gold)
  g.restore()
 }
}

const invitados43=[
 ['Rodolfo','Walsh','walsh43','DISTANCIA    /    CONTRAGOLPE',[
 ['Variaciones en rojo','El flash deja un negativo del rival. Si se mueve, el negativo estalla.','Un momento. Las dos versiones no coinciden.'],
 ['¿Quién mató a Rosendo?','Un diario intercepta el proyectil y devuelve el golpe en primera plana.','Eso no fue lo que dijo el testigo.'],
 ['Nota al pie','El rival queda atrapado en una foto. Walsh dobla el diario y se lo guarda.','La próxima edición sale a las seis.']]],
 ['Alberto','Laiseca','laiseca43','POTENCIA    /    ALCANCE LARGO',[
 ['Cuentos de terror','Se apagan las luces. La sombra del rival lo agarra de los tobillos.','¿Oyó eso? Yo tampoco. Eso es lo grave.'],
 ['Los sorias','Un mamotreto cae de lomo y levanta una onda que se esquiva saltando.','Le voy a leer un párrafo cortito.'],
 ['La página que falta','Una mano sale del libro, se lleva al rival y lo usa de señalador.','Ahora sí. Ya puedo cerrar el libro.']]],
 ['Angélica','Gorodischer','angelica43','ENGAÑO    /    CONTROL DEL ESPACIO',[
 ['Kalpa Imperial','El escenario se pliega como un mapa y los dos cambian de lugar.','Cuando yo llegué, acá había un imperio.'],
 ['Trafalgar','Una taza de café abre un portal. El golpe sale por la espalda del rival.','¿Y vos de qué planeta venís?'],
 ['Las repúblicas','Cada frontera encierra al rival en un territorio menor. Al final queda una estampilla.','El correo sale los jueves.']]]
]
let lectura43=0
function mostrar43(){lectura43=0;goTo('avance')}
function hojear43(k){
 if(cursor===1&&invitado49.length)callar30()
 if(['Escape','KeyP'].includes(k)){goTo('inicio');return}
 if(cursor===1&&invitado49.length&&(k==='Space'||k==='Enter'||k==='NumpadEnter')){
  escuchar49(invitado49[lectura43%invitado49.length]);return
 }
 if(['ArrowLeft','ArrowRight'].includes(k)){
  cursor=(cursor+(k==='ArrowLeft'?2:1))%3;lectura43=0
 }else if(['ArrowUp','ArrowDown','Enter','NumpadEnter','Space'].includes(k))lectura43=(lectura43+(k==='ArrowUp'?2:1))%3
 else if(/^Digit[123]$/.test(k))lectura43=+k.at(-1)-1
 else return
 previousMenu='';tone(310,.075)
}
function avance43(){
 const [nombre,apellido,id,perfil,movs]=invitados43[cursor]
 const im=images[id],col=[blue,'#ff9976',gold][cursor]
 g.drawImage(home,0,0);rect(0,0,W,H,'#070b15',.92)
 glow(253,348,395,412,['#215371','#7c2637','#855a22'][cursor],.9)
 sello28(256,323,205,col)
 const h=610,w=h*im.width/im.height
 g.drawImage(im,256-w/2,60,w,h)
 line([487,75,487,645],1,bronce28)
 const x=537
 textAt('NUEVOS PERSONAJES     /     0'+(cursor+1)+' DE 03',x,86,16,col,'left',false,2)
 textAt(nombre+' '+apellido,x,151,49,cream,'left',true,0,645)
 textAt(perfil,x,190,16,gold,'left',false,2)
 movs.forEach(([t,s],i)=>{
  const y=218+i*98,on=i===lectura43
  rect(x,y,655,90,on?'#24323d':'#161a25')
  rect(x,y,3,90,on?col:'#725743')
  textAt(i===2?'REMATE':'ESPECIAL '+(i+1),x+21,y+36,15,on?col:gold,'left',false,1)
  textAt(t,x+155,y+36,26,cream,'left',true,0,480)
  textAt(s,x+21,y+68,18,cream,'left',false,0,610)
  buttons.push([x,y,655,90,()=>hojear43('Digit'+(i+1))])
 })
 textAt('«'+movs[lectura43][2]+'»',865,552,26,col,'center',true,0,658)
 if(cursor===1&&invitado49.length){
  const voz=invitado49[lectura43%invitado49.length]
  btn(255,612,398,'▶  '+voz.texto+'   ·   Enter',false,()=>escuchar49(voz),42)
 }
 btn(635,614,196,'‹  Anterior',false,()=>hojear43('ArrowLeft'),42)
 btn(860,614,204,'Siguiente  ›',true,()=>hojear43('ArrowRight'),42)
 btn(1091,614,204,'Volver  ·  Esc',false,()=>hojear43('Escape'),42)
 textAt('← →   Personaje      /      ↑ ↓   Frase      /      Disponibles en la selección de personajes',640,683,17,cream)
 frameEdge()
}

