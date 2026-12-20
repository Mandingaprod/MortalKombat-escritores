const pistas26=obras30
function tema26(){return place}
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
 tocar30(tema26(),false)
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
