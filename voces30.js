// Perfiles de voz sintéticos para los personajes del juego.
const reparto30=[
 [.81,.96,0],[1.11,.87,1],[.91,.98,2],[1.06,1.03,3],[.78,1.14,4],
 [.94,1,0],[.76,.87,2],[1.08,.96,3],[.95,.94,1],[1.04,1.18,4],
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
   // La descarga de las pistas es paralela. Si ya llegó la nueva toma,
   // conservarla aunque la pista original termine de decodificar después.
   if(indice<4&&pistas38.get(id)?.nueva)continue
   if(indice>=4){
    pcmCache.delete('voz38/'+id)
    audioCache.delete('voz38/'+id)
   }
   pistas38.set(id,{canal,rate:wav.sampleRate,ini,fin,nivel,nueva:indice>=4})
   if(frase&&(autor!==5||indice===4))textos38.set(autor+'|'+frase,id)
  }
  cargarVoces30()
  if(typeof previousMenu!=='undefined')previousMenu=''
 }
 const p=decodificar().catch(()=>{}).finally(()=>pendientes38.delete(p))
 pendientes38.add(p)
}
// Restaurar el final de «Remate» en la toma compartida con «Empate».
// Velocidad, graves, presencia, énfasis y posición de la sílaba destacada.
// Un solo procesado al cargar cada corte. El locutor conserva su mezcla.
const voces42=[
 [.954,.16,.105,.09,.64],[1.012,-.045,.075,.065,.36],[1.008,.04,.154,.075,.68],[1.036,.025,.052,.082,.52],
 [.98,.11,.13,.085,.38],[1.023,.06,.11,.12,.73],[.919,.14,.08,.066,.55],[.982,.055,.05,.06,.71],
 [.958,.043,.112,.092,.46],[1.065,-.04,.075,.11,.32],[1.009,.045,.05,.065,.52],[1.035,-.02,.103,.074,.74],
 [.914,.16,.028,.116,.37],[.967,.119,.03,.058,.69],[.953,.11,.116,.077,.52],[1.069,-.052,.083,.092,.62],
 [.987,.076,.062,.085,.48],[.94,.118,.08,.092,.64],[1.022,.051,.094,.058,.34],[.997,.04,.034,.10,.66]
]
// Ajustar cada lectura de Sarmiento sin acelerar la pausa ante «Hernández».
const mezclaSarmiento51=[
 [.948,.19,-.028,.065,.73],[.986,.17,-.045,.053,.42],
 [.961,.21,-.024,.076,.74],[.979,.18,-.045,.062,.81],[.985,.17,-.015,.05,.31]
]
function preparar38(id){
 const cache='voz38/'+id
 if(pcmCache.has(cache))return pcmCache.get(cache)
 let {canal,rate,ini,fin,nivel,nueva}=pistas38.get(id)
 const anuncio=id[0]==='a'&&id!=='a23',autor=Number(id.split('_')[0])
 if(id==='a21')fin=25.918
 if(id==='a22')ini=25.942
 const tipo=Number(id.split('_')[1])
 const perfil=nueva?null:autor===0?mezclaSarmiento51[tipo]||voces42[0]:voces42[autor]
 const tono=anuncio?(id==='a20'?.948:id==='a21'?.887:.914):perfil?perfil[0]*(tipo===1?1.012:tipo===2?.991:1):1
 // Las tomas de 0.49 ya vienen editadas, con la pausa y la altura definitivas.
 const velocidad=nueva?1:anuncio||id==='a23'?tono:Math.max(tono,(fin-ini)/(autor===0?2.3:2.14))
 const n=Math.round((fin-ini)*hz/velocidad),salida=new Float32Array(n+(anuncio?5300:0))
 const ecos=[[433,.082],[773,.061],[1253,-.042],[1949,.039],[3011,.025],[4583,.015]]
 let bajo=0,medio=0,rumor=0,env=0,pico=0,siseo=0,aire=0
 const cuerpo=anuncio?.32:perfil?.[1]||0,presencia=anuncio?.23:perfil?.[2]||0
 for(let j=0;j<n;j++){
  const x=(ini+j*velocidad/hz)*rate,k=Math.floor(x)
  if(k+1>=canal.length)break
  let bruto=(canal[k]+(canal[k+1]-canal[k])*(x-k))*nivel
  if(anuncio||perfil){
   rumor+=.014*(bruto-rumor);bruto-=rumor
   bajo+=.063*(bruto-bajo);medio+=.39*(bruto-medio)
   if(perfil){
    // Control de sibilancias de ataque rápido y liberación más lenta.
    aire+=.63*(bruto-aire)
    const ruido=bruto-aire
    siseo+=(Math.abs(ruido)-siseo)*(Math.abs(ruido)>siseo?.03:.002)
    const exceso=Math.max(0,siseo-.026-.14*env)
    bruto-=ruido*Math.min(.72,exceso*10)
    const u=j/n,centro=perfil[4]+(tipo===1?.09:tipo===2?-.07:0)
    bruto*=.972+perfil[3]*Math.exp(-(((u-centro)/.159)**2))
   }
   bruto+=cuerpo*bajo+presencia*(bruto-medio)
   env+=(Math.abs(bruto)-env)*(Math.abs(bruto)>env?.018:.0008)
   bruto*=perfil?Math.min(1.16,Math.pow(.159/(env+.037),.28)):Math.min(1.34,Math.sqrt(.235/(env+.031)))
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
  fondoVoz42(true)
  nodo.onended=()=>{
   fin?.()
   if(muestra38===nodo){muestra38=null;fondoVoz42(false)}
   if(hablando30===nodo)hablando30=null
  }
 }
 return true
}
function escucharGanador38(i){
 if(i>=20)return ganador51(i)
 if(!sound)return
 callar30()
 if(reproducir38('a'+i,true))return
 if(!decir30(i,'Gana '+shortName(i),true))anuncioBase38(i)
}
function vozArlt43(){
 const s=sistema30()
 const voces=(s?.getVoices()||[]).filter(v=>/^es($|-)/.test(idioma30(v)))
 const peso=v=>(/diego|tomas|tomás|jorge|pablo|raul|raúl|andrés|andres|carlos|alvaro|álvaro|dario|darío|miguel|manuel/i.test(v.name)?0:8)
  +(idioma30(v)==='es-ar'?0:idioma30(v)==='es-uy'?1:idioma30(v)==='es-es'?5:3)+(v.localService?0:.2)
 return voces.sort((a,b)=>peso(a)-peso(b))[0]
}
function guia38(i){
 if(!sound)return 'Activá el sonido con M para escuchar las voces.'
 if(!activarVoces30)return 'Activá las frases con F2. Con 4 escuchás al locutor.'
 if(i>=20&&!pistas38.has('g'+i)&&!voces30.length)return '1, 2 y 3 para las frases. El anuncio de victoria necesita una voz en español del navegador.'
 if(i===5&&!textos38.has(i+'|'+historias29[i][2])){
  const voz=vozArlt43()
  return voz?'Voz del navegador · '+voz.name+' ('+voz.lang+'). Pulsá 1, 2 o 3 para escuchar a Arlt.':'Sin voz en español disponible. Podés leer las frases y oír al locutor con 4.'
 }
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
function fondoVoz42(habla){
 if(!ac||typeof sonando34==='undefined')return
 for(const gain of sonando34.values()){
  if(gain.base42==null||!gain.gain.setTargetAtTime)continue
  gain.gain.setTargetAtTime(gain.base42*(habla?.52:1),ac.currentTime,habla?.021:.13)
 }
}
function callar30(){
 if(!hablando30)return
 hablando30=null
 if(muestra38){
  const n=muestra38
  muestra38=null
  fondoVoz42(false)
  try{n.stop()}catch{}
  return
 }
 fondoVoz42(false)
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
 const arlt=i===5&&!locutor?vozArlt43():null
 if((!voces30.length&&!arlt)||!s||typeof SpeechSynthesisUtterance==='undefined')return false
 const [tono,ritmo,id]=locutor?[.76,1,0]:reparto30[i]
 const argentinas=voces30.filter(v=>idioma30(v)==='es-ar')
 if(locutor&&!argentinas.length&&i<20)return false
 const lista=argentinas.length?argentinas:voces30
 try{
  callar30()
  const u=new SpeechSynthesisUtterance(texto)
  u.voice=arlt||lista[id%lista.length];u.lang=u.voice.lang;u.rate=ritmo;u.pitch=tono;u.volume=locutor?.93:.82
  u.onstart=()=>{if(hablando30===u)fondoVoz42(true)}
  u.onend=()=>{if(hablando30===u){hablando30=null;fondoVoz42(false)}}
  u.onerror=()=>{if(hablando30===u){hablando30=null;fondoVoz42(false);if(sound&&fallo)fallo()}}
  hablando30=u;s.speak(u);return true
 }catch{hablando30=null;return false}
}
function frase30(i,n){
 if(activarVoces30&&!decir30(i,historias29[i][n])&&n===3)effect('voice',i,.39)
}
function microfono30(){
 if(round!==1||mode===3)return false
 const a=actors[0]
 // Nunca hacer depender la simulación online de las voces de un navegador.
 if(intro===149||intro===88){
  const lado=Number(intro===88)^primero53(),i=actors[lado].who
  a.espera46=0
  if(dueto48)reproducirArchivo48(lado)
  else decir30(i,replica29(i,actors[1-lado].who,lado))
 }
 if(a.espera46!=null&&(intro===93||intro===34||intro===24)){
  const rival=!!rival53(p1,p2)
  if(intro!==93&&intro!==(dueto48||rival?34:24))return false
  const espera=red40?80:Math.max(rival?55:0,hablando30&&sound&&activarVoces30?(dueto48?290:190):0)
  if(a.espera46<espera){a.espera46++;return true}
 }
 return false
}
function leerFrase30(n){
 callar30()
 if(activarVoces30&&!decir30(cursor,historias29[cursor][2+n]))effect(n===2?'hurt':'voice',cursor,.58)
}
