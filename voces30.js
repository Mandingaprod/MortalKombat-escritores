// Perfiles de voz sintéticos para los personajes del juego.
const reparto30=[
 [.81,.96,0],[1.11,.87,1],[.91,.98,2],[1.06,1.03,3],[.78,1.14,4],
 [.9,1.15,0],[.76,.87,2],[1.08,.96,3],[.95,.94,1],[1.04,1.18,4],
 [.92,1.01,0],[.88,.92,2],[.74,1.19,4],[.79,.88,0],[.84,.9,2],
 [1.05,1.1,4],[.87,.95,0],[.8,1.04,2],[.94,1.02,4],[1.02,1.09,1]
]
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
  b.textContent=(!activarVoces30?'Sin frases':!voces30.length?'Voz integrada':idioma30(voces30[0])==='es-ar'?'Voces AR':'Voces ES')+' [F2]'
  b.title=voces30.length?'Activar o desactivar los parlamentos hablados':'El navegador no ofrece una voz local en español. Se mantienen el locutor, las exclamaciones y el texto.'
 }
}
function callar30(){
 if(!hablando30)return
 hablando30=null
 try{sistema30()?.cancel()}catch{}
}
function cambiarVoces30(){
 callar30();activarVoces30=!activarVoces30
 try{localStorage.setItem('letramuerta.voces.v1',activarVoces30?'1':'0')}catch{}
 cargarVoces30()
}
function decir30(i,texto,locutor=false,fallo=null){
 const s=sistema30()
 if(!sound||!activarVoces30||!voces30.length||!s||typeof SpeechSynthesisUtterance==='undefined')return false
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
 if(intro===144&&round===1&&mode!==3){
  const lado=leg%2&&mode===2?1:0
  decir30(actors[lado].who,replica29(actors[lado].who,actors[1-lado].who,lado))
 }
}
function leerFrase30(n){
 callar30()
 if(activarVoces30&&!decir30(cursor,historias29[cursor][2+n]))effect(n===2?'hurt':'voice',cursor,.58)
}
