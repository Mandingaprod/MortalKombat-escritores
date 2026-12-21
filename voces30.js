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
  if(indice===3){pcmCache.delete('voz38/5_0');audioCache.delete('voz38/5_0')}
  cargarVoces30()
  if(typeof previousMenu!=='undefined')previousMenu=''
 }
 const p=decodificar().catch(()=>{}).finally(()=>pendientes38.delete(p))
 pendientes38.add(p)
}
// Restaurar el final de «Remate» en la toma compartida con «Empate».
// El empalme de Arlt usa una erre de la toma argentina de «la rama».
function arlt41(canal,ini,rate){
 const r=pistas38.get('13_0')
 if(!r)return null
 const out=[]
 function unir(datos,t,duracion,vel,nivel){
  const n=Math.floor(duracion*hz/vel),cr=out.length?160:0,base=out.length-cr
  for(let i=0;i<n;i++){
   const x=(datos.ini+t+i*vel/hz)*datos.rate,j=Math.floor(x)
   const s=datos.canal[j]+(datos.canal[j+1]-datos.canal[j])*(x-j)
   const a=i<cr?i/cr:1
   out[base+i]=(out[base+i]||0)*(1-a)+a*s*nivel
  }
 }
 const frase={canal,ini,rate}
 unir(r,.44,.094,1.01,.97)
 unir(frase,.099,.66,.975,1)
 out.push(...new Float32Array(2600))
 unir(r,.446,.088,.945,.92)
 unir(frase,.099,.18,.85,.99)
 return Float32Array.from(out)
}
const voces41={
 // Velocidad, cuerpo y realce de consonantes para las seis voces de apoyo.
 0:[.964,.14,.13],2:[1.024,.06,.16],4:[.972,.10,.15],
 5:[1.018,.06,.17],6:[.932,.11,.095],9:[1.05,.04,.13]
}
function preparar38(id){
 const cache='voz38/'+id
 if(pcmCache.has(cache))return pcmCache.get(cache)
 let {canal,rate,ini,fin,nivel}=pistas38.get(id)
 const anuncio=id[0]==='a'&&id!=='a23',autor=Number(id.split('_')[0])
 if(id==='a21')fin=25.918
 if(id==='a22')ini=25.942
 if(id==='5_0'){
  const linea=arlt41(canal,ini,rate)
  if(linea){canal=linea;rate=hz;ini=0;fin=linea.length/hz}
 }
 const perfil=voces41[autor]
 const tono=anuncio?(id==='a20'?.948:id==='a21'?.887:.914):perfil?.[0]||([1,1.035,1,1.012,1,1,1,.986,.95,1,1.02,1.04,.93,.97,.965,1.06,.99,.944,1.01,.974][autor]||1)
 const velocidad=anuncio||id==='a23'?tono:Math.max(tono,(fin-ini)/2.14)
 const n=Math.round((fin-ini)*hz/velocidad),salida=new Float32Array(n+(anuncio?5300:0))
 const ecos=[[433,.082],[773,.061],[1253,-.042],[1949,.039],[3011,.025],[4583,.015]]
 let bajo=0,medio=0,rumor=0,env=0,pico=0
 const cuerpo=anuncio?.32:perfil?.[1]||0,presencia=anuncio?.23:perfil?.[2]||0
 for(let j=0;j<n;j++){
  const x=(ini+j*velocidad/hz)*rate,k=Math.floor(x)
  if(k+1>=canal.length)break
  let bruto=(canal[k]+(canal[k+1]-canal[k])*(x-k))*nivel
  if(anuncio||perfil){
   rumor+=.014*(bruto-rumor);bruto-=rumor
   bajo+=.063*(bruto-bajo);medio+=.39*(bruto-medio)
   bruto+=cuerpo*bajo+presencia*(bruto-medio)
   env+=(Math.abs(bruto)-env)*(Math.abs(bruto)>env?.018:.0008)
   bruto*=Math.min(1.34,Math.sqrt(.235/(env+.031)))
  }
  const v=Math.tanh(bruto*1.15)*Math.min(1,j/135,(n-1-j)/310)
  salida[j]+=v
  if(anuncio){
   // Reflexiones breves de sala. La voz directa sigue al frente.
   for(let e=0;e<ecos.length;e++)salida[j+ecos[e][0]]+=v*ecos[e][1]
  }
  pico=Math.max(pico,Math.abs(salida[j]))
 }
 if(pico>.94)for(let j=0;j<salida.length;j++)salida[j]*=.94/pico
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
 return '1, 2 y 3 para oír las frases. 4 para la victoria, 5 para «¡A pelear!» y 6 para «¡Remate!».'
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