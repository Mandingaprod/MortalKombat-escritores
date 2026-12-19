// No se culpe a nadie. La duración se mide en pasos activos de combate.
const tiempoLana=120
function lanzarLana(a){
 if(a.age===17){
  missiles.push({kind:'lana',side:a.side,d:a.d,x:a.x+119*a.d,t:0})
  effect('air',2,.8);tone(350,.29,.055,'triangle',129)
 }
}
function alturaLana(t){return 174+135*(1-S(t,0,27))+12*sin(t*.19)}
function pasoLana(o,b,hits){
 o.x+=o.d*16;o.t++
 const z=alturaLana(o.t)
 if(!b.invulnerable&&!b.down&&abs(o.x-b.x)<69&&z>b.y+9&&z<b.y+(b.guard==='low'?263:tall9[b.who])){
  hits.push([actors[o.side],b,'power',o.d,z,5,false,'lana'])
  return false
 }
 return o.x>-164&&o.x<1444&&o.t<91
}
function anudarLana(b){
 b.bind=tiempoLana;b.lana=true;b.photo=false;b.notice=0
 b.vx=b.vy=b.y=b.stun=b.down=b.low=b.brake12=b.release9=0
 tone(181,.16,.09,'triangle',73)
}
const paños13=[[56,125,496,328],[497,40,757,430],[57,495,525,748],[719,495,402,748]]
function lana13(n,x,y,w,h,d,angle,opacity=1){
 if(opacity<=0)return
 g.save();g.translate(x,y);g.scale(d,1);g.rotate(angle);g.globalAlpha*=opacity
 // Separación de las dos mangas que se solapan en los márgenes de la plancha.
 if(n<2){
  g.beginPath()
  if(n===1){g.rect(-w/2,-h/2,w,.55*h);g.rect(-.36*w,0,.86*w,h/2)}
  else {g.rect(-w/2,-h/2,.85*w,h);g.rect(.34*w,-.08*h,.16*w,.58*h)}
  g.clip()
 }
 g.drawImage(images.sueter,...paños13[n],-w/2,-h/2,w,h)
 g.restore()
}
function tiro13(a){
 let t=a.age
 let p={...a,attack:'cross',age:t<=9?2:t<16?4:t<22?8:t<30?13:22}
 if(t>32)p.attack=''
 elenco9(p)
 if(t>3&&t<17){
  let u=S(t,4,16)
  lana13(0,a.x+a.d*(47+70*u),361-37*u,88+41*u,60+24*u,a.d,-.3+.5*u,u*0.7+.3)
 }
}
function vuelo13(o){
 let x=o.x,y=641-alturaLana(o.t),d=o.d,t=o.t,u=S(t,2,11)
 glow(x,y,112,66,'#548cfe',.24)
 for(let j=0;j<3;j++){
  let pts=[]
  for(let k=0;k<18;k++){
   let r=k/17
   pts.push(x-d*(35+r*Math.min(151,t*11)),641-alturaLana(Math.max(0,t-8*r))+10*sin(t*.55-7*r+j)+j*9)
  }
  line(pts,2,j===1?'#95caff':'#426bd9',.66)
 }
 lana13(0,x,y,129+45*u,84+34*u,d,.2+u*.75,1-u)
 lana13(1,x,y,185+87*u,105+46*u,d,-.15+.21*sin(.32*t),u)
}
function atrapado13(a){
 const h=tall9[a.who],t=tiempoLana-a.bind,x=a.x,d=a.d
 let f=S(t,0,8),k=S(t,8,13)*(1-S(t,104,110)),off=S(t,111,120)
 let y=641-h*.475,roll=sin(t*.26)*.075+sin(t*.49)*.032
 // Conserva el apoyo de cada luchador y cubre la parte del cuerpo que entra en la lana.
 g.save();g.beginPath();let edge=y-14-(1-f+off)*h
 g.moveTo(0,edge+25);g.lineTo(x-116,edge+25);g.lineTo(x-53,edge)
 g.lineTo(x+53,edge);g.lineTo(x+116,edge+25);g.lineTo(1280,edge+25)
 g.lineTo(1280,720);g.lineTo(0,720);g.closePath();g.clip()
 drawActor({...a,bind:0,lana:false,guard:'high',cover8:5})
 g.restore()
 const w=h*.41,ht=h*(.54+.016*cos(t*.36))
 let tx=x+roll*105,ty=y-ht*.5+6-50*off
 if(f<1)lana13(1,x,y-42-62*f,260,158,d,-.17,1-f)
 lana13(2,tx,ty,w*1.43,ht,d,roll,(1-k)*(1-off)*f)
 lana13(3,tx,ty,w*1.07,ht,d,roll,k)
 if(off)lana13(0,x-d*65*off,ty-55*off,125,84,d,off*1.2,sin(pi*off))
}
