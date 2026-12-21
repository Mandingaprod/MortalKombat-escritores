// Los apoyos siguen el desplazamiento efectivo tras resolver las colisiones.
// Datos visuales independientes del estado del jugador y de sus grabaciones.
const huellas23=new WeakMap()
function avance23(a,antes){
 const prev=huellas23.get(a)
 let p={dist:0,freno:0,caida:0,signo:a.d,vy:a.vy,peso42:prev?.peso42??1}
 if(a.land&&!prev?.caida)p.peso42=.7+.53*S(-(prev?.vy||0),5,16)
 if(a.land&&!a.down&&!a.stun&&(!prev||!prev.caida))p.caida=perfiles[a.who][6]+4
 else if(prev?.caida&&!a.y)p.caida=prev.caida-1
 if(a.move&&!a.y&&!a.guard&&!a.attack&&!a.launch&&!a.land&&!a.down&&!a.stun&&!a.bind){
  const dx=a.d*(a.x-antes)
  p.dist=(prev?.signo===a.d?prev.dist*(1-S(prev.freno,0,6)):0)+dx
  if(abs(dx)<.01&&prev?.dist&&prev.signo===a.d){p.dist=prev.dist;p.freno=Math.min(6,(prev.freno||0)+1)}
 }else if(prev?.dist&&!a.y&&!a.attack&&!a.launch&&!a.land&&!a.stun&&!a.guard&&prev.freno<6){
  p.dist=prev.dist;p.freno=prev.freno+1
 }
 if(p.dist&&!p.freno&&a.move&&screenName==='duelo'&&actors.includes(a)){
  const paso=anatomia26[a.who][11]
  if(Math.floor((p.dist+paso)/(paso*2))!==Math.floor(((prev?.dist||0)+paso)/(paso*2)))paso26(a)
 }
 huellas23.set(a,p)
}
// El primer apoyo dura medio paso. A partir de ahí cada pie alterna 64 px
// de apoyo y 64 de vuelo. Invertir la marcha recorre el mismo arco al revés.
function suela23(dist,frente){
 const d=abs(dist),signo=dist<0?-1:1,guia=frente===(signo>0)
 if(d<32)return guia?[signo*(64*ease(d/32)-d),sin(pi*d/32)**2*.63]:[-dist,0]
 const q=(d-32+(guia?0:64))%128,b=r(q,64,128)
 return [signo*(32-q+128*ease(b)),sin(pi*b)**2]
}
// Cadera, rodilla, tobillo y contornos de cada sección en la plancha de guardia.
// Las secciones se solapan por dentro del pantalón para ocultar las articulaciones.
const modelo23=[
 {id:'s8_guardia',k:.822,cx:168,base:491,torso:[0,0,338,0,338,205,236,225,209,259,179,285,152,285,99,260,0,222],
  cola:[0,210,125,223,66,361,48,361,0,351],fondo:[105,237,212,236,286,349,231,357,189,363,132,367,99,366,47,352],
  piernas:[
   [[138,253],[81,352],[29,464],[0,204,147,211,175,263,134,316,100,370,80,382,35,355,0,349],[48,316,104,334,106,361,47,470,0,465,0,383],[0,451,55,458,47,497,0,497]],
   [[194,251],[251,347],[264,463],[155,212,256,210,282,326,281,348,276,358,263,367,237,366,161,277],[216,327,275,330,301,458,239,470],[239,458,298,454,338,470,338,497,234,497]]]},
 {id:'A1',k:386/318,cx:96,base:322,torso:[0,0,193,0,193,161,137,177,105,190,83,190,39,176,0,166],
  piernas:[
   [[66,179],[43,238],[18,295],[30,156,86,156,98,187,55,242,45,249,31,249,22,243,16,230],[22,222,60,231,27,298,0,292],[0,289,31,291,31,327,0,327]],
   [[115,179],[143,232],[153,294],[90,159,135,161,159,211,164,228,162,237,155,242,143,245,125,234,88,188],[118,224,159,215,174,248,167,294,143,294],[138,286,192,285,193,327,139,327]]]}
]
function postura23(a,p=huellas23.get(a)){
 const j=a.who,dist=p?.dist??a.walk,activo=1-S(p?.freno||0,0,6)
 const carga=a.launch?[0,.49,1,.51][a.launch]:0
 const cae=p?.caida??(a.land?Math.round(8*a.land/4):0)
 const aterriza=cae?win(cae,0,4,5,perfiles[j][6]+5):0
 const vuelo=r(a.y,0,j?163:152),sube=a.vy>0
 const salto=vuelo*(sube?1:.9),flex=carga+aterriza
 const va=!!dist&&!a.y&&!a.launch&&!a.land&&!cae
 const inicio=va?S(abs(dist),0,16):0
 let pies=[false,true].map(frente=>{
  let [x,h]=va?suela23(dist,frente):[0,0]
  return {x:x*activo+salto*(frente?-20:47),h:h*activo*(j?24:18)+salto*(frente?(j?69:60):38),giro:h*activo*(frente?-.11:.14)+salto*(frente?.22:.35)}
 })
 const paso=va?sin(pi*(abs(dist)-32)/64)**2*activo:0
 return {pies,dy:flex*(j?32:29)+(va?inicio*(activo*7-paso*6):0)-salto*5+1.25*inicio*activo*sin(pi*dist/32-.65),
  dx:flex*5+(va?inicio*activo*(dist>0?6:-4):0)+salto*(a.air||0),
  ang:.096*flex+(va?inicio*activo*((dist>0?.039:-.026)+.02*sin(pi*dist/64-.67)):0)+salto*(sube?.062:.016)}
}
function pasos23(a){
 if(a.who>1||a.previo23||a.sway9!==undefined||a.attack||a.bind||a.split||a.stun||a.down||a.ret12||a.cage||a.guard||a.guardHit||a.heat||clinch||a.low||a.flex22)return false
 const p=huellas23.get(a)
 if((!a.move||p?.freno===6)&&!a.y&&!a.launch&&!a.land&&!p?.caida&&!(p?.freno&&p.freno<6))return false
 const j=a.who,m=modelo23[j],{k,cx,base,id}=m
 const [sx,sy,w,h]=(j?atlas9.A1:atlas8.guardia).cells[0]
 const {pies,dy,dx,ang:angulo}=postura23(a)
 const ang=angulo+(a.previo30?0:.018*sin((p?.dist||0)*pi/64)+(a.y?.018*sin(pi*clamp(a.y/177)):0))
 if(!a.sinSombra12)glow(a.x,643,178-.24*a.y,20,'#03040a',.81-.003*a.y)
 g.save();g.translate(a.x,a.y?641-a.y:641);g.scale(k*a.d,k);g.translate(-cx,-base)
 function pieza(pts,[u,v],[x,y],giro=0,escala=1){
  g.save();g.translate(x,y);g.rotate(giro);g.scale(1,escala);g.translate(-u,-v)
  g.beginPath();for(let i=0;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1])
  g.closePath();g.clip();g.drawImage(images[id],sx,sy,w,h,0,0,w,h);g.restore()
 }
 function hueso(pts,A,B,P,Q){
  const u=B[0]-A[0],v=B[1]-A[1],x=Q[0]-P[0],y=Q[1]-P[1]
  g.save();g.translate(...P);g.rotate(-Math.atan2(x,y));g.scale(1,Math.hypot(x,y)/Math.hypot(u,v));g.rotate(Math.atan2(u,v))
  pieza(pts,A,[0,0]);g.restore()
 }
 const cintura=[cx,j?168:233],centro=[cx+dx/k,cintura[1]+dy/k]
 if(!j){
  g.save();g.translate(dx/k,dy/k);g.beginPath()
  for(let i=0;i<m.fondo.length;i+=2)g.lineTo(m.fondo[i],m.fondo[i+1])
  g.fillStyle=grad(g.createLinearGradient(110,0,258,0),['#141116','#0b090c','#19171b','#110e13','#0c090b']);g.fill();g.restore()
 }
 for(let i of [1,0]){
  const [C,R,T,muslo,pant,zapato]=m.piernas[i],pie=pies[i]
  const c=[C[0]+dx/k,C[1]+dy/k],t=[T[0]+pie.x/k,T[1]-pie.h/k]
  const flex=(dy+pie.h)/k
  const rodilla=[R[0]+.52*(dx+pie.x)/k+(i?.48:-.21)*flex,R[1]+.49*(dy-pie.h)/k]
  if(a.y<5)glow(t[0]+(i?9:0),base,51/k,10/k,'#040409',.92*(1-clamp(pie.h/18)))
  pieza(zapato,T,t,pie.giro);hueso(pant,R,T,rodilla,t);hueso(muslo,C,R,c,rodilla)
 }
 if(!j)pieza(m.cola,cintura,centro,ang*.42-.035*sin((p?.dist??a.walk)*.05)*(1-S(p?.freno||0,0,6)))
 // El guante adelantado acompaña el cambio de peso desde el codo.
 const brazo=j?[127,96,132,55,192,55,192,110,153,126,140,122]:[261,132,263,65,337,64,337,172,275,172,262,154]
 const pivote=j?[143,111]:[277,146]
 const pulso=(a.y?.16:.094)*sin((a.y?1.36-.061*a.vy:(p?.dist??a.walk)*pi/64))*(1-S(p?.freno||0,0,6))
 g.save();g.translate(...centro);g.rotate(ang);g.translate(-cintura[0],-cintura[1])
 const tronco=m.torso.slice()
 if(j)tronco.splice(2,2,130,0,130,98,147,114,193,115)
 else tronco.splice(2,2,256,0,256,122,282,159,338,159)
 pieza(tronco,[0,0],[0,0]);pieza(brazo,pivote,pivote,-pulso-.3*ang)
 g.restore()
 g.restore()
 if(p1===p2)textAt(a.side?(mode===1?'J2':mode===3?'PRÁCTICA':'CPU'):'J1',a.x,Math.max(142,210-a.y),18,a.side?blue:gold)
 return true
}
