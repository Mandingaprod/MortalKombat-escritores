// Animación puramente visual. No consume el generador de azar usado por la CPU y los sorteos.
let escenaTick=0
const gallery11={n:0,t:0,nivel:-1,bg:null,paused:false,clean:false}
const paisajes11=[
 'Una tormenta se acerca por el campo.','Las luces del edificio y las balizas se encienden sobre los techos.',
 'Las hojas del otoño caen sobre el río.','Un proyector antiguo se enciende frente a la ventana.',
 'Las hojas cruzan el jardín y el sol se filtra entre las ramas.','Los apliques titilan sobre la pared de la casa.',
 'El oleaje rompe contra la rambla.','El polvo de tiza flota frente al pizarrón.',
 'Las gotas forman círculos en el reflejo de la luna.','Una lluvia de flores de jacarandá cruza el café.',
 'La luz del puerto se refleja entre los veleros.','El viento levanta hojas de la costa.',
 'Llueve bajo las arcadas y sobre el empedrado.','Se desprenden hojas sueltas de los libros.',
 'Las velas proyectan destellos sobre los retratos.','El expreso de los Andes   ·   Corto mudo en cuatro planos.',
 'Los relámpagos iluminan la fachada bajo la lluvia.','La prensa expulsa pliegos recién impresos.',
 'Una bandada cruza el Paraná al atardecer.','Una ráfaga de páginas atraviesa la luz de la ventana.']
