// Solo presentación. Cada muestra usa una pose completa, con una única escala.
// El contorno inferior se midió en las láminas ya limpias. Al girar la figura,
// la punta del zapato, el codo o la espalda pueden cambiar el punto de apoyo.
function apoyo22(key,i,angle){
 const tabla=apoyos22[key+'/'+i],t=Math.max(0,Math.min(16,8+50*angle))
 const m=Math.min(15,Math.floor(t))
 return (tabla[m]+(tabla[m+1]-tabla[m])*(t-m))*.1
}
function pose22(a,key,i,alto,dx=0,ang=0,dy=0){
 const j=a.who,id=j?key+j:'s8_'+key
 const cell=(j?atlas9[id]:atlas8[key]).cells[i]
 const [sx,sy,w,h]=cell
 // En la pose tendida se toma el largo del cuerpo como referencia.
 const k=j?tall9[j]*alto/(key==='caida'&&i===4?w:cell[8]):alto
 const ancho=k*(w*cos(ang)+h*abs(sin(ang)))
 let x=a.x+a.d*dx
 if(a.down)x=Math.max(ancho/2+1,Math.min(W-ancho/2-1,x))
 const centro=x+a.d*k*h*.5*sin(ang)
 const y=641-a.y+dy-k*apoyo22(id,i,ang)
 const carga=clamp(1-a.y/207)
 glow(x,643,143+Math.min(88,ancho*.17),14+carga*6,'#03040a',.42+.46*carga)
 if(!a.y)glow(x,642,Math.min(215,ancho*.56),11,'#01030a',.92)
 g.save();g.translate(centro,y);g.scale(k*a.d,k);g.rotate(ang)
 g.drawImage(images[id],sx,sy,w,h,-w/2,0,w,h);g.restore()
 if(p1===p2)textAt(a.side?(mode===1?'J2':mode===3?'PRÁCTICA':'CPU'):'J1',a.x,Math.max(142,210-a.y),18,a.side?blue:gold)
 return true
}
// Duración variable: un barrido toca tierra mucho antes que un golpe en el aire.
// Después del contacto queda reservado un descanso antes de ponerse de pie.
function caida22(a){
 const h=a.hit19,n=48-a.down,j=a.who
 const piso=h?h.suelo:n<16?null:16
 const fig=(...args)=>pose22(a,...args)
 if(piso===null){
  // Repartir el giro entre el despegue y el impacto. Una caída larga
  // ya no mantiene al personaje tendido en el aire durante el descenso.
  const resto=((a.vy||0)+.3325+Math.sqrt(((a.vy||0)+.3325)**2+1.33*a.y))/.665
  const fase=n/Math.max(16,n+resto)
  const giro=a.previo30?0:1.1*sin(pi*fase)*(fase-.45)
  const t=giro+fase*16+(h?.m==='sweep'?1:0)+(a.previo26?0:sin(pi*fase)*(h?.m==='sweep'?1.7:h?.m==='upper'?-1.8:-.66))
  if(!j){
   const i=phase8(t,[[3,0],[6,1],[9,2],[12,3],[15,4],[99,5]])
   return fig('caida',i,.83,8-13*S(t,0,12),-.06*sin(pi*r(t,0,15)))
  }
  if(t<3&&h?.m==='sweep')return fig('B',0,.89,-10*t,.04-.048*t)
  if(t<3)return fig('B',6,.972,-5,.06-.06*t)
  if(t<6)return fig('B',8,.874,-10,.045-.046*(t-3))
  if(t<9)return fig('caida',3,.695,-6,.062-.057*(t-6))
  if(t<12)return fig('B',9,.567,0,-.065-.042*Math.min(2,t-9))
  if(t<15)return fig('B',10,.404,1,-.042*(t-12))
  return fig('caida',4,1.107,0,.048*(1-S(t,15,26)))
 }
 const edad=n-piso,inicio=Math.max(25,piso+3)
 if(n<inicio||a.hp===0){
  const energia=h?.m==='upper'?1.25:h?.m==='sweep'?.76:1
  const amplitud=a.previo30?(piso>=21?1.25:.8):energia*(.69+.63*S(piso,10,31))
  const rebote=a.previo26?sin(pi*r(edad,0,6))*amplitud:
   amplitud*(1.63*sin(pi*r(edad,0,7))*(1-.39*r(edad,0,7))+.26*sin(pi*r(edad,7,11)))
  return j?fig('caida',4,1.107,0,.018*rebote,-4*rebote):fig('caida',5,.83,-5,.018*rebote,-4*rebote)
 }
 const fr=(n-inicio)/(48-inicio),t=23*(a.previo26?fr:.66*fr+.34*ease(fr))+
  (a.previo30?0:sin(pi*fr)*(maneras30[j][4]-18)*.23)
 if(!j){
  const i=phase8(t,[[4,0],[8,1],[12,2],[16,3],[20,4],[23,5]])
  return fig('levantar',i,.83,[-4,0,-14,-6,0,3][i],.044*sin(pi*t/11.5))
 }
 // Codo, palma, rodilla, piernas y guardia. Los pies vuelven a abrirse al final.
 if(t<4)return fig('B',10,.409,-1+4*S(t,0,4),.087*S(t,0,4))
 if(t<8)return fig('B',9,.56,4-18*S(t,4,8),.125*S(t,4,8))
 if(t<11)return fig('caida',5,.686,-14-3*sin(pi*r(t,8,11)),-.075+.075*S(t,8,11))
 if(t<14)return fig('B',11,.729,-14+9*S(t,11,14),-.025*S(t,11,14))
 if(t<17)return fig('B',0,.817,-4,.032*(1-S(t,14,17)))
 if(t<20)return fig('paso',3,.916,0,.014)
 return fig('A',4,.973+.022*S(t,20,23))
}
function impacto22(a){
 const h=a.hit19,t=h.duracion-a.stun,body=a.hurt==='body'
 const fuerte=h.m==='kick'||h.m==='power'||h.m==='cross'
 const pico=body?6:h.m==='kick'?7:fuerte?5:3
 const q=(1-(1-clamp(t/pico))**2)*(1-S(t,pico+1,h.duracion-1))
 const dx=(body?-7:h.m==='kick'?-24:fuerte?-16:-8)*q*(-h.dir*a.d)
 const ang=(body?.111:h.m==='kick'?-.142:fuerte?-.105:-.067)*q*(-h.dir*a.d)
 const fig=(...args)=>pose22(a,...args)
 if(!a.who){
  const i=(body?3:0)+(q<.18?0:q<.76?1:2)
  return fig('impacto',i,.819,dx,ang*.58)
 }
 if(a.stun<=3)return fig('A',4,.986,dx,ang)
 if(body){
  if(q<.55)return fig('caida',1,.934,dx,ang*.55)
  return fig('B',7,.913-.034*q,dx,ang)
 }
 if(fuerte&&q>.89)return fig('B',8,.92,dx,ang*.36)
 return fig('B',6,.964,dx,.118*(1-q)+ang*.59)
}
// Se actualiza una sola vez por paso del motor, incluso si se dibujan varios cuadros.
function flexion22(a,prev){
 if(a.stun||a.down||a.bind||a.launch||a.land||a.y||a.ret12)return 0
 if(a.attack==='body'||a.attack==='sweep'||!a.attack&&a.guard==='low')return Math.min(5,prev+1)
 if(a.attack)return 0
 return Math.max(0,prev-1)
}
function agachar22(a,n){
 if(a.who){
  if(n===1)return pose22(a,'paso',3,.938)
  if(n<4)return pose22(a,'B',0,n===2?.87:.808)
  return pose22(a,'B',1,n===4?.706:.666)
 }
 if(n===1)return pose22(a,'barrido',0,.83)
 if(n===2)return pose22(a,'golpeBajo',1,.835)
 if(n===3)return pose22(a,'barrido',1,.83)
 return pose22(a,'golpeBajo',2,.835)
}
// El giro se hace sobre la pierna de apoyo. La extensión máxima conserva el
// alcance del arte anterior mientras está activa la ventana de impacto.
function patada22(a){
 const t=a.age,j=a.who
 if(!j){
  const p=pose8(a)
  const [,,w,,left]=atlas8[p.name].cells[p.i]
  return pose22(a,p.name,p.i,p.k,p.dx+(left+w/2-p.pivot)*p.k,
   -.036*win(t,2,9,10,13)+.03*win(t,18,23,24,31))
 }
 const [key,i,height,,dx]=pose9(a)
 const [,,w,,,,l,r,H]=atlas9[key].cells[i]
 let apoyo=dx
 if(i>=8){
  const [,,ancho,,,,izq,der,alto]=atlas9['A'+j].cells[11]
  const extremo=Math.min(6,Math.max(-106,236-(ancho-(izq+der)/2)*tall9[j]*.98/alto))
  // El paso del motor suma 1,65 px hasta el impacto. El pie se planta
  // después de cargar el peso y se suelta al recoger la rodilla.
  apoyo=extremo+Math.max(0,13-t)*1.65
  apoyo+=(-93-extremo)*Math.max(1-S(t,2,8),S(t,26,33))
 }
 const ang=-.067*win(t,0,6,7,13)+.042*win(t,18,24,25,33)-.028*win(t,25,30,31,34)
 return pose22(a,'A',i,height/tall9[j],apoyo+(w-l-r)*height/(2*H),ang)
}
function mano22(a){
 const t=a.age,j=a.who,cruz=a.attack==='cross',q=attacks[a.attack]
 const salida=win(t,1,q.first,q.last,finAtaque(a,a.attack))
 // Cargar el cruzado con el torso y recoger el puño antes de recuperar la guardia.
 const giro=(cruz?.048:.029)*win(t,0,4,4,q.first)-.025*win(t,q.last,q.last+3,q.last+4,finAtaque(a,a.attack))
 if(!j){
  const p=pose8(a)
  if(a.enlace22&&t===1)return pose22(a,'jab',5,.858,6)
  const [,,w,,left]=atlas8[p.name].cells[p.i]
  return pose22(a,p.name,p.i,p.k,p.dx+(left+w/2-p.pivot)*p.k,giro)
 }
 let i=phase8(t,cruz?[[3,4],[6,5],[7,6],[11,7],[14,6],[17,5],[21,4],[23,0]]:
   j===1?[[3,4],[6,5],[10,6],[13,5],[15,4]]:[[3,4],[6,5],[10,6],[14,5],[17,4],[20,0]])
 if(a.enlace22&&t===1)i=5
 const [,,w,,,,l,r,H]=atlas9['A'+j].cells[i]
 const alto=i===0?1:i===7?.982:.992
 return pose22(a,'A',i,alto,(w-l-r)*alto*tall9[j]/(2*H)+(cruz?26:13)*salida-(cruz?6:3)*win(t,0,2,2,q.first),giro)
}
function continuidad22(a){
 if(a.previo22||a.sway9!==undefined||a.bind||a.cage||a.split||a.heat||a.ret12||a.launch||clinch)return false
 if(a.down)return caida22(a)
 if(a.stun)return a.hit19&&impacto22(a)
 if(a.y||a.land)return false
 if(a.attack==='kick')return patada22(a)
 if(a.attack==='jab'||a.attack==='cross')return mano22(a)
 const n=a.flex22||0
 if(a.attack==='body'||a.attack==='sweep'){
  if(a.age<=3&&n>0&&n<5)return agachar22(a,n)
  return false
 }
 if(a.attack)return false
 if(n>0)return agachar22(a,n)
 if(a.guard==='high'&&a.guardHit){
  const q=win(a.guardHit,0,4,5,9)
  return a.who?pose22(a,'A',4,.978,-6*q,-.047*q):pose22(a,'golpeBajo',0,.835,-4*q,-.041*q)
 }
 return false
}
