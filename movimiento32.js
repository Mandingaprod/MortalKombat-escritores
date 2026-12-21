// Solo animación. Durante la pausa de impacto un mismo cuadro puede dibujarse varias veces.
function reparto32(a,p,d,va){
 if(!va||a.previo30)return p
 const fase=pi*d/64,lado=d>0?1:-1
 // El pecho sigue a la pelvis con retraso. Solo se inclina el talón libre.
 p.dx+=1.7*va*sin(fase)
 p.ang+=.019*va*sin(fase-.84*lado)
 p.dy+=1.25*va*sin(2*fase-.65)
 for(let i=0;i<2;i++){
  const libre=p.pies[i],q=clamp(-libre[1]/12)
  libre[2]+=.125*q*cos(fase)*(i?-1:1)
 }
 return p
}
function enlace32(a){
 if(a.previo30||a.previo26||a.previo25||a.previo22||a.y||a.stun||a.down||a.bind||a.guard||a.cage||a.split||a.ret12||a.sway9!==undefined||a.heat||clinch)return false
 const p=huellas23.get(a)
 if(!a.attack&&a.who>1&&(a.launch||p?.caida||a.land)){
  const queda=p?.caida||a.land,plazo=perfiles[a.who][6]+4
  const golpe=huellas23.get(a)?.peso42??1
  const q=a.launch?[0,.34,.92,.56][a.launch]:win(queda,0,plazo*.64,plazo*.8,plazo+1)*golpe
  const pose=marcha26(a,0)
  pose.dy+=q*(a.launch?13:18)
  pose.ang+=q*(a.launch?.087:.116);pose.dx+=q*(a.launch?-3:4)
  return figura26(a,pose)
 }
 if(a.attack!=='kick'||a.vuelo18||a.desde25&&a.age<=3)return false
 const t=a.age,fin=finAtaque(a,'kick')
 if(t>=3&&t<32)return false
 const q=t<3?S(t,0,3):1-S(t,31,Math.max(33,fin))
 const pose=marcha26(a,0)
 pose.dx-=q*7;pose.dy+=q*4;pose.ang-=q*.058
 pose.pies[1]=[-q*10,-q*9,.16*q]
 return figura26(a,pose)
}
// Alinear la cabeza en las tres tomas del salto aunque los pies se recojan.
function arco32(a,key,i,h,dx,dy,carga){
 const [,,w,,base,cx,,,H]=atlas9[key+a.who].cells[i]
 const [,,w0,,,x0,,,H0]=atlas9['A'+a.who].cells[0]
 const origen=(x0-w0/2)*tall9[a.who]/H0
 const rumbo=Math.max(-1,Math.min(1,(a.air||0)*a.d/7))
 const giro=.021*Math.tanh(a.vy/3)*sin(pi*carga)+rumbo*.014*carga
 const cabeza=origen+dx+giro*h
 render9(a,key+a.who,i,h,0,cabeza+(w/2-cx)*h/H,Math.min(a.y,dy+(base-H-4)*h/H))
 return true
}
