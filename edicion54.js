// Desafíos de un solo jugador. No intervienen en la ruta ni en los premios de Arcade.
const pruebas54=[
 ['Rayuela',2,22,12,'Del suelo al cielo','Solo hacen daño tus golpes en el aire.','Saltá hacia tu rival y atacá antes de tocar el piso.'],
 ['Operación Masacre',20,5,17,'A contrarreloj','Tenés 30 segundos por asalto. Al agotarse el tiempo, perdés.','Usá el negativo de Walsh para frenar a Arlt.'],
 ['El limonero real',13,18,11,'La siesta','El rival recupera vida si lo dejás descansar tres segundos.','Alterná golpes cortos y ataques a distancia.'],
 ['Los sorias',21,9,13,'El libro interminable','Empezás cada asalto con media barra de vida.','Usá el alcance de Laiseca para mantener a Aira a distancia.'],
 ['Kalpa Imperial',22,2,5,'Las fronteras','Solo podés hacer daño desde la derecha de tu rival.','Saltá sobre Cortázar o cruzá la frontera con un portal.'],
 ['La ciudad ausente',18,20,9,'Sin máquinas','Jugá sin especiales. Walsh conserva los suyos.','Acercate y encadená los tres golpes de Doble lectura.']
]
let reto54=-1,logros54=[],ficha54=0,hoja54=0,datos54=[],local54=true,contar54=false,remate54=false
const clave54='letramuerta.historial.v1'
function cargar54(){
 let v
 try{v=JSON.parse(localStorage.getItem(clave54))}catch{}
 logros54=pruebas54.map((_,j)=>v?.retos?.[j]===true)
 // Individual, J1 y J2 locales, mi lado en línea. Una fila por escritor.
 datos54=Array.from({length:4},(_,i)=>roster.map((_,j)=>[0,1,2].map(k=>{
  const z=v?.datos?.[i]?.[j]?.[k]
  return Number.isSafeInteger(z)&&z>0?z:0
 })))
}
cargar54()
function cerrar54(){
 if(!contar54||winIndex<0||score[winIndex]!==2||mode===3)return
 contar54=false
 if(reto54>=0&&!winIndex)logros54[reto54]=true
 for(const a of actors){
  if(red40?a.side!==red40.lado:mode!==1&&a.side)continue
  const fila=datos54[red40?3:mode===1?1+a.side:0][a.who]
  fila[+(a.side!==winIndex)]++
  if(a.side===winIndex&&remate54)fila[2]++
 }
 try{localStorage.setItem(clave54,JSON.stringify({datos:datos54,retos:logros54}));local54=true}catch{local54=false}
}
function abrir54(j=0){
 limpiar54();contar54=false;reto54=-1;salirMesa53();trajes54=[-1,-1];goTo('desafios');cursor=j
}
function jugar54(j){
 const [,i,k]=pruebas54[j]
 reto54=j;mode=0;p1=i;p2=k;pick=0;drill=0;lesson=-1;edicion27=0
 newDuel()
}
function controles54(resultado){
 if(!resultado)return ['Seguir jugando','Ver desafíos','Volver al inicio']
 return [winIndex===0?'Siguiente desafío':'Reintentar','Ver desafíos','Volver al inicio']
}
function accion54(){
 if(cursor===2)return goTo('inicio')
 if(cursor===1)return abrir54(reto54)
 if(screenName==='pausa')return goTo('duelo')
 jugar54(winIndex===0?(reto54+1)%pruebas54.length:reto54)
}
function lista54(){
 const v=pruebas54[cursor],a=v[1],b=v[2]
 cabecera53('Desafíos literarios',logros54.filter(Boolean).length+' de '+pruebas54.length+' completados     ·     Ganá dos asaltos')
 for(let i=0;i<pruebas54.length;i++){
  const y=216+i*63,c=i===cursor
  rect(68,y-29,437,56,c?'#792820':'#141926')
  border(68,y-29,437,56,c?gold:'#544434')
  textAt('0'+(i+1),103,y+7,18,gold)
  textAt(pruebas54[i][0],138,y+8,24,cream,'left',true,0,311)
  if(logros54[i])diamond(474,y,8,blue)
  buttons.push([68,y-29,437,56,()=>{cursor=i}])
 }
 rect(539,187,672,371,'#10131f',.96);border(539,187,672,371,bronce28)
 const x=875
 textAt(v[4],x,238,35,papel28,'center',true)
 textAt('J1     /     '+shortName(a).toUpperCase(),722,284,17,gold,'center',false,1,262)
 diamond(x,277,5,gold)
 textAt('CPU     /     '+shortName(b).toUpperCase(),1026,284,17,blue,'center',false,1,262)
 line([575,312,1175,312],1,bronce28)
 textAt(v[5],x,362,23,cream,'center',true,0,604)
 textAt(v[6],x,406,20,blue,'center',false,0,606)
 textAt('ESCENARIO     /     '+places[v[3]][0].toUpperCase(),x,469,15,gold,'center',false,1,591)
 textAt(logros54[cursor]?'Superado':'Pendiente',x,520,20,logros54[cursor]?blue:cream)
 btn(286,615,437,'Volver',false,()=>goTo('inicio'))
 btn(875,615,672,'Jugar   ·   '+levels[difficulty],true,()=>jugar54(cursor))
 pie53('↑ ↓    Obra       /       ← →    Dificultad       /       Enter o A    Jugar       /       Esc o B    Volver')
}
function cifras54(){
 const tabla=datos54[ficha54].map(([v,d,f],i)=>({i,v,d,f,n:v+d})).sort((a,b)=>b.n-a.n||b.v-a.v||a.i-b.i)
 const total=k=>tabla.reduce((s,v)=>s+v[k],0)
 const favorito=tabla[0].n?shortName(tabla[0].i):'Sin duelos'
 cabecera53('Estadísticas',['Individual  ·  CPU, Arcade y desafíos','Local  ·  J1','Local  ·  J2','Online  ·  Mi lado'][ficha54])
 ;[['VICTORIAS',total('v')],['DERROTAS',total('d')],['REMATES',total('f')],['FAVORITO',favorito]].forEach(([s,v],i)=>{
  const x=219+i*281
  rect(x-134,168,268,87,'#171b28');border(x-134,168,268,87,'#564531')
  textAt(s,x,196,16,gold,'center',false,1.7);textAt(v,x,235,30,cream,'center',true,0,241)
 })
 const cols=[119,603,775,944,1114]
 ;['Escritor','Duelos','Victorias','Derrotas','Remates'].forEach((s,i)=>textAt(s,cols[i],295,19,gold,i?'center':'left'))
 tabla.slice(8*hoja54,8*hoja54+8).forEach(({i,n,v,d,f},j)=>{
  const y=330+33*j
  if(!(j%2))rect(85,y-22,1110,32,'#161c29')
  ;[shortName(i),n,v,d,f].forEach((s,k)=>textAt(s,cols[k],y,20,n?cream:'#a7a5aa',k?'center':'left',!k))
 })
 btn(258,611,345,'‹   Cambiar de modo   ›',false,()=>tecla54('ArrowRight'))
 btn(640,611,338,'Página   '+(1+hoja54)+' / 3',false,()=>tecla54('ArrowDown'))
 btn(1022,611,345,'Récords de Arcade',false,()=>goTo('records'))
 pie53('← →   Modo     /     ↑ ↓   Página     /     Esc o B   Volver     ·     '+(local54?'Duelos terminados desde 0.54':'Solo en esta sesión'))
}
function tecla54(k){
 const x=k==='ArrowRight'?1:k==='ArrowLeft'?-1:0,y=k==='ArrowDown'?1:k==='ArrowUp'?-1:0
 const ok=['Enter','Space','NumpadEnter'].includes(k)
 if(screenName==='desafios'){
  if(k==='Escape'){goTo('inicio');cursor=6;return}
  if(ok)return jugar54(cursor)
  cursor=(cursor+y+pruebas54.length)%pruebas54.length;difficulty=(difficulty+x+3)%3
 }else{
  if(k==='Escape'||ok||k==='KeyR')return goTo('records')
  ficha54=(ficha54+x+4)%4;hoja54=x?0:(hoja54+y+3)%3;previousMenu=''
 }
}
function aviso54(){
 return [actors[0].y?'En el aire · atacá':'Saltá para hacer daño','Ganá antes de que se agote el tiempo',
 'Piglia recupera vida si pasan 3 s sin recibir golpes','Media vida al inicio de cada asalto',
 actors[0].x>actors[1].x?'Lado correcto · atacá':'Pasá a la derecha de Cortázar','Sin especiales · usá el combo propio'][reto54]
}
function regla54(a,b){
 if(a.side)return true
 if(reto54===0&&!a.y||reto54===4&&a.x<=b.x){note10(a,reto54?'CRUZÁ AL OTRO LADO':'SALTÁ PARA ATACAR',48);return false}
 return true
}
// El entrenador observa la misma cola y la misma ventana de contacto que el combate.
function practica54(a){return mode===3&&lesson<0&&!a.side&&!finish9}
function consejo54(a,s,color=gold,t=88){
 a.pista54={s,color,hasta:tick+t}
}
function teclaCombo54(a,key){
 const letra=tecla25[key]||(key==='cross'?'E':'')
 if(!letra)return
 const e=estilos25[a.who].serie,b=actors[1]
 const anterior=a.paso54
 if(b.down||b.invulnerable||a.stun||a.down||a.land||freeze&&a.freno35===tick){
  consejo54(a,'Muy pronto · esperá la recuperación',red);return
 }
 if(a.y||a.launch||a.queue.some(v=>v.key==='jump')){consejo54(a,'El combo empieza de pie');return}
 const cola=a.queue.map(v=>tecla25[v.key]||(v.key==='cross'?'E':'-')).join('')
 const inicio=(a.attack?a.serie25||'':'')+cola
 if(inicio===e||a.attack&&!a.serie25){consejo54(a,'Muy pronto · dejá terminar el golpe',red);return}
 if(anterior&&anterior.i<3&&letra===e[anterior.i]&&tick-anterior.t<95&&(!inicio||!b.stun&&a.landed)){
  consejo54(a,'Tarde · encadená antes el siguiente golpe',red);a.paso54=null;return
 }
 if(!e.startsWith(inicio+letra)){
  a.paso54=null;consejo54(a,'Botón incorrecto · seguí el orden indicado',red);return
 }
 if(!inicio&&abs(b.x-a.x)>alcance25(a,golpe25[letra]).reach+25)consejo54(a,'Demasiado lejos · acercate',red)
 else consejo54(a,'Secuencia recibida   ·   '+(inicio.length+1)+' / 3',cream,38)
}
function contacto54(a,blocked,firma){
 if(!practica54(a))return
 if(blocked){a.paso54=null;consejo54(a,'Bloqueado · probá con el rival libre',red);return}
 if(firma){a.paso54=null;consejo54(a,'¡Combo completo!   ·   '+a.total+' de daño',blue,103);return}
 if(a.serie25&&a.combo===a.serie25.length&&a.combo<3){
  a.paso54={i:a.combo,t:tick}
  consejo54(a,'¡Ahora!   ·   '+txt9(estilos25[a.who].serie[a.combo],1,using9[0]?3:0),blue,24)
 }
}
function observar54(a,b){
 if(!practica54(a))return
 if(a.attack&&a.serie25&&!a.landed&&Math.floor(a.age)===ventana18(a).last){
  a.paso54=null
  consejo54(a,abs(a.x-b.x)>ventana18(a).reach?'Demasiado lejos · acercate':'No hubo contacto · esperá la apertura',red)
 }
 if(a.paso54&&!b.stun&&!b.down&&a.pista54?.color===blue)consejo54(a,'Tarde · encadená antes el siguiente golpe',red)
}
function ayuda54(a){
 const p=a.pista54
 const texto=p&&p.hasta>=tick?p.s:abs(a.x-actors[1].x)>212?(pads9[0]?'Acercate o usá LT + View para practicar de cerca':'Acercate o pulsá 6 para practicar de cerca'):'Seguí los tres botones de izquierda a derecha'
 rect(394,207,492,39,'#070a14',.91)
 textAt(texto,640,233,20,p&&p.hasta>=tick?p.color:cream,'center',false,.35,470)
}
// Los trajes se montan con las mismas coordenadas, escalas y puntos de apoyo del original.
const variantes54=['Edición de cierre','El joven Laiseca','La joven Gorodischer']
let trajes54=[-1,-1]
const lado54=()=>red40?red40.lado:pick
function cambiar54(){
 if(cursor<20||cursor>22||red40&&red40.yo!==null)return
 const j=lado54()
 trajes54[j]=trajes54[j]===cursor?-1:cursor;previousMenu=''
}
function guardarTraje54(j,i){
 if(trajes54[j]!==i)trajes54[j]=-1
}
function conTraje54(a,fn){
 if(!a||a.who<20||trajes54[a.side]!==a.who||!images['altficha'+(a.who+1)])return fn()
 const antes=images
 images=Object.create(antes)
 for(const t of [...tipos51,'andar','ficha']){
  const key=t+(t==='ficha'?a.who+1:a.who)
  if(antes['alt'+key])images[key]=antes['alt'+key]
 }
 try{return fn()}finally{images=antes}
}
function tela54(ctx,w,h,n,portada=false){
 const frame=ctx.getImageData(0,0,w,h),p=frame.data
 for(let i=0;i<p.length;i+=4){
  if(!p[i+3])continue
  const r=p[i],v=p[i+1],b=p[i+2],l=(r*2+v*3+b)/6
  // Dejar en su color la piel, los puños blancos y los reflejos de borde.
  if(n===0&&(r-v<14||l<63)&&l<168){p[i]=l*.64;p[i+1]=l*1.09;p[i+2]=l*1.32}
  if(n===1&&r>v*1.16&&r>b*.98&&b>v*.94){p[i]=l*.65;p[i+1]=l*1.43;p[i+2]=l*1.21}
  if(n===2){
   const azul=clamp((b-r*1.08)/24)
   const ocre=portada?clamp((v-b*.96)/19)*clamp((v-r*.59)/16)*clamp((Math.floor(i/4/w)-253)/34):0
   const q=Math.max(azul,ocre)
   p[i]=r+(l*1.21-r)*q;p[i+1]=v+(l*.56-v)*q;p[i+2]=b+(l*.86-b)*q
  }
 }
 ctx.putImageData(frame,0,0)
}
function retrato54(j){
 const k='ficha'+(j+1),im=images[k],n=j-20
 if(!im||!images.epocas54||images['alt'+k])return
 const cv=createCanvas(im.width,im.height),ctx=cv.getContext('2d')
 ctx.drawImage(im,0,0);tela54(ctx,cv.width,cv.height,n,true)
 const [x,y,w,h]=[[384,3,237,277],[324,4,274,279],[388,5,225,277]][n]
 ctx.save();ctx.beginPath();ctx.ellipse(x+w*.5,y+h*.37,w*.55,h*.59,0,0,tau);ctx.clip()
 ctx.clearRect(x-40,0,w+80,h);ctx.restore()
 const [sx,sy,sw,sh]=[[50,6,392,459],[522,6,421,457],[1004,14,379,452]][n]
 ctx.drawImage(images.epocas54,sx,sy,sw,sh,x,y,w,h)
 images['alt'+k]=cv
}
// La cámara conserva únicamente los cuadros cercanos al nocaut de un duelo local.
let cinta54=[],repetir54=null,ultimo54=-1
function limpiar54(){
 cinta54=[];repetir54=null;ultimo54=-1
}
function captar54(){
 if(red40||reduce28||mode===3||intro||screenName!=='duelo'||finish9||!score.includes(1)&&!finishReady||
  !g.canvas||typeof g.canvas.width!=='number'||tick===ultimo54||roundOnly)return
 if(!finishReady&&actors[0].hp>50&&actors[1].hp>50)return
 ultimo54=tick
 const lienzo=cinta54.length>=32?cinta54.shift().lienzo:createCanvas(800,450)
 lienzo.getContext('2d').drawImage(g.canvas,0,0,800,450)
 const s=sparks.find(s=>s.m&&s.t<3)
 cinta54.push({lienzo,t:tick,x:s?.x,y:s?.y,impacto:finishReady})
}
function camara54(){
 if(red40||reduce28||mode===3||cinta54.length<4){limpiar54();return false}
 const i=cinta54.findIndex(o=>o.impacto)
 if(i<1){limpiar54();return false}
 const f=cinta54[i]
 repetir54={t:0,i,x:f.x??actors[1-winIndex].x,y:f.y??388}
 silencio52();held.clear();sources9.clear();return true
}
function terminar54(){if(!repetir54)return;limpiar54();buttons=[];startFinish9()}
function ver54(){
 const {t,i,x,y}=repetir54,q=t/86,j=t<51?Math.floor(i*S(t,0,51)):i+Math.floor((cinta54.length-1-i)*S(t,60,86))
 const z=1+.50*S(q,0,.63),w=800/z,h=450/z
 const px=Math.max(0,Math.min(800-w,x*.625-w/2)),py=Math.max(0,Math.min(450-h,y*.625-h/2))
 g.drawImage(cinta54[j].lienzo,px,py,w,h,0,0,W,H)
 rect(0,0,W,73,ink);rect(0,648,W,72,ink)
 line([0,73,W,73],2,gold);line([0,648,W,648],2,bronce28)
 textAt('REPETICIÓN     /     GOLPE FINAL',58,47,20,gold,'left',false,2)
 textAt(shortName(actors[winIndex].who),1218,49,31,cream,'right',true)
 rect(58,678,834,5,'#413849');rect(58,678,834*q,5,gold)
 textAt('Enter o A    ·    Saltar',1218,691,19,cream,'right')
 buttons.push([938,649,342,71,terminar54])
}
// Utilería: se rompe del lado del impacto y permanece en el suelo hasta el próximo asalto.
let roturas54=[null,null]
const mueble54=()=>[13,19].includes(place)?1:[5,9,14,16,17].includes(place)?2:3
function romper54(a,b,down,firma){
 const k=mueble54()
 if(!k||!down&&!firma)return
 const j=+(b.x>=640)
 if(roturas54[j]!==null||(!firma&&Math.min(b.x,W-b.x)>376))return
 roturas54[j]=tick
 if(k===3)ruido57(pasajes57[place][1]);else textura26(k===1?'papel':'madera',.55)
}
function utileria54(){
 publicoLateral57()
 const k=mueble54()
 if(!k)return
 for(let j=0;j<2;j++){
  const t=roturas54[j]===null?-1:reduce28?98:tick-roturas54[j],u=S(t,0,34)
  g.save();g.translate(j?W:0,0);g.scale(j?-1:1,1)
  if(k===3){
   const tipo=pasajes57[place][1]
   // Contrarreflejo de los letreros para que se lean en ambos extremos.
   if(j&&['cartel','pizarra','cajon'].includes(tipo)){g.translate(198,0);g.scale(-1,1)}
   objeto57(tipo,t);g.restore();continue
  }
  glow(108,612,182,20,'#030411',.82)
  function tabla(x,y,w,h,ang=0){
   g.save();g.translate(x,y);g.rotate(ang)
   rect(0,0,w,h,'#28191b');rect(2,2,w-4,h-5,'#634031')
   line([2,1,w-2,1],2,'#bea077',.72)
   line([3,h*.56,w-4,h*.56],1,'#392628')
   g.restore()
  }
  if(k===1){
   if(t<0)rect(7,298,174,307,'#191520',.85)
   for(let i=0;i<5;i++){
    const h=600-i*74
    tabla(5+u*i*14,h+(594-h)*u,181,14,u*(i%2?-.095:.057))
   }
   for(let i=0;i<2;i++)tabla(7+i*160,608,315,14,-pi/2+u*(1.53+i*.02))
  }else{
   for(let i=0;i<2;i++){
    tabla(32+i*141,609,141,17,-pi/2+u*(i?-1.47:1.54))
    tabla(9+i*104,460+u*123,105,22,u*(i?-.14:.09))
   }
   if(t<0){oval(146,455,26,5,'#b39675');rect(131,436,28,18,'#dac5a0');oval(145,436,14,4,'#4c2a23')}
  }
  const colores=['#763b2d','#2b4342','#634533','#8c6239','#583137','#3d3740']
  for(let i=0;i<(k===1?32:4);i++){
   const q=rand(7+i*17),h=41+15*q,w=12+5*q
   let x=30+i%8*18,y=k===1?597-Math.floor(i/8)*74:458
   if(t>=0){
    const v=Math.min(79,t),p=1-(1-v/79)**3
    x+=p*(rand(i+11)*312-56)
    const dy=y-(606-16*q)-(3+8*q)*v+.38*v*v
    y=606-16*q+Math.min(0,dy)-Math.min(48,Math.max(0,dy)*.66)*(1-S(v,27,62))
   }
   g.save();g.translate(x,y)
   g.rotate(t<0?0:(i%2?1:-1)*((1+2*(i%3))*pi/2+.22*q)*S(t,0,26+33*q))
   rect(-w/2,-h,w,h,colores[i%6]);border(-w/2,-h,w,h,'#191421')
   rect(-w/2+1,-h+3,2,h-5,'#dda768',.28)
   for(let d of [5,10,h-6])line([-w*.32,-d,w*.32,-d],1,'#c6a271',.8)
   if(i%3)rect(-w*.32,-h*.69,w*.64,9,'#22171d',.7)
   g.restore()
  }
  if(t<0&&k===1){
   rect(5,293,182,312,grad(g.createLinearGradient(5,0,187,0),['#170f1199','#20171728','#160e1560']))
   for(let i=0;i<4;i++)rect(13,317+74*i,161,41,grad(g.createLinearGradient(0,317+74*i,0,358+74*i),['#130e19ab','#160c1200']))
  }
  if(t>=0&&t<52)for(let i=0;i<11;i++){
   const x=88+rand(i*8+1)*t*10,y=(k===1?410:480)-t*(5+rand(52+i)*10)+.29*t*t
   if(y<620){g.save();g.translate(x,y);g.rotate(i+t*.15);rect(-7,-9,16,18,'#ead6ac',1-S(t,23,52));g.restore()}
  }
  g.restore()
 }
}