function galleryOpen11(){gallery11.returnTo=cursor;goTo('galeria');gallery11.clean=false;gallery11.paused=false;gallerySet11(0)}
function gallerySet11(step){
 const o=gallery11
 cortar34();beat=musicSteps=0;o.nivel=-1
 o.n=(o.n+step+places.length)%places.length;o.t=0;o.golpe=-100;o.bg=decor(places[o.n])
}
function galleryInput11(k){
 let o=gallery11
 if(k==='Escape'||k==='KeyG'){o.bg=null;goTo('inicio');cursor=o.returnTo;return}
 if(k==='KeyR'){
  const id=inicio57+o.n
  if(!tiene56('f'+id)){tone(136);return}
  p1=2;p2=5;place=o.n;ground=null;mode=3;pick=0;lesson=-1
  visor56={id,listo:false,galeria:true};goTo('proyeccion');return
 }
 if(k==='KeyT'){o.nivel=(o.nivel+2)%4-1;return}
 if(k==='KeyI'){o.golpe=o.t;o.altura= o.clean?641:506;o.paused=false;return}
 if(k==='KeyC'){gallerySet11(15-o.n);return}
 if(k==='ArrowLeft'||k==='KeyA')gallerySet11(-1)
 if(k==='ArrowRight'||k==='KeyD')gallerySet11(1)
 if(k==='Enter'||k==='NumpadEnter')o.clean=!o.clean
 if(k==='Space'){o.paused=!o.paused;if(o.paused)cortar34()}
}
function galleryDraw11(){
 const {n,t,bg,paused,clean}=gallery11
 fondo23(n,t,bg,true)
 reaccionSuelo23(n,640,t-gallery11.golpe,1.21,gallery11.altura)
 if(clean){buttons.push([0,0,W,H,()=>galleryInput11('Enter')]);return}
 rect(0,0,W,128,grad(g.createLinearGradient(0,0,0,128),['#070813ea','#07081300']))
 rect(0,457,W,263,grad(g.createLinearGradient(0,457,0,720),['#06081200','#080916f5','#080916']))
 textAt('ESCENARIOS    /    '+String(n+1).padStart(2,'0')+' DE 20',63,59,18,gold,'left',false,2)
 textAt('VOLVER    ESC',1216,59,17,cream,'right',false,1)
 buttons.push([1040,25,193,55,()=>galleryInput11('Escape')])
 for(let d of [-1,1]){
  let x=640+551*d
  rect(x-26,315,52,77,'#090915',.74)
  line([x-6*d,337,x+8*d,353,x-6*d,369],3,gold)
  buttons.push([x-42,298,84,116,()=>gallerySet11(d)])
 }
 const nivel=gallery11.nivel<0?'AUTO · '+['INICIO','TENSIÓN','LÍMITE'][Math.floor(beat/128)]:['INICIO','TENSIÓN','LÍMITE'][gallery11.nivel]
 textAt(obras30[n][0].toUpperCase()+'    /    N   '+(music?'APAGAR':'ACTIVAR')+' MÚSICA    /    T   '+nivel,640,514,17,gold,'center',false,1.6,1020)
 buttons.push([470,484,267,45,()=>toggleMusic()],[737,484,375,45,()=>galleryInput11('KeyT')])
 const logrado=tiene56('f'+(inicio57+n))
 rect(241,79,798,73,'#090b15',.88);border(241,79,798,73,bronce28)
 textAt((logrado?'◆   ':'')+pasajes57[n][2]+(logrado?'     /     R o Y   Repetir':'     /     ↓   ↓   ↓   Puño alto'),640,110,23,gold,'center',true,0,758)
 textAt('Gancho al borde    →    '+places[pasajes57[n][0]][0],640,137,18,blue)
 if(logrado)buttons.push([241,79,798,73,()=>galleryInput11('KeyR')])
 textAt(places[n][0],640,577,51,cream,'center',true,0,1100)
 textAt(paisajes11[n],640,612,20,cream,'center',false,.5)
 for(let j=0;j<20;j++){let x=640+(j-9.5)*32;diamond(x,644,j===n?4:2.3,j===n?gold:'#827870');buttons.push([x-13,632,26,24,()=>gallerySet11(j-n)])}
 for(const [x,txt,tecla] of [[215,'A  D   RECORRER','ArrowRight'],[407,'C   CINE','KeyC'],[570,'I   IMPACTO','KeyI'],[816,paused?'ESPACIO   REANUDAR':'ESPACIO   PAUSAR','Space'],[1070,'ENTER   OCULTAR TEXTO','Enter']]){
  textAt(txt,x,686,16,tecla==='KeyI'?gold:blue,'center',false,1.2)
  const ancho=tecla==='Enter'||tecla==='Space'?240:148
  buttons.push([x-ancho/2,659,ancho,56,()=>galleryInput11(tecla)])
 }
}
function ambiente11(n,t,bg){
 g.save()
 g.translate(-7,-5);g.scale(1294/1280,730/720)
 const cycle=(id,dur)=>(t+Math.floor(rand(id*87+33)*dur))%dur/dur
 function lamp(x,y,radius=43,k=.5,col='#ffa443'){
  let f=.71+.14*sin(t*.093+x)+.1*sin(.23*t+y)+.05*sin(t*.49+x)
  glow(x,y,radius*f,radius*f*1.15,col,k*f)
  glow(x,y,9,11,'#fff5c6',k*f)
 }
 function water(x0,x1,y0,y1,col,scale=1,count=57){
  for(let i=1;i<=count;i++){
   let z=rand(i+122),xp=x0+(x1-x0)*rand(71*i)+13*sin(t*.025+i),yp=y0+(y1-y0)*z+1.3*sin(t*.076+4*i)
   let p=.5+.5*sin(t*(.047+rand(i+38)*.08)+i*22)
   oval(xp,yp,scale*(2+13*z)*(.46+.68*p),.53+z*.83,col,(.12+.52*p)*p)
  }
 }
 function birds(y,dy=34){
  const center=1470*cycle(51,634)-100
  for(let i=-3;i<4;i++){
   let x=center-abs(i)*39+i*8,yy=y+dy*sin(.004*t)+i*15+6*sin(.021*t+i),a=sin(.165*t+i*1.6)*7
   g.beginPath();g.moveTo(x-11,yy+a);g.quadraticCurveTo(x-7,yy-2+a*.4,x,yy+1)
   g.quadraticCurveTo(x+6,yy-2+a*.4,x+10,yy+a);g.lineWidth=1.8;g.strokeStyle='#111524ce';g.stroke()
  }
 }
 function leaves(colors,N,base=0,dir=1,sz=1){
  for(let i=0;i<N;i++){
   let u=cycle(i+4,201+i%7*31),bias=rand(i*73+4),scale=sz*(.36+.84*rand(8*i+74)),ph=t*.044+i
   let x=((bias*1660+dir*(u*310+35*sin(ph*.4)))%1660+1660)%1660-180,y=base+(660-base)*u+11*sin(ph)
   g.save();g.translate(x,y);g.rotate(.6*sin(.8*ph)+i);g.scale(scale,scale)
   g.globalAlpha=win(u,0,.07,.84,1)*.88
   let v=1+3*abs(sin(ph))
   g.fillStyle=colors[i%colors.length];g.beginPath();g.moveTo(-8,0);g.quadraticCurveTo(-2,-v*1.6,8,0);g.quadraticCurveTo(0,v*1.4,-8,0);g.fill()
   line([-6,0,4,0],.6,'#ffdfa2',.6);g.restore()
  }
 }
 function dust(x,y,w,h,col,total=44){
  for(let i=0;i<total;i++){
   let u=cycle(i,244+i%4*32),p=rand(111*i+7)
   oval(x+p*w+sin(t*.02+i)*21,y+u*h,.7+p*1.6,.7+p*1.6,col,win(u,0,.2,.8,1)*(.41+.32*sin(.073*t+i)))
  }
 }
 function rain(streaks,puddles){
  g.beginPath()
  for(let i=1;i<=streaks;i++){
   let y=cycle(i,31+i%11)*670,x=(rand(i*63)*1460+1460-y*.19)%1460-80
   g.moveTo(x,y);g.lineTo(x-3,y+12+i%9)
  }
  g.lineWidth=1.2;g.strokeStyle='#bfe4ff41';g.stroke()
  for(let i=0;i<puddles;i++){
   let u=cycle(i+1,28+i%12),x=rand(i+71)*1280,y=504+rand(91+i)*151
   oval(x,y,2+21*u,1+4*u,'#addfff',.57*(1-u),1.3)
  }
 }
 function storm(){
  let u=(t+390)%507
  let power=.73*win(u,0,8,9,20)+.45*win(u,24,31,32,55)
  if(power>0)glow(779,97,795,444,'#b7cdfe',power*.52)
 }
 function paper(origin,top,drift,total,speed){
  for(let i=1;i<=total;i++){
   let u=cycle(i,speed+(i%4)*28),a=t*.037+i*15,k=.51+.5*rand(i+64)
   let x=origin+(60*rand(18*i)-30)+(u*drift+56*sin(a*.62))*k,y=top+u*(640-top)+25*sin(a*.79)
   g.save();g.translate(x,y);g.rotate(.63*sin(a*.78)+.2)
   g.scale(k,k*(.17+.84*abs(cos(a))));g.globalAlpha=.82*win(u,0,.045,.9,1)
   let h=8*sin(a)
   g.fillStyle=grad(g.createLinearGradient(-27,0,27,0),['#998068','#f2debd','#cfb99b'])
   g.beginPath();g.moveTo(-23,-15);g.quadraticCurveTo(3,-15+h,24,-16-h);g.lineTo(23,14-h);g.quadraticCurveTo(0,14+h,-23,15);g.fill()
   for(let j=0;j<5;j++){g.beginPath();g.moveTo(-16,-9+j*4);g.quadraticCurveTo(4,-9+j*4+h*.65,16,-9+j*4-h*.51);g.lineWidth=1;g.strokeStyle='#614d3f81';g.stroke()}
   g.restore()
  }
 }
 function projector(x,y,to,size,k){
  g.save();g.globalAlpha=k*(.84+.11*sin(t*1.9)+.05*cos(t*.35))
  g.fillStyle=grad(g.createLinearGradient(x,y,to,y),['#ffedb3','#f2e8d600'])
  g.beginPath();g.moveTo(x,y-6);g.lineTo(to,y-size);g.lineTo(to,y+size);g.lineTo(x,y+6);g.fill();g.restore()
  glow(x,y,45,43,'#fff3bd',.38)
 }
 if(!reduce28)suceso42(n,t)
 switch(n){
  case 0:storm();lamp(63,409);lamp(209,367);lamp(271,419)
    for(let j=0;j<11;j++){let u=cycle(j,286+j*4);glow(u*1470-95,446+rand(j)*86,167,22,'#e5af70',.16*sin(pi*u))}break
  case 1:
    for(let [x,y] of [[846,58],[726,207],[604,254],[955,301]]){let a=(.5+.5*sin(.071*t+x))**4;glow(x,y,18,18,'#ea3f2f',a);oval(x,y,2.6,2.6,'#ff8370',a)}
    lamp(176,266,78);lamp(123,346,45);dust(31,300,245,251,'#ffd99d',19);break
  case 2:water(536,1268,398,480,'#ffdac2');leaves(['#bd7846','#8d5131','#daa14f'],23,-20,1);birds(157);break
  case 3:projector(256,260,1033,248,.22);lamp(758,237);dust(245,99,530,353,'#ffe3ae');water(1138,1194,325,399,'#ffdd9b',.58,14);break
  case 4:leaves(['#5e8d38','#acc038','#eac959','#eee4b8'],42,-44,-1);for(let i=1;i<11;i++)glow(60+rand(i)*1150,575+rand(i+31)*78,98,19,'#ffefb5',.24+.14*sin(.033*t+i));break
  case 5:for(let x of [267,650]){lamp(x,181,114,.75);glow(x,579,31,109,'#ffd287',.16+.12*sin(.081*t+x))}
    dust(378,124,465,353,'#ecd594');break
  case 6:{
   lamp(130,156,67);birds(182,23)
   water(286,1260,414,478,'#b5e4ff',1.62,86)
   for(let j=0;j<3;j++){
    let u=(t+j*72)%216/216,dx=[267,984,531][j]
    for(let i=0;i<74;i++){
     let a=rand(i+20),x=dx+((rand(i+2)-.5)*285+u*68)*u*2,y=471-u*715*a+u*u*872
     if(y>477)continue
     oval(x,y,1.8+3*a,2+5*a,'#e3f3ff',.77*(1-u)*win(u,0,.08,.6,.8))
    }
    glow(dx,456-90*sin(pi*u),142,26+48*sin(pi*u),'#e7f6ff',.4*sin(pi*u))
   }
   break}
  case 7:dust(45,77,521,365,'#ffefc7',65);dust(419,274,585,145,'#eee6dc',17);lamp(1251,306);break
  case 8:
   water(50,1248,491,715,'#8ac4ff',1.28,73)
   for(let x of [116,480,748,1127])water(x-36,x+47,505,710,x===116?'#ffbb66':'#9ccaff',1.56,21)
   for(let j=0;j<6;j++){let u=cycle(j,102+j*6);oval(100+rand(j+97)*1110,523+rand(j+16)*136,3+120*u,1+24*u,'#a7d9ff',.66*(1-u),1.7)}break
  case 9:leaves(['#b295dc','#865eae','#dac3ff','#d2a9ea'],56,34,1,.97);lamp(463,329);lamp(897,322);break
  case 10:water(723,1269,405,551,'#ffc88f',1.2);water(3,510,470,542,'#aaccee');birds(156,11);lamp(133,280,60);break
  case 11:water(639,1238,393,450,'#fff4d9',1.59,56);leaves(['#789431','#687926','#ecd325'],18,0,-1);break
  case 12:rain(116,27);for(let x of [353,1014,461,901])lamp(x,x===353||x===1014?201:315,73);break
  case 13:paper(991,55,-854,6,237);lamp(344,190);lamp(815,121);dust(401,126,540,335,'#f3cc82',27);break
  case 14:for(let x of [311,335,364,672,693,716])lamp(x,x<400?148:320,46);dust(0,110,187,450,'#fff3ce');break
  case 15:film11(t);break
  case 16:rain(236,31);storm();lamp(67,377,70);break
  case 17:paper(924,335,-647,5,159);dust(129,67,419,373,'#fff5de');lamp(915,81,118);break
  case 18:water(1,1275,362,632,'#e397b8',1.41,89);water(1021,1168,375,617,'#ffc482',1.47,39);birds(156,32);break
  case 19:paper(1012,76,-985,7,250);dust(817,49,449,456,'#aedcff',58);lamp(120,370);lamp(668,361);break
 }
 g.restore()
}
const timbre11=['trueno','campana','agua','rueda','hojas','reloj','mar','tiza','gota','hojas','bocina','agua','lluvia','papel','reloj','rueda','lluvia','prensa','agua','papel']
function sonidoEscena11(n,t){
 if(!sound||(!ac&&!captureSound))return
 if(n===15&&[414,855].includes(t%1170))silbato42()
 const kind=timbre11[n],interval={trueno:507,mar:108,agua:154,rueda:48,gota:76,prensa:62,lluvia:84,reloj:60,papel:97,tiza:200,hojas:164,bocina:565,campana:436}[kind]
 if((t-(kind==='trueno'?125:13))%interval)return
 const key='amb11'+kind,duration={mar:2.25,agua:2.65,trueno:2.6,rueda:.81,prensa:.85,lluvia:1.57,reloj:.15,bocina:1.7,gota:.45,campana:1.8}[kind]||1.14
 if(!pcmCache.has(key)){
  let a=new Float32Array(Math.round(duration*hz)),seed=771,low=0,mid=0,sub=0
  for(let i=0;i<a.length;i++){
   let v=(seed=seed*16807%2147483647)/1073741824-1,p=i/hz,u=p/duration,s=sin(pi*u),m=0
   low+=.05*(v-low);mid+=.38*(v-mid);sub+=.014*(v-sub)
   if(kind==='rueda'||kind==='prensa'||kind==='reloj'){
    let period=kind==='rueda'?.1:kind==='prensa'?.42:.18,q=p%period
    m=exp(-q*54)*(mid+.29*sin(tau*p*(kind==='reloj'?1273:142)))
    if(kind==='prensa')m+=.71*low*s+.36*sin(tau*71*p)*exp(-q*31)
    if(kind==='rueda')m*=.47
    m*=1-r(u,.89,1)
   }else if(kind==='gota')m=.42*sin(tau*(612*p+970*p*p))*exp(-14*p)
   else if(kind==='bocina'||kind==='campana'){
    const f=kind==='bocina'?126:398
    m=(.36*sin(tau*p*f)+.17*sin(tau*p*f*1.498)+.11*sin(tau*p*f*2.016))*(kind==='campana'?exp(-3*p):s*s)
   }else if(kind==='trueno')m=7*sub*s*exp(-1.6*u)+1.2*low*s
   else if(kind==='mar')m=(2.9*low+.4*mid)*s
   else if(kind==='lluvia')m=(.16*v+1.1*low+.24*mid)*win(u,0,.17,.82,1)
   else if(kind==='agua')m=(1.4*low+.31*mid)*s*(.64+.28*cos(11*p))
   else if(kind==='papel')m=mid*(.54+.41*cos(51*p))*s*s
   else if(kind==='tiza')m=(.3*mid+.12*sin(tau*(974*p+143*p*p)))*s*s*(.5+.46*sin(33*p))
   else m=(.51*mid+low)*s*(.7+.25*cos(38*p))
   a[i]=Math.tanh(m)*Math.min(1,i/34,(a.length-i)/88)
  }
  pcmCache.set(key,a)
 }
 emit(pcmCache.get(key),screenName==='galeria'?.14:intro?.118:.082,key)
}

