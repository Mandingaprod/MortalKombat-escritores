// Desplazamiento, inclinación, pie libre, pulso de provocación, inicio de caída.
const maneras30=[
 [4,-.052,1,22,19],[-7,.067,0,14,14],[9,-.045,0,21,18],[-5,-.073,1,28,17],
 [8,.089,1,16,23],[9,.065,0,12,15],[-4,-.048,1,34,22],[-6,.052,1,24,16],
 [-5,-.076,0,29,21],[7,.069,0,13,13],[-4,.053,1,26,18],[-6,-.062,0,32,20],
 [9,.076,0,15,16],[-3,.042,1,35,24],[-6,-.054,1,30,23],[5,-.067,0,19,15],
 [4,.049,0,25,19],[6,-.062,1,18,21],[-4,.061,1,23,17],[8,.055,0,14,18]
]
function caracter30(a,p,va){
 if(a.previo30||a.stun||a.down||a.guard||a.attack||a.bind||a.y||a.land||a.launch||a.ret12||a.split||clinch)return p
 const [peso,ang,pie,dur]=maneras30[a.who]
 const inicio=screenName==='duelo'&&intro&&round===1
 const edad=inicio?151-intro-12-a.side*44:tick-(a.gesto30??-500)-9
 const reto=win(edad,0,dur*.65,dur,dur*1.9)*(1-va)
 const t=inicio?-intro:tick,paso=anatomia26[a.who][11]
 const fase=(huellas23.get(a)?.dist||0)*pi/(2*paso),pulso=sin(t*tau/(dur*4+36)+a.who)
 p.dx+=peso*(.18*pulso*(1-va)+reto)+va*1.45*sin(fase)
 p.dy+=(1-va)*.68*(1+pulso)+reto*(peso>0?3.5:-1.4)
 p.ang+=ang*(.23*pulso*(1-va)+reto)+va*.018*cos(fase)
 if(reto&&va===0){
  const h=sin(pi*reto)*reto
  p.pies[pie]=[(pie?1:-1)*h*4,-h*5,(pie?1:-1)*.09*h]
 }
 return p
}
function derrota30(a,t){
 const [peso,ang,pie,dur,cae]=maneras30[a.who]
 if(t<cae){
  const p=marcha26(a,0),q=S(t,0,cae)
  p.dx+=q*peso;p.dy+=q*(pie?15:11);p.ang+=q*(ang+(pie?.098:-.053))
  p.pies[pie]=[(pie?-8:8)*q,-3*sin(pi*q),ang*q]
  return figura26(a,p)
 }
 const edad=t-cae,base=12+dur%5
 return caida22({...a,down:48-Math.min(42,edad),hp:0,hit19:{m:pie?'sweep':'upper',suelo:edad<base?null:base}})
}
function vuelo30(a,t,ultimo){
 if(a.previo30||a.previo25||a.previo26)return {t,retro:0}
 const edad=t-(a.contacto30??1000)
 if(edad<0)return {t,retro:0}
 // Una curva de recogida continua evita volver a extender la pierna al final del rebote.
 const inicio=a.contacto30
 return {t:inicio+(25-inicio)*S(edad,0,9),retro:win(edad,0,3,4,9)}
}
function rastro30(a){
 if(reduce28||a.previo30||a.previo25||a.previo26||!enVuelo18(a)||!a.y)return
 const q=ventana18(a),k=a.age-q.first
 if(k< -3||k>4||a.contacto30!=null)return
 const progreso=S(k,-4,1),x=a.x+a.d*(64+158*progreso),y=641-a.y-q.z+64*(1-progreso)
 for(let z=0;z<3;z++){
  const n=y+z*8,d=a.d
  line([x-d*(91-17*z),n+31,x-d*41,n+6,x,n],2.5-z*.5,z?cream:tintas26[a.who],.56*win(k,-4,0,1,5))
 }
}
function remolino30(e,u,k){
 if(reduce28||!k)return
 g.save();g.translate(e.x,380)
 for(let i=0;i<4;i++){
  const paso=((u+9*i)%36)/36,radio=260*(1-paso)+11
  g.save();g.rotate(paso*pi*.66+i*pi/2);g.globalAlpha=.61*k*sin(pi*paso)
  g.strokeStyle=i%2?'#d9b77f':'#68d2ff';g.lineWidth=1.8
  g.beginPath();g.ellipse(0,0,radio,radio*.58,0,.4,4.9);g.stroke()
  diamond(radio*cos(.4),radio*.58*sin(.4),4,cream);g.restore()
 }
 g.restore()
}
function gajos30(x,t,d){
 const q=t/18
 for(let i=0;i<6;i++){
  const a=rand(i+400),b=rand(i+201),y=618-q*(430+a*429)+676*q*q
  if(y>630)continue
  g.save();g.translate(x+(2*b-1)*q*298+q*d*45,y);g.rotate(i+q*(6+3*a));g.globalAlpha=1-S(q,.64,1)
  const radio=13+a*11
  g.beginPath();g.arc(0,0,radio,0,pi*.94);g.closePath();g.fillStyle='#fff7b9';g.fill()
  g.strokeStyle='#ecc519';g.lineWidth=3;g.stroke()
  for(let j=1;j<=4;j++)line([0,0,cos(.58*j)*radio,sin(.58*j)*radio],1.8,'#e0a930')
  g.restore()
 }
}
