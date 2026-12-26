// Apertura sin interrumpir la cuenta del motor. El encuadre vuelve al plano de juego antes del primer golpe.
function apertura26(){
 if(intro>151&&mode===2&&p2===6)return umbral27()
 const largo=round===1?151:75,t=largo-intro
 const q=1-S(intro,0,19),v=1-q
 const duelo=mode===2&&round===1
 if(intro>18){
  const u=S(t,-3,12),fuera=S(intro,18,32)
  const pos=duelo?1-S(t,0,125):1-S(t,0,53)
  g.save();g.globalAlpha=fuera
  rect(0,0,W,H,'#060a17',.28)
  for(const a of actors){
   const i=a.side,d=a.d,x=i?958:322,color=i?blue:gold
   g.save();g.beginPath();g.moveTo(i?670:0,0);g.lineTo(i?1280:670,0);g.lineTo(i?1280:610,720);g.lineTo(i?610:0,720);g.closePath();g.clip()
   rect(0,0,W,H,'#0a0b15',.56)
   glow(x,322,481,456,i?'#237c92':'#b35826',.82)
   for(let m=0;m<24;m++){
    const s=(rand(m+17)*500+t*(.4+rand(m)) )%500
    diamond(x+(rand(m+19)-.5)*653,578-s,1+rand(m+31)*2,color)
   }
   const alto=612+36*pos
   const centro=x-d*(36*pos+83*(1-u))
   g.translate(centro,128+alto);g.scale(alto/tall9[a.who],alto/tall9[a.who]);g.translate(-a.x,-641)
   if(a.who===18)diario31(a,t,false)
   else conTraje54(a,()=>figura26({...a,sinSombra12:true},marcha26(a,0)))
   g.restore()
  }
  line([670,0,610,720],2,'#ffdb9c',.67)
  rect(0,0,W,92,'#080b13',.97)
  line([38,90,1242,90],1,gold,.6)
  textAt(places[place][0].toUpperCase(),640,59,31,cream,'center',true,2,890)
  textAt(duelo?secreto27?'DUELO SECRETO':etapa43():'ASALTO 0'+round,48,55,17,gold,'left',false,2)
  textAt(mode===1?'DOS JUGADORES':levels[difficulty].toUpperCase(),1232,55,17,blue,'right',false,2)
  rect(0,380,W,270,grad(g.createLinearGradient(0,380,0,650),['#07091200','#070912dc','#070912']))
  rect(0,647,W,73,'#070912')
  for(const a of actors){
   const i=a.side,x=i?950:330,color=i?blue:gold
   textAt(mesa53?'J'+(i+1)+'   ·   '+turno53(i):variante27(a)?ediciones27[a.who].toUpperCase():i?mode===1?'JUGADOR  2':'COMPUTADORA':'JUGADOR  1',x,513,17,color,'center',false,3,514)
   textAt(shortName(a.who).toUpperCase(),x,576,49,cream,'center',true,1,552)
   line([x-101,603,x+101,603],1,color,.85);diamond(x,603,4,color)
   if(round===1)textAt(dueto48?fraseArchivo48(i):replica29(a.who,actors[1-i].who,i),x,636,23,((intro>88?0:1)^primero53())===i?color:cream,"center",true,0,568)
  }
  if(round===1&&!dueto48&&rival53(p1,p2))textAt('RIVALIDAD    /    '+rival53(p1,p2)[2].toUpperCase(),640,695,16,gold,'center',false,2,650)
  if(dueto48)textAt('VOCES DE ARCHIVO  ·  MONTAJE',640,695,15,gold,'center',false,2,490)
  g.save();g.translate(640,339);g.rotate(pi/4)
  rect(-47,-47,94,94,'#0d101b');border(-47,-47,94,94,gold,2);border(-42,-42,84,84,'#826749');g.restore()
  textAt('VS',640,350,32,gold,'center',true)
  textAt(duelo?consejos21[p2]:round===3?'DESEMPATE':'ASALTO  '+round,640,665,duelo?23:25,duelo?blue:gold,'center',!duelo,duelo?0:3,1184)
  g.restore()
 }else{
  const k=win(intro,0,4,15,19)
  g.save();g.globalAlpha=k
  rect(359,293,562,97,grad(g.createLinearGradient(359,0,921,0),['#06091800','#060918ee','#060918ee','#06091800']))
  textAt('¡A PELEAR!',640,358,43+10*v,gold,'center',true,2+q*6)
  g.restore()
 }
}
// El emblema se construye alrededor del ganador. El tiempo se limita al final
// de la animación para que el menú quede quieto y siga aceptando entradas.
const sellos26=['pluma','barco','rayuela','ola','cerco','rosa','aleph','foto','sur','páginas','órbitas','azulejo','túnel','limón','brújula','película','espiral','cuerdas','diario','campo']
// Un solo tablero en el eje de la pantalla, entre la figura y la ficha.
function rayuela46(t,c){
 const entrada=S(t,0,38)
 g.save();g.translate(640,351);g.globalAlpha*=entrada
 g.lineJoin='round';g.lineCap='round'
 g.shadowColor='#080912';g.shadowBlur=4
 const trazo=(p)=>{line(p,3,c);line(p.map((n,i)=>n+1.9*rand(i+7)-1),1,cream,.77)}
 const filas=[[1],[2],[3],[4,5],[6],[7,8],[9],[10]]
 for(let i=0;i<filas.length;i++){
  const fila=filas[i],y=208-51*i,w=42*fila.length
  rect(-w,y-51,w*2,51,'#111320',.86)
  trazo([-w,y,-w,y-51,w,y-51,w,y,-w,y])
  if(fila.length===2)trazo([0,y-51,0,y])
  fila.forEach((n,k)=>textAt(String(n),42-w+84*k,y-16,28,cream,'center',true))
 }
 g.beginPath();g.ellipse(0,-200,60,51,0,pi,tau)
 g.closePath();g.fillStyle='#181823';g.fill()
 g.strokeStyle=c;g.lineWidth=3;g.stroke()
 textAt('CIELO',0,-215,18,c,'center',false,2)
 textAt('TIERRA',0,237,17,c,'center',false,2)
 diamond(0,254,3,c)
 g.restore()
}
function sello26(j,t,c){
 const z=S(t,1,52),a=z*tau,h=sellos26[j]
 g.save();g.translate(241,349);g.globalAlpha*=.8*z
 function arco(x,y,r,ry=r,ini=0,fin=tau,ang=0,w=2){
  g.beginPath();g.ellipse(x,y,r,ry,ang,ini,fin);g.strokeStyle=c;g.lineWidth=w;g.stroke()
 }
 for(let i=0;i<48;i++){
  let b=tau*i/48
  if(b<=a)line([201*cos(b),201*sin(b),(i%4?207:216)*cos(b),(i%4?207:216)*sin(b)],i%4?1:2,c,.76)
 }
 arco(0,0,193,193,-pi/2,a-pi/2)
 g.rotate((1-z)*.49)
 if(h==='aleph'){
  for(let i=0;i<3;i++)arco(0,0,184,83,0,tau,i*pi/3)
  g.font='bold 96px serif';g.fillStyle=c;g.textAlign='center';g.fillText('א',130,-82)
 }else if(h==='azulejo'||h==='foto'||h==='túnel'){
  for(let i=0;i<7;i++){g.rotate(h==='azulejo'?pi/8:h==='foto'?.041:0);let k=152-i*12;border(-k,-k,2*k,2*k,c,i%3?1:3)}
 }else if(h==='rosa'||h==='órbitas'||h==='limón'){
  for(let i=0;i<(j===10?4:10);i++){g.rotate(j===10?pi/4:pi/5);arco(0,j===10?0:83,j===13?29:61,j===10?188:93)}
 }else if(h==='ola'||h==='cuerdas'||h==='campo'||h==='cerco'){
  for(let i=0;i<8;i++){
   let l=[]
   for(let x=-181;x<=181;x+=3)l.push(x,25*i-76+(j===3?24*sin(x*.028+i*.45+a):j===17?x*.32:j===19?51*cos(x*.013+i*.32):0))
   line(l,i%3?1:3,c,.72)
  }
 }else if(h==='rayuela'){
  g.restore()
  return
 }else if(h==='película'||h==='diario'||h==='páginas'){
  g.rotate(-.21)
  for(const x of [-146,146]){
   border(x-37,-154,74,308,c,2)
   for(let i=0;i<8;i++){
    if(j===15){rect(x-32,i*38-148,7,13,c);rect(x+25,i*38-148,7,13,c)}
    else for(let n=0;n<4;n++)rect(x-29,i*38-144+n*7,52-n%2*13,2,c,.55)
    if(i%2===1)line([x-37,i*38-114,x+37,i*38-114],1,c)
   }
  }
 }else if(h==='pluma'){
  for(let d of [-1,1]){
   line([d*93,148,d*177,-113],3,c)
   for(let i=0;i<28;i++){let y=91-i*7,x=111+i*2.26;line([d*x,y,d*(x+28*sin(pi*i/28)),y-39],2,c)}
  }
 }else if(h==='barco'){
  for(const d of [-1,1])line([0,151,128*d,81,183*d,-42,0,47,95*d,70,0,-164],3,c)
 }else if(h==='sur'){
  for(let x of [-137,137])line([x,127,x,-109,x-29,-57,x,-109,x+29,-57],6,c)
 }else if(h==='brújula'){
  for(let i=0;i<8;i++){g.rotate(pi/4);line([-27,-95,0,-188,27,-95],2,c)}
 }else{
  let l=[];for(let i=0;i<480;i++)l.push(.39*i*cos(.08*i),.39*i*sin(.08*i));line(l,2,c)
 }
 g.restore()
}
function celebrar26(w){
 const t=reduce28?122:Math.min(122,screenTicks),j=w.who,color=w.side?blue:gold
 const q=S(t,0,34),pulso=sin(pi*S(t,7,59)),saludo=sin(pi*S(t,38,93))
 const a=fighter(j,0),pose=marcha26(a,0)
 pose.ang+=.075*saludo-.058*pulso
 pose.dx+=saludo*5-6*pulso;pose.dy+=5*saludo-2*pulso
 glow(240,383,327,407,w.side?'#176073':'#843b20',.89)
 sello26(j,t,color)
 g.save();g.translate(240-35*(1-q),627);g.scale(448/tall9[j],448/tall9[j]);g.translate(-a.x,-641)
 if(j===18)diario31(a,t,true)
 else conTraje54(w,()=>figura26(a,pose))
 g.restore()
 for(let i=0;i<45;i++){
  const b=tau*rand(i),r=56+q*(68+rand(i+334)*123)
  const y=341+r*sin(b)-t*.56
  if(y>71&&t<110)oval(239+cos(b)*r,y,2,3,color,win(t,0,23,49,110))
 }
 textAt(shortName(j).toUpperCase(),241,681,25,cream,'center',true,1,419)
}
// Destello local, sin blanquear el cuadro ni alterar las colisiones.
const tintas26=['#ffc36f','#b895ff','#87d4ff','#78e3ef','#e1a06e','#ff9963','#ffdb71','#d2f0ff','#87edff','#cba3ff','#a7ffff','#67a9ff','#e5f1fe','#ffed4a','#f6ad71','#e9afdc','#ec8955','#eec78b','#ff7440','#ffd296']
function estallido26(s){
 const c=tintas26[s.autor]||gold,q=r(s.t,0,18),radio=17+121*(1-(1-q)**3)
 g.save();g.translate(s.x,s.y);g.scale(s.dir,1)
 glow(0,0,126,114,c,.56*(1-q)**3)
 g.globalAlpha=.83*(1-q)**2
 for(let i=0;i<3;i++){
  const b=i*2.1-q
  g.beginPath();g.strokeStyle=c;g.lineWidth=1+(1-q)*3
  g.ellipse(0,0,radio*.76,radio,-.35,b,b+1.37);g.stroke()
 }
 for(let i=0;i<8;i++){
  const b=rand(i+33)*tau
  diamond(cos(b)*radio,sin(b)*radio,1+3*rand(9+i),i%2?c:cream)
 }
 g.restore()
}
