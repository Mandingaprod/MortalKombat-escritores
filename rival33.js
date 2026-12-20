// Distancia de iniciativa, guardia, paso atrás, réplica y golpe preferido.
// Se usa el mismo reloj y la misma cola que con el teclado. Cada round crea luchadores nuevos.
const temperamentos33=[
 [212,.80,.10,.73,'cross'],[199,.40,.51,.54,'jab'],[260,.44,.35,.58,'cross'],
 [274,.38,.34,.43,'kick'],[164,.48,.06,.69,'cross'],[175,.25,.09,.47,'jab'],
 [212,.77,.24,.82,'shin'],[225,.46,.26,.57,'sweep'],[259,.81,.17,.52,'kick'],
 [218,.33,.46,.44,'shin'],[209,.64,.26,.72,'body'],[265,.56,.39,.49,'kick'],
 [183,.32,.29,.62,'shin'],[208,.67,.19,.71,'body'],[182,.51,.14,.55,'grab'],
 [197,.42,.41,.59,'body'],[255,.58,.18,.61,'kick'],[214,.78,.11,.78,'cross'],
 [224,.68,.32,.96,'jab'],[170,.29,.21,.43,'shin']
]
function lectura33(a,b,dx){
 const h=a.lectura33??={visto:-1,espera:0,proximo:0,ciclo:0}
 if(a.down||a.stun||a.bind){h.replica=null;h.cebo=null}
 if(a.y||a.attack||a.stun||a.down||a.ret12||a.land||a.launch||a.bind||a.guardHit||
   a.queue.length||a.call12||a.split||clinch)return
 const [,bloq,paso,contra,arma]=temperamentos33[a.who]
 const m=b.attack,q=attacks[m]
 const disponible=m&&b.age>=3&&m!=='power'&&!b.landed
 // Una observación por ataque. Un fallo de lectura no genera otro sorteo
 // cada cuadro. Recuperarse de un bloqueo también habilita una respuesta.
 if(disponible&&h.visto!==b.turn){
  h.visto=b.turn
  h.espera=Math.max(4,Math.round(valor21(a,12,7,4))+(a.who===18?-1:0)+Math.floor(Math.random()*3))
  h.intento=false
 }
 const r=h.replica
 if(r&&(tick>r.hasta||b.down||b.stun||b.turn!==r.turno))h.replica=null
 if(h.replica&&tick>=r.desde&&(!m||b.age>ventana18(b).last)&&!b.y){
  h.replica=null
  if(Math.random()<valor21(a,.24,.69,.94)*contra&&dx<=277){
   const golpes=[...(a.who===17&&a.riposte11>=tick?['cross']:[]),
    ...(a.who===10&&a.copy11&&a.until11>=tick?[a.copy11]:[]),
    ...(a.who===18?['jab','cross']:[]),arma,'jab','cross','kick']
   const tipo=golpes.find(k=>k!=='grab'&&dx<=alcance25(a,k).reach)
   if(tipo){
    queueInput(a,tipo)
    ai={next:tick+9,move:0};return ai
   }
  }
 }
 if(!disponible||h.intento||b.age<h.espera||b.age>ventana18(b).last||dx>ventana18(b).reach+31)return
 h.intento=true
 const u=Math.random(),nivel=valor21(a,.33,.68,.91)
 const espacio=a.d===1?a.x-126:1154-a.x
 const margen=ventana18(b).first-b.age
 if((m==='grab'||u<paso*nivel)&&espacio>118&&margen>=3&&!b.y&&!a.lock12&&retroceso12(a)){
  h.replica={desde:tick+21,hasta:tick+31,turno:b.turn}
  return ai={next:tick+1}
 }
 if(m!=='grab'&&u<nivel*(bloq+.29)){
  h.replica={desde:tick+4,hasta:tick+30,turno:b.turn}
  return ai={move:0,guard:q.level,next:tick+Math.max(5,ventana18(b).last-b.age+2)}
 }
}
// Las iniciativas duran un número acotado de cuadros. Se pueden interrumpir.
function iniciativa33(a,b,dx,u,v,hit){
 const h=a.lectura33
 if(!h||a.split||a.call12||a.queue.length||b.y||b.bind||b.stun||b.down||b.attack||a.y)return
 const [dist,,,,arma]=temperamentos33[a.who]
 const atras=(a.d===1?a.x-126:1154-a.x)>108
 function paso(signo,n,guard=''){
  ai.move=signo*a.d;ai.next=tick+n;ai.guard=guard
  return ai
 }
 if(h.cebo){
  const fin=h.cebo;h.cebo=null
  if(tick<=fin&&dx<272)return hit(dx<221?'shin':'kick')
 }
 if(tick<h.proximo||dx<156||dx>520||u>=valor21(a,.29,.48,.51))return
 h.proximo=tick+Math.round(valor21(a,66,45,32))
 h.ciclo++
 const j=a.who
 if(j===5||j===19||j===4||j===14){
  if(dx>dist+16)return paso(1,Math.min(j===19?19:13,Math.ceil((dx-dist)/marcha(a,true))))
  if((j===14||j===4)&&b.guard)return hit('grab')
  return hit(b.guard==='high'?'body':j===5&&h.ciclo%3===0?'cross':arma)
 }
 if(j===12&&dx>197&&dx<355&&atras){
  a.gesto30=tick-9
  h.cebo=tick+28
  return paso(0,15)
 }
 if(j===9){
  // Aira alterna entre cambio de distancia, salto corto y entrada baja.
  const opcion=(h.ciclo+Math.floor(v*3))%3
  if(opcion===0&&dx>=215){ai.move=a.d;return hit('jump')}
  if(opcion===1&&atras)return paso(-1,7)
  return dx<232?hit('shin'):paso(1,10)
 }
 if(j===3&&dx>269&&dx<451){ai.move=a.d;return hit('jump')}
 if(j===7&&dx>195&&dx<270&&b.guard!=='low')return hit('sweep')
 if([0,6,10,13,17,18].includes(j)&&dx<300){
  if(j===10&&a.copy11&&a.until11>=tick&&dx<=attacks[a.copy11].reach)return hit(a.copy11)
  if(j===18&&atras&&dx<205)return paso(-1,6)
  if(v<.62)return paso(0,j===13?13:8,attacks[a.memoria25.patron]?.level==='low'?'low':'high')
 }
 if([1,15,8,11,16,2].includes(j)&&dx<dist-18&&atras)return paso(-1,j===15?5:8)
 if(dx>dist+28)return paso(1,Math.min(12,Math.ceil((dx-dist)/marcha(a,true))))
 if(dx<=alcance25(a,arma).reach)return hit(b.guard==='high'&&dx<223?'body':arma)
}
