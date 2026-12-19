// Avance, retroceso, impulso vertical, control horizontal del salto y recuperación al caer.
// La orientación y las distancias se resuelven en coordenadas de la arena, no de la pantalla.
const perfiles=[
 ['Guardia firme','Al bloquear, cede un cuarto del terreno habitual.',5.25,4.10,13.9,.92,5],
 ['Entrada y salida','El puño se recupera antes. Retrocedé tras pegar.',6.8,6.5,14.6,1.10,3],
 ['Zancada larga','El cruzado cubre más terreno. Aprovechá el salto largo.',6.15,4.6,15.4,1.31,6],
 ['En caída','La patada en el descenso suma 4 de daño.',6.15,5.2,15.1,1.14,3],
 ['Cuerpo a cuerpo','De cerca, el cruzado inicial suma 4 de daño.',5.3,3.95,13.8,.91,6],
 ['Contra las cuerdas','Con 35 de vida o menos, el puño suma 2 de daño.',6.05,4.65,14.2,1.02,4],
 ['Previsión','Un bloqueo justo acorta la espera de los aliados.',4.95,4.45,13.9,.91,5],
 ['A ras del suelo','La barrida se recupera antes, incluso si falla.',6.25,5.25,14.5,1.06,3],
 ['Distancia de seguridad','Al bloquear de pie, empuja al atacante hacia atrás.',5.55,5.35,14,.94,4],
 ['Cambio de ritmo','Salta bajo, aterriza rápido y gira mejor en el aire.',6.65,5.6,13.8,1.13,1],
 ['Réplica','Devolvé el mismo golpe recibido para sumar 3 de daño.',5.9,4.95,14.5,1.05,4],
 ['A distancia','Una patada en el límite del alcance suma 3 de daño.',5.6,4.25,14,.99,5],
 ['Sin pausa','Tras derribar, avanza más rápido por unos instantes.',6,4.7,14.1,1,4],
 ['Demora','Un golpe al cuerpo deja más tiempo para encadenar otro.',5.45,4.45,14.2,.97,4],
 ['Paso medido','Un paso al agarrar permite llegar desde más lejos.',5.75,4.6,14.3,1,4],
 ['Continuidad','Un segundo golpe seguido prolonga el aturdimiento.',6.15,5.15,14.3,1.08,3],
 ['Patada de arrastre','Una patada de pie empuja más lejos al rival.',5.35,4.25,14,.96,5],
 ['Respuesta','Tras un bloqueo justo, el cruzado suma 4 de daño.',5.85,4.65,14.2,1,4],
 ['Lectura del rival','Si castigás un ataque fallido, sumás 6 en vez de 3.',5.8,5.05,14.1,1.04,4],
 ['A la carrera','Avanzá sin parar para ganar velocidad y alargar el puño.',6.15,4.95,14.6,1.12,3]
]
function marcha(a,forward){
 const p=perfiles[a.who]
 if(!forward)return p[3]
 if(a.who===19&&a.run11>=14)return p[2]+1.85
 if(a.who===12&&a.rush11>=tick)return p[2]+1.8
 return p[2]
}
function prepararEstilo(a,m){
 a.sprint11=a.who===19&&a.run11>=14&&m==='jab'
 a.run11=0
 if(m==='grab')a.step11=a.who===14
}
function pasoAtaque(a,m){
 if(m==='grab'&&a.step11)return 3
 if(m==='cross')return a.who===2?7.3:3
 if(m==='jab')return a.sprint11?6:1.65
 return m==='kick'?1.65:0
}
function finAtaque(a,m){
 if(a.who===1&&m==='jab')return 14
 if(a.who===7&&m==='sweep')return 29
 return attacks[m].end
}
function premio11(a,b,m){
 if(m==='power'||m==='grab')return 0
 let dx=abs(a.x-b.x)
 switch(a.who){
  case 3:return m==='kick'&&a.y>0&&a.vy<0?4:0
  case 4:return m==='cross'&&dx<=184&&!b.stun?4:0
  case 5:return a.hp<=35&&m==='jab'?2:0
  case 10:return a.copy11===m&&a.until11>=tick?3:0
  case 11:return m==='kick'&&dx>=244?3:0
  case 17:return m==='cross'&&a.riposte11>=tick?4:0
 }
 return 0
}
function bloqueo11(a,b,m,precise){
 if(m==='power')return
 if(b.who===0)b.vx*=.25
 if(b.who===8&&b.guard==='high')a.vx=-a.d*9
 if(precise&&b.who===6&&b.friendCD)b.friendCD=Math.max(0,b.friendCD-96)
 if(precise&&b.who===17)b.riposte11=tick+43
}
function impacto11(a,b,m,down){
 b.run11=0;b.riposte11=-1
 if(a.who===12&&down)a.rush11=tick+55
 if(m==='power'||m==='grab')return
 if(b.who===10){b.copy11=m;b.until11=tick+104}
 if(a.who===10&&m===a.copy11)a.copy11=''
 if(a.who===17&&m==='cross')a.riposte11=-1
 if(a.who===16&&m==='kick'&&!a.y&&!down)b.vx*=1.68
 if(down)return
 let extra=a.who===13&&m==='body'?8:a.who===15&&a.combo===2?6:0
 b.stun+=extra;b.shock8+=extra
}
function ficha11(i,active){
 let p=perfiles[i]
 textAt(active?p[0].toUpperCase():'JEFE FINAL',270,582,18,active?gold:blue,'center',false,2)
 textAt(active?p[1]:'Vencé a Borges en Arcade para desbloquearlo.',270,607,17,cream,'center',false,0,444)
 if(active){
  for(let j=0;j<3;j++){
   let x=69+j*141,pts=[(p[2]-4.6)/2.4,(p[3]-3.5)/3.2,(p[4]-13.35)/2.15][j]
   textAt(['AVANCE','RETROCESO','SALTO'][j],x,631,13,cream,'left',false,1)
   rect(x,638,117,5,'#5d5151');rect(x,638,117*clamp(pts),5,j===2?gold:blue)
  }
 }
}
function tactica11(a,b,dx,h){
 if(a.y||a.attack||b.down||b.attack||a.stun||a.bind)return ''
 switch(a.who){
  case 0:if(dx<228&&h<.36)return 'cross';break
  case 1:if(dx<211&&h<.52)return 'jab';break
  case 2:if(dx>254&&dx<286&&h<.64)return 'cross';break
  case 4:if(dx<=203&&h<.62)return 'cross';break
  case 5:if(a.hp<=35&&dx<216&&h<.56)return 'jab';break
  case 7:if(dx<263&&h<.42&&b.guard!=='low')return 'sweep';break
  case 10:if(a.copy11&&tick<=a.until11&&dx<attacks[a.copy11].reach&&h<.65)return a.copy11;break
  case 11:if(dx>=264&&dx<292&&h<.7)return 'kick';break
  case 13:if(dx<213&&h<.49)return 'body';break
  case 14:if(dx<208&&b.guard&&h<.78)return 'grab';break
  case 16:if(dx<285&&h<.51)return 'kick';break
  case 17:if(dx<250&&a.riposte11>=tick)return 'cross';break
  case 19:if(a.run11>=14&&dx<244)return 'jab';break
 }
 return ''
}
