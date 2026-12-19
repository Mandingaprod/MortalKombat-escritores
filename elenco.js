// Cada corte se registra en sus propias coordenadas de imagen. La altura se fija
// por pose y escala uniforme. Los puntos de contacto se miden desde la suela.
const tall9=[402,386,430,386,399,406,398,385,401,407,404,406,392,406,418,408,392,419,405,400]
function clean9(solo){
 for(let [id,s] of Object.entries(atlas9)){
  if(solo&&solo!==id)continue
  if(!s.matte&&!["A14","A3"].includes(id)|| !/^(?:[ABS]|jinete)/.test(id))continue
  let im=images[id],cv=createCanvas(im.width,im.height),ctx=cv.getContext('2d')
  ctx.drawImage(im,0,0);let pic=ctx.getImageData(0,0,im.width,im.height),b=pic.data
  for(let j=0;j<b.length;j+=4){
   let lo=Math.min(b[j],b[j+1],b[j+2]),hi=Math.max(b[j],b[j+1],b[j+2])
   if(s.matte)b[j+3]*=clamp((196-lo+Math.min(46,1.85*(hi-lo)))/51);else b[j+3]*=clamp((b[j+3]-93)/105)
  }
  ctx.putImageData(pic,0,0);images[id]=cv
 }
}
function render9(a,key,i,height,pin=0,dx=0,dy=0){
 let [sx,sy,w,h,foot,head,l,r,H]=atlas9[key].cells[i]
 let scale=height/H
 let anchor=pin===0?w/2:pin===1?head:pin===2?(l+r)/2:pin===3?w-5:pin===4?l:pin
 let x=a.x+a.d*dx,y=641-a.y+dy
 if(a.down)x=Math.max(scale*(a.d>0?anchor:w-anchor),Math.min(1280-scale*(a.d>0?w-anchor:anchor),x))
 if(!a.sinSombra12)glow(a.x,643,196-a.y*.3,22,'#03040a',.86-a.y*.0028)
 if(!a.y)glow(a.x,642,145,12,'#01030a',.94)
 g.save();g.translate(x,y);g.scale(scale*a.d,scale)
 g.drawImage(images[key],sx,sy,w,h,-anchor,-foot,w,h);g.restore()
 if(p1===p2)textAt(a.side?(mode===1?'J2':mode===3?'PRÁCTICA':'CPU'):'J1',a.x,Math.max(142,y-431),18,a.side?blue:gold)
 return true
}
function sarmiento9(a){
 if(!atlas9.S0||a.stun||a.down||a.launch||a.land||a.y)return false
 const t=a.age
 if(a.attack==='sweep'&&t>=3&&t<=33){
   const n=phase8(t,[[6,2],[10,3],[13,4],[22,5],[26,4],[31,3],[34,2]])
   if(n!==2)return render9(a,'S0',n,268,[0,0,0,306,282,251][n],79)
   return render9(a,'s8_barrido',2,267,259,8)
 }
 if(a.release9&&!a.attack&&!a.move&&a.guard!=='high'&&a.low<4){
  if(a.guard==='low'||a.release9>=4)return render9(a,'s8_golpeBajo',2,259,164)
  if(a.release9>=2)return render9(a,'s8_golpeBajo',1,346,161)
 }
 if(a.move&&!a.attack&&!a.guard){
  const d=(a.walk%125+125)%125
  const p=phase8(d,[[8,0],[22,1],[34,2],[47,3],[59,4],[74,5],[91,6],[108,7],[119,8],[125,0]])
  const middle=[d>118?125:0,15,28,41,53,66,82,100,114][p]
  const dx=(middle-d)*.78
  if([1,3,5].includes(p))return render9(a,'S0',(p-1)/2,[402,401,398][(p-1)/2],1,dx+[-4,-10,-16][(p-1)/2])
  return render9(a,'s8_pasos',[0,0,1,0,2,0,3,4,5][p],[402,0,402,0,399,0,396,399,401][p],1,dx+[0,0,-8,0,-17,0,-10,0,4][p])
 }
 return false
}
function pose9(a){
 const j=a.who,t=a.age,m=a.attack,H=tall9[j],P=phase8
 const show=(name,i,height=1,pin=0,x=0,y=0)=>[name+j,i,height*H,pin,x,y]
 const A=(...args)=>show('A',...args),B=(...args)=>show('B',...args)
 const ready=()=>A(0,1,2)
 const low=()=>B(1,.66,0)
 const lean=()=>B(0,.853,0)
 const hurt=(body,progress)=>body?B(7,.95-.064*progress,0,3):B(6,.974,2,-9*progress)
 if(a.sway9!==undefined){
  const h=a.sway9
  if(h<6||h>78||h>=41&&h<50)return A(4,.978,2)
  if(h<41)return h<14||h>33?show('caida',0,.98,0,-5):B(6,.958,2,-8)
  return h<57||h>72?show('caida',1,.945,0):B(7,.858,0)
 }
 if(a.down){
  let n=48-a.down,d=-14*sin(pi*r(n,0,17))
  if(n<3)return hurt(false,1)
  if(n<7)return B(8,.88,0,0,d)
  if(n<11)return B(9,.6,0,0,d)
  if(n<16||a.y>6)return B(10,.424,0,0,d)
  if(n<26){let c=atlas9['caida'+j].cells[4];return show('caida',4,1.13*c[8]/c[2],0)}
  if(n<30)return B(10,.424)
  if(n<33)return B(9,.61)
  if(n<37)return show('caida',5,.72)
  if(n<41)return B(11,.74)
  if(n<45)return lean()
  return A(4,.982,2)
 }
 if(a.stun){
  const body=a.hurt==='body',age=Math.max(0,(a.shock8||(body?19:21))-a.stun)
  if(a.stun<3)return A(4,.99,2)
  if(age<3||a.stun<=6)return show('caida',body?1:0,body?.93:.99,0,-6)
  return hurt(body,1)
 }
 if(!m&&a.release9&&a.guard!=='high'&&!a.move&&!a.y){
  if(a.guard==='low'||a.release9>=4)return low()
  if(a.release9>=2)return lean()
 }
 if(a.guard==='high')return (a.cover8||0)<3?show('golpe',2,.99):A(4,.978,2,-5*win(a.guardHit,0,4,7,10))
 if(a.launch||a.land||(!m&&a.low>1)||a.guard==='low'){
  if(a.launch||a.land)return a.launch===2||a.land===3?lean():show('paso',3,.9)
  return a.low>=4?low():a.low>=2?lean():show('paso',3,.923)
 }
 if(m==='jab'||m==='cross'){
  const cross=m==='cross',i=P(t,cross?[[3,4],[6,5],[7,6],[12,7],[14,6],[18,5],[21,4],[23,0]]:[[3,4],[6,5],[10,6],[14,5],[17,4],[20,0]])
  if(!i)return ready()
  const reach=win(t,2,cross?7:6,cross?11:9,cross?20:17)
  return A(i,i===7?.982:.992,2,(cross?26:13)*reach)
 }
 if(m==='body'){
  const i=P(t,[[4,0],[8,1],[14,2],[19,1],[24,0]])
  return !i?low():i===1?B(2,.695,1,28):show('golpe',1,.733,3,211)
 }
 if(m==='kick'){
  if(t<=2||t>=32)return A(4,.989,2)
  const i=P(t,[[6,8],[10,9],[13,10],[19,11],[23,10],[28,9],[32,8]])
  let full=atlas9['A'+j].cells[11]
  let target=Math.max(-106,Math.min(6,236-(full[2]-(full[6]+full[7])/2)*H*.98/full[8]))
  let dx=-103+(target+103)*win(t,4,13,19,32)
  return A(i,i===11?.98:1,2,dx)
 }
 if(m==='sweep'){
  if(t<4||t>=33)return low()
  if(t<8||t>=29)return show('caida',2,.663,0)
  if(t<14||t>=22)return B(3,.637,0,20)
  return show('golpe',5,.666,3,266)
 }
 if(a.y>0){
  if(a.vy>11||a.vy < -11)return show('paso',5,.966)
  if(abs(a.vy)>6)return B(4,.932,0,0,-27)
  if(abs(a.vy)>3)return show('paso',4,.81,0,0,-60)
  return B(5,.705,0,0,-86)
 }
 if(a.move){
  let d=(a.walk%135+135)%135
  const p=P(d,[[11,0],[33,1],[56,2],[79,3],[100,4],[122,5],[135,0]])
  let dx=([d>121?135:0,22,44,67,90,111][p]-d)*.68
  if(p<4)return A(p,1-p*.006,1,dx-4*p)
  return show('paso',p===4?2:1,.99,1,dx)
 }
 return ready()
}
function elenco9(a){
 if(!a.who||a.split||a.bind||a.cage||a.attack==='power'||!atlas9['A'+a.who]||!atlas9['B'+a.who])return false
 return render9(a,...pose9(a))
}
