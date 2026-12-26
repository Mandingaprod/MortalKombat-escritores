// Efectos locales. Ni los tiempos del motor ni el estado de red dependen del mando.
const clave52='letramuerta.vibracion.v1'
const nombres52=['Apagada','Suave','Media','Fuerte'],ganancia52=[0,.37,.68,1]
const niveles52=(()=>{
 let v
 try{v=JSON.parse(localStorage.getItem(clave52))}catch{}
 return [0,1].map(i=>Array.isArray(v)&&Number.isInteger(v[i])&&v[i]>=0&&v[i]<4?v[i]:2)
})()
const activos52=[null,null],avisos52=['','']
function motor52(i){
 try{
  const pad=pads9[i]
  if(!pad)return
  const p=Array.from(navigator.getGamepads()).find(p=>p&&p.index===pad.index&&p.connected!==false)
  const m=p?.vibrationActuator
  if(typeof m?.playEffect==='function'&&(!m.effects?.length||m.effects.includes('dual-rumble')))return m
 }catch{}
}
function avisar52(i,s){
 avisos52[i]=s
 previousMenu=''
}
function parar52(i){
 const efecto=activos52[i]
 if(!efecto)return
 activos52[i]=null
 if(avisos52[i]==='Probando…')avisar52(i,'')
 clearTimeout(efecto.reloj)
 try{Promise.resolve(efecto.motor.reset?.()).catch(()=>{})}catch{}
}
function silencio52(){
 parar52(0);parar52(1)
}
function intensidad52(i,n){
 parar52(i)
 niveles52[i]=Math.max(0,Math.min(3,n))
 avisar52(i,'')
 try{localStorage.setItem(clave52,JSON.stringify(niveles52))}
 catch{avisar52(i,'Solo en esta sesión')}
}
// Cada tramo indica milisegundos, peso del motor grave y del motor agudo.
function vibrar52(i,serie,escala=1,prioridad=1,prueba=false){
 const nivel=ganancia52[niveles52[i]]
 if(!focus9||document.hidden||!nivel||!pads9[i])return
 const motor=motor52(i)
 if(!motor){if(prueba)avisar52(i,'Sin soporte de vibración');return}
 if(activos52[i]?.prioridad>prioridad)return
 parar52(i)
 const efecto={motor,prioridad},intensidad=escala*nivel
 activos52[i]=efecto
 const fallo=()=>{
  if(activos52[i]!==efecto)return
  parar52(i)
  avisar52(i,'No respondió. Probá por USB.')
 }
 function emitir(n){
  if(activos52[i]!==efecto)return
  if(!focus9||document.hidden||!pads9[i])return parar52(i)
  const [ms,grave,agudo]=serie[n]
  try{
   const r=motor.playEffect('dual-rumble',{duration:ms,startDelay:0,
    strongMagnitude:grave*intensidad,weakMagnitude:agudo*intensidad})
   Promise.resolve(r).then(estado=>{
    if(activos52[i]!==efecto)return
    if(estado==='preempted')fallo()
    else if(prueba&&n===serie.length-1)avisar52(i,'Prueba enviada')
   },fallo)
  }catch{fallo();return}
  efecto.reloj=setTimeout(()=>{
   if(activos52[i]!==efecto)return
   if(n+1<serie.length)emitir(n+1)
   else activos52[i]=null
  },ms+38)
 }
 emitir(0)
}
function prueba52(i){
 if(!pads9[i])return avisar52(i,'Conectá el mando')
 if(!niveles52[i])return avisar52(i,'Elegí una intensidad')
 parar52(i)
 avisar52(i,'Probando…')
 vibrar52(i,[[130,.12,.92],[235,.93,.25]],1,5,true)
}
function lado52(lado,serie,escala,prioridad){
 if(red40){
  if(red40.lado===lado&&red40.mando&&!red40.salida)vibrar52(0,serie,escala,prioridad)
 }else if((lado===0||mode===1)&&using9[lado])vibrar52(lado,serie,escala,prioridad)
}
function especial52(material){
 switch(material){
  case 'flash':case 'rayo':case 'cristal':return [[52,.15,1],[72,.48,.68]]
  case 'piedra':case 'tierra':case 'madera':case 'sombra':return [[194,1,.22]]
  case 'papel':case 'letras':case 'pelicula':case 'tiza':return [[39,.09,.74],[46,.19,.8],[60,.29,.85]]
  case 'portal':case 'cosmos':case 'espejo':case 'ondas':return [[75,.3,.87],[125,.89,.31]]
  case 'acero':case 'cobre':case 'flecha':return [[87,.77,.98],[48,.23,.57]]
  case 'agua':case 'lana':case 'hilo':case 'cuerda':return [[152,.49,.42],[67,.26,.45]]
  default:return [[120,.75,.63]]
 }
}
function impacto52(a,b,m,bloqueo,justo,firma,material){
 if(screenName!=='duelo'||!pads9.some(Boolean))return
 let serie,prioridad=1
 if(!b.hp){serie=[[220,1,.52]];prioridad=4}
 else if(bloqueo)serie=justo?[[40,.04,.84],[35,.06,.47]]:[[43,.08,.4]]
 else if(firma){serie=[[50,.34,.86],[57,.61,.74],[115,.95,.57]];prioridad=3}
 else if(m==='power'){serie=especial52(material);prioridad=2}
 else if(m==='upper')serie=[[128,.93,.64]]
 else if(m==='kick'||m==='sweep'||m==='grab')serie=[[93,.7,.38]]
 else serie=[[58,.23,.51]]
 lado52(b.side,serie,1,prioridad)
 lado52(a.side,serie,bloqueo?.28:.48,prioridad)
}
function remate52(ultimo){
 const serie=ultimo?[[98,.72,.91],[285,1,.62]]:[[70,.49,.31]]
 lado52(winIndex,serie,.64,ultimo?4:2)
 lado52(1-winIndex,serie,1,ultimo?4:2)
}
function panel52(i){
 const n=niveles52[i],msg=avisos52[i]||(!pads9[i]?'Sin mando':!motor52(i)?'Vibración no disponible':!n?'Desactivada':'Mando '+(i+1)+' conectado')
 rect(73,558,1134,53,'#192130');border(73,558,1134,53,'#785b40')
 textAt('Vibración',95,592,24,gold,'left',true)
 textAt(msg,230,591,17,blue,'left',false,0,233)
 for(let j=0;j<4;j++){
  const x=479+j*109
  rect(x,566,104,37,j===n?'#743025':'#10141e')
  border(x,566,104,37,j===n?gold:'#594550')
  textAt(nombres52[j],x+52,591,18,j===n?cream:gold)
  buttons.push([x,566,104,37,()=>intensidad52(i,j)])
 }
 btn(1053,584,276,'Probar vibración · V',false,()=>prueba52(i),37)
}
