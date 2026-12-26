// La comparación usa la misma trayectoria en ambos paneles para aislar la pose.
if(typeof series8!=='undefined'&&typeof saltos18!=='undefined'){
 const solo24=['U','D   /   A','W','I','J','S + I','O   /   S','U   ·   U','J2   ·   J','J2   ·   L','J2   ·   ABAJO + K']
 solo24.forEach((tecla,i)=>{series8[i].keys=tecla})
 series8.splice(11,0,...saltos18.map((rutas,n)=>({
  name:n?'Patada en picada':'Patada voladora',
  caption:n?'W  ·  En el aire, S + I. El talón apunta hacia abajo.':'D + W  ·  En el aire, I. La pierna de atrás se recoge durante el vuelo.',
  keys:n?'W   ·   S + I':'D + W   ·   I',size:.67,center:650,
  vuelo:true,frames:rutas[0].map((_,t)=>({t})),rutas
 })))
 // Misma escala, misma línea de piso y ventana de contacto sincronizada.
 series8.splice(13,0,...[
  ['Puños','U    /    S + U','Puño alto','Gancho ascendente','jab','upper','S + U cerca del rival. El gancho lo levanta y lo deja caer.'],
  ['Patadas','I    /    K','Patada alta','Patada baja','kick','shin','K golpea la pierna. S + I permite barrer y derribar al rival.']
 ].map(([name,keys,izq,der,m1,m2,caption])=>({
  name,keys,caption,center:640,size:.89,pares:[m1,m2],titulos:[izq,der],
  frames:Array.from({length:70},(_,t)=>({t}))
 })))
}
function muestraAerea18(item,frame,j){
 const [x,y,vy,age,launch,land,move,walk,brake12]=item.rutas[j][frame]
 const ataque=age>=0
 return {...fighter(j,0),x,y,vy,age,launch,land,move,walk,brake12,
   attack:ataque?'kick':'',vuelo18:ataque,dive12:ataque&&item===series8[12]}
}
// El visor usa estados del mismo motor registrados con entradas de teclado.
let lab={who:0,k:0,frame:0,rate:1,playing:true,back:null,source:null,phase:0}
function openLab(){
  if(screenName!=='inicio')return
  lab.back=decor(places[13]);lab.source=cursor;goTo('estudio')
  changeClip(0);lab.playing=true;lab.rate=1
}
function count9(){return series8.length-(lab.who?1:0)}
function changeClip(n){
 lab.k=(n+count9())%count9()
 lab.phase=0;lab.frame=0
}
function labKey(code){
 let e=series8[lab.k],n=e.frames.length
 if(code==='Escape'||code==='KeyV'){goTo('inicio');cursor=lab.source;lab.back=null;return}
 if(code==='Space'||code==='Enter')lab.playing=!lab.playing
 if(code==='KeyR'){lab.frame=lab.phase=0;lab.playing=true}
 if(code==='KeyS')lab.rate=lab.rate===1?.5:lab.rate===.5?.25:1
 if(['ArrowUp','ArrowDown'].includes(code)){lab.who=(roster.length+lab.who+(code==='ArrowUp'?-1:1))%roster.length;if(lab.k>=count9())changeClip(0)}
 if(['ArrowLeft','ArrowRight'].includes(code)){changeClip(lab.k+(code==='ArrowLeft'?-1:1));lab.playing=true}
 if(['Period','Comma'].includes(code)){
 lab.playing=false;lab.frame=(lab.frame+n+(code==='Comma'?-1:1))%n;lab.phase=0}
}
function labTick(){
 if(!lab.playing)return
 if((lab.phase+=lab.rate)>=1){lab.phase--;lab.frame=(lab.frame+1)%series8[lab.k].frames.length}
}
function rotulo39(s,k){
 if(!s)return ''
 const j2=k>=8&&k<=10
 return s.replace(/\b(ABAJO|[ADWSUIJKOPL])\b/g,t=>{
  const i=(j2?{J:4,L:6,ABAJO:3,K:5}:{A:0,D:1,W:2,S:3,U:4,I:5,J:6,O:7,K:8,P:9})[t]
  return i==null?t:tecla39(j2?2:0,i)
 })
}
function labDraw(record=false){
 const {k,frame,rate,playing}=lab,item=series8[k],v=item.frames[frame],n=item.frames.length
 const prev=[tick,p1,p2,sigils,missiles]
 tick=v.t;p1=0;p2=1;sigils=v.s||[];missiles=v.p||[]
 const a=item.pares?{...fighter(lab.who,0),x:640}:item.vuelo?muestraAerea18(item,frame,lab.who):{...v.a,who:lab.who}
 const nuevo23=k===1||k===2
 if(nuevo23){
  // Recalcular desde la muestra, incluso al mover el cursor hacia atrás.
  const base={...a}
  for(let i=0;i<=frame;i++){
   const anterior=item.frames[Math.max(0,i-1)].a
   Object.assign(a,item.frames[i].a,{who:lab.who})
   avance23(a,anterior.x)
  }
  Object.assign(a,base)
 }
 const comparacion=[0,3,4,5,6,7,8,9,10].includes(k)
 if(comparacion){
  // El visor se puede recorrer en ambas direcciones sin depender del cuadro previo.
  a.flex22=0
  for(let i=Math.max(0,frame-10);i<=frame;i++)a.flex22=flexion22(item.frames[i].a,a.flex22)
  a.enlace22=a.age===1&&!!item.frames[frame-1]?.a.attack
 }
 const reaccion=k>=8&&k<=10
 if(reaccion&&(a.down||a.stun)){
  recibir19(a,['jab','body','sweep'][k-8],-a.d)
  a.hit19.duracion=a.shock8
  if(a.down&&!a.y&&!a.vy)a.hit19.suelo=48-item.frames.find(v=>v.a.down&&!v.a.y&&!v.a.vy).a.down
 }
 rect(0,0,W,H,'#0d0e16')
 let q=String(k+1).padStart(2,'0')+'   /   '+count9()
 textAt('PERSONAJE    '+String(lab.who+1).padStart(2,'0')+'  /  23',90,33,16,gold,'left',false,2)
 for(let [y,code,dir] of [[28,'ArrowUp',1],[65,'ArrowDown',-1]]){
  rect(24,y-16,48,32,'#292735');line([40,y+dir*4,48,y-dir*4,56,y+dir*4],2,gold)
  buttons.push([24,y-16,48,32,()=>labKey(code)])
 }
 textAt(roster[a.who].slice(0,2).join(' ').trim().toUpperCase(),90,68,21,cream,'left',true,0,273)
 textAt(item.name,640,58,42,cream,'center',true,0,560)
 textAt('MOVIMIENTO   '+q,1241,39,17,gold,'right',false,2)
 textAt((playing?'':'PAUSA     ·     ')+({'1':'VELOCIDAD NORMAL','0.5':'MEDIA VELOCIDAD','0.25':'UN CUARTO DE VELOCIDAD'}[String(rate)]),1241,67,15,blue,'right',false,1)
 for(let z=0;z<2;z++){
 let left=z*640,x=left+320,col=z?gold:blue
 clip(left,92,640,494,()=>{
 g.translate(x,557)
 let size=item.fx?.78:k===2?.704:Math.min(.974,396/tall9[a.who],item.size||.97)
 g.scale(size,size);g.translate(-item.center,-641)
 g.drawImage(lab.back,0,0)
 rect(0,0,W,H,'#0b0d1b',.29)
 if(item.fx){apparition()}
 if(!z)a.previo30=true
 if(item.pares){
  const m=item.pares[z],age=frame-23+attacks[m].first
  drawActor({...a,attack:age>0&&age<=finAtaque(a,m)?m:'',age:Math.max(0,age)})
 }else if(item.vuelo||[1,5,8,9,10].includes(k)){
  if(!z&&![1,10].includes(k)&&!item.vuelo)a.previo26=true
  drawActor(a);delete a.previo26
  if(z&&a.hit19?.suelo!=null&&48-a.down-a.hit19.suelo<19)polvo19(a.x-57*a.d,48-a.down-a.hit19.suelo,.92)
 }
 else if(nuevo23)drawActor(a);else if(comparacion){drawActor(z?a:{...a,previo22:true});if(z&&a.hit19?.suelo!=null&&48-a.down-a.hit19.suelo<19)polvo19(a.x-57*a.d,48-a.down-a.hit19.suelo,.92)}else if(z)drawActor(a);else if(!a.who)drawSarmiento(a,true);else drawLegacy(a)
 delete a.previo30
 if(item.fx)for(let p of missiles)inkWave(p)
 })
 rect(left,92,640,47,'#0c0d16',.8)
 textAt(item.pares?item.titulos[z].toUpperCase()+'    /    '+rotulo39(item.keys.split('/')[z].trim(),k):item.vuelo||[1,2,10].includes(k)?(z?'0.30    /    ACTUAL':'0.29    /    ANTERIOR'):[5,8,9].includes(k)?(z?'0.26    /    ACTUAL':'0.25    /    ANTERIOR'):k===2&&a.who>=2?(z?'0.25    /    ACTUAL':'0.24    /    ANTERIOR'):nuevo23?(z?'0.23    /    ACTUAL':'0.22    /    ANTERIOR'):comparacion?(z?'0.22    /    ACTUAL':'0.21    /    ANTERIOR'):z?'0.9    /    NUEVA SECUENCIA':'0.8    /    ANTERIOR',x,123,19,col,'center',false,2)
 line([left+15,557,left+625,557],1,col,.37)
 }
 line([640,92,640,586],2,'#090a10')
 for(let y of [91,586])line([0,y,W,y],1,gold,.75)
 textAt(k===9?'El cuerpo se repliega para proteger el abdomen.':k===5?'El peso pasa a la pierna de apoyo antes de extender la otra a ras del piso.':rotulo39(item.caption,k),640,618,21,cream,'center',false,.4,1060)
 let xx=64+1152*frame/Math.max(1,n-1)
 rect(64,637,1152,3,'#49434a');rect(64,637,xx-64,3,gold);diamond(xx,638,6,gold)
 if(!record)buttons.push([60,626,1162,28,()=>{}])
 if(record){
   textAt('LETRA MUERTA      /      ESTUDIO DE MOVIMIENTO',48,686,17,gold,'left',false,2)
   textAt(rotulo39(item.keys,k),1232,686,19,cream,'right',false,1)
 }else{
 const action=(x,w,s,code)=>{rect(x-w/2,660,w,39,'#272531');border(x-w/2,660,w,39,'#71634e',1)
 textAt(s,x,686,17,cream,'center',false,.7);buttons.push([x-w/2,660,w,39,()=>labKey(code)])}
 action(94,142,'‹   ANTERIOR','ArrowLeft')
 action(250,148,'SIGUIENTE   ›','ArrowRight')
 action(424,178,playing?'ESPACIO   PAUSA':'ESPACIO   SEGUIR','Space')
 action(605,160,'S   VELOCIDAD','KeyS')
 action(750,112,',    −1','Comma')
 textAt((frame+1)+' / '+n,882,686,19,gold)
 action(1013,112,'.    +1','Period')
 action(1172,169,'ESC   VOLVER','Escape')
 }
 ;[tick,p1,p2,sigils,missiles]=prev
}

