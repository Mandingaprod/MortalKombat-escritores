// Las letras internas coinciden con txt9. P y E son puños, K y L patadas.
// Orden de la plantilla. Nombre, teclas, alcance extra, fuerza, plan y distancia de presión.
const estilos25=[
 ['La pluma y la espada','PEK',  2, 2,'muralla',204],
 ['Filo de la noche',    'PLP', -7,-1,'salida',184],
 ['Salto de casillero',  'EPK', 14, 0,'largo',248],
 ['Resaca',              'LPK',  0, 0,'aire',218],
 ['Duelo de cuerpos',     'ELE',  1, 2,'cerco',164],
 ['El juguete rabioso',  'PEP',  2, 1,'presión',179],
 ['El jardín bifurcado', 'LEK',  0, 2,'réplica',201],
 ['La furia',            'EPL', -5, 0,'barrida',216],
 ['Punto de fuga',       'PLK',  5, 0,'distancia',258],
 ['Fin de capítulo',     'LPE',  0, 0,'aire',190],
 ['Doble exposición',    'ELP',  3, 0,'réplica',210],
 ['Misteriosa Buenos Aires','KPL',8, 1,'distancia',267],
 ['Último asalto',       'LEP',  6, 1,'presión',175],
 ['El río sin orillas', 'EKP',  2, 1,'pausa',209],
 ['Excursión',           'PEL',  5, 1,'cerco',189],
 ['Corte y montaje',     'EKE', -2, 0,'salida',186],
 ['Descenso a Cacodelphia',     'LLK',  5, 2,'largo',253],
 ['Ida y vuelta',        'EEL',  3, 1,'muralla',206],
 ['Doble lectura',       'PPL',  4, 0,'réplica',217],
 ['A campo abierto',     'LLP',  6, 1,'carrera',180]
].map(([nombre,serie,alcance,fuerza,plan,dist])=>({nombre,serie,alcance,fuerza,plan,dist}))
const tecla25={jab:'P',body:'E',kick:'K',shin:'L'}
const golpe25={P:'jab',E:'body',K:'kick',L:'shin'}
function alcance25(a,m){
 const q=attacks[m]
 if(!q||m==='grab'||m==='power')return q
 const delta=estilos25[a.who].alcance
 return {...q,reach:q.reach+delta}
}
// El prefijo se mantiene solo mientras haya continuidad real entre ataques.
function prefijo25(a,key){
 if(!a.attack||a.y||a.launch||a.stun||a.down||a.bind||a.landed&&!a.combo)return ''
 let s=a.serie25||''
 if(!s)return ''
 for(const m of [...a.queue.map(o=>o.key),key])s+=tecla25[m]||(m==='cross'?'E':'-')
 return estilos25[a.who].serie.startsWith(s)?s:''
}
function preparar25(a,m){
 const previo=a.attack&&a.landed&&a.combo&&a.combo<3?a.serie25||'':''
 const letra=tecla25[m]||(m==='cross'&&previo==='E'?'E':'')
 a.serie25=(!a.y&&letra&&estilos25[a.who].serie.startsWith(previo+letra))?previo+letra:''
 a.desde25=a.attack&&a.landed?a.attack:''
}
function enlace25(a,b,m){
 if(!a.attack||!b.stun||!a.combo||a.combo>=3||!a.landed||a.y||!a.serie25||a.serie25.length!==a.combo)return false
 const sig=estilos25[a.who].serie[a.combo]
 return (tecla25[m]===sig||m==='cross'&&sig==='E'&&a.serie25==='E')&&a.age>=attacks[a.attack].first+2
}
function firma25(a,b,m){
 return a.combo===2&&b.stun>0&&a.serie25?.length===3&&a.attack===m&&!a.y&&m!=='power'
}
// Tres trazos breves en el punto de impacto. Sin golpes ni daño adicionales.
function firmaVisual46(a){
 const marca=a.trazo46,t=tick-a.firma25
 if(!marca||t<0||t>=26)return
 const color=a.side?blue:gold,k=1-S(t,10,26)
 g.save();g.translate(marca.x,marca.y);g.scale(marca.dir,1)
 g.globalAlpha*=k
 for(let i=0;i<3;i++){
  const u=reduce28?1:S(t+3-2*i,0,9)
  if(!u)continue
  const x=-58+16*i,y=36+9*i
  const p=[x,y,x+40*u,y-49*u,x+(114-i*9)*u,y-(100+i*4)*u]
  line(p,12-i*2,ink,.86);line(p,6-i,color);line(p,1.6,cream)
  if(!reduce28)for(let j=0;j<6;j++){
   const d=rand(47*i+j)
   oval(p[4]+(13+39*d)*u,p[5]+(rand(83*i+j)-.5)*52*u,1+3*d,1+2*d,color,u)
  }
 }
 g.restore()
}
function golpeFinal25(a,b,dir,m,x,y){
 const estilo=estilos25[a.who]
 a.firma25=tick;a.trazo46={x,y,dir}
 // Una patada a la tibia quita el apoyo, un directo levanta, el resto aleja.
 b.vy=m==='shin'?2.6:m==='jab'?8.7:m==='kick'?6.1:4.6
 b.vx=dir*((m==='kick'?19:m==='body'?16:12)+estilo.fuerza)
 note10(a,estilo.nombre.toUpperCase(),62)
 effect('cierre',a.who,.82)
}
function fila25(i){
 const e=estilos25[i]
 rect(77,467,1126,47,'#342b25')
 rect(77,467,4,47,gold)
 textAt(e.nombre,93,497,21,gold,'left',true,0,306)
 for(let dev=0;dev<4;dev++)textAt(txt9(e.serie,1,dev).split('  ').join('  ·  '),[491,671,872,1082][dev],497,21,cream,'center',false,0,181)
 textAt('COMBO PROPIO     /     '+e.plan.toUpperCase()+'     ·     A CORTA DISTANCIA',92,456,15,gold,'left',false,1.6)
}
function practica25(a,dev){
 const e=estilos25[a.who]
 const t=a.firma25==null?Infinity:tick-a.firma25,exito=t>=0&&t<62
 const n=exito?3:a.attack&&a.serie25?Math.max(0,a.serie25.length-(!a.landed||!a.combo?1:0)):0
 const titulo=exito?'¡'+e.nombre+'!   ·   '+a.total+' de daño':e.nombre
 textAt(titulo,590,187,19,exito?blue:cream,'right',false,0,388)
 for(let j=0;j<3;j++){
  const x=626+j*48
  rect(x-19,164,38,30,j<n?blue:'#393642')
  textAt(txt9(e.serie[j],1,dev),x,186,19,j<n?ink:gold,'center',false,0,34)
 }
}

