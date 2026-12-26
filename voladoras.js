// Patadas en el aire. El comienzo de la extensión y la colisión comparten reloj.
function enVuelo18(a){return a.attack==='kick'&&a.vuelo18}
function ventana18(a){
 if(!enVuelo18(a))return alcance25(a,a.attack)
 const dive=a.dive12
 return {...attacks.kick,first:dive?6:8,last:dive?14:17,end:26,
   reach:Math.min(dive?252:274,puntas33.air[a.who][0]+31),h:31,z:suela18(a)}
}
function suela18(a){
 // El talón va bajando junto con el centro de gravedad.
 return a.dive12?166-18*clamp(-a.vy/13):246-31*clamp(-a.vy/13)
}
function soltar18(a){
 a.vuelo18=false;a.dive12=false;a.drop12=false
}
function aterrizar18(a){
 if(!enVuelo18(a)&&!active12(a))return
 a.land+=a.landed?2:7
 a.attack='';soltar18(a)
 // Una segunda pulsación en vuelo no debe convertirse en un ataque de pie.
 a.queue=a.queue.filter(o=>!o.aerea18)
 sparks.push({x:a.x,y:633,t:0,type:'dust'})
}
// Pivotes medidos sobre una altura de referencia de 194 unidades. Cada fila
// contiene la cadera en tres poses, la rodilla trasera y el talón extendido.
const articulaciones18=[
 [32,32,34,30,77],[27,39,42,41,83],[37,39,39,37,76],[33,34,41,46,74],
 [29,34,45,49,80],[32,35,41,40,84],[34,37,46,48,82],[21,30,36,31,87],
 [59,64,74,76,79],[33,38,45,50,84],[39,42,50,48,82],[35,40,48,54,82],
 [35,41,54,50,80],[29,37,46,47,85],[37,42,44,40,80],[36,43,55,56,82],
 [35,36,43,51,82],[45,46,51,52,81],[29,43,57,56,79],[31,34,43,46,75]
]
function dibujarVuelo18(a){
 const j=a.who,dive=a.dive12,first=dive?6:8,last=dive?14:17
 const {t,retro}=vuelo30(a,a.age,last)
 rastro30(a)
 // Recoger la rodilla antes del contacto con el suelo durante un ataque tardío.
 const suelo=!a.previo25&&a.vy<0?S(a.y,0,58):1
 const nueva=!a.previo26&&!a.previo25
 const carga=win(t,0,first,last,nueva?23:25)*(.54+.46*suelo)
 const recoge=nueva?win(t,last,last+4,21,25):0
 const prepara=nueva?win(t,1,first-3,first-2,first):0
 const etapa=t<2||t>=24||!a.previo25&&a.vy<0&&a.y<17&&t>last?-1:t<first-3||t>=last+4?0:t<first||t>last?1:2
 if(etapa<0){
  const salto={...a,attack:'',guard:'',low:0,move:0}
  if(nueva&&(pasos23(salto)||salto25(salto)))return true; if(!j)drawSarmiento(salto);else if(!elenco9(salto))drawLegacy(salto)
  return true
 }
 const id=j?'A'+j:'s8_kick',sheet=j?atlas9[id]:atlas8.kick
 const [sx,sy,an,al]=sheet.cells[j?9+etapa:[2,4,5][etapa]]
 const w=an*194/al,p=articulaciones18[j],hip=p[etapa]
 const u=tall9[j]/194,alto=199+6*carga-8*recoge+4*prepara,dx=w-hip-9,dy=p[4]-92
 // El borde inferior de la zona activa puede tocar la cabeza antes que
 // el centro. Orientar el empeine al punto visible sin cambiar la colisión.
 const rival=nueva&&screenName==='duelo'&&actors.includes(a)?actors[1-a.side]:null
 const delta=rival?(rival.x-a.x)*a.d:0
 const prox=rival?win(delta,-15,70,281,363)*win(t,first-4,first,last,last+4):0
 const techo=rival?.guard==='low'?260:rival?tall9[rival.who]:0
 const objetivo=rival?Math.min(52,Math.max(0,a.y+suela18(a)-rival.y-techo+22))*prox:0
 const ang=carga*(Math.asin(Math.max(-.8,Math.min(.8,(alto-suela18(a)+objetivo)/(Math.hypot(dx,dy)*u))))-Math.atan2(dy,dx))
 const vuelo=nueva&&!a.previo30
 const centro=641-a.y-alto-(vuelo?3*prepara-4*recoge+3*retro:0)
 const base=a.x+a.d*(8+20*carga-10*recoge-6*prepara-12*retro+(vuelo?7*win(t,first-3,first,first+1,last):0))
 glow(a.x,643,196-a.y*.3,22,'#03040a',.86-a.y*.0028)
 g.save();g.translate(base,centro);g.scale(u*a.d,u)
 // La pierna libre se recoge en dos articulaciones. El ángulo de la tibia
 // es independiente del tronco y del muslo, incluso durante la picada.
 const falda=j===3||j===7,abrigo=j===0||j===14
 const union=falda?133:abrigo?131:etapa===0?(j===13?134:117):j===2||j===17?115:106,rod=139
 const flex=win(t,0,first,last,25)*(.26+.74*suelo)
 const retraso=vuelo?win(t,2,first+2,last+1,25)*suelo:0
 const muslo=-.21-(a.previo25?.71:.39)*flex-.13*recoge-.09*prepara-(vuelo?.095*sin(pi*flex)+.06*retro:0)
 const canilla=.36+(a.previo25?.69:.48)*flex+(a.previo25?0:.1*sin(pi*flex))+.19*recoge+.26*(retraso-flex)+(vuelo?.14*win(t,2,first+2,last-1,23):0)+.12*prepara
 const pintar=()=>g.drawImage(images[id],sx,sy,an,al,-hip,-92,w,194)
 // Se usa la misma pierna de atrás durante toda la rotación. Las máscaras
 // redondeadas se superponen en la rodilla para evitar huecos y esquinas.
 const [bx,by,bw,bh]=sheet.cells[j?11:5]
 const pierna=()=>g.drawImage(images[id],bx,by,bw,bh,-p[2],-92,bw*194/bh,194)
 const x=p[3]-p[2],y=rod-92,rad=falda?7:j===8?13:j===2||j===19?8:10
 g.save()
 // El pivote del muslo viaja con la pelvis, incluso al inclinarse en picada.
 if(a.previo25){g.translate(0,union-99);g.rotate(muslo);g.translate(0,99-union)}
 else{
  const cadera=union-97
  g.rotate(ang);g.translate(0,cadera);g.rotate(muslo-ang);g.translate(0,-cadera)
 }
 g.save()
 g.beginPath();g.moveTo(x-rad,union-94);g.quadraticCurveTo(x,union-103,x+rad,union-94)
 g.lineTo(x+rad,y);g.arc(x,y,rad,0,pi);g.closePath();g.clip()
 pierna()
 g.restore()
 g.translate(x,y);g.rotate(canilla-muslo);g.translate(-x,-y)
 g.beginPath();g.arc(x,y,rad,pi,2*pi);g.lineTo(x+rad+7,y+21)
 g.lineTo(x+35,103);g.lineTo(x-40,103);g.lineTo(x-rad-8,y+18)
 g.closePath();g.clip()
 if(j===0){
  // El zapato frontal de la pose de pie pasa a perfil al recoger la rodilla.
  g.save();g.beginPath();g.rect(-50,0,100,92);g.clip();pierna();g.restore()
  g.drawImage(images[id],316,429,109,55,-18,85,37,18.7)
 }else pierna()
 g.restore()
 // El apoyo del torso se mantiene fijo al pasar de rodilla alta a extensión.
 g.rotate(ang)
 g.beginPath()
 g.moveTo(-hip-1,-93);g.lineTo(w-hip+1,-93);g.lineTo(w-hip+1,103)
 const corte=etapa===0?[60,45,53,54,50,46,56,51,83,55,59,50,53,50,58,56,60,61,52,49,60,50,83][j]-hip:abrigo?44:30
 g.lineTo(corte,103);g.lineTo(corte,union-92)
 g.quadraticCurveTo(0,union-80,-24,union-92)
 g.lineTo(-hip-1,union-92);g.closePath();g.clip();pintar()
 g.restore()
 if(p1===p2)textAt(a.side?(mode===1?'J2':mode===3?'PRÁCTICA':'CPU'):'J1',a.x,Math.max(142,centro-226),18,a.side?blue:gold)
 return true
}
