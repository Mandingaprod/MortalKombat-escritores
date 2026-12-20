// Maqueta independiente. No se incluye en el motor ni requiere paquetes de audio.
const exec=require('child_process').execFileSync
const sr=44100,pi=Math.PI,tau=2*pi,{sin,exp}=Math
let sem=351
const ruido=()=>2*((sem=sem*16807%2147483647)/2147483647)-1
const out=new Float32Array(Math.round(sr*33.7)*2)
function voz(inicio,mid,tipo,dur,vol,pan=0){
 const hz=440*2**((mid-69)/12),N=Math.floor(sr*dur),k=Math.round(inicio*sr)
 let z=0,grave=0
 for(let i=0;i<N;i++){
  const t=i/sr,q=t/dur,p=t*tau*hz,vib=.072*sin(32*t)*Math.min(1,t*6)
  const r=ruido()
  z+=.42*(r-z);grave+=.051*(z-grave)
  let y
  if(tipo==='fuelle'){
   const a=p+vib+.42*exp(-43*t),b=p*1.003+vib
   y=(sin(a)+.5*sin(b)+.44*sin(2*a)+.35*sin(3*b)+.17*sin(4*a)+.22*sin(5*b)+.13*sin(7*a)+.15*sin(7*b)+.16*sin(9*b)+.11*sin(11*a)+.036*z)
   y*=.42*(1-exp(-57*t))*(.65+.24*sin(pi*q)+.11*sin(23*t))*(1-q**6)
  }else if(tipo==='bajo'){
   const x=p+.52*(1-exp(-62*t))
   y=(sin(x)+.42*sin(2*x)+.23*sin(3*x)*exp(-6*t)+.22*z*exp(-43*t))*exp(-3.4*t)
  }else if(tipo==='piano'){
   y=(sin(p)+.43*sin(2.001*p)+.32*sin(3.004*p)*exp(-6*t)+.17*sin(4.007*p)+.13*sin(6.02*p)+.16*z*exp(-77*t))*exp(-5.1*t)
  }else if(tipo==='golpe'){
   y=(sin(tau*(51*t+1.31*(1-exp(-55*t))))+.34*z*exp(-74*t))*exp(-13*t)
  }else if(tipo==='tecla'){
   y=(z-grave+.2*sin(p)+.19*sin(2.3*p))*exp(-87*t)+.31*(r-z)*exp(-160*Math.abs(t-.026))
  }else if(tipo==='caja'){
   y=(z-grave)*exp(-21*t)+.32*sin(p)*exp(-27*t)
  }else{
   y=(sin(p+.14*sin(18*t))+sin(1.004*p)+.35*sin(2*p)+.14*sin(3*p))*.32*sin(pi*q)
  }
  const a=vol*y*Math.min(1,i/65,(N-i)/1100)
  out[2*(i+k)]+=a*(1-pan);out[2*(i+k)+1]+=a*(1+pan)
 }
}
// Fichero nocturno. La célula re-mi-fa-la vuelve al entrar los graves.
// Dos vueltas de cuatro compases. Se suma la segunda voz sin acelerar el pulso.
function biblioteca(){
 const acordes=[[50,53,57,64],[48,53,57,60],[46,50,53,57],[45,52,55,61]]
 const frases=[
  [[0,62,3],[4,64,1.6],[6,65,3],[10,69,4],[15,68,.8]],
  [[0,69,2.3],[3,72,1.6],[6,69,2],[9,65,3],[13,64,2]],
  [[0,65,4],[6,62,1.7],[8,60,1.6],[11,58,4]],
  [[0,61,3],[4,64,2],[7,67,1],[9,65,2],[12,64,2],[14,61,1]]]
 for(let b=0;b<8;b++){
  const c=acordes[b%4],sube=b>=4
  const play=(j,n,v,d,a,p)=>voz(.1+2*b+j/8,n,v,d/8,a,p)
  for(let j of [0,6,12]){
   play(j,c[0]-12+(j===6?7:0),'bajo',4,.24,0)
   if(sube||j===0)play(j,36,'golpe',3,.155,0)
  }
  for(let j of [3,9,14])for(let i=1;i<=3;i++)play(j+.046*i,c[i],'piano',1.8,.075,-.28)
  for(let [j,n,d] of frases[b%4]){
   if(b===7&&j>=12)continue
   play(j,n,'fuelle',d,.185,.16)
   if(sube)play(j,n+12,'piano',d,.055,-.17)
  }
  play(0,c[0],'arco',15,.146,-.18)
  if(sube){
   play(0,c[2],'arco',15,.098,.18)
   for(let j of [2,5,8,10,13,15])play(j,76,'tecla',1,.074,-.27)
   play(8,53,'caja',2,.123,.17)
  }
 }
 for(let n of [38,50,57,62,65,74])voz(16.1,n,'piano',1.21,.137)
 voz(16.1,38,'bajo',1,.25)
}
// Tipos móviles. Percusión de tipos, rodillo, bajo eléctrico y ostinato.
function imprenta(){
 for(let b=0;b<8;b++){
  const root=[40,40,38,43,40,40,41,35][b],fuerte=b>=4
  const play=(j,n,v,d,a,p)=>voz(18+1.75*(b+j/16),n,v,d*1.75/16,a,p)
  for(let j of [0,4,6,10,14]){
   play(j,root+(j===6?7:0),'bajo',2.6,j===0?.27:.21,0)
   if(j!==4||fuerte)play(j,30,'golpe',3,.23,0)
  }
  for(let j of [4,12])play(j,53,'caja',2.2,.24,-.09)
  for(let j=0;j<16;j+=fuerte?1:2)play(j,76+j%5*2,'tecla',1,j%4===0?.155:j%2?.057:.098,j%3===0?-.39:.34)
  for(let [i,j] of [0,2,4,8,10,14].entries()){
   const n=52+[[0,3,0,7,3,10],[0,3,2,0,-2,-5],[0,3,0,7,3,10],[7,6,3,2,0,-1]][b%4][i]
   play(j,n,'piano',2.1,.142,.21)
   if(fuerte)play(j+.01,n+12,'fuelle',1.6,.11,-.14)
  }
  if(fuerte)for(let j of [3,7,11,15])play(j,root+19,'piano',1.6,.13,-.28)
  play(.03,root+7,'arco',15,.143,-.15)
  if(b%2)for(let j=0;j<4;j++)play(14+j*.5,74-j*3,'tecla',1,.143,.26)
 }
 for(let n of [40,47,52,59,64,71])voz(32,n,'piano',1.5,.15)
 voz(32,40,'golpe',.6,.23)
}
biblioteca();imprenta()
for(const [tiempo,gain] of [[.027,.12],[.047,.09],[.121,.076],[.175,.087],[.263,.043]]){
 const n=2*Math.round(sr*tiempo)
 for(let i=n;i<out.length;i++)out[i]+=gain*out[(i-n)^1]
}
for(let i=0;i<out.length;i++)out[i]=Math.tanh(out[i]*1.32)*.94
exec('ffmpeg',['-v','error','-y','-f','f32le','-ar',String(sr),'-ac','2','-i','pipe:0','-metadata','title=La biblioteca y la imprenta · Maqueta 0.33','-c:a','libmp3lame','-b:a','224k','Musica_v033.mp3'],{input:Buffer.from(out.buffer)})
