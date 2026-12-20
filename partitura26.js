// Un compás de 16 pulsos. Los cambios de intensidad se deciden al
// principio de cada pulso para sostener la frase que ya se está oyendo.
const pistas26=[
 // tónica, pulsos, bajos, ritmo del acompañamiento, motivo y timbre.
 [38,9,[0,0,-5,-5,3,0,-5,0],[0,3,6,10,12],[0,7,12,10,7,3,5,7],1],
 [40,8,[0,-2,-4,-5,0,3,-5,0],[0,3,6,8,11,14],[12,11,7,3,2,3,7,11],2],
 [36,11,[0,5,3,-2,0,5,-5,0],[0,5,8,13],[7,10,14,15,14,10,7,5],2],
 [38,10,[0,-5,3,0,-2,-4,-5,0],[0,4,7,11,14],[3,2,0,7,8,7,3,2],1],
 [35,8,[0,1,0,-2,5,3,1,0],[0,2,6,8,10,13],[0,1,7,8,7,1,0,-5],0]
]
const temas26=[0,1,2,3,2,3,2,0,2,1,1,0,1,3,3,1,4,4,0,3]
function tema26(){return mode===2&&leg===4?4:temas26[place]??0}
function tension26(){return mode!==3&&!ending&&!finish9&&actors.some(a=>a.hp>0&&a.hp<=25)}
function musica26(){
 if(screenName==='resultado'&&winIndex>=0){
  const j=actors[winIndex].who,t=screenTicks
  if([1,13,23,37].includes(t)){
   const nota=48+[0,2,5,7,9][j%5]+[0,7,12,12+[3,5,7,10][j%4]][[1,13,23,37].indexOf(t)]
   note(nota,.055,.64,1)
   if(t===37)note(nota-24,.07,.91,0)
  }
  return true
 }
 if(screenName==='remate'){
  if(finalTick%48===0)note([33,34,29,28][(finalTick/48)%4],.073,.78,2)
  return true
 }
 if(screenName!=='duelo')return false
 if(ending||finish9)return true
 const [root,paso,bases,ritmo,mel,voz]=pistas26[tema26()]
 if(intro){
  if(intro===71||intro===149||intro===45){
   note(root,.088,.69,0);note(root+19,.05,.72,2)
  }
  return true
 }
 if(musicSteps-->0)return true
 const alerta=tension26(),j=beat%16,b=Math.floor(beat/16)%8
 musicSteps=paso-(alerta?3:1)
 const base=root+bases[b],idx=ritmo.indexOf(j),oscuro=tema26()===4
 const amp=tick<42?.52:1
 if(idx>=0){
  note(base+(idx%3===2?7:0),.074*amp,.36,0)
  if(idx%2||oscuro)note(base+19,.031*amp,.28,1)
 }
 if([0,5,8,14].includes(j)){
  const m=mel[(2*b+[0,5,8,14].indexOf(j))%8]
  note(root+24+m,.043*amp,.52,voz)
  if(alerta)note(root+12+m,.05,.27,1)
 }
 if(j%8===0||alerta&&j%4===0)effect('drop',0,alerta?.17:.098)
 if(alerta&&(j%4===2||j===15))effect('guard',0,.095)
 if(alerta&&j%2===1)note(base+12,.042,.115,0)
 beat=(beat+1)%128
 return true
}
// Ruidos breves de apoyo y de roce. Se crean una sola vez por material.
function textura26(tipo,vol){
 if(!sound||(!ac&&!captureSound))return
 const key='suelo26'+tipo
 if(!pcmCache.has(key)){
  const papel=['papel','hoja','flor','página'].includes(tipo),agua=tipo==='agua',madera=tipo==='madera'
  const largo=tipo==='página'?.31:agua?.27:papel?.21:.15
  const out=new Float32Array(Math.round(hz*largo))
  let sem=958,lo=0,mid=0
  for(let i=0;i<out.length;i++){
   const t=i/hz,u=t/largo,n=(sem=sem*16807%2147483647)/1073741824-1
   lo+=.082*(n-lo);mid+=.49*(n-mid)
   let m=madera?(.39*sin(tau*154*t)+.25*sin(tau*297*t)+mid)*exp(-36*t):
    agua?(.49*mid+lo+.14*sin(tau*(381+1476*t)*t))*sin(pi*u)*exp(-2*u):
    papel?(.55*mid+.13*n)*sin(pi*u)*(.68+.32*sin(tau*32*t)):
    (.66*lo+.33*mid+.18*sin(tau*(tipo==='teja'?321:105)*t))*exp(-28*t)
   out[i]=m*win(u,0,.018,.84,1)
  }
  pcmCache.set(key,out)
 }
 emit(pcmCache.get(key),vol,key)
}
function paso26(a,fuerte=false){
 effect('step',a.who,fuerte?.6:.29)
 textura26(luces23[place]?.[4]||'tierra',fuerte?.38:.204)
}
function acento26(j,m){
 const nota=[55,78,62,74,41,57,49,83,81,69,76,71,44,67,47,64,52,50,59,72][j]
 if(!sound||(!ac&&!captureSound))return
 note(nota,.092,.36,j%3);note(nota+(m==='power'?7:12),.049,.32,1)
}
