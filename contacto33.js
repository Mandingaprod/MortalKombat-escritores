// Extremos de las poses de contacto 0.32 en píxeles de arena, desde el centro y el piso.
const puntas33={
 kick:[[191,276],[223,236],[228,287],[227,258],[229,251],[228,251],[229,254],[229,231],[229,265],[228,236],[228,237],[229,273],[229,254],[230,259],[228,256],[228,239],[227,230],[229,267],[228,248],[221,265]],
 jab:[[190,333],[170,308],[183,352],[150,312],[194,322],[179,329],[196,323],[155,310],[169,328],[180,329],[169,312],[173,335],[176,309],[179,322],[171,326],[178,329],[161,316],[185,340],[179,326],[167,323]],
 cross:[[179,331],[203,298],[229,343],[183,314],[199,309],[223,314],[214,325],[178,307],[186,318],[206,326],[208,316],[208,327],[202,304],[213,319],[190,329],[206,320],[180,310],[215,330],[206,316],[184,316]],
 body:[[193,193],[210,160],[210,212],[210,194],[210,208],[210,194],[210,186],[210,194],[210,197],[209,196],[210,196],[210,199],[210,185],[210,205],[210,176],[210,173],[210,169],[210,219],[210,217],[210,222]],
 shin:[[249,153],[211,133],[263,158],[243,125],[259,146],[234,141],[248,142],[229,130],[236,145],[239,132],[211,133],[259,165],[240,141],[261,156],[238,142],[219,135],[232,131],[260,152],[246,138],[224,138]],
 upper:[[199,349],[165,321],[177,365],[144,325],[188,335],[174,342],[190,336],[150,323],[162,341],[175,343],[165,319],[165,347],[173,322],[175,336],[168,340],[172,341],[156,331],[179,354],[173,339],[162,335]],
 sweep:[[257,57],[271,17],[271,83],[271,65],[271,65],[271,71],[271,40],[271,29],[271,29],[270,34],[271,76],[271,65],[271,64],[271,46],[271,42],[271,28],[270,50],[271,53],[271,23],[271,20]],
 air:[[264,275],[233,261],[277,274],[269,267],[280,263],[255,265],[266,269],[252,263],[251,274],[271,249],[243,250],[267,284],[258,269],[274,274],[265,259],[251,249],[260,251],[279,269],[271,254],[243,269]],
}
// El mismo centro de la cadera se usa para el arco del zapato y para la chispa.
// Las cajas de colisión, el avance y el reloj del combate siguen en combate.js.
function giro33(j,t){
 const [,,w,h,pie]=j?atlas9['A'+j].cells[11]:atlas8.kick.cells[5]
 const k=tall9[j]/194,cadera=k*((j?pie*194/h:194-1164/h)-92)
 const dx=k*(w*194/h-articulaciones18[j][2]-8)
 const altura=puntas33.kick[j][1],dy=altura-cadera
 const radio=Math.hypot(dx,dy)
 const objetivo=Math.min(331,Math.max(314,tall9[j]*.809))
 const ang=(Math.asin(Math.min(.89,(objetivo-cadera)/radio))-Math.atan2(dy,dx))*
  (.93+.07*win(t,12,14,16,19))
 return {angulo:-ang,alto:cadera+dx*sin(ang)+dy*cos(ang),largo:dx*cos(ang)-dy*sin(ang)}
}
function altura33(a,b,m,dir,z,defensa){
 const j=a.who,aire=enVuelo18(a),[punta,alto]=puntas33[aire?'air':m][j]
 const dist=(b.x-a.x)*dir
 let y=alto+a.y,x=punta
 if(m==='kick'&&!aire){
  // En la simulación sin gráficos se prescinde de las coordenadas de textura.
  const arco=typeof atlas9==='undefined'||typeof atlas8==='undefined'?null:giro33(j,a.age)
  y=arco?.alto??z;x=punta-5
 }else if(aire)y=z+(a.dive12?3:(alto-246)*.24)
 else if(m==='upper')y=alto+Math.min(32,(a.age-10)*9)
 else if(m==='jab'&&a.y)y=z
 const bajo=b.guard==='low'||b.attack==='body'||b.attack==='sweep'
 const techo=b.y+(bajo?260:tall9[b.who])

 const margen=defensa?(bajo?73:83):m==='sweep'||m==='shin'?71:m==='body'?46:28
 let contacto=Math.min(dist-6,Math.max(dist-margen-12,Math.min(x-7,dist-margen+15)))
 // Con poca separación toca la tibia. Proyectar el punto sobre la pierna.
 if(m==="kick"&&!aire){
  contacto=Math.min(dist-6,Math.max(dist-margen-12,Math.min(x,dist-margen+22)))
  y-=Math.max(0,x-contacto)*.43+4
 }else if(m==="shin")y+=Math.max(0,x-contacto)*.28
 const altura=Math.max(b.y+14,Math.min(techo-19,y))
 return [a.x+dir*contacto,641-altura]
}
// Primeros cuadros de la reacción. El torso transmite la fuerza a la pelvis
// antes de pasar a la pose de máxima extensión. Los pies conservan el apoyo.
function reaccion33(a){
 if(a.down===48&&!a.y&&a.hit19&&!a.previo30&&!a.split&&!clinch&&Object.hasOwn(puntas33,a.hit19.m))return figura26(a,marcha26(a,0))
 if(!a.hit19||a.previo30||a.y||a.bind||a.attack||a.split||a.down||!a.stun||a.sway9!==undefined||clinch)return false
 const {m,duracion,dir}=a.hit19,t=duracion-a.stun
 const datos=m==='power'?(a.hit19.altura35<110?[4,-.08,-6,14]:a.hit19.altura35<220?[4,.18,-6,10]:[4,-.17,-7,4]):{jab:[3,-.095,-2,2],cross:[4,-.164,-5,3],kick:[5,-.203,-8,5],body:[5,.215,-7,11],shin:[4,-.068,-6,13]}[m]
 if(!datos)return false
 const [tope,angulo,x,y]=datos,pierna=m==='shin'||m==='power'&&a.hit19.altura35<110,recoge=a.stun<=5
 if(!pierna&&!recoge&&t>tope)return false
 const peso=win(t,-1,tope,pierna?7:duracion-6,duracion)
 const pose=marcha26(a,0),lado=-a.d*dir
 pose.ang+=angulo*peso*lado
 pose.dx+=x*lado*peso
 pose.dy+=y*peso
 if(pierna)pose.pies[1]=[-16*peso,-23*peso,.32*peso]
 else if(m==='kick')pose.pies[1]=[-5*peso,-6*peso,.12*peso]
 else if(m==='body')pose.pies[0]=[3*peso,-2*peso,-.08*peso]
 return figura26(a,pose)
}
