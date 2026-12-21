// Perfiles de voz sintéticos para los personajes del juego.
const reparto30=[
 [.81,.96,0],[1.11,.87,1],[.91,.98,2],[1.06,1.03,3],[.78,1.14,4],
 [.9,1.15,0],[.76,.87,2],[1.08,.96,3],[.95,.94,1],[1.04,1.18,4],
 [.92,1.01,0],[.88,.92,2],[.74,1.19,4],[.79,.88,0],[.84,.9,2],
 [1.05,1.1,4],[.87,.95,0],[.8,1.04,2],[.94,1.02,4],[1.02,1.09,1]
]
// Cada archivo trae una pista Opus y su lista de cortes. Se conserva el respaldo anterior.
const pistas38=new Map(),textos38=new Map(),pendientes38=new Set()
let muestra38=null
function registrar38(indice,cortes,b64){
 const C=typeof window!=='undefined'&&(window.OfflineAudioContext||window.webkitOfflineAudioContext)
 if(!C)return
 const decodificar=async()=>{
  const ctx=new C(1,1,hz)
  const raw=Uint8Array.from(atob(b64),s=>s.charCodeAt(0))
  const wav=await ctx.decodeAudioData(raw.buffer)
  const canal=wav.getChannelData(0)
  for(const [id,ini,fin,nivel,autor,frase] of cortes){
   if(fin>wav.duration+.025||ini<0||ini>=fin)continue
   pistas38.set(id,{canal,rate:wav.sampleRate,ini,fin,nivel})
   if(frase)textos38.set(autor+'|'+frase,id)
  }
  cargarVoces30()
  if(typeof previousMenu!=='undefined')previousMenu=''
 }
 const p=decodificar().catch(()=>{}).finally(()=>pendientes38.delete(p))
 pendientes38.add(p)
}
function preparar38(id){
 const cache='voz38/'+id
 if(pcmCache.has(cache))return pcmCache.get(cache)
 const {canal,rate,ini,fin,nivel}=pistas38.get(id)
 const anuncio=id[0]==='a'&&id!=='a23',autor=Number(id.split('_')[0])
 // Diferencias moderadas entre los personajes que comparten intérprete.
 const timbre=anuncio?.96:([1,1.035,1,1.012,1,1,1,.986,.95,1,1.02,1.04,.93,.97,.965,1.06,.99,.944,1.01,.974][autor]||1)
 const velocidad=anuncio||id==='a23'?timbre:Math.max(timbre,(fin-ini)/2.14)
 const n=Math.round((fin-ini)*hz/velocidad),salida=new Float32Array(n+(anuncio?3600:0))
 let bajo=0
 for(let j=0;j<n;j++){
  const x=(ini+j*velocidad/hz)*rate,k=Math.floor(x)
  if(k+1>=canal.length)break
  const bruto=(canal[k]+(canal[k+1]-canal[k])*(x-k))*nivel
  bajo+=.062*(bruto-bajo)
  const voz=anuncio?bruto+.29*bajo:bruto
  const v=Math.tanh(voz*1.15)*Math.min(1,j/135,(n-1-j)/310)
  salida[j]+=v
  if(anuncio){
   salida[j+1104]+=.085*v
   salida[j+1992]+=.055*v
   salida[j+3336]+=.03*v
  }
 }
 pcmCache.set(cache,salida)
 return salida
}
function reproducir38(id,locutor=false){
 if(!sound||!pistas38.has(id)||(!ac&&!captureSound))return false
 const samples=preparar38(id)
 callar30()
 const nodo=emit(samples,locutor?.93:.82,'voz38/'+id)
 if(nodo){
  const fin=nodo.onended
  muestra38=hablando30=nodo
  nodo.onended=()=>{
   fin?.()
   if(muestra38===nodo)muestra38=null
   if(hablando30===nodo)hablando30=null
  }
 }
 return true
}
function escucharGanador38(i){
 if(!sound)return
 callar30()
 if(reproducir38('a'+i,true))return
 if(!decir30(i,'Gana '+shortName(i),true))anuncioBase38(i)
}
function guia38(i){
 if(!sound)return 'Activá el sonido con M para escuchar las voces.'
 if(!activarVoces30)return 'Activá las frases con F2. Con 4 escuchás al locutor.'
 if(!textos38.has(i+'|'+historias29[i][2])&&!voces30.length){
  return pendientes38.size?'Cargando las voces…':'Voz no disponible. Con 4 escuchás al locutor.'
 }
 return 'Pulsá 1, 2 o 3 para oír cada frase, o hacé clic en el texto. Con 4 escuchás al locutor anunciar la victoria.'
}
let activarVoces30=true,voces30=[],hablando30=null
try{activarVoces30=localStorage.getItem('letramuerta.voces.v1')!=='0'}catch{}
function sistema30(){
 try{return typeof window!=='undefined'&&window.speechSynthesis||null}catch{return null}
}
function idioma30(v){return v.lang.toLowerCase().replace('_','-')}
function cargarVoces30(){
 const s=sistema30()
 try{
  const peso=v=>idioma30(v)==='es-ar'?0:idioma30(v)==='es-uy'?1:idioma30(v)==='es-es'?3:2
  voces30=(s?.getVoices()||[]).filter(v=>/^es($|-)/.test(idioma30(v))&&v.localService).sort((a,b)=>peso(a)-peso(b))
 }catch{voces30=[]}
 const b=typeof document!=='undefined'&&document.getElementById('voces')
 if(b){
  b.textContent=(!activarVoces30?'Sin frases':pistas38.has('a20')?'Voces AR':!voces30.length?'Voz integrada':idioma30(voces30[0])==='es-ar'?'Voces AR':'Voces ES')+' [F2]'
  b.title=pistas38.size||voces30.length?'Activar o desactivar los parlamentos hablados':'El navegador no ofrece una voz local en español. Se mantienen el locutor, las exclamaciones y el texto.'
 }
}
function callar30(){
 if(!hablando30)return
 hablando30=null
 if(muestra38){
  const n=muestra38
  muestra38=null
  try{n.stop()}catch{}
  return
 }
 try{sistema30()?.cancel()}catch{}
}
function cambiarVoces30(){
 callar30();previousMenu='';activarVoces30=!activarVoces30
 try{localStorage.setItem('letramuerta.voces.v1',activarVoces30?'1':'0')}catch{}
 cargarVoces30()
}
function decir30(i,texto,locutor=false,fallo=null){
 if(!sound||!activarVoces30)return false
 if(!locutor&&reproducir38(textos38.get(i+'|'+texto)))return true
 const s=sistema30()
 if(!voces30.length||!s||typeof SpeechSynthesisUtterance==='undefined')return false
 const [tono,ritmo,id]=locutor?[.76,1,0]:reparto30[i]
 const argentinas=voces30.filter(v=>idioma30(v)==='es-ar')
 if(locutor&&!argentinas.length)return false
 const lista=argentinas.length?argentinas:voces30
 try{
  callar30()
  const u=new SpeechSynthesisUtterance(texto)
  u.voice=lista[id%lista.length];u.lang=u.voice.lang;u.rate=ritmo;u.pitch=tono;u.volume=locutor?.93:.82
  u.onend=()=>{if(hablando30===u)hablando30=null}
  u.onerror=()=>{if(hablando30===u){hablando30=null;if(sound&&fallo)fallo()}}
  hablando30=u;s.speak(u);return true
 }catch{hablando30=null;return false}
}
function frase30(i,n){
 if(activarVoces30&&!decir30(i,historias29[i][n])&&n===3)effect('voice',i,.39)
}
function microfono30(){
 if(intro===149&&round===1&&mode!==3){
  const lado=leg%2&&mode===2?1:0
  decir30(actors[lado].who,replica29(actors[lado].who,actors[1-lado].who,lado))
 }
}
function leerFrase30(n){
 callar30()
 if(activarVoces30&&!decir30(cursor,historias29[cursor][2+n]))effect(n===2?'hurt':'voice',cursor,.58)
}
