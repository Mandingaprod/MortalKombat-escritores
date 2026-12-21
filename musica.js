// Ocho compases originales para teclado, bajo y percusión, a 100 bpm.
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
if(musicSteps-->0)return
musicSteps=8
let j=beat%16,b=Math.floor(beat/16)%8
let root=[38,38,43,33,34,43,33,38][b],chords=[[53,57,62],[53,57,64],[55,58,62],[52,55,61],[53,58,62],[55,58,64],[52,58,61],[53,57,62]][b]
let battle=screenName==='duelo',amp=battle?.65:1
if([0,6,12].includes(j))note(root+(j===6?7:0),.083*amp,.43,0)
if([3,9,14].includes(j))for(let n of chords)note(n,.031*amp,.36,1)
let m=[[74,77,76,69],[72,74,69,65],[67,70,74,77],[76,73,69,64],[70,74,77,81],[79,77,76,74],[73,76,70,69],[65,69,74,0]][b][[0,5,8,11].indexOf(j)]
if(m)note(m,.049*amp,.55,2)
if(battle&&j%4===0)effect(j%8?'step':'drop',0,.135)
beat=(beat+1)%128}
