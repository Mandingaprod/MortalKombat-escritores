// Instrumentos comunes a la edición en vivo y a la mezcla del disco.
const sonando34=new Map(),banco34=new Map()
function cortar34(){
 for(const [node,gain] of sonando34){
  try{
   const t=ac.currentTime
   gain.gain.setTargetAtTime(0,t,.006)
   node.stop(t+.035)
  }catch{node.stop()}
 }
 sonando34.clear()
}
function timbre34(mid,vol,dur,tipo,pan,delay){
 const N=Math.round(hz*dur),key='p34/'+tipo+'/'+mid+'/'+N
 let buf=banco34.get(key)
 if(!buf){
  buf=onda34(mid,tipo,N)
  if(['piano','criolla','arco','flauta','fuelle','vidrio','electrica'].includes(tipo))buf=sala44(buf)
  if(banco34.size>=192){
   const vieja=banco34.keys().next().value
   banco34.delete(vieja);audioCache.delete(vieja)
  }
 }else banco34.delete(key)
 banco34.set(key,buf)
 emit(buf,vol,key,pan,delay,true)
}
// El ruido de teclas y parches nunca consume el azar del juego.
function onda34(mid,tipo,N){
 const sr=hz,f=440*2**((mid-69)/12),dur=N/sr
 if(tipo==='piano'||tipo==='bajo'||tipo==='criolla')return cuerda44(tipo,f,N)
 const buf=new Float32Array(N)
 // Las cuerdas largas no necesitan ruido. Se calculan fuera del bucle de percusión.
 if(tipo==='arco'){
  for(let i=0;i<N;i++){
   const t=i/sr,p=t*tau*f,q=t/dur
   buf[i]=(sin(p+.14*sin(18*t))+sin(1.004*p)+.35*sin(2*p)+.14*sin(3*p))*.32*sin(pi*q)*Math.min(1,i/35,(N-i)/Math.min(N/4,600))
  }
  return buf
 }
 const vibra=tipo==='fuelle'||tipo==='flauta'
 let sem=351+mid*29
 const ruido=()=>2*((sem=sem*16807%2147483647)/2147483647)-1
 let z=0,grave=0
 for(let i=0;i<N;i++){
  const t=i/sr,q=t/dur,p=t*tau*f,vib=vibra?.072*sin(32*t)*Math.min(1,t*6):0
  const r=ruido()
  z+=.42*(r-z);grave+=.051*(z-grave)
  let y
  if(tipo==='fuelle'){
   const a=p+vib+.31*exp(-39*t),b=p*1.002+vib+.14*sin(12*t)
   y=(sin(a)+.5*sin(b)+.44*sin(2*a)+.35*sin(3*b)+.17*sin(4*a)+.22*sin(5*b)+.13*sin(7*a)+.15*sin(7*b)+.105*sin(9*b)+.07*sin(11*a)+.061*z)
   y*=.43*(1-exp(-41*t))*(.68+.27*sin(pi*q)+.05*sin(19*t))*(1-q**5)
  }else if(tipo==='golpe'){
   y=(sin(tau*(51*t+1.31*(1-exp(-55*t))))+.34*z*exp(-74*t))*exp(-13*t)
  }else if(tipo==='tecla'){
   y=(z-grave+.2*sin(p)+.19*sin(2.3*p))*exp(-87*t)+.31*(r-z)*exp(-160*Math.abs(t-.026))
  }else if(tipo==='caja'){
   y=(z-grave)*exp(-21*t)+.32*sin(p)*exp(-27*t)
  }else if(tipo==='flauta'){
   y=(sin(p+vib)+.17*sin(2*p+vib)+.1*sin(3*p)+.12*z)*(1-exp(-39*t))*(1-q**3)*.78
  }else if(tipo==='vidrio'){
   y=(sin(p)+.41*sin(2.72*p)*exp(-6*t)+.29*sin(4.13*p)+.19*sin(1.005*p))*exp(-3.15*t)
  }else if(tipo==='electrica'){
   y=.65*Math.tanh(1.7*(sin(p)+.48*sin(2*p)+.39*sin(3.001*p)+.32*z*exp(-35*t)))*exp(-2*t)
  }else if(tipo==='madera'){
   y=(sin(p)+.24*sin(p*3.92)+.45*z*exp(-57*t))*exp(-12*t)
  }else if(tipo==='bombo'){
   y=(sin(p+.64*(1-exp(-55*t)))+.43*sin(p*1.59)+.54*z*exp(-38*t))*exp(-10*t)
  }else if(tipo==='escobilla'){
   y=(r-z)*(.35+.65*sin(pi*q))*exp(-12*t)
  }else throw Error('Timbre desconocido '+tipo)
  buf[i]=y*Math.min(1,i/(tipo==='tecla'?6:35),(N-i)/Math.min(N/4,600))
 }
 return buf
}
// Duración del paso en cuadros, solista, respuesta, acentos de acompañamiento,
// alturas del bajo (semitonos desde la tónica), color armónico y percusión.
// Los motivos y los ataques de cada pieza están en obras30.
const arreglos34=[
 [7.75,'criolla','fuelle',[1,4,7,10,13,15],[0,0,5,0,3,-4,-5,0],'m','bombo'],
 [7,'electrica','vidrio',[2,5,8,11,14],[0,3,-2,0,5,3,-5,0],'m','golpe'],
 [10.5,'flauta','piano',[1,4,7,10,13],[0,5,0,2,3,5,2,-5],'d','escobilla'],
 [8.25,'vidrio','arco',[3,6,10,13],[0,0,1,0,0,1,7,1],'f','madera'],
 [8.5,'criolla','flauta',[2,5,8,10,14],[0,-5,5,0,-3,5,7,0],'M','madera'],
 [9.5,'piano','fuelle',[3,9,14],[0,-5,0,3,5,0,2,7],'m','escobilla'],
 [7.5,'electrica','piano',[3,7,11,15],[0,5,3,7,0,5,3,-2],'d','escobilla'],
 [7.25,'piano','madera',[2,6,9,11,14],[0,0,5,5,7,7,0,-5],'M','caja'],
 [11.5,'vidrio','flauta',[0,5,10,15],[0,-2,-4,0,1,0,5,-2],'f','escobilla'],
 [8,'fuelle','criolla',[2,5,9,12,15],[0,-2,-4,-5,5,3,2,0],'m','escobilla'],
 [7.25,'electrica','fuelle',[2,4,7,10,12,15],[0,0,7,5,0,3,-2,-5],'d','bombo'],
 [8.75,'fuelle','criolla',[1,4,7,10,13,15],[0,3,5,0,3,-2,0,5],'m','madera'],
 [7.5,'fuelle','piano',[2,5,8,11,14],[0,-1,-2,-5,0,3,5,7],'m','caja'],
 [7.5,'fuelle','piano'],
 [8.75,'arco','vidrio',[1,4,7,11,14],[0,5,1,0,7,0,1,-5],'f','bombo'],
 [6.75,'piano','piano',[2,6,10,14],[0,-5,0,7,3,5,-5,0],'m','tecla'],
 [8.5,'madera','electrica',[0,3,6,9,12,15],[0,1,0,5,6,1,0,-5],'f','golpe'],
 [6.5625,'piano','fuelle'],
 [9,'flauta','criolla',[2,5,8,11,14],[0,5,7,5,0,-3,2,0],'M','bombo'],
 [9,'piano','criolla',[2,6,10,14],[0,0,5,7,0,3,5,7],'m','madera']
]
function nivel34(gal,b){
 if(gal)return gallery11.nivel>=0?gallery11.nivel:Math.floor(b/8)
 if(mode===3)return 0
 if(tension26())return 2
 return round>1||actors.some(a=>a.hp<=55)?1:0
}
function tocar34(n,gal){
 const [,root]=obras30[n], [paso,voz,respuesta]=arreglos34[n]
 if(!gal&&intro){
  if([71,149,45].includes(intro)){note(root,.063,.68,'bajo');note(root+19,.036,.72,voz)}
  return
 }
 if(musicSteps-->0)return
 const j=beat%16,b=Math.floor(beat/16),nivel=nivel34(gal,b)
 const sube=nivel>0,limite=nivel===2,jefe=!gal&&mode===2&&ultimo43()&&!secreto27
 const pulso=paso*(limite?.92:1)
 musicSteps=Math.round((beat+1)*pulso)-Math.round(beat*pulso)-1
 const amp=(gal?.62:tick<52?.19:hablando30?.13:freeze?.18:.315)*(limite?.84:sube?.91:1)
 const play=(m,v,d,a,p=0,retraso=0)=>{
  const tecla=v==='piano',cuerda=tecla||v==='criolla'
  const acento=j===0?1.04:j%4===3?.91:1
  const r=cuerda?[.004,.013,.008,.018][(j+b)%4]:v==='fuelle'?.008:0
  const largo=tecla?1.36:v==='criolla'?1.17:1
  note(m,a*amp*acento*(tecla?.92:1),Math.min(2.25,d*paso*largo/60),v,p,retraso*pulso/60+r)
 }
 const puente=b>=8&&b<16, c=b%8
 let base
 if(n===13){
  const acorde=[[50,53,57,64],[48,53,57,60],[46,50,53,57],[45,52,55,61]][b%4]
  base=acorde[0]-12
  const frases=[
   [[0,62,3],[4,64,1.6],[6,65,3],[10,69,4],[15,68,.8]],
   [[0,69,2.3],[3,72,1.6],[6,69,2],[9,65,3],[13,64,2]],
   [[0,65,4],[6,62,1.7],[8,60,1.6],[11,58,4]],
   [[0,61,3],[4,64,2],[7,67,1],[9,65,2],[12,64,2],[14,61,1]],
   [[1,74,3],[5,72,2],[8,69,3],[12,65,3]],
   [[0,64,2],[3,65,3],[7,69,1],[9,72,4],[14,69,1]],
   [[0,70,4],[5,69,2],[8,65,3],[12,62,3]],
   [[0,64,3],[4,61,3],[7,57,4],[12,60,1],[14,61,1]]]
  if([0,6,12].includes(j)){
   play(base+(j===6?7:0),'bajo',4,.24)
   if(sube||j===0)play(36,'golpe',3,.155)
  }
  if([3,9,14].includes(j))for(let k=1;k<=3;k++)play(acorde[k],'piano',1.8,.075,-.28,.046*k)
  for(const [t,m,d] of frases[b%4+(puente?4:0)])if(t===j&&!(c===7&&j>=12)){
   play(m,puente?'piano':'fuelle',d,.185,.16)
   if(sube)play(m+(puente?-12:12),puente?'fuelle':'piano',d,puente?.119:.055,-.17)
  }
  if(!j){play(acorde[0],'arco',15,.146,-.18);if(sube)play(acorde[2],'arco',15,.098,.18)}
  if(sube&&[2,5,8,10,13,15].includes(j))play(76,'tecla',1,.074,-.27)
  if(sube&&j===8)play(53,'caja',2,.123,.17)
 }else if(n===17){
  base=[40,40,38,43,40,40,41,35][c]
  if([0,4,6,10,14].includes(j)){
   play(base+(j===6?7:0),'bajo',2.6,j===0?.27:.21)
   if(j!==4||sube)play(30,'golpe',3,.23)
  }
  if(j===4||j===12)play(53,'caja',2.2,.24,-.09)
  if(sube||j%2===0)play(76+j%5*2,'tecla',1,j%4===0?.155:j%2?.057:.098,j%3===0?-.39:.34)
  const i=[0,2,4,8,10,14].indexOf(j)
  if(i>=0){
   const frase=[[0,3,0,7,3,10],[0,3,2,0,-2,-5],[0,3,0,7,3,10],[7,6,3,2,0,-1]][b%4]
   const m=52+(puente?frase[5-i]+12:frase[i])
   play(m,'piano',2.1,.142,.21)
   if(sube)play(m+(puente?-12:12),'fuelle',1.6,.11,-.14,.01)
  }
  if(sube&&j%4===3)play(base+19,'piano',1.6,.13,-.28)
  if(!j)play(base+7,'arco',15,.143,-.15,.03)
  if(b%2&&j>=14)for(let k=0;k<2;k++)play(74-(2*(j-14)+k)*3,'tecla',1,.143,.26,k*.5)
 }else{
  const [,,,ritmo,bajos,escala,parche]=arreglos34[n]
  const [,,,,acentos,frase,,entradas]=obras30[n]
  const grados={m:[0,2,3,5,7,8,10],M:[0,2,4,5,7,9,11],d:[0,2,3,5,7,9,10],f:[0,1,3,5,7,8,10]}[escala]
  const armonizar=(x,distancia)=>{
   const k=grados.findIndex(v=>v===(x+36)%12)
   if(k<0)return x+[0,3,7,10][distancia/2]
   return x-grados[k]+grados[(k+distancia)%7]+(k+distancia>=7?12:0)
  }
  const x=bajos[puente?(c+4)%8:c],tercera=root+12+armonizar(x,2),quinta=root+12+armonizar(x,4)
  base=root+x
  const i=entradas.indexOf(j),a=acentos.indexOf(j),k=ritmo.indexOf(j)
  if(a>=0){
   const grave=a%3===2?quinta-12:base
   play(grave,'bajo',a===0?4.2:2.7,a===0?.242:.174)
   if(!a||sube&&a%2===0)play(36,'golpe',3,parche==='escobilla'?.099:.16)
   if(a||parche==='bombo')play(parche==='madera'?73:parche==='bombo'?41:56,parche,2.3,a%2?.125:.09,.19)
  }
  if(k>=0&&!(puente&&c===0&&k%2)){
   const notas=[base+12,quinta,tercera,quinta,base+24,tercera]
   const acorde=respuesta==='piano'&&n!==2
   play(notas[k],respuesta,acorde?1.65:3.1,acorde?.071:.103,-.32)
   if(acorde)play(k%2?tercera:quinta,'piano',1.7,.052,-.3,.064)
   if(sube)play(notas[(k+2)%6]+12,'criolla',1.9,.067,.29,.09)
  }
  if(i>=0&&!(c===7&&j>=12)){
   // La melodía descansa antes de la vuelta. En el puente cambia de registro.
   const indice=(i+[0,4,0,3,1,5,2,4][c])%8
   const m=root+24+frase[puente?7-indice:indice]
   const d=(entradas[i+1]??16)-j
   const solista=puente&&respuesta!=='madera'?respuesta:voz
   play(m,solista,(solista==='arco'?1.25:.88)*d,solista==='madera'?.226:.181,.19)
   if(sube&&(i%2===0||c>=6))play(m-12,puente?voz:'piano',d*.86,.085,-.14,.04)
  }
  if(!j&&!(puente&&c<2))play(base+12,'arco',15,.125,-.17)
  if(b>=16&&!limite&&c%2===1&&[4,10,13].includes(j)){
   const m=j===4?quinta:j===10?tercera:base+12
   play(m,voz==='criolla'?'piano':'criolla',3.7,.088,.36,.08)
  }
  if(sube&&j%4===2)play(63,'escobilla',1.8,.092,-.24)
  if(sube&&(j===4||j===12))play(53,parche==='bombo'?'bombo':'caja',2.3,.151,.12)
  if(c===7&&j===14)play(root+23,'piano',1.7,.101)
 }
 if(limite){
  if(j%4===0)play(38,'bombo',2.5,.187)
  if(j%2)play(base+(j%4===1?12:19),'criolla',1.4,.106,j%4===1?.31:-.31)
  if(j===14||j===15)play(50,'caja',1.65,.142,.12)
 }
 if(jefe&&j%4===0)play(root+[0,1,7,-5][j/4],'electrica',3.25,.12,-.16)
 beat=(beat+1)%384
}

