// Las cuatro palabras conservan su orden de lectura aunque se inviertan los lados.
const verso16=['Pero','hace','tanta','soledad…']
const margen16=['ceniza','pájaro','sombra','noche','olvido','jardín','espejo','ausencia','eco','silencio','voz','viento']
function invoca16(a,b){
 if(a.age!==13)return
 extras.push({kind:'lluvia',x:b.x,mano:a.x+134*a.d,d:a.d,side:a.side,t:-1,life:124,caidas:[]})
 tone(988,.4,.05,'sine',493)
}
function cae16(e,hits){
 const t=e.t,b=actors[1-e.side],a=actors[e.side]
 const i=[30,48,66,84].indexOf(t)
 if(i<0)return
 const entra=!b.down&&!b.invulnerable&&abs(b.x-e.x)<103
 const z=Math.min(391,Math.round((b.guard==='low'?246:tall9[b.who]-48)+b.y))
 e.caidas[i]={x:entra?b.x-e.d*19:e.x,y:entra?641-z:632,entra}
 if(!entra)return
 tone([659,587,494,330][i],i===3?.52:.27,.067,'triangle',i===3?82:244)
 hits.push([a,b,'power',e.d,z,i===3?10:4,false,i===3?'soledad16':'verso16'])
}
function imprenta16(s,x,y,size,c,alpha,angle=0,borde=true){
 if(alpha<=0)return
 g.save();g.globalAlpha*=clamp(alpha);g.translate(x,y);g.rotate(angle)
 g.textAlign='center';g.textBaseline='middle';g.lineJoin='round'
 g.font='700 '+size+'px Edicion, Georgia, serif'
 if(borde){
  g.lineWidth=size*.112;g.strokeStyle='#130e28';g.strokeText(s,0,0)
 }
 g.fillStyle=c;g.fillText(s,0,0);g.restore()
}
function cielo16(e){
 const t=e.t,v=win(t,0,14,86,119),x=e.x
 if(!v)return
 g.save();g.globalAlpha=v
 rect(0,0,1280,669,'#0b041d',.23)
 glow(x,297,389,413,'#130d2d',.85)
 glow(x,164,278,90,'#a687ff',.34)
 // Palabras de fondo sin colisión.
 g.beginPath();g.rect(0,123,1280,529);g.clip()
 for(let j=0;j<33;j++){
  let f=(rand(j+143)+t*(.011+.013*rand(j+76)))%1
  let px=x+(rand(j*71+89)-.5)*539+10*sin(f*5+j),py=105+539*f
  let alpha=win(f,0,.17,.78,1)*(.17+rand(j+77)*.36)
  line([px+2,py-17,px+2,py-46-rand(j)*50],1,'#e8e5ff',alpha*.76)
  imprenta16(margen16[j%12],px,py,15+rand(j)*10,j%3?'#e4d6ff':'#ffc996',alpha,.26*sin(j*17),false)
 }
 g.restore()
 oval(x,639,123,10,'#d1a0fe',v*.69,2)
 glow(x,638,153,19,'#cea2fa',v*.6)
}
function estela16(e){
 // La tinta sube de las manos y se concentra sobre la posición que tenía el rival.
 const t=e.t,m=e.mano
 if(t<35){
  for(let j=0;j<23;j++){
   const u=(t-j*.55)/20
   if(u<0||u>1)continue
   const xx=m+(e.x-m)*u,yy=351-164*u-118*sin(pi*u)+14*sin(j*41)
   const a=win(u,0,.13,.72,1)
   glow(xx,yy,19,17,'#9560df',a*.72)
   imprenta16('soledad…'[j%8],xx,yy,17+j%9,'#ffedcc',a,sin(t*.14+j))
  }
 }
}
function golpe16(e,i){
 const texto=verso16[i],fin=i===3,p=e.caidas[i],dt=e.t-30-i*18
 if(dt< -20||dt>34)return
 const size=fin?53:43,col=fin?'#ffda94':'#fff5dc',d=e.d
 const u=clamp((dt+13)/13),lado=(i%2===0?-1:1)*d
 const destino=p?p.x:e.x-19*d
 const y0=mode===3?225:176
 if(dt<0||p&&!p.entra&&dt<11){
  let x=destino+lado*(fin?12:55)*(1-u*u)
  x=Math.max(fin?137:72,Math.min(fin?1143:1208,x))
  const y=y0+(292-y0)*u*u*u+Math.max(0,dt)*31
  const a=S(dt,-20,-15)
  glow(x,y,fin?187:128,61,'#211136',.95*a)
  for(let k=0;k<texto.length;k++){
   const tx=x+(k-(texto.length-1)/2)*size*.51
   line([tx,y-21,tx+lado*7,y-21-u*(18+38*rand(i*27+k))],1.7,'#fcdfb5',a*u*.62)
  }
  imprenta16(texto,x,y,size,col,a,.075*lado*(1-u))
  return
 }
 if(!p)return
 // Cada glifo deja la línea, gira y se dispersa desde el golpe o desde el suelo.
 const t=dt-(p.entra?0:11),a=1-S(t,9,fin?33:23)
 if(t<0||a<=0)return
 for(let j=0;j<texto.length;j++){
  const k=j+i*11,dx=j-(texto.length-1)*.5
  const vx=dx*2.7+(rand(33+k)-.5)*7,vy=3+rand(151+k)*10
  const x=p.x+dx*size*.5+vx*t,y=p.y-vy*t+.41*t*t
  if(y>650)continue
  imprenta16(texto[j],x,y,size*(1-.018*t),col,a,(rand(k+66)-.5)*t*.44)
 }
 for(let j=0;j<20;j++){
  const k=j+61*i,xx=p.x+(rand(k+65)-.5)*t*17,yy=p.y-(rand(k+71)*16-5)*t+.38*t*t
  if(yy<648)oval(xx,yy,1+rand(k)*4,2+rand(k)*5,j%3?'#241337':'#dfb1ff',a)
 }
}
function lluvia16(front){
 for(const e of extras)if(e.kind==='lluvia'){
  if(!front)cielo16(e)
  else {estela16(e);for(let i=0;i<4;i++)golpe16(e,i)}
 }
}
