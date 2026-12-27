// Duelo online. PeerJS 1.5.5 se carga únicamente al crear o aceptar la invitación.
let red40=null,biblioteca40=null
const letras40='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
const int40=(v,n)=>Number.isInteger(v)&&v>=0&&v<n
function azar40(n){return [...crypto.getRandomValues(new Uint8Array(n))].map(v=>letras40[v%32]).join('')}
function codigo40(s){
 const k=String(s).split('#sala=').pop().trim().toUpperCase().replace(/[ -]/g,'')
 return k.length===12&&[...k].every(c=>letras40.includes(c))?k:''
}
function enlace40(){
 const id=codigo40(window.location?.hash||'')
 if(id){abrir40('codigo',id);try{history.replaceState(null,'',location.pathname+location.search)}catch{}}
}
function abrir40(fase='menu',id=''){
 if(red40)cerrar40()
 red40={fase,id,op:0,nota:'',lado:0,n:0,fuentes:new Map(),eventos:[],rtt:null,yo:null,rival:null}
 lesson=-1;pick=0;mode=1;goTo('sala');el('help').disabled=true
}
function cerrar40(){
 const r=red40;if(!r)return
 red40=null
 if(r.reloj)clearInterval(r.reloj)
 try{if(r.c?.open)r.c.send(['salir'])}catch{}
 try{r.c?.close()}catch{}
 try{r.peer?.destroy()}catch{}
 el('help').disabled=false
 carga20=null;clave20='';finish9=null;pick=0;mode=0;held.clear();sources9.clear();buttons=[]
}
function salir40(){cerrar40();goTo('inicio');cursor=5}
function falla40(m){
 if(!red40)return
 abrir40('error');red40.nota=m
}
function pegar40(t){
 if(red40?.fase!=='codigo')return
 const k=codigo40(t)
 red40.nota=k?'':'Revisá el código. Tiene doce letras o números.'
 if(k)red40.id=k
}
function copiar40(link){
 const r=red40
 const s=link?location.origin+location.pathname+'?v=057#sala='+r.id:r.id
 r.nota='Copiá a mano el código que figura arriba.'
 try{navigator.clipboard.writeText(s).then(()=>r.nota=link?'Enlace copiado. Enviáselo a tu rival.':'Código copiado. Enviáselo a tu rival.').catch(()=>{})}catch{}
}
function peer40(){
 if(window.Peer)return Promise.resolve(window.Peer)
 if(!biblioteca40)biblioteca40=new Promise((ok,no)=>{
  const s=document.createElement('script')
  s.src='./peerjs.min.js';s.onload=()=>window.Peer?ok(window.Peer):no();s.onerror=no
  document.head.appendChild(s)
 }).catch(()=>{biblioteca40=null;throw Error('PeerJS')})
 return biblioteca40
}
async function conectar40(lado){
 const r=red40
 if(lado&&!codigo40(r.id)){r.nota='Ingresá los 12 caracteres del código.';return}
 if(!['menu','codigo'].includes(r.fase))return
 if(!web20||!window.RTCPeerConnection)return falla40('Abrí la edición web en un navegador con WebRTC.')
 r.fase='conectar';r.lado=lado;r.nota='';r.desde=Date.now();buttons=[]
 const err=msg=>{if(red40===r)falla40(msg)}
 r.reloj=setInterval(()=>{
  if(red40!==r)return
  const t=Date.now()
  if(r.activa){
   if(r.fase==='conectar'&&t-r.desde>24000)return err('La invitación no se pudo confirmar. Creen otra sala.')
   if(t-r.ultimo>25000)return err('Se perdió la conexión. Creen otra sala para volver a jugar.')
   enviar40(['ping',t])
  }else if(r.fase==='conectar'&&t-r.desde>24000)err('No se pudo conectar. Revisá el código o probá con otra red.')
  else if(r.fase==='espera'&&t-r.desde>600000)err('La invitación venció. Creá una sala nueva.')
 },1500)
 try{
  const Peer=await peer40()
  if(red40!==r)return
  if(!lado)r.id=azar40(12)
  const destino='letramuerta40-'+r.id
  const p=r.peer=new Peer(lado?'lector40-'+azar40(16):destino,{secure:true,debug:0})
  p.on('error',e=>{
   if(r.activa&&['network','socket-error','socket-closed','disconnected','peer-unavailable'].includes(e.type))return
   err(e.type==='peer-unavailable'?'No encontramos esa sala. Verificá el código con quien la creó.':e.type==='unavailable-id'?'Ese código está ocupado. Probá de nuevo.':'No se pudo conectar con la sala. Revisá la red e intentá de nuevo.')
  })
  p.on('disconnected',()=>{if(!r.activa)err('El servicio de salas no responde. Probá de nuevo.')})
  p.on('connection',c=>{
   if(red40!==r||lado||r.c||c.label!=='duelo40'){c.close();return}
   canal40(r,c)
  })
  p.on('open',()=>{
   if(red40!==r)return
   if(lado)canal40(r,p.connect(destino,{label:'duelo40',reliable:true,serialization:'json'}))
   else if(!r.c){r.fase='espera';r.desde=Date.now()}
  })
 }catch{err('No se pudo cargar el servicio de salas. Recargá la página.')}
}
function canal40(r,c){
 r.c=c;r.fase='conectar';r.desde=Date.now()
 const fin=()=>{if(red40===r)falla40('Se cerró la conexión con tu rival. Pueden crear otra sala.')}
 c.on('close',fin);c.on('error',fin)
 c.on('data',d=>{if(red40===r)recibir40(d)})
 const inicio=()=>{
  if(red40!==r||r.activa)return
  r.activa=true;r.ultimo=Date.now()
  enviar40(['hola',57,r.lado]);enviar40(['ping',Date.now()])
 }
 c.on('open',inicio);if(c.open)inicio()
}
function enviar40(d){
 if(!red40?.c?.open)return false
 try{red40.c.send(d);return true}catch{falla40('Se interrumpió el envío al rival. Creen una sala nueva.');return false}
}
function recibir40(d){
 const r=red40
 if(!r?.activa||!Array.isArray(d)||d.length>6)return
 r.ultimo=Date.now()
 const [tipo,n,a,b]=d
 if(tipo==='salir')return falla40('Tu rival salió de la sala.')
 if(tipo==='ping'&&Number.isSafeInteger(n))return enviar40(['pong',n])
 if(tipo==='pong'&&Number.isSafeInteger(n)){
  const ms=Date.now()-n
  if(ms>=0&&ms<30000)r.rtt=Math.round(r.rtt==null?ms:r.rtt*.65+ms*.35)
  return
 }
 if(tipo==='hola'&&r.fase==='conectar'){
  if(n!==57||a!==1-r.lado)return falla40('Necesitan la misma versión del juego.')
  elegir40();return
 }
 if(n!==r.n)return
 if(tipo==='eleccion'&&r.fase==='elegir'&&r.rival===null&&int40(a,roster.length)){
  trajes54[1-r.lado]=b===true&&a>=20?a:-1;r.rival=a;preparar40()
 }else if(tipo==='fondo'&&r.lado&&r.fase==='carga'&&r.fondo==null&&int40(a,places.length)&&int40(b,21)&&b>=3){
  r.fondo=a;r.margen=b;cargar40()
 }else if(tipo==='listo'&&r.fase==='carga'){
  r.otroListo=true;comenzar40()
 }else if(tipo==='cuadro'&&r.fase==='juego'){
  if(a!==r.recibidos||a>r.frame+180||!Array.isArray(b)||b.length>48||!b.every(v=>int40(v,20)))
   return falla40('Se interrumpió la secuencia de movimientos.')
  r.otros.push(b);r.recibidos++
 }else if(tipo==='control'&&(r.fase==='juego'||r.fase==='fin')&&int40(a,50000)&&typeof b==='string'&&b.length<350&&Math.abs(a-r.frame)<220){
  verificar40(a,b)
 }else if(tipo==='otra'&&(r.fase==='fin'||r.fase==='juego')){
  r.aceptoRival=true;revancha40()
 }
}
function elegir40(){
 const r=red40
 Object.assign(r,{fase:'elegir',n:r.n+1,yo:null,rival:null,fondo:null,listo:false,otroListo:false,acepto:false,aceptoRival:false,nota:'',salida:false})
 r.fuentes.clear();r.eventos=[];mode=1;pick=0;edicion27=0;drill=0;lesson=-1
 goTo('seleccion');cursor=1+r.lado
}
function estadoRival40(){const r=red40;return r.rival===null?'RIVAL ELIGIENDO':'RIVAL LISTO'}
function confirmar40(){
 const r=red40
 if(r.yo!==null||carga20)return
 if(cursor===roster.length)cursor=sorteo53()
 if(bossLock(cursor))return
 r.yo=cursor;guardarTraje54(r.lado,cursor)
 if(enviar40(['eleccion',r.n,cursor,trajes54[r.lado]===cursor]))preparar40()
}
function preparar40(){
 const r=red40
 if(r.yo===null||r.rival===null)return
 r.fase='carga';r.q=0;goTo('sala')
 p1=r.lado?r.rival:r.yo;p2=r.lado?r.yo:r.rival
 if(!r.lado){
  r.fondo=otroFondo20()
  r.margen=Math.max(3,Math.min(20,Math.ceil((r.rtt??90)*.03)+3))
  if(enviar40(['fondo',r.n,r.fondo,r.margen]))cargar40()
 }
}
async function cargar40(){
 const r=red40
 try{
  if(web20)await cargarLote20(recursosDuelo20(p1,p2,r.fondo),q=>r.q=q)
  if(red40!==r)return
  r.listo=true;r.q=1
  if(enviar40(['listo',r.n]))comenzar40()
 }catch{if(red40===r)falla40('No se pudieron cargar los recursos del duelo. Recargá el juego.')}
}
function comenzar40(){
 const r=red40
 if(!r.listo||!r.otroListo||r.fase!=='carga')return
 Object.assign(r,{fase:'juego',frame:0,enviados:0,recibidos:0,propios:[],otros:[],eventos:[],checks:new Map(),pausa:0,salida:false})
 r.fuentes.clear();r.mando=false
 newDuel();elapsed=0
}
function revancha40(){
 const r=red40
 if(r.fase==='fin'&&r.acepto&&r.aceptoRival)elegir40()
}
function verificar40(frame,estado){
 const r=red40
 if(!r.checks.has(frame)){r.checks.set(frame,estado);return}
 if(r.checks.get(frame)!==estado)return falla40('La partida perdió sincronía. Creen otra sala para reiniciar.')
 r.checks.delete(frame)
}
// Ambos motores consumen las mismas transiciones en orden J1, J2. Una pulsación
// y su liberación en el mismo cuadro se conservan, incluso en un remate.
function aplicar40(i,eventos){
 for(const v of eventos){
  const code=internos39[i][v%10]
  if(v>=10){held.delete(code);continue}
  if(held.has(code))continue
  held.add(code)
  if(screenName==='duelo')press(code)
 }
}
function paso40(){
 const r=red40
 if(r.fase!=='juego')return
 if(r.propios.length<r.margen+1){
  const eventos=r.eventos.splice(0,48)
  r.propios.push(eventos)
  if(!enviar40(['cuadro',r.n,r.enviados++,eventos]))return
 }
 if(r.enviados<=r.margen||!r.otros.length){r.pausa++;return}
 r.pausa=0
 const x=r.propios.shift(),y=r.otros.shift()
 aplicar40(0,r.lado?y:x);aplicar40(1,r.lado?x:y)
 simulate();r.frame++
 if(r.frame%120===0||screenName==='resultado'){
  const estado=JSON.stringify([screenName,round,tick,roundTime,score,winIndex,place,cruce57?.t,screenName==='remate'?finType:null,actors.map(a=>[a.who,a.hp,Math.round(a.x),Math.round(a.y),a.attack,a.stun,a.down])])
  if(!enviar40(['control',r.n,r.frame,estado]))return
  verificar40(r.frame,estado)
  if(r!==red40)return
 }
 if(screenName==='resultado'){r.fase='fin';r.fuentes.clear();r.salida=false;revancha40()}
}