// Osciladores recursivos para que la primera nota no demore el dibujo del juego.
function cuerda44(tipo,f,N){
 const out=new Float32Array(N),piano=tipo==='piano',bajo=tipo==='bajo'
 const amps=piano?[.76,.46,.24,.115,.08,.042,.025,.032]:bajo?[.84,.54,.26,.14,.08,.03]:[.82,.43,.17,.06,.11,.055,.028]
 const B=piano?.00018:bajo?.00007:.000036
 const caida=piano?1.17+f*.00105:bajo?3.12:3.48
 function parcial(freq,a,k){
  if(freq>hz*.44)return
  let paso=tau*freq/hz,coef=2*Math.cos(paso),u=0,v=-sin(paso),e=a,r=exp(-k/hz)
  for(let i=0;i<N;i++){
   const w=coef*u-v
   v=u;u=w;out[i]+=u*e;e*=r
  }
 }
 for(let k=1;k<=amps.length;k++){
  let freq=f*k*Math.sqrt(1+B*(k*k-1)),a=amps[k-1],d=caida+(k-1)*(bajo?1.8:.85)
  parcial(freq,a*(piano?.66:1),d)
  if(piano)parcial(freq*1.00165,a*.34,d*.88)
 }
 parcial(bajo?88:piano?203:104,bajo?.14:.082,bajo?31:43)
 parcial(bajo?153:352,.042,68)
 let seed=9813+Math.floor(f),aire=0,e=1
 const a=exp(-(bajo?49:78)/hz)
 for(let i=0;i<N;i++){
  seed=(seed*16807)%2147483647
  aire+=.49*(seed/1073741824-1-aire)
  out[i]=(out[i]+aire*e*(bajo?.23:.155))*Math.min(1,i/(bajo?105:piano?122:55),(N-i)/Math.min(N/3,piano?4480:1600))
  e*=a
 }
 return out
}
function sala44(buf){
 // Reflexiones tempranas de una sala chica. La cola termina con la nota al silenciar.
 const n=buf.length,out=new Float32Array(n+5880)
 for(let i=0;i<n;i++){
  const x=buf[i]
  out[i]+=x;out[i+563]+=.084*x;out[i+976]-=.064*x;out[i+1447]+=.063*x
  out[i+2121]+=.046*x;out[i+3397]-=.031*x;out[i+4739]+=.022*x;out[i+5871]+=.015*x
 }
 return out
}
