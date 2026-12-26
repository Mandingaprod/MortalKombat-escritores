// Los jugadores se identifican por el número de inscripción. Los dos puestos físicos son J1 y J2.
const modalidades53=['Torneo local','El ganador se queda']
const clave53=k=>'letramuerta.amigos.'+k+'.v1'
const pagina53=()=>['amigos','inscritos','llaves','confirmar'].includes(screenName)
const tamanos53=k=>k?Array.from({length:15},(_,i)=>i+2):[4,8,16]
const ronda53=n=>({16:'Octavos de final',8:'Cuartos de final',4:'Semifinales',2:'Final'})[n]
const consecutiva53=n=>n+(n===1?' victoria':' victorias')
let mesa53=null,grupo53=null,editar53=-1,borrador53='',mensaje53='',pendiente53=false
const nombre53=(i)=>mesa53.nombres[i]
const turno53=i=>nombre53(mesa53.orden[i])
const formato53=()=>mesa53.tipo?modalidades53[1]:ronda53(mesa53.ronda)
function leer53(tipo){
 try{
  const m=JSON.parse(localStorage.getItem(clave53(tipo)))
  if(!m||!Number.isSafeInteger(m.jugados)||m.jugados<0||m.tipo!==tipo||!Array.isArray(m.nombres)||!tamanos53(tipo).includes(m.nombres.length))return null
  const n=m.nombres.length,id=i=>Number.isInteger(i)&&i>=0&&i<n,nat=i=>Number.isSafeInteger(i)&&i>=0
  if(!m.nombres.every(s=>typeof s==='string'&&s.length&&s.length<=16)||!Array.isArray(m.orden)||!m.orden.every(id)||
    !Array.isArray(m.victorias)||m.victorias.length!==n||!m.victorias.every(nat)||!nat(m.racha)||!nat(m.mejor)||
    !(m.lider===-1||id(m.lider))||!(m.record===-1||id(m.record)))return null
  if(m.victorias.reduce((a,b)=>a+b,0)!==m.jugados)return null
  if(tipo){
   if(m.ronda!==n||m.racha>m.mejor||m.mejor>m.jugados||m.jugados>0&&(m.lider<0||m.record<0))return null
   if(m.orden.length!==n||new Set(m.orden).size!==n||m.lider!==-1&&!m.orden.slice(0,2).includes(m.lider))return null
  }else{
   if(!Array.isArray(m.llaves)||m.llaves.length!==2*n-1||!m.llaves.every(i=>i===null||id(i))||
    m.jugados>=n||![1,2,4,8,16].includes(m.ronda)||m.ronda>n)return null
   const arbol=m.llaves
   if(new Set(arbol.slice(0,n)).size!==n||arbol.slice(0,n).includes(null))return null
   for(let j=0;j<n-1;j++){
    if(j<m.jugados?!arbol.slice(2*j,2*j+2).includes(arbol[n+j])||arbol[n+j]===null:arbol[n+j]!==null)return null
   }
   if(m.orden.join()!==arbol.slice(2*m.jugados,2*m.jugados+2).join())return null
   if(m.ronda!==2**Math.ceil(Math.log2(n-m.jugados)))return null
  }
  return m
 }catch{return null}
}
const guardado53=[leer53(0),leer53(1)]
function escribir53(){
 const m=mesa53
 guardado53[m.tipo]=m
 try{localStorage.setItem(clave53(m.tipo),JSON.stringify(m));mensaje53=''}
 catch{mensaje53='Solo se conserva en esta pestaña'}
}
function salirMesa53(){mesa53=null;pendiente53=false;editar53=-1}
function amigos53(){
 salirMesa53();grupo53=null;goTo('amigos')
}
function armar53(tipo){
 salirMesa53()
 grupo53={tipo,n:4,nombres:Array(16).fill('')}
 editar53=-1;mensaje53='';goTo('inscritos')
}
function nuevo53(){
 if(guardado53[grupo53.tipo]){goTo('confirmar');return}
 sortear53()
}
function sortear53(){
 const {n,tipo,nombres}=grupo53
 const orden=Array.from({length:n},(_,i)=>i)
 if(!tipo)for(let i=n-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[orden[j],orden[i]]=[orden[i],orden[j]]
 }
 const usados=new Set()
 const lista=nombres.slice(0,n).map((s,i)=>{
  const raiz=s.trim()||'Jugador '+(i+1)
  let v=raiz,k=1
  while(usados.has(v.toLowerCase()))v=raiz.slice(0,12)+' '+(++k)
  usados.add(v.toLowerCase());return v
 })
 mesa53={tipo,nombres:lista,ronda:n,jugados:0,orden:tipo?orden:orden.slice(0,2),
  llaves:tipo?[]:orden.concat(Array(n-1).fill(null)),victorias:Array(n).fill(0),racha:0,mejor:0,lider:-1,record:-1}
 escribir53();cuadro53()
}
function cuadro53(){
 mode=1;pick=0;edicion27=0;lesson=-1;drill=0;pendiente53=false
 goTo('llaves')
}
function elegir53(){
 if(mesa53.ronda===1)return amigos53()
 pick=0;pendiente53=false;goTo('seleccion')
}
function anotar53(){
 const m=mesa53
 if(!m||!pendiente53||winIndex<0||score[winIndex]<2)return
 pendiente53=false
 const id=m.orden[winIndex]
 m.ultimo=m.orden.slice(0,2);m.victorias[id]++;m.jugados++
 if(m.tipo){
  m.racha=m.lider===id?m.racha+1:1;m.lider=id
  if(m.racha>m.mejor){m.mejor=m.racha;m.record=id}
  // El ganador conserva el mando. El siguiente ocupa el puesto que queda libre.
  const sale=1-winIndex
  m.orden.push(m.orden[sale]);m.orden[sale]=m.orden.splice(2,1)[0]
 }else{
  const n=m.nombres.length
  m.llaves[n+m.jugados-1]=id
  if(m.jugados===n-m.ronda/2)m.ronda/=2
  m.orden=m.llaves.slice(m.jugados*2,m.jugados*2+2)
 }
 escribir53()
}
function acciones53(resultado){
 const volver=mesa53.tipo?'Volver a la fila':'Volver al cuadro'
 if(!resultado)return ['Seguir jugando','Elegir personajes',volver]
 if(winIndex<0)return ['Repetir duelo',volver,'Volver al inicio']
 const m=mesa53,fin=m.ronda===1
 return [fin?'Ver el título':m.tipo?'Ver la fila':'Ver el cuadro',fin?'Nuevo torneo':'Siguiente duelo','Volver al inicio']
}
function decidir53(){
 if(screenName==='pausa'){
  if(!cursor)goTo('duelo')
  else if(cursor===1)elegir53()
  else cuadro53()
 }else if(cursor===2)goTo('inicio')
 else if(winIndex<0){if(cursor)cuadro53();else newDuel()}
 else if(!cursor)cuadro53()
 else if(mesa53.ronda===1)armar53(0)
 else elegir53()
}
function cambiarN53(d){
 const v=tamanos53(grupo53.tipo),n=v.indexOf(grupo53.n)
 grupo53.n=v[(n+v.length+d)%v.length];cursor=0;previousMenu=''
}
function nombreTecla53(e){
 if(editar53<0)return false
 if(e.key==='Escape')editar53=-1
 else if(e.key==='Enter'||e.key==='Tab'){
  grupo53.nombres[editar53]=borrador53.trim()
  editar53=-1
  if(e.key==='Tab'){
   cursor=cursor===grupo53.n+1?1:cursor+1
   if(cursor>=2){editar53=cursor-2;borrador53=grupo53.nombres[editar53]}
  }
 }else if(e.key==='Backspace')borrador53=borrador53.slice(0,-1)
 else if(e.key.length===1&&borrador53.length<16)borrador53+=e.key
 previousMenu='';return true
}
function opciones53(){
 const r=[]
 for(const tipo of [0,1]){
  const m=guardado53[tipo]
  if(m)r.push([tipo,true])
  r.push([tipo,false])
 }
 return r
}
function confirmar53(){
 if(screenName==='amigos'){
  const op=opciones53()[cursor]
  if(!op)return goTo('inicio')
  if(op[1]){mesa53=guardado53[op[0]];cuadro53()}
  else armar53(op[0])
 }else if(screenName==='confirmar'){
  if(cursor)sortear53();else goTo('inscritos')
 }else if(screenName==='inscritos'){
  if(cursor===0)cambiarN53(1)
  else if(cursor===1)nuevo53()
  else if(cursor===grupo53.n+2)amigos53()
  else{editar53=cursor-2;borrador53=grupo53.nombres[editar53];previousMenu=''}
 }else if(screenName==='llaves'){
  if(cursor===1)amigos53()
  else if(mesa53.ronda===1)armar53(0)
  else elegir53()
 }
}
function teclaAmigos53(k){
 if(editar53>=0){
  if(k==='Enter'||k==='Escape')nombreTecla53({key:k})
  return
 }
 if(k==='Escape'){
  if(screenName==='confirmar')goTo('inscritos')
  else if(screenName==='amigos')goTo('inicio')
  else amigos53()
  return
 }
 if(['Enter','NumpadEnter','Space'].includes(k)){confirmar53();return}
 const v=k==='ArrowUp'?-1:k==='ArrowDown'?1:0,h=k==='ArrowLeft'?-1:k==='ArrowRight'?1:0
 if(!(v||h))return
 if(screenName==='inscritos'&&cursor===0&&h)return cambiarN53(h)
 const n=screenName==='inscritos'?grupo53.n+3:screenName==='amigos'?opciones53().length+1:2
 cursor=(cursor+(v||h)+n)%n
}
function boton53(i,x,y,w,texto,h=44){
 btn(x,y,w,texto,cursor===i,()=>{if(editar53>=0)nombreTecla53({key:'Enter'});cursor=i;confirmar53()},h)
}
function cabecera53(t,s){
 g.drawImage(home,0,0);rect(0,0,W,H,'#070912',.92);frameEdge()
 glow(638,36,476,174,'#6d2c29',.39)
 pluma28(66,57,.61,gold)
 textAt('LETRA  MUERTA',105,63,18,gold,'left',true,3)
 textAt(t,640,78,46,papel28,'center',true,0,660)
 textAt(['fantastica','lista55'].includes(screenName)?'FANTÁSTICO':screenName==='desafios'?'OBRAS':screenName==='cifras'?'RÉCORDS':'ENTRE AMIGOS',1207,63,16,gold,'right',false,3)
 line([64,105,1216,105],1,bronce28)
 textAt(s,640,143,20,blue,'center',false,.4,1110)
}
function pie53(texto){
 line([66,640,1214,640],1,bronce28)
 textAt(texto,640,673,17,cream,'center',false,1,1130)
}
function pantalla53(){
 if(screenName==='llaves')return llaves53()
 if(screenName==='inscritos')return inscripcion53()
 if(screenName==='confirmar'){
  cabecera53('Nueva partida',modalidades53[grupo53.tipo])
  textAt('¿Reemplazar la partida guardada?',640,293,39,papel28,'center',true)
  textAt('La nueva lista reemplazará los resultados anteriores de este modo.',640,350,21,cream)
  boton53(0,424,455,357,'Conservar y volver')
  boton53(1,856,455,357,'Reemplazar')
  return
 }
 cabecera53('Entre amigos','Dos mandos o un teclado compartido   ·   Cada duelo se gana con dos asaltos')
 const ops=opciones53()
 for(const tipo of [0,1]){
  const y=178+tipo*185,m=guardado53[tipo],i=ops.findIndex(([k])=>k===tipo)
  rect(88,y,1104,166,'#131724',.94);border(88,y,1104,166,bronce28)
  const c=tipo?blue:gold
  rect(88,y,5,166,c)
  textAt('0'+(1+tipo),139,y+66,24,c)
  textAt(modalidades53[tipo],192,y+66,37,papel28,'left',true)
  textAt(tipo?'De 2 a 16. Quien pierde va al final de la fila.':'Eliminación directa para 4, 8 o 16 participantes.',192,y+106,21,cream,'left')
  if(m){
   textAt(tipo?'Mejor racha · '+nombreRecord53(m):m.ronda===1?'Título · '+m.nombres[m.orden[0]]:ronda53(m.ronda)+' · '+m.jugados+' de '+(m.nombres.length-1)+' duelos',192,y+142,18,c,'left')
   boton53(i,982,y+53,342,m.ronda===1?'Ver resultado':'Continuar')
  }
  boton53(i+Number(!!m),982,y+(m?112:83),342,tipo?'Nueva fila':'Nuevo torneo')
 }
 boton53(ops.length,640,595,308,'Volver al inicio')
 pie53('↑ ↓    Elegir       /       Enter o A    Confirmar       /       Esc o B    Volver')
}
function inscripcion53(){
 const {tipo,n,nombres}=grupo53
 cabecera53(modalidades53[tipo],tipo?'El orden de inscripción define la fila.':'Las parejas de la primera ronda se sortean al empezar.')
 boton53(0,339,202,451,'‹      '+n+' participantes      ›',50)
 for(const d of [-1,1])buttons.unshift([d<0?113:339,177,225,50,()=>{if(editar53>=0)nombreTecla53({key:'Enter'});cambiarN53(d)}])
 boton53(1,924,202,451,tipo?'Armar la fila':'Sortear las llaves',50)
 for(let i=0;i<n;i++){
  const x=112+Math.floor(i/8)*586,y=252+(i%8)*39,on=i===cursor-2
  rect(x,y,470,35,on?'#652b29':'#151e2b')
  border(x,y,470,35,on?gold:'#53423a')
  textAt(String(i+1).padStart(2,'0'),x+30,y+24,16,gold)
  textAt(editar53===i?borrador53+'▏':nombres[i]||'Jugador '+(i+1),x+68,y+25,22,cream,'left',false,0,324)
  textAt(editar53===i?'Listo':'Editar',x+427,y+23,16,on?cream:gold)
  buttons.push([x,y,470,35,()=>{const igual=editar53===i;if(editar53>=0)nombreTecla53({key:'Enter'});cursor=i+2;if(!igual)confirmar53()}])
 }
 if(n<=8){
  sello28(931,389,114,bronce28);pluma28(931,367,1.57,gold)
  textAt(tipo?'Racha':'Copa',931,469,32,cream,'center',true)
 }
 boton53(n+2,640,601,304,'Volver')
 pie53(editar53>=0?'Escribí el nombre   ·   Enter guarda   ·   Tab pasa al siguiente   ·   Esc cancela':'← →    Cantidad      /      ↑ ↓    Elegir      /      Nombres opcionales    ·    Enter para editar')
}
function nombreRecord53(m){return m.record<0?'Sin victorias':m.nombres[m.record]+'   ·   '+consecutiva53(m.mejor)}
function llaves53(){
 const m=mesa53,n=m.nombres.length,fin=m.ronda===1
 const siguiente=fin?'Título para '+turno53(0):'J1   '+turno53(0)+'        vs.        J2   '+turno53(1)
 cabecera53(m.tipo?modalidades53[1]:fin?'Torneo terminado':ronda53(m.ronda),siguiente)
 if(m.tipo){
  textAt(m.racha?'En racha   ·   '+nombre53(m.lider)+'   /   '+consecutiva53(m.racha):'Primer duelo',338,201,25,gold,'center',true,0,504)
  textAt('Récord   ·   '+nombreRecord53(m),925,201,25,blue,'center',true,0,520)
  for(let j=0;j<n;j++){
   const x=101+554*Math.floor(j/8),y=229+41*(j%8),i=m.orden[j],col=j<2?j?blue:gold:cream
   rect(x,y,526,37,j<2?'#37252a':'#131c28')
   textAt(j<2?'J'+(j+1):'Turno '+(j-1),x+50,y+25,17,col)
   textAt(nombre53(i),x+109,y+26,23,col,'left',false,0,250)
   textAt(consecutiva53(m.victorias[i]),x+502,y+25,18,cream,'right')
  }
  if(n<=8){sello28(923,389,124,bronce28);pluma28(923,389,1.46,gold)}
 }else{
  const fases=Math.log2(n),paso=1140/(fases+1),w=paso-42
  let base=0
  for(let z=0;z<=fases;z++){
   const cant=n/(2**z),salto=376/cant,x=91+paso*z
   textAt(cant===1?'Título':ronda53(cant),x+w/2,190,20,gold,'center',true)
   for(let j=0;j<cant;j++){
    const pos=base+j,id=m.llaves[pos],y=202+(j+.5)*salto,alto=Math.min(40,salto-2)
    const on=pos===2*m.jugados||pos===2*m.jugados+1
    const ganado=cant===1&&fin||id!=null&&m.llaves[n+Math.floor(pos/2)]===id
    if(cant>1)line([x+w,y,x+w+21,y,x+w+21,y+(j%2?-1:1)*salto/2,x+paso,y+(j%2?-1:1)*salto/2],1.5,ganado?gold:'#695645')
    rect(x,y-alto/2,w,alto,on?'#733024':ganado?'#40311e':'#131b2a')
    border(x,y-alto/2,w,alto,on||ganado?gold:'#594735')
    textAt(id==null?'—':nombre53(id),x+w/2,y+(alto<28?5:7),alto<28?16:20,id==null?bronce28:on||ganado?cream:'#b5bcc6','center',false,0,w-12)
   }
   base+=cant
  }
 }
 boton53(0,431,607,351,fin?'Nuevo torneo':'Elegir personajes')
 boton53(1,849,607,351,'Entre amigos')
 pie53(mensaje53||'Progreso guardado en este navegador     ·     Enter o A    Confirmar     /     Esc o B    Volver')
}
// El signo de interrogación es una opción de la grilla y nunca viaja como ID de personaje.
function sorteo53(){
 const aptos=roster.map((_,i)=>i).filter(i=>!bossLock(i)&&!(mode===2&&pick&&i===p1))
 return aptos[Math.floor(Math.random()*aptos.length)]
}
function casilla53(co){
 const on=cursor===roster.length
 rect(1114,506,116,117,on?pick?'#24637b':'#94422c':'#171826')
 border(1114,506,116,117,on?co:bronce28,on?3:1)
 textAt('?',1172,577,65,on?cream:gold,'center',true)
 textAt('AL AZAR',1172,607,16,on?cream:gold,'center',false,1)
 buttons.push([1114,506,116,117,()=>{if(red40&&red40.yo!==null)return;cursor=roster.length;enter()}])
}
// Diálogos de ficción. Quien abre el intercambio habla primero en ambos lados.
const rivalidades53=[
 [20,18,'El testigo','¿Quién firma la declaración, Piglia?','Renzi. Yo solo traje la lapicera.','Ese nombre ya figura en el expediente.','Te falta interrogar al narrador.'],
 [20,6,'El expediente','Su laberinto tiene una salida, Borges.','Me inquieta que tenga una sola.','Ya encontré la puerta.','Ahora busque la entrada.'],
 [21,9,'Cuestión de tamaño','César, ¿cuánto pesa su última novela?','Lo justo para viajar en el bolsillo.','¡A la mía le puse ruedas!','Mientras hablaba, terminé otra.'],
 [22,2,'Correspondencia','Julio, le llegó una carta de otro planeta.','¿Trae estampillas de los dos lados?','La respuesta vence ayer.','Mandala al casillero del cielo.'],
 [22,21,'Fronteras','En mi imperio prohibimos el miedo.','Entonces voy a entrar de contrabando.','Le confisco la sombra.','Esa sombra no es mía.'],
 [4,8,'La revista','Victoria, ¿me publica una crítica de Sur?','Si es buena, hasta le doy la tapa.','Se la escribo en el margen.','Le dejé una página en blanco.'],
 [5,20,'La redacción','Walsh, ¿qué hace con mi máquina?','Busco la tecla que borró el comisario.','¡Esa tecla la inventé yo!','Ya tengo dos testigos.'],
 [6,18,'Los dos lectores','Dicen que usted me lee al revés.','Es para saber cómo empieza el cuento.','Le quedan dos prólogos.','Ya le cambié el final.'],
 [13,18,'La orilla','¿En qué momento pasó la lancha?','En el capítulo que usted tachó, Saer.','Todavía no llegó a la otra orilla.','Renzi la vio desde el muelle.'],
 [1,7,'El retrato','¿Por qué sale mi sombra sola en la foto?','Porque llegó un instante antes que vos.','Voy a apagar la luz.','Ahora son dos sombras.'],
 [14,17,'Tierra adentro','¿Me presta el caballo, Fierro?','Si vuelve antes que el cuento, sí.','¡Todavía no empecé a contar!','Entonces siga a pie, coronel.'],
 [3,19,'Los perros','Sara, ¿sus galgos saben nadar?','Todavía no les conté que esto es el mar.','Ahí viene la ola.','Ya le tomaron el olor.']
]
function rival53(i,j){return rivalidades53.find(([a,b])=>a===i&&b===j||a===j&&b===i)}
function primero53(){
 if(dueto48)return dueto48.primero
 const par=rival53(p1,p2)||cruces29.find(([a,b])=>a===p2&&b===p1)
 return par&&par[0]!==p1?1:0
}
function desafio53(i,j){
 const par=rival53(i,j)
 return par?par[i===par[0]?5:6]:historias29[i][3]
}
