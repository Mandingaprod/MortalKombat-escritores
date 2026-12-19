// Duraciones en pasos de simulación de 1/60 s. Cada pose se dibuja entera, sin fundidos.
// El origen vertical se mide en las suelas. Los pivotes horizontales se fijan por plancha.
function cleanSheets8(solo){
 for(let [name,s] of Object.entries(atlas8)){
  if(!s.matte||solo&&solo!=="s8_"+name)continue
  const k='s8_'+name,im=images[k],cv=createCanvas(im.width,im.height),ctx=cv.getContext('2d')
  ctx.drawImage(im,0,0);const data=ctx.getImageData(0,0,im.width,im.height),p=data.data
  for(let i=0;i<p.length;i+=4)p[i+3]*=clamp((199-Math.min(p[i],p[i+1],p[i+2]))/58)
  ctx.putImageData(data,0,0);images[k]=cv
 }
}
const phase8=(n,track)=>{for(let [until,index] of track)if(n<until)return index;return track[track.length-1][1]}
function pose8(a){
 const t=a.age,m=a.attack,P=(n,table)=>phase8(n,table)
 let name='jab',i=0,k=.858,pivot=259,dx=0,dy=0
 const pick=(label,index,scale,axis=256)=>{name=label;i=index;k=scale;pivot=Array.isArray(axis)?axis[i]:axis}
 const low=(index)=>pick('golpeBajo',index,.835,[262,255,241,247,247,241])
 if(a.down){
  let n=48-a.down
  if(n<17||a.y>5){pick('caida',P(n,[[3,0],[6,1],[10,2],[14,3],[17,4]]),.83);dy=-14*sin(pi*r(n,0,17))}
  else if(n<25)pick('caida',5,.83)
  else if(n<46)pick('levantar',P(n,[[28,0],[32,1],[35,2],[39,3],[43,4],[46,5]]),.83)
  else pick('jab',1,.858,259)
 }else if(a.stun){
  let q=a.hurt==='body'?1:0,age=Math.max(0,(a.shock8||((a.hurt==='body')?19:21))-a.stun)
  let p=a.stun<=3?0:a.stun<=6?1:age<2?0:age<5?1:2
  if(a.stun<=1)pick('jab',0,.858,259)
  else pick('impacto',p+q*3,.819,[278,257,235,278,256,236])
 }else if(a.guard){
  if(a.guard==='low'){if(a.low===1)pick('barrido',0,.83);else if(a.low===3)pick('barrido',1,.83,257);else low(a.low<3?1:2)}
  else if((a.cover8||0)<3)pick('jab',1,.858,259)
  else low(0)
  dx=-4*win(a.guardHit,0,4,7,10)
 }else if(a.launch||a.land||(!m&&a.low>1)){
  if(a.low>1&&!a.launch&&!a.land){if(a.low===4)low(2);else if(a.low===3)pick('barrido',1,.83,257);else low(1)}
  else pick('salto',a.launch===2||a.land===3?1:0,.83)
 }else if(m==='jab'){
  i=P(t,[[2,1],[4,2],[6,3],[10,4],[12,3],[14,5],[17,2],[20,0]])
  dx=0.5*win(t,3,6,10,18)
 }else if(m==='cross'){
  pick('cruz',P(t,[[3,0],[4,1],[6,2],[7,3],[12,4],[14,3],[17,5],[19,1],[23,0]]),.836,258)
  dx=4*win(t,3,7,12,20)
 }else if(m==='body'){
  low(P(t,[[3,2],[5,2],[7,3],[8,4],[13,5],[16,4],[19,3],[22,2],[24,2]]))
  dx=16*win(t,4,8,12,20)
 }else if(m==='kick'){
  if(t<=2||t>=32)pick('jab',1,.858,259)
  else{
   let n=P(t,[[5,0],[7,1],[10,2],[12,3],[13,4],[19,5],[21,4],[23,3],[26,2],[29,1],[32,0]])
   pick('kick',n,.836,[159,160,170,191,168,159])
   dx=-108+47*win(t,2,13,18,32)
  }
 }else if(m==='sweep'){
  const n=P(t,[[3,0],[6,2],[10,5],[14,3],[21,4],[24,3],[28,5],[32,2],[39,0]])
  if(t<=2)low(2)
  else if(t>35)low(2)
  else if(t>33)low(2)
  else if(n===0)low(2)
  else pick('barrido',n,.83,[255,245,245,211,202,245])
  dx=11*win(t,5,14,20,33)
 }else if(m==='power'){
  pick('sombra',P(t,[[5,0],[10,1],[17,2],[20,3],[24,4],[33,5],[38,4],[42,3],[48,1],[56,0]]),.856,[262,251,244,263,249,240])
 }else if(a.y>0){
  const n=a.vy>11?2:a.vy>5?3:a.vy>-6?4:a.vy>-11?3:5
  pick('salto',n,.83,[257,251,241,253,247,242])
  dy=-[0,0,4,40,83,5][n]
 }else if(a.move){
  // Mantener la bota de apoyo fija en el piso durante cada exposición.
  const d=(a.walk%125+125)%125
  const p=P(d,[[10,0],[30,1],[51,2],[73,3],[95,4],[116,5],[125,0]])
  pick('pasos',p,.829,[262,273,288,286,275,269])
  dx=([d>115?125:0,20,41,62,84,105][p]-d)*.32
 }else{
  // La guardia conserva ambos apoyos.
  const h=(tick+31*a.side)%90
  pick('guardia',P(h,[[19,0],[30,1],[40,2],[57,3],[73,4],[90,5]]),.822,264)
 }
 if(a.y>0&&m&& !a.stun&&!a.down)dy+=Math.min(21,a.y*.22)
 return {name,i,pivot,k,dx,dy}
}
function drawSarmiento(a,prev=false){
 if(!prev&&sarmiento9(a))return
 const {name,i,pivot,k,dx,dy}=pose8(a),sheet=atlas8[name]
 if(!sheet){drawLegacy(a);return}
 const [sx,sy,w,h,left,top]=sheet.cells[i]
 let x=a.x+a.d*dx,y=641-a.y+dy
 if(a.down){let edge=139+81*win(48-a.down,2,10,34,46);x=Math.min(1280-edge,Math.max(edge,x))}
 if(!a.sinSombra12)glow(a.x,643,196-a.y*.3,22,'#03040a',.86-a.y*.0028)
 if(!a.y)glow(x,642,145,12,'#01030a',.94)
 g.save();g.translate(x,y);g.scale(k*a.d,k)
 g.drawImage(images['s8_'+name],sx,sy,w,h,left-pivot,top,w,h)
 g.restore()
 if(p1===p2)textAt(a.side?(mode===1?'J2':mode===3?'PRÁCTICA':'CPU'):'J1',a.x,Math.max(142,y-431),18,a.side?blue:gold)
}
