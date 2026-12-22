// Dos golpes de suelo. Las articulaciones se miden sobre la misma referencia
// de 194 unidades que las patadas en el aire. Las suelas conservan su anclaje.
// El gancho sale de las piernas. Cada toma incluye hombro, codo y puño.
// pose22 mantiene la suela sobre el piso durante la subida y la vuelta.
function gancho46(a){
 const t=a.age
 if(t<=6)return agachar22(a,[1,1,2,3,4,3,2][t])
 const sube=S(t,6,14),vuelve=S(t,15,26),carga=1-sube
 const giro=.095*carga-.145*sube*(1-vuelve)
 const paso=24*sube*(1-vuelve)+5*carga
 const i=t<9?4:t<11?5:t<16?6:t<19?5:t<23?4:0
 if(!a.who){
  const n=i===6?4:i===5?3:i===4?2:0
  const [,,w,,izq]=atlas8.jab.cells[n],k=.858-.068*carga
  return pose22(a,'jab',n,k,paso+(izq+w/2-259)*k,giro)
 }
 const [,,w,,,,l,r,H]=atlas9['A'+a.who].cells[i]
 const alto=1-.126*carga-.026*win(t,15,20,20,26)
 return pose22(a,'A',i,alto,paso+(w-l-r)*alto*tall9[a.who]/(2*H),giro)
}
function ataque24(a){
 const m=a.attack,alta=m==='kick'&&a.age>=13&&a.age<=18&&!a.previo30&&!a.vuelo18
 if(a.stun||a.down||a.bind||a.cage||a.y||a.launch||!alta&&m!=='upper'&&m!=='shin')return false
 if(m==='upper')return gancho46(a)
 const j=a.who,t=a.age
 if(!alta&&(t<7||t>15)){
  const fase=t<7?t:Math.max(0,24-t)
  return patada22({...a,attack:'kick',age:fase<3?1:fase<5?4:8})
 }
 const id=j?'A'+j:'s8_kick',sheet=j?atlas9[id]:atlas8.kick
 const [sx,sy,w,h,base]=sheet.cells[j?11:5]
 const k=tall9[j]/194,u=194/h,ancho=w*u,alto=j?base*u:(h-6)*u
 const eje=articulaciones18[j][2],y=92
 const arco=alta?giro33(j,t):null
 const origen=alta?eje-(puntas33.kick[j][0]-6-arco.largo)/k:eje-4
 const ang=alta?arco.angulo:Math.min(.87,Math.asin(Math.min(.78,47/(ancho-eje-5)))-Math.atan2(articulaciones18[j][4]-92,ancho-eje-5))
 glow(a.x,643,182,21,'#03040a',.85);glow(a.x,642,124,11,'#01030a',.91)
 g.save();g.translate(a.x,641);g.scale(k*a.d,k);g.translate(-origen,-alto)
 const pintar=()=>g.drawImage(images[id],sx,sy,w,h,0,0,ancho,194)
 // La punta del zapato puede quedar más alta que la rodilla.
 // Recortar a partir de la separación entre la guardia y el muslo.
 const radio=15
 const borde=()=>{
  g.moveTo(eje,y-radio)
   g.lineTo(eje+13, [0,3,8,11,12,17,19].includes(j)?65:70);g.lineTo(eje+43,58)
   g.lineTo(ancho-24,43);g.lineTo(ancho+2,43)
   g.lineTo(ancho+2,138);g.lineTo(eje+53,113)
   if(alta){
    const falda=[0,3,7,14].includes(j)
    g.lineTo(eje+34,falda?103:109);g.lineTo(eje+14,103)
   }else g.lineTo(eje+27,117)
  g.lineTo(eje,y+radio)
 }
 g.save();g.beginPath();borde()
 g.arc(eje,y,radio,pi/2,-pi/2,true);g.closePath()
 g.rect(-1,-1,ancho+3,196);g.clip('evenodd');pintar();g.restore()
 if(alta){
  const tela=[0,3,7,14].includes(j)
  g.save();g.beginPath();g.moveTo(eje-19,91);g.lineTo(eje+18,91)
  if(tela){
   g.quadraticCurveTo(eje+67,80,eje+40,123)
   g.lineTo(eje+18,136)
  }else g.lineTo(eje+10,117)
  g.lineTo(eje-19,123);g.closePath();g.clip();pintar();g.restore()
 }
 g.translate(eje,y);g.rotate(ang);g.translate(-eje,-y)
 g.beginPath();borde();g.arc(eje,y,radio,pi/2,1.5*pi)
 g.closePath();g.clip()
 pintar();g.restore()
 if(p1===p2)textAt(a.side?(mode===1?'J2':mode===3?'PRÁCTICA':'CPU'):'J1',a.x,181,18,a.side?blue:gold)
 return true
}