function liberar40(){
 for(const k of [...red40.fuentes.keys()])soltar40(k)
}
function soltar40(source){
 const r=red40,k=r.fuentes.get(source)
 r.fuentes.delete(source)
 if(k!=null&&![...r.fuentes.values()].includes(k))r.eventos.push(k+10)
}
function boton40(source,code,player){
 const r=red40
 if(!code||player>0)return
 if(r.fase==='juego'&&!r.salida){
  const k=(player===0?internos39[0]:mapa39[0]).indexOf(code)
  if(k!==-1){
   if(screenName!=='duelo'||r.fuentes.has(source)||r.eventos.length>36)return
   if(![...r.fuentes.values()].includes(k))r.eventos.push(k)
   r.mando=player===0;r.fuentes.set(source,k);return
  }
 }
 tecla40(code)
}
function tecla40(k){
 const r=red40,ok=['Enter','NumpadEnter'].includes(k),esc=k==='Escape'
 if(r.fase==='codigo'){
  if(esc)return abrir40()
  if(ok)return conectar40(1)
  if(k==='Backspace'){r.id=r.id.slice(0,-1);r.nota='';return}
  const t=k.replace(/^(Key|Digit|Numpad)/,'')
  if(t.length===1&&letras40.includes(t)&&r.id.length<12){r.id+=t;r.nota=''}
  return
 }
 if(k==='KeyM')return toggleSound()
 if(k==='KeyN')return toggleMusic()
 if(k==='F2')return cambiarVoces30()
 if(carga20){
  if(esc)return salir40()
  if(ok&&carga20.error){carga20=null;clave20=''}
  return
 }
 if(r.fase==='menu'){
  if(esc)return salir40()
  if(ok)return r.op?abrir40('codigo'):conectar40(0)
  if(k.startsWith('Arrow'))r.op=1-r.op
 }else if(r.fase==='error'){
  if(esc)salir40();else if(ok)abrir40()
 }else if(r.fase==='espera'){
  if(k==='KeyC')copiar40(false)
  if(k==='KeyL')copiar40(true)
  if(esc)abrir40()
 }else if(r.fase==='elegir'){
  if(esc)return salir40()
  if(k==='KeyX')return cambiar54()
  if(ok)return confirmar40()
  if(r.yo!==null)return
  const d={ArrowLeft:-1,ArrowRight:1,ArrowUp:-5,ArrowDown:5,KeyA:-1,KeyD:1,KeyW:-5,KeyS:5}[k]
  if(d)cursor=vecino51(cursor,Math.abs(d)===5?Math.sign(d)*6:d)
 }else if(r.fase==='fin'){
  if(esc)return salir40()
  if(ok&&!r.acepto){r.acepto=true;if(enviar40(['otra',r.n]))revancha40()}
 }else if(r.fase==='juego'){
  if(esc){liberar40();r.salida=!r.salida}
  if(ok&&r.salida)salir40()
 }else if(esc)abrir40()
}
function latencia40(){
 const v=red40.rtt
 return v==null?'CONECTANDO':v+' ms   ·   '+(v<90?'BUENA':v<165?'MEDIA':'ALTA')
}
function dibujar40(){
 const r=red40,f=r.fase
 if(f==='elegir'){selector28();return}
 if(f==='juego'){
  fight();buttons=[]
  if(!finish9&&screenName==='duelo'&&intro<23){
   textAt('SOS J'+(1+r.lado)+'    /    '+latencia40(),42,698,16,r.rtt>=165?red:blue,'left',false,.55,273)
   textAt(places[place][0].toUpperCase(),640,698,18,gold,'center',false,1.5,598)
   textAt('ESC   SALIR DEL DUELO',1238,698,15,cream,'right',false,1)
  }
  if(r.pausa>18||r.salida){
   rect(274,288,732,100,ink,.96);border(274,288,732,100)
   textAt(r.salida?'¿Salir del duelo?':'Esperando al rival…',640,332,32,gold,'center',true)
   textAt(r.salida?'Enter para salir   ·   Esc para seguir   ·   El duelo continúa':'El combate se reanuda al recibir los movimientos.',640,366,19,cream)
  }
  return
 }
 title(true)
 textAt('DUELO ONLINE     /     SALA PRIVADA',640,135,18,blue,'center',false,3)
 const titulo=(s,y=222)=>textAt(s,640,y,48,cream,'center',true,0,1090)
 const nota=(s,y=525,col=cream)=>textAt(s,640,y,22,col,'center',false,.25,1100)
 const pie=s=>{line([105,603,1175,603],1,bronce28);leyenda28(640,653,s)}
 const codigo=()=>{
  const id=r.id.padEnd(12,'·').match(/.{4}/g).join('  ')
  rect(295,284,690,98,'#0d0d17');border(295,284,690,98,bronce28)
  textAt(id,640,352,55,gold,'center',false,5)
 }
 if(f==='menu'){
  titulo('Un duelo a distancia')
  nota('Cada participante juega desde su equipo con sus controles individuales.',270)
  btn(433,375,382,'Crear sala',r.op===0,()=>conectar40(0),68)
  btn(847,375,382,'Ingresar con código',r.op===1,()=>abrir40('codigo'),68)
  nota('Compartí la invitación solo con alguien de confianza.',490,gold)
  nota('Conexión directa por WebRTC. Tu rival podría ver tu dirección IP.',530)
  nota('PeerJS conecta la sala. El juego no usa cámara ni micrófono.',563)
  pie('FLECHAS   ELEGIR      /      ENTER   CONFIRMAR      /      ESC   VOLVER')
 }else if(f==='codigo'){
  titulo('Ingresá el código')
  nota('Escribí los doce caracteres o pegá la invitación con Ctrl + V.',264)
  codigo();nota(r.nota||'Sos J2. En la conexión directa tu rival podría ver tu dirección IP.',428,r.nota?red:blue)
  btn(640,514,395,'Unirme   ·   Enter',true,()=>conectar40(1),56)
  pie('RETROCESO   BORRAR      /      ESC   VOLVER')
 }else if(f==='espera'){
  titulo('Esperando a tu rival')
  nota('Sos J1. Enviá el enlace o compartí este código.',263)
  codigo()
  btn(446,457,354,'Copiar enlace   ·   L',true,()=>copiar40(true),54)
  btn(834,457,354,'Copiar código   ·   C',false,()=>copiar40(false),54)
  nota(r.nota||'La invitación vence en 10 minutos. Mantené abierta esta pestaña.',545,blue)
  pie('ESC   CERRAR SALA')
 }else if(f==='carga'){
  titulo(shortName(p1)+'   vs.   '+shortName(p2),277)
  nota(r.listo?'Esperando a que termine de cargar tu rival…':'Preparando el escenario…   '+Math.floor(r.q*100)+' %',361)
  rect(354,400,572,5,'#493939');rect(354,400,r.q*572,5,gold)
  nota('J'+(r.lado+1)+'     /     '+latencia40(),492,blue)
  pie('ESC   SALIR')
 }else if(f==='fin'){
  titulo(winIndex<0?'Empate':'Gana '+shortName(actors[winIndex].who),239)
  nota(shortName(p1)+'     '+score[0]+'   —   '+score[1]+'     '+shortName(p2),310,gold)
  nota(r.acepto?'Esperando la respuesta de tu rival…':r.aceptoRival?'Tu rival quiere la revancha.':'¿Jugamos otro duelo?',380,blue)
  btn(640,469,402,r.acepto?'Revancha solicitada':'Revancha   ·   Enter',!r.acepto,()=>tecla40('Enter'),58)
  nota('En la revancha pueden volver a elegir personajes.',546)
  pie('ESC   SALIR DE LA SALA')
 }else if(f==='error'){
  titulo('Sala cerrada',275);nota(r.nota,360)
  btn(640,479,425,'Volver a online   ·   Enter',true,()=>abrir40(),56)
  pie('ESC   MENÚ PRINCIPAL')
 }else{
  titulo(r.lado?'Buscando a tu rival…':'Conectando la sala…',305)
  nota('La conexión puede tardar unos segundos.',395)
  pie('ESC   CANCELAR')
 }
}
