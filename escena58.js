// Dirección de luz y color de relleno por escenario. El foco de luces23
// se conserva para que el rebote siga las lámparas del fondo.
const colores58=[
 ['#464768','#ffbe85'],['#523954','#f99557'],['#583e42','#ffd493'],
 ['#204557','#ffc472'],['#244737','#ffeba8'],['#542637','#ffbf67'],
 ['#274763','#ffd7bc'],['#534334','#ffdfa4'],['#152e58','#9fd2ff'],
 ['#432c39','#ffbb76'],['#522c36','#ffb762'],['#514034','#ffdd91'],
 ['#103a42','#ffca79'],['#482633','#ffc065'],['#352033','#ffbc73'],
 ['#202035','#ffac5b'],['#162747','#afcbff'],['#243244','#ccf0ff'],
 ['#583244','#ffb593'],['#152b52','#c0e5ff']
]
const neutral58={z:1,dx:0,pie:627}
let mira58=null
// El seguimiento es local, medido en pasos de juego. Nunca mueve las cajas
// de impacto. El límite horizontal conserva los dos extremos en los saltos.
function camara58(){
 const [a,b]=actors,h=Math.max(a.y,b.y),d=abs(b.x-a.x),centro=(a.x+b.x)/2
 const cerca=1-S(d,168,843),aire=S(h,4,152)
 const compacto=mode===3||caos55
 const maximo=compacto ? .072 : .132
 const objetivo=reduce28?0:maximo*cerca
 const anterior=mira58&&mira58.a===a&&mira58.n===place&&mira58.tick<=tick?mira58:null
 const k=anterior?1-exp((anterior.tick-tick)/10):1
 const zoom=anterior?anterior.zoom+(objetivo-anterior.zoom)*k:objetivo
 const punto=anterior?anterior.punto+(centro-anterior.punto)*k:centro
 mira58={a,n:place,tick,zoom,punto}
 const borde=Math.min(a.x,b.x,W-a.x,W-b.x)
 const z=1+zoom*(.42+.58*S(borde,126,333))*(1-aire)
 const pan=Math.max(-1,Math.min(1,(640-punto)/245))*640*(z-1)
 const dx=Math.max((640-Math.min(a.x,b.x))*z-520,
  Math.min(pan,520-(Math.max(a.x,b.x)-640)*z))
 return {z,dx,pie:compacto?633:612+(reduce28?0:15*aire)}
}
function ambiente58(n,t,p){
 const [sombra,luz]=colores58[n],x=luces23[n][0]+p.dx*.5
 const brillo=n===12||n===8||n===16
 rect(0,0,W,H,grad(g.createLinearGradient(0,190,0,650),[sombra+'12',sombra+'29',sombra+'04']))
 if(brillo){
  // Huellas de las lámparas sobre los pisos húmedos.
  for(const u of n===12?[175,402,876,1088]:[x]){
   const px=640+(u-640)*(1+(p.z-1)*.54)+p.dx*.40
   glow(px,611,47,139,luz,.16)
   for(let j=0;j<12;j++){
    let w=rand(j+u)*27+3
    const y=573+rand(j+91+u)*104
    line([px-w,y,px+w,y],1.5,luz,.08+.06*sin(.055*t+j))
   }
  }
 }
 // Luz suave para recortar las siluetas de los fondos oscuros.
 if(![2,4,11,18].includes(n))glow(x,303,370,245,luz,.075)
}
const capas58=[]
function prepararFigura58(a,n,t){
 const principal=g
 const cv=capas58[a.side]??=createCanvas(W,H)
 const [frio,calido]=colores58[n],foco=luces23[n][0]
 const fuente=n===12?(a.x<640?167:1113):foco
 const lado=Math.tanh((fuente-a.x)/175)
 const x=a.x,y=641-a.y
 try{
  g=cv.getContext('2d')
  g.clearRect(0,0,W,H)
  receptor47(a)
  g.save();g.globalCompositeOperation='source-atop'
  const matiz=grad(g.createLinearGradient(x-150*lado,y-108,x+164*lado,y-360),[frio+'44',frio+'10',calido+'27'])
  rect(0,0,W,H,matiz)
  glow(x+151*lado,y-320,152,255,calido,.12)
  if(n===12||n===8||n===16)glow(x-155*lado,y-142,192,350,'#55cfdf',.15)
  for(const b of actors)if(b.attack==='power'&&!b.stun){
   const fuerza=win(b.age,2,14,18,36)
   if(fuerza)glow(b.x+128*b.d,389,350,281,tintas26[b.who],.4*fuerza)
  }
  const flash=tormenta23(n,t)
  if(flash)glow(637,123,890,520,'#cbe3ff',.37*flash)
  for(const s of sparks)if(s.m&&s.t<9){
   const fuerza=s.type==='heavy'?.46:s.type==='guard'?.22:.31
   glow(s.x,s.y,162,174,s.type==='guard'?'#b1e7ff':'#ffbd72',fuerza*(1-s.t/9)**2)
  }
  g.restore()
 }finally{g=principal}
 return cv
}
let silueta58,espejo58
function suelo58(a,n,t,cv){
 const [x,,,,material,reflectancia]=luces23[n],agua=material==='agua'
 const altura=S(a.y,0,182),pie=641,distancia=(a.x-x)/720
 const mask=(silueta58??=createCanvas(512,144)).getContext('2d')
 mask.clearRect(0,0,512,144)
 mask.drawImage(cv,0,0,W,pie,0,0,512,144)
 mask.save();mask.globalCompositeOperation='source-in'
 mask.fillStyle=grad(mask.createLinearGradient(0,0,0,144),['#0708185a','#0904159e','#05020aff'])
 mask.fillRect(0,0,512,144);mask.restore()
 // Proyección hacia el primer plano, en dirección opuesta al foco.
 g.save();g.translate(0,pie);g.transform(1,0,-.54*distancia,-.205,0,0)
 g.globalAlpha=(agua?.39:.62)*(1-.46*altura)
 g.drawImage(silueta58,0,-pie,W,pie);g.restore()
 glow(a.x,pie+1,142+altura*30,10+altura*9,'#070611',.59-.39*altura)
 if(!reflectancia)return
 const brillo=agua?Math.min(.63,1.9*reflectancia):reflectancia*1.22
 g.save();g.translate(0,pie);g.scale(1,-.53)
 // Reducir el recorte una sola vez. Las ondas leen sólo la franja visible.
 const espejo=(espejo58??=createCanvas(800,120)).getContext('2d')
 espejo.clearRect(0,0,800,120)
 espejo.drawImage(cv,0,pie-192,W,192,0,0,800,120)
 const paso=agua?8:24
 for(let h=0;h<192;h+=paso){
  g.globalAlpha=brillo*(1-S(h,0,180))
  const fase=reduce28?0:t*.067+a.side*2.1
  const u=agua?(1+h*.046)*(sin(fase+h*.19)*.61+sin(fase*.71+h*2)*.45):0
  g.drawImage(espejo58,0,(192-h-paso)*.625,800,paso*.625,u,h,W,paso+.35)
 }
 g.restore()
}
function elenco23(n,t){
 const lista=[...actors].sort((a,b)=>+!!a.attack-+!!b.attack)
 if(typeof createCanvas!=='function'||typeof g.canvas?.width!=='number'){
  for(const a of lista)drawActor(a)
  return
 }
 for(const a of lista)suelo58(a,n,t,prepararFigura58(a,n,t))
 // Sólo los cristales intactos reciben la imagen lateral.
 if(pasajes57[n][1]==='vidrio')for(const j of [0,1]){
  if(roturas54[j]!==null)continue
  for(const a of lista){
   const distancia=j?W-a.x:a.x
   if(distancia>=509)continue
   g.save();g.translate(j?W:0,0);g.scale(j?-1:1,1)
   g.beginPath();g.rect(0,343,171,181);g.clip()
   g.globalAlpha=.17*win(distancia,124,191,285,509)
   g.translate(115-(distancia-220)*.33,532)
   g.scale(j?.53:-.53,.53)
   g.drawImage(capas58[a.side],-a.x,-641)
   g.restore()
  }
 }
 for(const a of lista)g.drawImage(capas58[a.side],0,0)
}

