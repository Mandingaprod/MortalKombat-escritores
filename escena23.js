// Foco dominante (x,y), punto del piso, color de rebote, material y reflectancia.
const luces23=[
 [945,304,590,'#ffc278','tierra',0],[143,244,480,'#ffad61','teja',.05],
 [785,121,608,'#ffcf92','hoja',0],[1152,240,517,'#ffbe74','madera',.22],
 [232,63,721,'#ffed99','hoja',.03],[648,179,510,'#ffbf62','madera',.20],
 [192,215,585,'#e7cbea','agua',.15],[65,130,827,'#ffdb9c','tiza',.07],
 [746,139,498,'#93c4ff','agua',.4],[206,68,553,'#f9caff','flor',.04],
 [1021,236,806,'#ffba82','madera',.09],[854,92,451,'#ffdf79','hoja',0],
 [1015,198,738,'#b2efef','agua',.29],[347,188,661,'#ffb75e','papel',.16],
 [100,152,736,'#ffdb9d','madera',.21],[109,45,596,'#ffbc77','madera',.14],
 [65,302,431,'#ffbb68','agua',.28],[112,44,865,'#d4eaff','papel',.07],
 [1105,114,778,'#ffadab','arena',0],[922,141,476,'#a5d6ff','papel',.2]
]
let ondas23=[]
function pulso23(x,peso){
 ondas23.push({inicio:tick,x,peso})
 if(ondas23.length>12)ondas23.shift()
}
function tormenta23(n,t){
 if(n!==16&&n!==0)return 0
 const q=(t+390)%507
 return .73*win(q,0,8,9,20)+.45*win(q,24,31,32,55)
}
function fondo23(n,t,bg,galeria=false){
 const [x,y,dest,color,material]=luces23[n]
 const centro=galeria?sin(.014*t)*.86:(actors[0].x+actors[1].x-1280)/920
 const pan=-centro*19,amplitud=galeria?.5+.5*sin(.021*t):1-r(abs(actors[0].x-actors[1].x),180,920)
 const zoom=1.028+.015*amplitud
 g.save();g.translate(640+pan,641);g.scale(zoom,zoom);g.translate(-640,-641)
 g.drawImage(bg,-7,-5,W+14,H+10);ambiente11(n,t,bg)
 const fase=.86+.1*sin(t*.032+n)+.04*cos(t*.079)
 const rayos=tormenta23(n,t)
 glow(x,y,189,165,color,.22*fase)
 if(n!==15){
  // El punto de fuga queda unido al ventanal o la lámpara.
  g.save();g.translate(x,y);g.transform(1,0,(dest-x)/(641-y),1,0,0)
  const alto=659-y
  const haz=grad(g.createLinearGradient(0,0,0,alto),[color+'00',color+'1d',color+'0b',color+'00'])
  for(let i=-1;i<=1;i++){
   let u=i*49+9*sin(t*.016+i),w=i?24:88
   g.beginPath();g.moveTo(u-w*.4,0);g.lineTo(u+w*.4,0)
   g.lineTo(3*u+w*1.9,alto);g.lineTo(3*u-w*1.9,alto);g.closePath()
   g.fillStyle=haz;g.globalAlpha=fase*(i?.34:.74);g.fill()
  }
  g.restore()
 }
 g.restore()
 // La luz rasante y las partículas próximas se desplazan más que el fondo.
 glow(dest+pan*1.7,615,356,78,color,.22*fase)
 if(rayos)glow(695,558,924,220,'#b4deff',.26*rayos)
 for(let i=0;i<19;i++){
  const a=rand(370+i),z=.7+rand(i+219)
  let u=((a+(.00056*t*z))%1),px=-68+u*1416+pan*2.6,py=595+66*rand(i+505)+12*sin(u*tau*3+i)
  const brillo=.25*(1+sin(i*3+t*.038))
  if(material==='agua')line([px,py,px+18*z,py],1.6,color,brillo*.76)
  else oval(px,py,1.6*z,1*z,color,brillo)
 }
 if(!galeria)for(const s of sparks)if(s.m&&s.t<10){
  const col=s.type==='guard'?'#aee5ff':'#ffad54',a=(1-s.t/10)**2*(s.type==='heavy'?1:.58)
  glow(s.x,s.y,332,263,col,.47*a);glow(s.x,622,193,41,col,.46*a)
 }
}
// Un solo pase de las figuras. La silueta y su reflejo se proyectan a
// partir de los mismos píxeles, sin volver a invocar las poses o los efectos.
let figuras23,sombra23
function elenco23(n,t){
 const lista=[...actors].sort((a,b)=>+!!a.attack-+!!b.attack)
 if(!g.canvas||typeof createCanvas!=='function'||typeof g.canvas.width!=='number'){
  for(let a of lista)drawActor(a)
  return
 }
 const [x,y,dest,color,material,reflejo]=luces23[n],principal=g
 figuras23??=createCanvas(W,H);sombra23??=createCanvas(640,144)
 try{
  g=figuras23.getContext('2d')
  g.clearRect(0,0,W,H)
  for(let a of lista)receptor47(a)
  g.save();g.globalCompositeOperation='source-atop'
  for(const a of lista)if(a.attack==='power'&&!a.stun){
   const luz=win(a.age,2,14,18,36)
   if(luz)glow(a.x+128*a.d,389,206,231,tintas26[a.who],.31*luz)
  }
  const flash=tormenta23(n,t)
  glow(x,y,761,544,color,.115+.025*sin(t*.04))
  if(flash)glow(637,123,890,520,'#cbe3ff',.37*flash)
  for(const s of sparks)if(s.m&&s.t<9){
   const fuerza=s.type==='heavy'?.46:s.type==='guard'?.22:.31
   glow(s.x,s.y,162,174,s.type==='guard'?'#b1e7ff':'#ffbd72',fuerza*(1-s.t/9)**2)
  }
  g.restore()
 }finally{g=principal}
 const mask=sombra23.getContext('2d')
 mask.clearRect(0,0,640,144);mask.drawImage(figuras23,0,0,W,641,0,0,640,144)
 mask.save();mask.globalCompositeOperation='source-in';mask.fillStyle='#02030c';mask.fillRect(0,0,640,144);mask.restore()
 g.save();g.translate(0,642);g.transform(1,0,(x-640)/1400,.175,0,0)
 g.globalAlpha=material==='agua'?.26:.43;g.drawImage(sombra23,0,-641,W,641);g.restore()
 if(reflejo){
  g.save();g.translate(0,642);g.scale(1,-.61)
  const agua=material==='agua'
  for(let h=0;h<132;h+=agua?6:132){
   g.globalAlpha=reflejo*(1-h/145)
   g.drawImage(figuras23,0,641-h-(agua?6:132),W,agua?6:132,agua?(1+h*.05)*sin(t*.09+h):0,h,W,agua?6:132)
  }
  g.restore()
 }
 g.drawImage(figuras23,0,0)
}
// Trayectorias independientes del azar del combate. El agua se expande,
// las hojas de papel voltean y el polvo de tiza queda en suspensión.
function reaccionSuelo23(n,x,t,peso,piso=641){
 if(t<0||t>=37)return
 const [,,,luz,m]=luces23[n],u=t/37,op=1-S(u,.46,1),radio=(1-exp(-t*.086))*peso
 const agua=m==='agua',libro=m==='papel',hoja=m==='hoja'||m==='flor'
 if(agua){
  for(let j=0;j<3;j++){
   const v=r(t,4*j,34+2*j),ancho=(10+191*Math.sqrt(v))*peso
   if(v>0)oval(x,piso,ancho,ancho*.117,luz,(1-v)**2*.82,2.6-1.8*v)
  }
 }else if(!libro&&!hoja){
  for(let i=0;i<6;i++){
   const d=(i%2?1:-1)*radio*(53+i*27)
   glow(x+d,piso-15-peso*t*(i%3+1)*.7,24+t*2,14+t*1.1,m==='tiza'?'#fffbef':luz,op*.16)
  }
 }
 const total=libro?10:hoja?21:agua?41:23
 for(let i=0;i<total;i++){
  const id=97*n+i+Math.floor(x),k=rand(id+168),z=rand(id+444),dir=i%2?1:-1
  const px=x+dir*(8+radio*(50+k*172)),p=clamp(t/((libro||hoja?26:15)+z*10))
  const h=4*p*(1-p)*(22+z*(libro?141:hoja?123:agua?84:51))*peso
  const py=piso-h-10*rand(id+34)
  const a=op*(agua||!libro&&!hoja?1-p**5:1)*clamp(peso*1.4)
  if(libro||hoja){
   g.save();g.translate(px,py);g.rotate(dir*(t*.13+z*4));g.scale(1,.12+.88*abs(cos(t*.12+i)))
   if(libro){
    const l=(8+k*8)*peso
    rect(-l,-l*.62,l*2,l*1.24,i%2?'#e6cca3':'#fff1cb',a*.94)
    for(let b=-1;b<2;b++)line([-l*.7,l*b*.25,l*(b?.38:.67),l*b*.25],.8,'#674929',a*.8)
   }else{
    const col=m==='flor'?['#eed1ff','#b38aef','#9865d4']:n===2?['#e7a454','#b85324','#fdca76']:['#a6b82f','#d2b846','#699849']
    oval(0,0,4+7*k,2.8+3*z,col[i%3],a)
    line([-5,0,4,0],.9,'#ffefae',a*.66)
   }
   g.restore()
  }else if(agua)line([px,py,px-dir*4*(1-p),py+9*(.5-p)],1.2+2*k,i%2?luz:'#e7fbff',a*.9)
  else oval(px,py,1+2*k,1+z,luz,a*.75)
 }
}