// Eventos ocasionales del fondo. Las posiciones solo dependen del reloj del escenario.
function suceso42(n,t){
 const fase=(t+79*n)%733
 if(n===15)return
 if(n===1||n===0||n===16){
  const p=(t+43*n)%507,k=win(p,88,99,107,131)
  if(n===1){
   const x=1350-1450*fase/733,y=92+fase*.149
   line([x,y,x+94,y-7],1,'#ffeedb',.23)
   glow(x,y,14,9,'#ffb676',.77);oval(x,y,2,2,'#fff2d7')
  }else if(k){
   g.save();g.globalAlpha*=.47*k
   const x=n===16?896:723
   const trazo=[x-45,-5,x+4,65,x-22,81,x+48,132,x+18,142,x+70,206]
   line(trazo,6,'#99bff7',.33);line(trazo,1.8,'#e6f6ff')
   line([x+48,132,x+78,127,x+106,155],1,'#bfdaff')
   g.restore()
  }
 }else if([2,6,10,11,18].includes(n)){
  // Barca distante con dos planos de estela.
  const u=fase/733,x=(n===2||n===11?635:235)+u*(n===2||n===11?730:1140)
  const y=([0,0,417,0,0,0,432,0,0,0,452,419,0,0,0,0,0,0,399][n])+1.7*sin(t*.048)
  g.save();g.translate(x,y);g.globalAlpha*=win(u,0,.09,.92,1)*.8
  for(let i=0;i<3;i++)line([-18,1,-42-i*12,2+i*2+sin(t*.04+i),-89-i*11,5+2*i],1.5,'#ffecbb',.47-i*.1)
  g.rotate(.038*sin(t*.042))
  forma28([-25,-6,25,-7,15,0,-17,0],'#21202a')
  line([0,-5,0,-48],1.3,'#201f27')
  forma28([-1,-45,-17,-11,-1,-10],'#f3daba')
  forma28([2,-40,3,-10,19,-11],'#af846b')
  g.restore()
 }else if(n===8||n===12){
  const u=(t%187)/187,x=n===8?749:1014
  const y=495+186*u
  for(let j=-1;j<2;j++)oval(x+7*j,y,35+107*u,5+14*u,'#badcff',.46*win(u,0,.12,.24,1),1.3)
 }else if([7,13,17,19].includes(n)){
  const u=(t%436)/436
  if(u>.68)return
  const c=n===7?'#ede6cf':'#edc681',x=n===17?924:345
  for(let i=0;i<12;i++){
   const a=rand(i+n),p=clamp((u-.009*i)*2),s=sin(pi*p)
   if(s<.001)continue
   const X=x+(n===17?-1:1)*p*(121+253*a),Y=(n===17?367:242)-123*s*a+285*p*p
   g.save();g.translate(X,Y);g.rotate(i*.78+p*4.5)
   g.globalAlpha*=.52*s
   textAt('LETRAMUERTA·'[i],0,0,14+9*a,c,'center',true)
   g.restore()
  }
 }else{
  // Luz oblicua entre ramas, vitrinas y marcos.
  const u=(fase%733)/733,x=-145+u*1570
  const c=n===9?'#d8c1fd':'#ffdd9d'
  glow(x,321,118,322,c,.15*sin(pi*u))
  for(let i=0;i<4;i++){
   const a=x+i*20,y=138+62*sin(t*.023+i)
   line([a,y,a-112,540],i===2?19:4,c,.054*sin(pi*u))
  }
 }
}

function silbato42(){
 const key='silbato42'
 if(!pcmCache.has(key)){
  const out=new Float32Array(Math.round(hz*1.45))
  let fase=0
  for(let i=0;i<out.length;i++){
   const t=i/hz
   fase+=tau*(326-23*S(t,.28,.89)+1.9*sin(33*t))/hz
   out[i]=(.45*sin(fase)+.21*sin(1.49*fase)+.11*sin(2.007*fase))*win(t,0,.135,.56,1.42)
  }
  pcmCache.set(key,out)
 }
 emit(pcmCache.get(key),screenName==='galeria'?.112:.049,key)
}
