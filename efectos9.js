function dogStep9(e,hits){
 let {n,d,side}=e,a=actors[side],b=actors[1-side]
 e.x+=d*23
 if(e.t===5)effect('step',19,.75)
 if(e.used||b.down||b.invulnerable)return
 let gap=(b.x-e.x)*d
 if(gap>=-50&&gap<=151&&b.y<115){
  e.used=true;e.touch=e.t
  hits.push([a,b,'power',d,105+n*39,n===2?10:5,false,n===2?'houndsEnd':'hound'])
 }
}
function packDraw9(front){
 for(let e of extras){
  if(e.kind==='aleph'&&front)universe9(e)
  if(e.kind==='cruz'&&front)cruzDraw9(e)
  if(e.kind==='charge')charge9(e,front)
 }
 for(let e of extras)if(e.kind==='hound'&&(e.n!==1)===front){
  let {x,d,n,t}=e,b=actors[1-e.side],q=(b.x-x)*d
  const leap=e.touch===undefined?S(q,315,117):1-S(t,e.touch,e.touch+12)
  let frame=leap>.38?7:Math.floor((t+n*5)/2)%8,k=[.48,.44,.52][n]
  let [sx,sy,w,h,foot]=atlas9.galgos.cells[frame]
  const y=[637,606,655][n]
  glow(x,y,122,13,'#080710',.7)
  g.save();g.translate(x,y-leap*(52+24*n)-[24,0,0,0,17,0,0,16][frame])
  g.scale(k*d,k);g.rotate(-leap*.16)
  if(n===1)g.filter='brightness(.57) saturate(.6)'
  if(n===2)g.filter='brightness(1.18) saturate(.56)'
  g.drawImage(images.galgos,sx,sy,w,h,-w*.5,-foot,w,h);g.restore()
  if(t%3===0&&!leap)sand(x-90*d,y,3,5)
 }
}
function lemon9(e){
 let {t,now:x,d}=e,u=clamp(t/24),y=301+301*u-139*sin(pi*u)
 if(t<24){
  glow(x,y,61,51,'#fbcb0a',.52)
  for(let j=1;j<11;j++){
   let v=clamp((t-j*.43)/24)
   oval(e.x+(e.target-e.x)*v,301+301*v-139*sin(pi*v),13-j,10-j*.8,'#fff264',.52-j*.042)
  }
  prop(5,x,y,.196,t*.26*d)
  return
 }
 let h=t-24
 if(!e.used){
  glow(x,628,109,14,'#e8bc16',.67)
  for(let j of [-1,1])line([x,633,x+j*19,615,x+j*41,611,x+61*j,632],10,'#ffcd17')
  prop(5,x,608-37*abs(sin(h*.22))*exp(-h*.063),.145,1+h*.04)
  return
 }
 let a=t-e.hit
 if(a<24)burst(x,592,a,43,'#ffed6b',1.1)
 for(let i=0;i<26;i++){
  let ax=x+(rand(7+i)-.5)*a*19,ay=601-(4+rand(i+48)*17)*a+a*a*.59
  if(ay>643)continue
  if(i<6){
   g.save();g.translate(ax,ay);g.rotate(i+a*.31)
   oval(0,0,21,18,'#ffbc10');oval(0,0,18,15,'#fff8a6');oval(0,0,15,13,'#ffdc2d')
   for(let n=0;n<7;n++)line([0,0,15*cos(n*.9),13*sin(n*.9)],1.6,'#fffad3')
   g.restore()
  }else oval(ax,ay,3,5,'#fff589',.87)
 }
}
function drawVictoria9(a){
 const k=phase8(a.age,[[5,0],[9,1],[13,2],[18,3],[34,4],[39,3],[43,5],[47,2],[51,1],[55,0]])
 render9(a,'mirada',k,401,2)
}
function ray9(){
 for(let a of actors){
  if(a.glare9&&a.bind){
   let h=a.glare9
   glow(a.x,425,170,249,'#1a64f7',.24)
   for(let i=0;i<4;i++){
    let y=275+(i*82+tick*3)%315
    oval(a.x,y,120,10,'#74efff',.52,1.5)
   }
  }
  if(a.who!==8||a.attack!=='power'||a.alt||a.arrow||a.age<18||a.age>=34)continue
  let b=actors[1-a.side],t=a.age,d=a.d,
  x=a.x+7*d,y=288,X=x+d*Math.min(789,Math.max(0,(b.x-x)*d)),Y=321
  if(b.y>118||(b.x-a.x)*d<0){X=x+d*811;Y=321}
  for(let h of [-1,1]){
   let from=x+h*6*d,sy=y-h
   glow(from,sy,21,15,'#72dfff',win(t,17,22,31,34))
   oval(from,sy,4,3,'#f6ffff')
   if(t>=22)for(let [col,w,p] of [['#3773ff',25,.27],['#40d9ff',10,.65],['#ffffff',3,1]]){
    let u=S(t,22,25)
    line([from,sy,from+(X-from)*u,sy+(Y-sy+h*5)*u],w,col,p*(1-S(t,29,34)))
   }
  }
  if(t>=25)burst(X,Y,t-25,25,'#8cfaff',.55)
 }
}
// El pliego se curva por el lomo. Se proyectan tiras de página en perspectiva.
function pages9(t){
 let open=win(t,78,89,137,150)
 if(open<.002)return
 rect(-10,82,1300,600,'#040612',open*.79)
 g.save();g.translate(372+268*open,306+75*open);g.scale(.22+open*.78,.22+open*.78)
 glow(0,0,551,347,'#c88d43',.32)
 rect(-360,-211,720,435,'#48261d')
 border(-352,-204,704,418,'#d6a54b',3)
 for(let side of [-1,1]){
  g.save();g.scale(side,1)
  for(let i=10;i>=1;i--)rect(0,-185+i,333+i,378,'#b59768')
  rect(0,-190,333,378,grad(g.createLinearGradient(0,0,332,0),['#967147','#ead4a7','#f3e5bc','#e5d09f']))
  g.restore()
 }
 let u=clamp((t-87)/51)*5,page=Math.floor(u),p=ease(u-page),z=sin(p*pi)
 let folio=(dx,idx)=>{
  textAt(String([405,19,823,7,1784,48,251,328,11,541,84,1001,808,93][idx]||3),dx,164,21,'#67472a','center',true)
  for(let n=0;n<24;n++){
   let y=-143+11.5*n
   for(let j=0;j<8;j++)rect(dx-124+j*31,y,17+12*rand(idx*20+n*11+j),2+rand(n+4),'#473122',.64)
  }
 }
 folio(-168,2*page);folio(168,2*page+3)
 if(page===0||page===3){
  let x=page===0?168:-168
  rect(x-82,-131,164,254,'#ede0b9');border(x-83,-132,166,256,'#836947',1)
  g.save();g.filter='sepia(1)';person(loserSheet(),1,x,-1,.42,.9,103,true);g.restore()
 }
 if(t>=87&&t<138){
  let at=q=>{
   let angle=pi*p-.46*z*sin(pi*q)
   let depth=311*q*sin(angle),persp=810/(810+depth)
   return [331*q*cos(angle)*persp,33*z*q-28*z*sin(pi*q),188*persp]
  }
  let a=at(0)
  for(let i=1;i<=54;i++){
   let b=at(i/54),l=(i-1)/54,lum=Math.round(80+11*z*cos(l*4.8)-13*z)
   g.beginPath();g.moveTo(a[0],a[1]-a[2]);g.lineTo(b[0],b[1]-b[2]);g.lineTo(b[0],b[1]+b[2]);g.lineTo(a[0],a[1]+a[2]);g.closePath()
   g.fillStyle='hsl(41,57%,'+lum+'%)';g.fill();g.lineWidth=1;g.strokeStyle=g.fillStyle;g.stroke()
   if(i>6&&i<49)for(let j=0;j<24;j++)if((j*17+i)%6!==0){
    let h=-.76+.061*j
    line([a[0],a[1]+a[2]*h,b[0],b[1]+b[2]*h],1.75,'#533921',.69)
   }
   a=b
  }
  line([a[0],a[1]-a[2],a[0],a[1]+a[2]],2,'#fff1c9')
 }
 g.restore()
}
function sur9(x,y,w,h,tilt,bluePaper){
 if(w<2)return
 g.save();g.translate(x,y);g.rotate(tilt);g.scale(w/320,h/470)
 // La imagen del remate se invierte en J2. Conservar el sentido de las letras.
 if(actors[winIndex].x>actors[1-winIndex].x)g.scale(-1,1)
 rect(-155,-231,320,471,'#3b2619')
 for(let j=6;j>0;j--)rect(-160+j*.6,-235+j,320,470,j%2?'#a49876':'#e3dabf')
 rect(-160,-235,320,470,bluePaper?'#acd0d3':'#efe7cf')
 let c=bluePaper?'#153844':'#086073'
 rect(-5,-235,10,197,c)
 g.fillStyle=c;g.beginPath();g.moveTo(-25,-57);g.lineTo(0,-12);g.lineTo(25,-57);g.closePath();g.fill()
 g.font='bold 84px Georgia,serif';g.fillStyle='#171817';g.textAlign='center';g.lineWidth=1.7;g.strokeStyle='#171817'
 for(let j=0;j<3;j++){g.strokeText('SUR'[j],(j-1)*85,61);g.fillText('SUR'[j],(j-1)*85,61)}
 for(let i=0;i<550;i++)rect(-158+316*rand(i),-234+465*rand(17+i),1,2,'#604525',.1)
 rect(-154,-234,2,468,'#84654c',.35)
 textAt('BUENOS AIRES',0,207,13,c,'center',false,2)
 g.restore()
}
function issue9(t){
 let v=S(t,9,39),u=S(t,55,77),x=843,q=S(t,90,112)
 if(t<77)person(loserSheet(),choose(37,2,60,0,78,2),x,-1,.95-.5*u,1,639-u*130)
 if(t<77)for(let d of [-1,1])sur9(x+d*(761-531*v-230*u),377,279*v,427*v,d*(1-v)*.52,d===-1)
 if(t>=77&&t<117)sur9(x-428*q,380-92*q,294-206*q,448-318*q,-.25*q,false)
 burst(x,386,t-77,120)
 person(id,choose(13,0,36,1,67,0,105,2,122,3,150,4,195,5),257+72*S(t,84,107))
 let h=S(t,114,148)
 if(h){
  let cx=1580-737*h
  for(let j=5;j>=0;j--)sur9(cx+j*28,374+j*6,305,454,-.08+j*.055,j%2)
 }
 sand(483,304,t-151,26)
}
function alephStep9(e,hits){
 let {side,d,t}=e,a=actors[side],b=actors[1-side]
 if(e.open===undefined){
  e.x+=d*18
  if(b.invulnerable||b.down||b.y>124||abs(b.x-e.x)>73)return
  if(b.guard){hits.push([a,b,'power',d,294,3,false,'cosmos']);e.life=t;return}
  e.open=t;e.life=t+66
  e.x=b.x-93*d
  effect('invoke',6,.77)
  hits.push([a,b,'power',d,289,3,false,'cosmos'])
 }else{
  const u=t-e.open
  if(u%9===0&&u<=54&&!b.down&&!b.invulnerable&&abs(b.x-e.x)<272)
   hits.push([a,b,'power',d,[0,230,290,184,307,243,296][u/9],u===54?10:3,false,u===54?'cosmosEnd':'cosmos'])
 }
}
function universe9(e){
 let {x,d,t}=e
 if(e.open===undefined){
  let y=348+10*sin(t*.26)
  glow(x,y,83,82,'#f4a724',.83);oval(x,y,38,38,'#170e20',.97);oval(x,y,39,39,'#ffdc71',1,2)
  g.save();g.textAlign='center';g.font='bold 66px "DejaVu Sans", Arial, sans-serif';g.fillStyle='#fff5c4';g.fillText('א',x,y+21);g.restore()
  return
 }
 let u=t-e.open,k=win(u,0,6,52,65),y=382
 rect(0,132,W,526,'#030516',.37*k)
 glow(x,y,217,230,'#4049c1',.84*k);oval(x,y,139*k,164*k,'#090617',.89)
 for(let i=0;i<77;i++){
  let a=2*pi*rand(i)+u*.018,b=20+((rand(i+733)*215+u*3)%210)
  oval(x+cos(a)*b,y+sin(a)*b,1+i%3,1+i%3,i%2?'#f7d999':'#76dcff',k*.9)
 }
 for(let i=0;i<6;i++){
  let n=u-i*9
  if(n<0||n>15)continue
  let j=[0,2,4,5,1,3][i]
  let [sx,sy,w,h]=atlas9.aleph.cells[j],scale=(j===3?.67:.49)*win(n,0,5,9,15),a=pi*i*.8
  let r=(1-S(n,1,10))*171
  g.save();g.translate(x+d*(r*cos(a)-53+146*S(n,3,12)),y+r*.7*sin(a)-30*cos(a))
  g.rotate((1-S(n,0,9))*.32*sin(a));g.scale(d*scale,scale)
  g.drawImage(images.aleph,sx,sy,w,h,-w/2,-h/2,w,h);g.restore()
  burst(x+110*d,y,n-9,12,'#ffdb94',.6)
 }
}
function charge9(e,front){
 if((e.n===1)!==front)return
 let {n,x,t,d}=e,i=Math.floor((t+3*n)/3)%6,s=.704+n*.039,y=[579,648,611][n]
 let [sx,sy,w,h,foot]=atlas9['jinete'+n].cells[i]
 glow(x,y,164,15,'#160c12',.84)
 g.save();g.translate(x,y-[0,0,14,0,0,18][i]);g.scale(d*s,s)
 g.drawImage(images['jinete'+n],sx,sy,w,h,-w*.5,-foot,w,h);g.restore()
 for(let j=0;j<18;j++){
  let u=(t+j*13)%26
  oval(x-d*(50+9*u),y-rand(j)*u*3,5+u,3+u*.8,'#bd9166',.19*(1-u/26))
 }
}
function chargeStep9(e,hits){
 let {side,d,t,n}=e,a=actors[side],b=actors[1-side]
 e.x+=d*21
 if(t%17===n*3&&e.x>-20&&e.x<1300)effect('drop',14,.33)
 if(e.used||b.down||b.invulnerable)return
 let gap=(b.x-e.x)*d
 if(gap>-26&&gap<189&&b.y<130){
  e.used=true;hits.push([a,b,'power',d,n===2?229:180,n===2?12:5,false,n===2?'houndsEnd':'hound'])
 }
}
function cruzStep9(e,hits){
 const {d,t,side}=e,b=actors[1-side],a=actors[side]
 const start=d>0?-150:1430,home=d>0?179:1101
 if(t<40)e.x=start+(home-start)*S(t,0,40)
 if(t>=40&&t<124)e.x=home
 if(t===124)e.target=b.x-173*d
 if(t>=124)e.x=home+(e.target-home)*S(t,124,199)
 if(t===194)effect('air',17,.93)
 if(t===203&&!b.down&&!b.invulnerable&&b.y<114&&abs((b.x-e.x)*d-173)<149)
  hits.push([a,b,'power',d,272,23,false,'cruz'])
}
function cruzDraw9(e){
 const {x,d,t}=e,opacity=win(t,0,14,220,253)
 let i=t<40||t>=124&&t<183?Math.floor(t/6)%2:t<124?2:t<201?3:t<211?4:5
 let [sx,sy,w,h,foot]=atlas9.cruz.cells[i]
 let k=.81
 g.save();g.translate(x,641);g.scale(k*d,k);g.globalAlpha=opacity
 g.drawImage(images.cruz,sx,sy,w,h,-w/2,-foot,w,h);g.restore()
 if(t>220)sand(x,594,t-220,34)
}
function cruzCaption9(e){
 rect(0,654,1280,66,'#080811',.97)
 textAt('«Cruz no consiente que se cometa el delito de matar ansí a un valiente»',640,696,28,cream,'center',true,.15,1150)
}