// Las poses de salto tienen recortes de alturas distintas. Se compensa la
// distancia de las rodillas al pecho para mantener la cabeza sobre un arco.
function salto25(a){
 if(a.who<2||a.previo25||a.sway9!==undefined||a.down||a.stun||a.split||a.attack||a.guard||a.bind||a.ret12||clinch)return false
 const p=huellas23.get(a),h=tall9[a.who]
 if(!a.y){
  const queda=p?.caida??a.land
  if(!a.launch&&!queda)return false
  if(!a.previo30&&!a.launch&&queda<=4){
   const p=marcha26(a,0),q=S(queda,0,5)
   p.dy+=q*12;p.dx+=3*q;p.ang+=.065*q
   return figura26(a,p)
  }
  const flex=a.launch?[0,.41,1,.54][a.launch]:win(queda,0,4,6,perfiles[a.who][6]+6)
  if(flex>.72)return pose22(a,'B',0,.885,6,.048*flex)
  return pose22(a,'paso',3,.985-.09*flex,5*flex,.057*flex)
 }
 const v=abs(a.vy),avance=Math.max(-1,Math.min(1,(a.air||0)*a.d/6))
 const carga=S(a.y,12,146),tuck=1-S(v,1,6)
 const largo=1-.04*carga-.053*tuck-(a.previo30?0:.024*sin(pi*carga))
 const alto=v<4?.718:v<8?.836:.97
 const y=h*(alto-largo)
 // Evitar que la pose de aterrizaje baje del piso.
 const dy=Math.min(a.y,y),dx=avance*(a.previo30?9:9+5*tuck)
 const ficha=v<4?['B',5]:v<8?['paso',4]:['B',4]
 if(!a.previo30)return arco32(a,ficha[0],ficha[1],h*alto,dx,dy,carga)
 render9(a,ficha[0]+a.who,ficha[1],h*alto,0,dx,dy)
 return true
}
// La pierna de apoyo se dobla tras recibir una patada baja. El siguiente
// golpe nace de la recuperación del anterior, sin intercalar una guardia.
function transicion25(a){
 if(a.previo25||a.sway9!==undefined||a.y||a.split||a.bind||a.down||clinch)return false
 if(a.stun&&a.hit19?.m==='shin'){
  const t=a.hit19.duracion-a.stun,q=win(t,-1,5,7,a.hit19.duracion)
  if(!a.who)return pose22(a,'impacto',q<.5?3:4,.819,-12*q,-.079*q)
  return q<.52?pose22(a,'B',6,.975,-10*q,-.08*q):pose22(a,'B',0,.901,-13*q,-.114*q)
 }
 if(a.stun||!a.attack||!a.desde25||a.age>3||a.attack==='power')return false
 if(a.desde25==='body'&&a.attack!=='sweep')return agachar22(a,4-a.age)
 if((a.desde25==='shin'||a.desde25==='kick')&&a.attack!=='kick')
  return patada22({...a,attack:'kick',age:19+a.age*4})
 return false
}

// El plano se abre sobre la línea de apoyo. Pies, sombras, proyectiles
// y chispas comparten la cámara. El tablero mantiene su tamaño de lectura.
function plano25(){
 const altura=Math.max(...actors.map(a=>a.y))
 return 1-.185*S(altura,5,173)
}
