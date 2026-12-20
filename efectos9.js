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
 if(!e.blocked&&a<18){
  if(!reduce28)gajos30(x,a,d)
  const z=1-exp(-a*.16)
  oval(x,633,22+z*170,10+19*z,'#ffce34',(1-a/18)*.94,5-4*z)
  glow(x,578,147+z*64,171,'#ffb836',.73*(1-a/18)**2)
  for(let i=0;i<17;i++){
   const u=rand(i+470),v=rand(i+330)
   const px=x+(u-.5)*z*310,py=606-z*(38+v*215)+a*a*.35
   line([px,py,px+(u-.5)*16,py-(1-z)*39],2+v*2,'#ffec84',1-a/18)
  }
 }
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
// Cuatro hojas impresas. El recto y el verso comparten el mismo borde
// proyectado y pasan a ser la página quieta al terminar el giro.
function pages9(t){
 const apertura=win(t,78,87,139,150)
 if(apertura<.001)return
 rect(-10,82,1300,600,'#040612',apertura*.84)
 g.save();g.translate(372+268*apertura,306+75*apertura);g.scale(.22+apertura*.78,.22+apertura*.78)
 glow(0,0,569,349,'#d09c53',.43)
 rect(-365,-217,730,440,'#381819')
 border(-357,-209,714,423,'#cf9753',3)
 border(-352,-204,704,413,'#9c7034')
 for(const d of [-1,1]){
  g.save();g.scale(d,1)
  for(let i=13;i>0;i--)rect(0,-186+i,332+i,378,i%2?'#8e6e48':'#c19c66')
  g.restore()
 }
 const folios=[405,19,823,7,1784,48,251,328,11,541]
 const u=4*clamp((t-87)/52),pag=Math.min(3,Math.floor(u)),p=.36*(u-pag)+.64*ease(u-pag)
 const z=sin(pi*p)
 function pagina(d,n){
  const x=d*167
  rect(x-167,-190,334,378,grad(g.createLinearGradient(0,0,d*334,0),['#a67d4d','#e3c692','#f7e9c1','#ebd9af']))
  textAt('E L    L I B R O    D E    A R E N A',x,-159,11,'#694f32','center',true)
  line([x-124,-151,x+124,-151],1,'#856035')
  for(let j=0;j<23;j++){
   for(let k=0;k<10;k++)rect(x-123+25*k,-135+j*12,12+11*rand(n*420+j*13+k),2+rand(j+5),'#422e21',.65)
  }
  textAt(String(folios[n]),x,166,20,'#654327','center',true)
  if([0,3,6,9].includes(n)){
   rect(x-95,-140,190,278,'#efe0b3');border(x-90,-136,180,270,'#7b5d3d')
   clip(x-87,-133,174,264,()=>{
    g.filter='sepia(1)';person(loserSheet(),n%3, x,-d,.46,.9,112,true)
   })
  }
 }
 pagina(-1,2*pag);pagina(1,2*pag+3)
 const extremo=334*cos(pi*p)
 const sombra=grad(g.createLinearGradient(extremo-108,0,extremo+108,0),['#30170600','#321805ab','#30170600'])
 clip(-334,-190,668,378,()=>rect(extremo-108,-190,216,378,sombra,z))
 // La hoja se acerca a la cámara. Las líneas de tinta se curvan junto a la fibra.
 function punto(v){
  const ang=pi*p-.49*z*sin(pi*v),h=sin(ang)*v
  const esc=1/(1-.136*h)
  return [334*v*cos(ang)*esc,(-1+z*(9*v-22*sin(pi*v)))*esc,189*esc]
 }
 let a=punto(0)
 for(let i=1;i<=60;i++){
  const b=punto(i/60),rev=b[0]<a[0],n=2*pag+(rev?2:1)
  const lum=80+Math.round(10*z*cos(i*.075)-8*z+4*i/60)
  g.fillStyle='hsl(42,56%,'+lum+'%)';g.strokeStyle=g.fillStyle;g.lineWidth=1.15
  g.beginPath();g.moveTo(a[0],a[1]-a[2]);g.lineTo(b[0],b[1]-b[2]);g.lineTo(b[0],b[1]+b[2]);g.lineTo(a[0],a[1]+a[2]);g.closePath();g.fill();g.stroke()
  if(i>7&&i<=52)for(let j=0;j<23;j++){
   const y=(-134+j*12)/189
   if(rand(n*31+j*71+i)>.14)line([a[0],a[1]+a[2]*y,b[0],b[1]+b[2]*y],2,'#553819',.65)
  }
  a=b
 }
 if(abs(cos(pi*p))>.44){
  g.save();g.translate(...punto(.5).slice(0,2));g.scale(abs(cos(pi*p)),1)
  textAt(String(folios[2*pag+(p<.5?1:2)]),0,167,20,'#634321','center',true)
  textAt('E L    L I B R O    D E    A R E N A',0,-158,11,'#694f32','center',true);g.restore()
 }
 line([a[0],a[1]-a[2],a[0],a[1]+a[2]],2,'#fff9db')
 rect(-17,-189,34,377,grad(g.createLinearGradient(-17,0,17,0),['#4b2b0700','#4723077a','#4b2b0700']))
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
 remolino30(e,u,k)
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
