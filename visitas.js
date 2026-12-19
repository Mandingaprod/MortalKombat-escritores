// Los visitantes fijan el blanco al invocarse. Si el rival sale del alcance, no lo persiguen.
function invoca14(a,b){
 const aula=a.who===0,x=b.x
 if(a.age!==(aula?12:2))return
 let d=a.d
 if(d>0?x<465:x>815)d=-d
 const ambos=x>339&&x<941
 extras.push({kind:aula?'aula':'loza',side:a.side,d,x,turn:a.turn,t:aula?-1:-11,life:aula?66:103,ambos})
 if(aula){
  tone(1030,.61,.085,'sine',1024);tone(1568,.36,.05,'sine',1562)
 }else tone(720,.29,.07,'sine',395)
}
function paso14(e,hits){
 const t=e.t,a=actors[e.side],b=actors[1-e.side],aula=e.kind==='aula'
 if(!aula&&t<=0){
  if(a.turn!==e.turn||a.attack!=='power'||!a.alt){e.life=t;return}
  e.x=b.x
  e.d=(a.d>0?b.x<492:b.x>788)?-a.d:a.d
  if(abs(b.x-e.d*361-a.x)<180&&(e.d>0?b.x<=788:b.x>=492))e.d=-e.d
 }
 if(aula&&t===7)tone(1030,.58,.06,'sine',1024)
 if(!aula&&t===13)tone(553,.24,.045,'sine',829)
 if(!aula&&t===84)tone(828,.29,.034,'sine',551)
 const i=(aula?[24,44]:[36,48,60]).indexOf(t)
 if(i<0)return
 const d=aula&&i===1&&e.ambos?-e.d:e.d
 if(aula)effect('air',0,.8)
 else tone(900+i*245,.085,.05,'sine',710+i*240)
 if(b.down||b.invulnerable||b.y>(aula?117:37)||abs(b.x-e.x)>(aula?108:89))return
 hits.push([a,b,'power',d,aula?(i?301:281):40,aula?[8,13][i]:[4,4,11][i],false,aula?(i?'libro14':'regla14'):(i===2?'caida14':'pie14')])
}
const guardapolvos14=[
 [17,3,355,503,170],[510,0,351,506,172],[967,27,569,479,196],
 [17,518,381,506,187],[491,507,382,517,189],[940,542,553,482,199]
]
function docente14(e,i){
 const t=e.t-i*20,d=i&&e.ambos?-e.d:e.d
 if(t<0||t>41)return
 const v=win(t,0,10,32,41),n=t<12?0:t<23?1:t<30?2:t<34?1:0
 const [sx,sy,w,h,pin]=guardapolvos14[i*3+n]
 const k=i?.746:.77,px=e.x-d*((i?261:268)+71*(1-S(t,2,22))+53*S(t,30,41))
 const foot=i?644:637
 g.save();g.translate(px,foot);g.scale(d,1);g.globalAlpha=v
 glow(0,-1,145,16,'#080818',.88)
 glow(7,-184,175,248,'#ffdf9d',.23*(1-S(t,9,18)))
 g.drawImage(images.Maestras,sx,sy,w,h,-pin*k,-h*k,w*k,h*k)
 if(t>19&&t<27){
  const sweep=S(t,19,24)
  for(let j=0;j<3;j++){
   const pts=[]
   for(let z=0;z<=18;z++){
    const a=-1.98+(sweep-.42+.42*z/18)*1.9
    pts.push(75+(185+j*6)*cos(a),-262+(111+j*5)*sin(a))
   }
   line(pts,j===1?4:2,'#fff1c9',win(t,19,22,24,27)*.52)
  }
 }
 for(let j=0;j<45;j++){
  const y=rand(j)*361,x=rand(90+j)*271-124
  oval(x,-y-t*1.3,1.6,1.6,'#fffde3',.84*(1-win(t,7,14,29,38)))
 }
 g.restore()
}
function pizarra14(e){
 const t=e.t,k=win(t,0,9,35,49)
 if(k<=0)return
 const x=Math.min(1150,Math.max(130,e.x-227*e.d))
 g.save();g.translate(x,201);g.rotate(-.036*e.d);g.globalAlpha=k
 rect(-79,-34,158,66,'#412517');rect(-76,-31,152,60,'#b08454')
 rect(-71,-26,142,50,'#173633')
 for(let j=0;j<42;j++)line([-63,rand(j)*47-24,63,rand(j+4)*47-24],1,'#f5fff9',.03)
 textAt('1420',0,14,40,'#fffbe2','center',true,4)
 line([-55,19,-55+107*S(t,5,14),16],1.8,'#fffbea',.9)
 g.restore()
}
// Un único dibujo. La figura quieta y la figura que vuelve usan el mismo registro de tinta.
const pincel15=[[614,19,228,473],[1061,40,434,448],[32,548,434,435],[569,544,370,449],[1056,541,462,464]]
function trazo15(n,x,base,h,d,k=1,luz=0){
 if(k<=0)return
 const box=pincel15[n],w=h*box[2]/box[3]
 g.save();g.globalAlpha*=clamp(k);g.translate(x,base);g.scale(d,1)
 if(luz){g.shadowColor='#ffeec4';g.shadowBlur=luz}
 g.drawImage(images.Azulejo,...box,-w*[.52,.43,.50,.51,.37][n],-h,w,h)
 g.restore()
}
function pieza15(e){
 const t=e.t,d=e.d
 // A media distancia el azulejo flota entre ambos. En la esquina usa el lado libre.
 const x=e.x-d*361
 const v=win(t,-10,-4,93,102)
 return {x,d,t,v}
}
function pared14(e){
 const {x,d,t,v}=pieza15(e)
 if(v<=0)return
 g.save();g.translate(x,410);g.scale(d,1);g.globalAlpha=v
 glow(0,0,205,194,'#96c9ff',.37)
 g.shadowColor='#070c23';g.shadowBlur=18;g.shadowOffsetY=6
 g.drawImage(images.Azulejo,29,34,453,444,-122,-122,244,244)
 g.shadowBlur=0;g.shadowOffsetY=0
 if(t<13||t>=85)trazo15(0,0,86,176,1)
 else if(t<18)trazo15(1,8+(t-13)*4,86,172,1)
 if(t>=9&&t<17){
  // El reflejo atraviesa tanto la pintura como el esmalte antes de que el dibujo se desprenda.
  g.beginPath();g.rect(-116,-115,232,230);g.clip()
  let q=-170+44*(t-9)
  line([q+65,-129,q-65,129],21,'#ffffff',.29)
  line([q+87,-129,q-43,129],4,'#ffffff',.52)
 }
 g.restore()
}
function ruta15(t){
 if(t<0)return [28,496]
 const u=clamp(t/12)
 return [28+167*u+Math.min(94,Math.max(0,t-12)*15.67),496+143*u*u-35*sin(pi*u)]
}
function hombrecito14(e,i){
 const {x,d,t}=pieza15(e)
 // Las dos réplicas se desprenden como rastros de la primera pincelada.
 const a=t-18-12*i
 if(a<0||a>=28)return
 const [dx,by]=ruta15(a),z=S(a,0,12)
 let n=a<3?1:a>=16?4:(Math.floor(a/3)%2?2:3)
 let y=by-(n===2||n===3?abs(sin((a-12)*pi/6))*8:0)
 let h=172-44*z,k=(i?S(a,0,3):1)*(1-S(a,23,28))
 if(i===2&&a>=22)return
 if(i<2)k*=1-S(a,21,26)
 g.save();g.translate(x,0);g.scale(d,1)
 if(z>.72)glow(dx,642,77,12,'#041533',k*.86)
 if(a<20)for(let off of [0,1]){
  let pts=[]
  for(let j=0;j<12;j++){
   let [px,py]=ruta15(Math.max(0,a-j*.48))
   pts.push(px,py-65+off*6-j*1.8)
  }
  line(pts,off?2:5,off?'#f9fbff':'#2458bd',.46*k*z)
 }
 trazo15(n,dx,y,h,1,k,6*z)
 g.restore()
}
function regreso15(e){
 const {x,d,t}=pieza15(e)
 if(t<64||t>=85)return
 const u=(t-64)/21,s=sin(pi*u)
 const xx=x+d*289*(1-u),yy=639-143*u-172*s
 for(let j=0;j<10;j++){
  let q=clamp(u-j*.019)
  oval(x+d*289*(1-q),639-143*q-172*sin(pi*q)-58+j*1.1,5-j*.36,4-j*.28,j%2?'#e9f4ff':'#1744ad',s*.87)
 }
 trazo15(u<.85?1:0,xx,yy,128+48*u,u<.85?-d:d,1,6*(1-u))
}
function visitas14(front){
 for(let e of extras){
  if(e.kind==='aula'){
   if(!front)pizarra14(e)
   else {docente14(e,0);docente14(e,1)}
  }else if(e.kind==='loza'){
   if(!front)pared14(e)
   else {for(let i=2;i>=0;i--)hombrecito14(e,i);regreso15(e)}
  }
 }
}
