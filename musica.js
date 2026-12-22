// Tango de portada. Tema, segunda sección y vuelta con variaciones.
let music=true,beat=0,musicSteps=0
function toggleMusic(){music=!music;if(!music)cortar34();el('music').textContent=(music?'Música activa':'Música apagada')+' [N]'}
function note(midi,vol,len,voice,pan=0,delay=0){
if(typeof voice==='string')return timbre34(midi,vol,len,voice,pan,delay)
let code='n'+midi+'_'+voice+'_'+len
if(!pcmCache.has(code)){
let q=440*2**((midi-69)/12),buf=new Float32Array(Math.round(hz*len))
for(let i=0;i<buf.length;i++){
let t=i/hz,p=t*q*tau
let v=voice===0?sin(p)+.34*sin(2*p)+.16*sin(3*p):
voice===3?(sin(p)+.35*sin(p*2)+.24*sin(3*p)*exp(-8*t)+.11*sin(6*p))*exp(-2.8*t):
voice===4?.83*sin(p+.082*sin(t*31))+.18*sin(2*p)+.11*sin(3*p):
voice===1?sin(p)+.32*sin(2.002*p)+.16*sin(3*p)+.1*sin(5.013*p)+.073*sin(6*p):
sin(p)*.61+.3*sin(p*2.01)+.19*sin(p*3.02)+.1*sin(p*4.026)
buf[i]=v*Math.min(1,t*(voice===4?11:voice===2?23:190))*(1-S(t,len*.77,len))*exp(-t*(voice===0?6:voice===1?3.6:2.5))}
pcmCache.set(code,buf)}
emit(pcmCache.get(code),vol,code,0,0,true)}
function clockMusic(){
if(!sound||!music||(!ac&&!captureSound)||screenName==='pausa'||screenName==='controles')return
if(screenName==='galeria'){if(!gallery11.paused)tocar34(gallery11.n,true);return}
if(musica26())return
portada44()
}
const tango44=[
 // Bajo, acompañamiento y melodía. Cada entrada indica pulso, altura y duración.
 [38,[53,57,64],[[0,74,5],[5,77,2],[8,76,3],[11,69,4]]],
 [36,[53,57,62],[[0,72,4],[5,74,2],[8,69,3],[11,65,3],[15,66,1]]],
 [31,[53,58,62],[[0,67,4],[5,70,3],[8,74,2],[11,77,4]]],
 [33,[52,55,61],[[0,76,4],[5,73,2],[8,69,3],[11,64,3],[14,69,1]]],
 [34,[53,57,62],[[0,70,4],[5,74,2],[8,77,3],[11,81,4]]],
 [31,[53,58,62],[[0,79,4],[5,77,3],[8,76,2],[11,74,4]]],
 [33,[55,58,61],[[0,73,4],[5,76,3],[8,70,2],[11,69,4]]],
 [38,[53,57,62],[[0,65,3],[3,69,2],[6,74,7]]],
 [41,[57,60,64],[[1,69,2],[3,72,3],[6,76,6],[13,77,2]]],
 [40,[55,60,64],[[0,79,6],[7,76,1],[8,72,3],[12,67,3]]],
 [38,[53,57,60],[[0,65,2],[3,69,2],[6,72,5],[12,74,2],[14,76,1]]],
 [36,[52,55,58],[[0,77,4],[4,76,3],[7,74,2],[10,72,4]]],
 [34,[53,57,62],[[0,70,6],[6,74,3],[10,77,5]]],
 [35,[53,57,62],[[0,76,3],[3,74,4],[8,69,5],[14,71,1]]],
 [33,[52,55,61],[[0,73,3],[3,76,3],[6,79,4],[11,77,2],[13,76,2]]],
 [33,[55,58,61],[[0,70,5],[6,69,4],[12,67,1],[13,65,1],[14,64,1],[15,61,1]]]
]
function portada44(){
 if(musicSteps-->0)return
 const b=Math.floor(beat/16)%24,j=beat%16,c=b%8,[bajo,acorde,frase]=tango44[b%16]
 const centro=b>=8&&b<16,vuelta=b>=16,solo=centro||vuelta&&c<4
 const fin=c===7,leve=hablando30?.43:1
 musicSteps=(centro?9:8)+(fin&&j>=10?2:0)+(j%4===0?1:j%4===3?-1:0)
 const tocar=(m,v,d,a,p=0,r=0)=>note(m,a*leve,d*.15,v,p,r)
 if(!j||j===6&&!fin||j===12&&!fin){
  const grave=j===6?bajo+7:j===12?tango44[(b+1)%16][0]+(c%2?-1:1):bajo
  tocar(grave,'bajo',j===0?5:2.8,j===0?.086:.056,-.04)
 }
 if(!j&&(!centro||c>3)){
  tocar(acorde[0],'arco',15,.042,-.28,.012)
  if(vuelta)tocar(acorde[1],'arco',13,.03,.29,.06)
 }
 if((centro?[0,6,11]:[3,9,14]).includes(j)&&(!fin||j<=7)){
  const inst=centro?'criolla':'piano'
  acorde.forEach((m,k)=>tocar(m,inst,j===14?1.4:3.6,j===14?.017:.024,-.32,k*.012+.005))
 }
 if((vuelta||c>=4)&&!fin&&[3,6,11,14].includes(j))tocar(55,'escobilla',1.6,j===6?.03:.019,.32)
 for(const [t,m,d] of frase)if(t===j){
  const a=(!j||j===6?1.08:d<=2?.82:1)
  tocar(m,solo?'fuelle':'piano',solo?d*.97:d*1.58,(solo?.061:.066)*a,.15,j===0?0:.009)
  if(!solo&&c>=2&&d>=4)tocar(m-12,'fuelle',d*.98,.034,.3,.033)
  if(solo&&j===0)tocar(m-12,'piano',4,.038,-.19)
 }
 if(!fin&&(j===7||j===13)&&!centro&&c%2===1)tocar(acorde[j===7?2:1]+12,'criolla',2,.031,.36,.012)
 if(b===23&&j===6)acorde.forEach((m,k)=>tocar(m,'piano',9,.037,-.12,k*.022))
 beat=(beat+1)%384
}
