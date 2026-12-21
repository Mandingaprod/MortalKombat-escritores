// Se guarda en el luchador, de modo que cada asalto empieza sin información.
// No se miran las teclas, la cola ni los movimientos que aún no se ven.
function memoria25(a,b){
 const h=a.memoria25??={lista:[],turno:-1,salto:false,espera:0}
 const aire=b.y>28&&!b.down&&!b.stun&&!b.bind
 const nuevo=aire&&!h.salto
 h.salto=aire
 if(nuevo)h.lista.push({t:tick,m:'salto'})
 if(b.attack&&b.age>=4&&b.turn!==h.turno){
  h.turno=b.turn
  if(!aire&&!b.y)h.lista.push({t:tick,m:b.attack})
 }
 while(h.lista.length>6||h.lista.length&&tick-h.lista[0].t>270)h.lista.shift()
 const ult=h.lista.at(-1)
 h.patron=''
 if(ult&&tick-ult.t<=96){
  const n=h.lista.filter(x=>x.m===ult.m).length
  if(n>=3||n===2&&h.lista.at(-2).m===ult.m)h.patron=ult.m
 }
 return h
}
function respuesta25(a,b,dx,u){
 const h=a.memoria25
 if(!h?.patron||a.y||b.stun||b.down||b.bind||h.espera>tick||dx>350)return false
 if(u>=valor21(a,.09,.39,.71))return false
 const m=h.patron
 if(m==='salto'){
  if(!b.y||b.vy>3||dx>244)return false
  if(dx<203&&b.y>58)queueInput(a,'upper')
  else ai.guard='high'
 }else if(m==='grab'){
  if(dx>212||a.lock12||!retroceso12(a))return false
 }else if(m==='power'){
  if(!b.attack||b.age<6)return false
  if(dx<217)queueInput(a,'jab')
  else ai.guard='high'
 }else{
  if(dx>alcance25(b,m).reach+42)return false
  // Se anticipa al patrón aun cuando el próximo ataque vaya a otra altura.
  ai.guard=attacks[m].level
 }
 ai.next=tick+Math.round(valor21(a,19,15,11))
 h.espera=tick+38
 return true
}
// Solo se decide continuar después de confirmar cada contacto.
function continuar25(a,b){
 if(!a.landed||a.y||!b.stun||!a.combo||a.combo>=3||a.queue.length||a.aiChain===a.turn)return false
 if(!a.serie25||a.serie25.length!==a.combo)return false
 if(a.age<attacks[a.attack].first+1)return true
 if(Math.random()>=valor21(a,.21,.64,.91)){a.aiChain=a.turn;return true}
 a.aiChain=a.turn
 const tecla=estilos25[a.who].serie[a.combo]
 queueInput(a,tecla==='E'&&a.serie25==='E'?'cross':golpe25[tecla])
 return true
}
function plan25(a,b,dx,h,v,hit){
 const {plan,dist,serie}=estilos25[a.who]
 const decision=valor21(a,.34,.64,.86)
 const paso=(d,n)=>{ai.move=d;ai.next=tick+n;return ai}
 const fondo=a.d>0?a.x-126:1154-a.x
 if(b.y>45&&b.vy<4&&dx<197&&h<decision*.82)return hit('upper')
 if(b.y||b.bind||b.down||b.attack&&b.age<4)return
 const contragolpe=b.attack&&b.age>ventana18(b).last&&!b.landed
 if(contragolpe&&dx<222&&h<decision){
  if(dx<193&&['muralla','réplica','cerco'].includes(plan))return hit('upper')
  return hit('jab')
 }
 if(b.attack)return
 if(plan==='aire'&&dx>280&&dx<(a.who===3?378:452)&&v<(a.who===3?.21:.40)){ai.move=a.d;return hit('jump')}
 if(plan==='carrera'&&a.run11>=14&&dx<249)return hit('jab')
 if(plan==='réplica'&&a.copy11&&a.until11>=tick&&dx<attacks[a.copy11].reach&&v<.8)return hit(a.copy11)
 if(plan==='cerco'&&dx<(a.who===14?206:181)&&b.guard&&h<decision)return hit('grab')
 if([1,2,11,12,15,16].includes(a.who)&&dx<222&&v<valor21(a,.09,.16,.2))return hit('jab')
 if(a.who===16&&dx>236&&dx<=270&&b.guard!=='high'&&v<valor21(a,.3,.49,.56))return hit('kick')
 if(a.who===4&&dx>185&&dx<252&&v<.21)return hit('cross')
 if(a.who===9&&dx<=218&&v<.26)return hit('jab')
 if(plan==='barrida'&&dx<275&&dx>202&&b.guard!=='low'&&v<valor21(a,.21,.38,.48))return hit('sweep')
 if(['salida','distancia','largo'].includes(plan)&&dx<dist-17&&fondo>98&&v<.48)return paso(-a.d,8)
 if(['muralla','pausa','réplica'].includes(plan)&&dx<275&&!b.stun&&v<.19){
  ai.guard=h<.35?'low':'high';ai.next=tick+9;return ai
 }
 if(b.guard==='high'&&dx<=229&&v<decision)return hit('shin')
 if(b.guard==='low')return
 if(['distancia','largo'].includes(plan)&&dx>236&&dx<283&&h<decision)return hit('kick')
 if(dx>dist+14&&dx<338&&v<.53)return paso(a.d,Math.min(13,Math.ceil((dx-dist)/marcha(a,true))))
 if(dx<=203&&v<decision*.71)return hit(golpe25[serie[0]])
 if(dx<228&&h<.16)return hit('shin')
}
