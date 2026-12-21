// Síntesis de percusión, papel, viento y exclamaciones sin grabaciones.
const pcmCache=new Map(),audioCache=new Map(),hz=24000
let captureSound=null
function renderSound(kind,who=0){
let key=kind+'-'+who;if(pcmCache.has(key))return pcmCache.get(key)
let len={cierre:.41,step:.12,air:.21,hit:.29,heavy:.37,guard:.25,drop:.45,boom:.63,voice:.23,hurt:.28,invoke:.73}[kind]
if(kind==='voice'||kind==='hurt')len/=reparto30[who][1]
let out=new Float32Array(Math.ceil(len*hz)),seed=297+who,low=0,mid=0,prev=0,phase=0
let formants=kind==='voice'?[765,1300,2650]:[570,1030,2430]
let filters=formants.map((j,i)=>{let freq=j*([1,1.16,.98,1.22,.95,1.02,.91,1.19,1.11,.99,.98,1.04,.89,.97,.96,1.08,.94,.87,1.01,1.17][who]),d=Math.exp(-pi*(78+38*i)/hz);return {a:2*d*cos(tau*freq/hz),b:-d*d,x:0,y:0,m:[.6,.46,.21][i]}})
for(let i=0;i<out.length;i++){
let t=i/hz,u=t/len,n=(seed=seed*16807%2147483647)/1073741824-1;prev=low;low+=.053*(n-low);mid+=.29*(n-mid)
let value=0
switch(kind){
case 'voice':case 'hurt':{
let attack=kind==='voice',fund=([131,235,149,249,120,157,111,222,194,137,129,146,104,122,117,164,135,102,143,214][who])*(attack?1.33-.51*u:.92+.38*sin(pi*u*1.5))
const [tono,ritmo,gesto]=reparto30[who]
phase+=fund*(.89+.13*tono+.07*sin(pi*u*(gesto+1)))/hz
let a=phase%1,buzz=sin(tau*a)+.6*sin(2*tau*a)+.25*sin(3*tau*a)
let input=(a<.13?.8:-.12)+(.087+.021*gesto)*n+.042*buzz
for(let h of filters){let z=input+h.a*h.x+h.b*h.y;h.y=h.x;h.x=z;value+=h.m*z*.024}
value=(value+.056*mid)*(.77+.23*cos(tau*u*(gesto+1)))*Math.min(1,u*12)*(1-S(u,.32,.97))*(1-u*.3)
break}
case 'air':value=(.56*low+.13*mid)*Math.pow(sin(pi*u),2.3);break
case 'cierre':{
 const cola=Math.max(0,t-.036)
 value=.48*n*exp(-110*t)+.76*sin(tau*(49*t+1.1*(1-exp(-75*t))))*exp(-11*t)
 if(t>.036)value+=(.42*mid+.24*sin(tau*86*cola))*exp(-24*cola)
 break}
case 'step':value=(mid*.31+sin(540*t)*.17)*exp(-36*t);break
case 'guard':value=(.28*mid+.22*n+.33*sin(tau*420*t))*exp(-27*t)+.097*sin(tau*1164*t)*exp(-18*t);break
case 'invoke':value=(who?.36*mid+.245*low:.55*low+.13*sin(tau*(48*t+60*t*t)))*sin(pi*u)**1.45;break
default:{
let deep=kind!=='hit',fr=kind==='drop'?51:kind==='boom'?43:deep?63:103
value=(.6*n+.72*mid)*exp(-t*75)+(.59*sin(tau*(fr*t+1.73*(1-exp(-48*t))))+.47*low)*exp(-t*(deep?12:22))
if(kind==='boom'||kind==='drop')value+=.58*low*exp(-5*t)
}}
out[i]=Math.tanh(value)*Math.min(1,(1-u)*19)}
pcmCache.set(key,out);return out}
const fuentes26=new Set()
function emit(samples,volume,key,pan=0,delay=0,pista=false){
if(!sound)return
if(captureSound)captureSound(samples,volume,pan,delay)
if(!ac)return
let buf=audioCache.get(key)
if(!buf){buf=ac.createBuffer(1,samples.length,hz);buf.getChannelData(0).set(samples);if(key)audioCache.set(key,buf)}
let node=ac.createBufferSource(),gain=ac.createGain();node.buffer=buf;gain.gain.value=volume;node.connect(gain)
if(pan&&ac.createStereoPanner){
 const stereo=ac.createStereoPanner()
 stereo.pan.value=pan;gain.connect(stereo);stereo.connect(ac.destination)
}else gain.connect(ac.destination)
fuentes26.add(node)
if(pista)sonando34.set(node,gain)
node.onended=()=>{fuentes26.delete(node);sonando34.delete(node)}
node.start(delay?ac.currentTime+delay:0);return node}
function effect(kind,who,amp=1){emit(renderSound(kind,who),amp*.74,kind+who)}
function tone(freq=220,duration=.105,vol=.046,type='sine',end=0){
let x=new Float32Array(Math.ceil(duration*hz));for(let i=0;i<x.length;i++){let t=i/hz;x[i]=sin(tau*(freq*t+((end||freq*.82)-freq)*t*t/(2*duration)))*exp(-5*t/duration)}emit(x,vol)}
let announcer9
function announce(text){
 if(!sound)return
 let i=text==='Cruz'?23:text==='¡A pelear!'?20:text==='¡Remate!'?21:text==='Empate'?22:actors[winIndex]?.who
 if(i===undefined)return
 callar30()
 if(announcer9)try{announcer9.stop()}catch{}
 let name='locutor'+i,buf=pcmCache.get(name)
 if(!buf){
  const bytes=atob(voz9[i])
  buf=Float32Array.from(bytes,c=>{let q=c.charCodeAt(0);if(q>127)q-=256;return Math.sign(q)*(Math.pow(128,abs(q)/127)-1)/127})
  buf=claridad29(buf,i)
  pcmCache.set(name,buf)
 }
 const pista=()=>{announcer9=emit(buf,.83,name)}
 if(i===23||!decir30(i,text,true,pista))pista()
}
