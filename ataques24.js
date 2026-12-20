// Dos golpes de suelo. Las articulaciones se miden sobre la misma referencia
// de 194 unidades que las patadas en el aire. Las suelas conservan su anclaje.
function ataque24(a){
 const m=a.attack,alta=m==='kick'&&a.age>=13&&a.age<=18&&!a.previo30&&!a.vuelo18
 if(a.stun||a.down||a.bind||a.cage||a.y||a.launch||!alta&&m!=='upper'&&m!=='shin')return false
 const j=a.who,t=a.age,pierna=alta||m==='shin'
 if(pierna&&!alta&&(t<7||t>15)){
  const fase=t<7?t:Math.max(0,24-t)
  return patada22({...a,attack:'kick',age:fase<3?1:fase<5?4:8})
 }
 if(!pierna){
  if(t<=6)return agachar22(a,t<4?Math.min(5,2+t):Math.max(1,8-t))
  if(t>=20)return mano22({...a,attack:'jab',age:Math.min(19,11+Math.floor((t-20)*.72))})
 }
 const id=j?'A'+j:pierna?'s8_kick':'s8_jab',sheet=j?atlas9[id]:pierna?atlas8.kick:atlas8.jab
 const [sx,sy,w,h,base,,l,r]=sheet.cells[j?(pierna?11:6):(pierna?5:4)]
 const k=tall9[j]/194,u=194/h,ancho=w*u,alto=j?base*u:(h-6)*u
 const q=pierna?win(t,5,9,12,17):win(t,6,12,15,21)
 const eje=pierna?articulaciones18[j][2]:ancho-43
 const y=pierna?92:39
 const arco=alta?giro33(j,t):null
 const origen=alta?eje-(puntas33.kick[j][0]-6-arco.largo)/k:pierna?eje-4:(j?(l+r)*u*.5:69)-13*q
 // Al subir el antebrazo, el puño pasa de la altura del pecho a la mandíbula.
 const ang=alta?arco.angulo:pierna?Math.min(.87,Math.asin(Math.min(.78,47/(ancho-eje-5)))-Math.atan2(articulaciones18[j][4]-92,ancho-eje-5)):.51-1.60*q
 glow(a.x,643,182,21,'#03040a',.85);glow(a.x,642,124,11,'#01030a',.91)
 g.save();g.translate(a.x,641);g.scale(k*a.d,k);g.translate(-origen,-alto)
 const pintar=()=>g.drawImage(images[id],sx,sy,w,h,0,0,ancho,194)
 // La punta del zapato puede quedar más alta que la rodilla.
 // Recortar a partir de la separación entre la guardia y el muslo.
 const radio=pierna?15:10
 const borde=()=>{
  g.moveTo(eje,y-radio)
  if(pierna){
   g.lineTo(eje+13, [0,3,8,11,12,17,19].includes(j)?65:70);g.lineTo(eje+43,58)
   g.lineTo(ancho-24,43);g.lineTo(ancho+2,43)
   g.lineTo(ancho+2,138);g.lineTo(eje+53,113)
   if(alta){
    const falda=[0,3,7,14].includes(j)
    g.lineTo(eje+34,falda?103:109);g.lineTo(eje+14,103)
   }else g.lineTo(eje+27,117)
  }else{
   g.lineTo(ancho+2,y-28);g.lineTo(ancho+2,y+24)
  }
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
