// Abrir solo datos JSON de la prueba IV. El HTML nunca se inserta ni se ejecuta.
// Las grabaciones y los textos quedan en memoria hasta cerrar o recargar.
let privados49=new Map(),invitado49=[]
// La edición web no incluye ningún paquete. Se leen solo campos de datos.
const paquete49=null
function usarPrivado49(d){
 privados49=d.lista
 invitado49=d.invitado
}
function leerV49(datos){
 const {archivo,pares,invitado}=datos,lista=new Map()
 if(!archivo||!pares||!Array.isArray(invitado)||invitado.length>3)throw Error()
 const claves=Object.keys(pares)
 if(!claves.length||claves.length>30||!claves.every(k=>/^\d{1,2}\/\d{1,2}$/.test(k)))throw Error()
 for(const id of claves){
  const [i,j]=id.split('/').map(Number)
  if(id!==i+'/'+j||!Number.isInteger(i)||!Number.isInteger(j)||i<0||j<0||i>19||j>19||i===j||
    lista.has(j+'/'+i)||cruces48[id]||cruces48[j+'/'+i]||!/^[a-zA-Z]{2}$/.test(pares[id]))throw Error()
  lista.set(id,[...pares[id]].map(k=>corte49(archivo,k)))
 }
 return {lista,invitado:invitado.map(k=>corte49(archivo,k)),creditos:datos.creditos}
}
function corte49(archivo,id){
 if(typeof id!=='string'||!/^[a-zA-Z]$/.test(id)||!Array.isArray(archivo[id]))throw Error()
 const [texto,b64]=archivo[id]
 if(typeof texto!=='string'||!texto.trim()||texto.length>100||typeof b64!=='string'||b64.length>hz*12)throw Error()
 const raw=atob(b64)
 if(raw.length%2||raw.length<hz/4||raw.length>hz*8)throw Error()
 const pcm=new Float32Array(raw.length/2)
 for(let i=0;i<pcm.length;i++)pcm[i]=((raw.charCodeAt(2*i)|(raw.charCodeAt(2*i+1)<<8))<<16>>16)/32768
 return {texto,pcm}
}
function leerIV49(html){
 function datos(nombre){
  const inicio=html.indexOf('\nconst '+nombre+'=')
  if(inicio<0)throw Error()
  const linea=html.slice(inicio+nombre.length+8,html.indexOf('\n',inicio+1)).trim()
  return JSON.parse(linea)
 }
 const archivo=datos('archivo48'),pares=datos('cruces48'),lista=new Map()
 for(const id of ['2/15','4/15','12/15','8/15','15/6','15/3']){
  if(!/^[a-zA-Z]{2}$/.test(pares[id]))throw Error()
  lista.set(id,[...pares[id]].map(k=>corte49(archivo,k)))
 }
 return {lista,invitado:[]}
}
function local49(i,j){
 const par=privados49.get(i+'/'+j),inverso=privados49.get(j+'/'+i)
 if(par)return {primero:0,local:par}
 if(inverso)return {primero:1,local:[inverso[1],inverso[0]]}
 return null
}
function iniciarPrivado49(){
 const campo=el('carga49'),estado=el('estado49'),quitar=el('quitar49'),lista=el('lista49')
 if(!campo||!campo.addEventListener||!lista?.replaceChildren)return
 function pintar(){
  etiqueta48()
  lista.replaceChildren()
  el('creditos49').textContent=''
  for(const id of privados49.keys()){
   const [i,j]=id.split('/').map(Number),b=document.createElement('button')
   b.type='button';b.dataset.duelo=id;b.textContent=shortName(i)+' vs. '+shortName(j)
   b.disabled=!libre43(i)||!libre43(j)
   b.title=b.disabled?'Vencé al jefe en Arcade para habilitar este duelo.':'Jugar contra la computadora'
   lista.append(b)
  }
  for(const voz of invitado49){
   const b=document.createElement('button')
   b.type='button'
   b.textContent='▶ Laiseca · '+voz.texto
   b.onclick=()=>escuchar49(voz)
   lista.append(b)
  }
  quitar.hidden=!privados49.size
  estado.textContent=privados49.size?privados49.size+' cruces privados en esta pestaña. Activá sonido, voces y archivo para oírlos.':''
 }
 if(paquete49){usarPrivado49(leerV49(paquete49));pintar()}
 campo.addEventListener('change',async()=>{
  const archivo=campo.files[0]
  if(!archivo)return
  campo.disabled=quitar.disabled=true
  try{
   if(archivo.size>12*1024*1024)throw Error()
   const raw=await archivo.text()
   const paquete=raw.trimStart().startsWith('{')?leerV49(JSON.parse(raw)):leerIV49(raw)
   usarPrivado49(paquete)
   pintar()
   if(paquete.creditos){
    el('creditos49').textContent=Object.entries(paquete.creditos).slice(0,12)
     .map(([k,v])=>typeof v==='string'?k.slice(0,64)+' · '+v.slice(0,460):'').join('\n')
   }
  }catch{
   estado.textContent='Elegí la prueba IV en HTML o el paquete V en JSON. La selección anterior se conserva.'
  }finally{campo.disabled=quitar.disabled=false;campo.value=''}
 })
 quitar.onclick=()=>{
  if(screenName!=='duelo')callar30()
  privados49.clear();invitado49=[]
  pintar()
  estado.textContent='Archivo retirado. Si ya empezó un diálogo, termina en este duelo.'
 }
}
