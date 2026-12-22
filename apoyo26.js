// Medidas de cada guardia a escala de 250 unidades. Entrepierna, rodillas,
// tobillos, amplitud, período, inclinación, semipaso y elevación del pie.
const anatomia26=[
 [-1,142,-47,178,-73,43,177,55,2.4,107,-.019,32,17],
 [-6,149,-45,181,-62,39,177,46,4.1,79,.043,32,22],
 [-4,147,-31,177,-48,26,174,32,2.8,114,.028,28,14],
 [-3,195,-36,201,-54,30,201,33,2.4,94,.012,22,11],
 [2,149,-33,186,-60,36,180,36,3.6,89,.046,30,16],
 [-1,159,-36,183,-60,36,181,39,4.1,81,.068,29,16],
 [-1,154,-38,182,-63,45,179,44,1.8,139,.024,25,10],
 [0,186,-29,193,-49,30,192,31,2.1,101,-.017,22,11],
 [5,155,-28,183,-55,42,179,47,2.1,125,-.028,26,12],
 [0,159,-28,179,-54,36,177,34,4,73,.038,27,19],
 [-4,155,-40,181,-61,37,177,36,2,108,-.033,30,13],
 [-2,151,-37,182,-66,36,178,45,2.2,117,.006,31,12],
 [1,147,-38,179,-61,37,176,39,3.9,77,.074,30,17],
 [-5,151,-38,180,-64,37,175,42,2.6,124,-.009,28,14],
 [-1,183,-35,190,-54,35,180,35,2.2,104,-.036,24,12],
 [-4,145,-36,177,-57,31,175,37,3.1,92,.018,27,17],
 [-1,150,-35,182,-59,30,178,32,2.6,120,.021,28,14],
 [0,167,-49,189,-71,43,184,48,2.7,109,-.023,31,15],
 [-2,152,-40,178,-68,45,178,45,2.7,98,.031,31,14],
 [-9,146,-49,181,-66,43,176,44,4.3,76,.056,32,21]
]
function marcha26(a,dist){
 const [,,,,,,,,amp,periodo,sesgo,paso,alza]=anatomia26[a.who]
 const peso=1-S(huellas23.get(a)?.freno||0,0,6)
 const d=dist*32/paso,va=S(abs(d),0,18)*peso
 const fase=(screenName==='duelo'&&intro?escenaTick:tick)*tau/periodo+a.who*1.357
 const k=tall9[a.who]/250,onda=sin(fase),doble=sin(2*fase+.8)
 const pies=[false,true].map(frente=>{
  const [x,z]=suela23(d,frente)
  return [x*paso/32*peso/k,-alza*z*peso/k,z*peso*(frente?-.12:.14)]
 })
 const vuelo=sin(pi*(abs(d)-32)/64)**2
 return balance42(a,reparto32(a,caracter30(a,{pies,dx:(1-va)*amp*.61*doble+va*(d>0?3:-2),
  dy:(1-va)*amp*(1.08+.82*onda+.16*doble)+va*(6-4*vuelo),
  ang:sesgo+.012*onda+va*((d>0?.038:-.037)+.017*sin(pi*d/64))},va),d,va),va,fase,d)
}
// Carga de peso sobre la pierna de apoyo. Los pies plantados no se desplazan.
function balance42(a,p,va,fase,d){
 if(a.previo30||a.stun||a.down||a.y||a.attack||a.guard||a.bind||a.launch||a.land||clinch||reduce28)return p
 const [peso,ang,pie,dur]=maneras30[a.who]
 const reposo=(1-va)*(1-S(huellas23.get(a)?.freno||0,0,6))
 const giro=sin(fase-.68),cambio=sin(fase*.5+pie*pi)
 const fasePaso=pi*d/64
 // La cadera inicia el cambio de apoyo y el hombro lo completa después.
 p.dx+=reposo*(.23*peso*cambio+.87*giro)+va*(1.65*cos(fasePaso-.4))
 p.dy+=reposo*(.8+.73*cos(fase))+.9*va*cos(2*fasePaso)
 p.ang+=reposo*(.19*ang*giro-.011*cambio)-va*.016*cos(fasePaso-1)
 for(let i=0;i<2;i++){
  const z=clamp(-p.pies[i][1]/10)
  p.pies[i][2]+=z*va*(.075+.002*dur)*sin(fasePaso+(i?0:pi))
 }
 return p
}
function figura26(a,pose){
 const j=a.who,[u,v,rx,ry,tx,fx,fy,ax]=anatomia26[j]
 const [sx,sy,w,h,base]=j?atlas9['A'+j].cells[0]:atlas8.guardia.cells[0]
 const k=tall9[j]/250,esc=250/(j?atlas9['A'+j].cells[0][8]:487)
 const im=images[j?'A'+j:'s8_guardia'],{dx,dy,ang,pies}=pose
 const y0=250-(j?base:491)*esc
 const falda=j===3||j===7,ancla=falda?v-3:v-20
 function pieza(pts,A,P,rot=0,largo=1,eje=0){
  g.save();g.translate(...P);g.rotate(rot)
  if(largo!==1){g.rotate(eje);g.scale(largo,1);g.rotate(-eje)}
  g.translate(-A[0],-A[1]);g.beginPath()
  for(let i=0;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1])
  g.closePath();g.clip();g.drawImage(im,sx,sy,w,h,-w*esc/2,y0,w*esc,h*esc);g.restore()
 }
 function segmento(pts,A,B,P,Q){
  const theta=Math.atan2(B[1]-A[1],B[0]-A[0]),x=Q[0]-P[0],y=Q[1]-P[1]
  pieza(pts,A,P,Math.atan2(y,x)-theta,Math.hypot(x,y)/Math.hypot(B[0]-A[0],B[1]-A[1]),theta)
 }
 if(!a.sinSombra12)glow(a.x,643,168,18,'#03040a',.8)
 g.save();g.translate(a.x,641-a.y);g.scale(k*a.d,k);g.translate(0,-250)
 if([0,14,17].includes(j)){
  const fin=j===0?185:j===14?175:167
  pieza([-31,ancla,31,ancla,23,fin,-23,fin],[u,ancla],[u+dx,ancla+dy],ang*.52)
 }
 for(const i of [1,0]){
  const [px,py,rot]=pies[i],sign=i?1:-1
  const [x,y,l]=i?[fx,fy,ax]:[rx,ry,tx]
  const A=[u+sign*(falda?31:j===14?22:16),ancla],B=[x,y],C=[l,232]
  const P=[A[0]+dx,A[1]+dy],Q=[l+px,232+py]
  // Intersección de los arcos de muslo y tibia. Amortiguar el paso por la extensión máxima.
  const rodilla=rodilla42(A,B,C,P,Q,i,falda)
  const fin=sign*112,borde=falda?ancla-1:ancla-7
  glow(l+px+6,250,29,5,'#000207',.93*clamp(1+py/9))
  pieza([0,228,fin,228,fin,258,0,258],C,Q,rot)
  const margen=falda?sign*18:u
  segmento([margen,y-6,fin,y-6,fin,236,margen,236],B,C,rodilla,Q)
  if(falda)continue
  segmento([u-sign*2,borde,fin,borde,fin,y+6,u,y+6,u,v+2],A,B,P,rodilla)
 }
 const borde=falda?v+6:ancla+4
 pieza([-111,-6,111,-6,111,borde,u+17,borde,u+4,v+2,u-4,v+2,u-17,borde,-111,borde],
  [u,ancla],[u+dx,ancla+dy],ang)
 g.restore()
 if(p1===p2)textAt(a.side?(mode===1?'J2':mode===3?'PRÁCTICA':'CPU'):'J1',a.x,210,18,a.side?blue:gold)
 return true
}
function apoyo26(a){
 if(a.previo26||a.previo23||a.previo22||a.previo25||a.sway9!==undefined||a.y||a.launch||a.land||a.bind||a.cage||a.split||a.heat||a.ret12||clinch||a.down)return false
 if(a.stun&&a.hit19){
  const t=a.hit19.duracion-a.stun,pierna=a.hit19.m==='shin',cuerpo=a.hurt==='body'
  if(pierna||t<=2||a.stun<=4){
   const q=win(t,-1,pierna?4:3,pierna?7:Math.max(3,a.hit19.duracion-6),a.hit19.duracion)
   const pose=marcha26(a,0)
   pose.ang+=q*(pierna?-.081:cuerpo?.195:-.128)
   pose.dx+=q*(pierna?-7:cuerpo?-5:-3);pose.dy+=q*(pierna?9:cuerpo?7:2)
   if(pierna)pose.pies[1]=[-13*q,-19*q,.37*q]
   return figura26(a,pose)
  }
 }
 if(a.stun||a.attack||a.guard||a.guardHit||a.low||a.flex22||a.release9)return false
 const p=huellas23.get(a)
 if(p?.caida||a.who<2&&(a.move||p?.freno&&p.freno<6))return false
 return figura26(a,marcha26(a,p?.dist??(a.move?a.walk:0)))
}

function rodilla42(A,B,C,P,Q,i,falda){
 const x=Q[0]-P[0],y=Q[1]-P[1],d=Math.max(1,Math.hypot(x,y))
 const largo=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
 const l=largo(A,B),r=largo(B,C),e=(l*l-r*r+d*d)/(2*d)
 const h=Math.sqrt(Math.max(0,l*l-e*e))
 const lado=(B[0]-A[0])*(C[1]-A[1])-(B[1]-A[1])*(C[0]-A[0])>=0?1:-1
 const dx=P[0]-A[0],dy=P[1]-A[1],px=Q[0]-C[0],py=Q[1]-C[1]
 const u=B[0]+.5*(dx+px)+(i?.52:-.26)*(dy-py),v=B[1]+.49*(dy+py)
 // El borde de las faldas oculta la articulación y fija el inicio de la pantorrilla.
 if(falda)return [u,v]
 const mover=t=>7*Math.tanh(t/11)
 return [u+mover(P[0]+(x*e+lado*y*h)/d-u),v+mover(P[1]+(y*e-lado*x*h)/d-v)]
}