// Recortes de la lámina transparente. Últimas dos columnas en unidades de juego.
const objetos58={
 vidrio:[94,0,229,413,207,389],cerco:[419,94,415,247,244,141],
 baranda:[843,93,409,229,236,132],maceta:[41,420,344,404,192,228],
 cajon:[421,449,401,342,174,145],pizarra:[886,418,319,405,192,254],
 cartel:[58,831,300,414,195,281],estante:[466,829,309,417,229,329],
 mesa:[855,834,389,409,219,191]
}
function cristal58(x,y,w,h,t,j){
 g.save()
 g.beginPath()
 g.moveTo(x+14,y+h*.77);g.lineTo(x+14,y+h*.28)
 g.bezierCurveTo(x+14,y+6,x+w-14,y+6,x+w-14,y+h*.28)
 g.lineTo(x+w-14,y+h*.77);g.closePath();g.clip()
 rect(x,y,w,h,grad(g.createLinearGradient(x,y,x+w,y+h),['#cceaff53','#5896ad44','#17314568','#88becc34']))
 // Reflejo tenue del lado opuesto de la arcada.
 if(ground){
  g.save();g.globalAlpha=.22;g.translate(x+w,y);g.scale(-1,1)
  g.drawImage(ground,j?270:690,138,344,470,0,0,w,h)
  g.restore()
 }
 glow(x+w*.7,y+h*.34,39,103,'#ffdda6',.25)
 const destello=x+w*(.75+sin(t*.017)*.15)
 line([destello,y,destello-w*.7,y+h],14,'#d6f3fc',.086)
 line([destello+17,y,destello+17-w*.7,y+h],3,'#d6f3fc',.11)
 g.restore()
}
function restos58(tipo,x,y,t,dibujo){
 const [sx,sy,an,al,w,h]=dibujo
 const nx=tipo==='estante'?6:4,ny=tipo==='vidrio'?6:4
 const u=w/nx,v=h/ny
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
  const seed=i+j*nx,q=rand(seed+47),k=rand(seed+89)
  const edad=Math.min(80,Math.max(0,t-3*q)),piso=618+8*k
  const avance=(1-(1-edad/80)**3)*(k*197-39)
  const base=y+(j+.5)*v
  const caida=base-(1+q*7)*edad+.41*edad*edad
  const rebote=Math.min(34,Math.max(0,caida-piso)*.39)*(1-S(edad,21,53))
  const giro=(q-.5)*6*S(edad,0,26)
  g.save();g.translate(x+(i+.5)*u+avance,Math.min(caida,piso)-rebote)
  g.rotate(giro)
  const escala=1-S(edad,7,36)*(.64+.19*k)
  g.scale(escala,escala)
  g.drawImage(images.utileria58,sx+an*i/nx,sy+al*j/ny,an/nx,al/ny,-u/2,-v/2,u,v)
  g.restore()
 }
 if(t<55&&(tipo==='estante'||tipo==='mesa'||tipo==='cartel'||tipo==='pizarra')){
  for(let j=0;j<12;j++){
   const yy=y+h*.33-t*rand(j+45)*7+.23*t*t
   if(yy>629)continue
   g.save();g.translate(x+w*.5+t*(rand(j+7)*7-1),yy)
   g.rotate(j+t*.15);rect(-7,-9,16,18,'#ead6ac',1-S(t,21,53));g.restore()
  }
 }
}
function utileria54(plano){
 plano??=neutral58
 publicoLateral57()
 if(!images.utileria58)return
 const tipo=pasajes57[place][1],dibujo=objetos58[tipo]
 const [sx,sy,an,al,w,h]=dibujo
 for(let j=0;j<2;j++){
  const t=roturas54[j]===null?-1:reduce28?98:tick-roturas54[j]
  const d=j?-1:1
  // Laterales a media distancia, algo más atrás que la línea de combate.
  g.save();g.translate(j?W:0,0);g.scale(d,1)
  const x=-12+(plano.z-1)*108-plano.dx*d*.16+(j?-8:0),y=619-h
  glow(x+w*.5,618,w*.76,19,'#0b0814',.85)
  if(t>=0){
   restos58(tipo,x,y,t,dibujo)
   g.save();g.globalAlpha=1-.68*S(t,17,60)
   cascotes57(tipo,106,y+h*.48,1,t,tipo==='vidrio'?26:10)
   g.restore()
  }else{
   if(tipo==='vidrio')cristal58(x,y,w,h,escenaTick,j)
   g.save();g.globalAlpha=luces23[place][5]*.69;g.translate(0,619);g.scale(1,-.26)
   g.drawImage(images.utileria58,sx,sy,an,al,x,-h,w,h);g.restore()
   g.globalAlpha=.94
   g.drawImage(images.utileria58,sx,sy,an,al,x,y,w,h)
   if(tipo==='mesa')glow(x+149,y+46,26,35,'#ffbe73',.12)
  }
  g.restore()
 }
}
