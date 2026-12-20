// El libro y el facón convergen sobre un punto fijo. Un solo impacto por pinza.
function flancos27(a,b,m){
 if(!jefe21(a)||a.attack||a.launch||a.y||a.guardHit||a.ret12||a.queue.length||b.stun||clinch)return
 if((a.x-b.x)*(m.x-b.x)>=0||abs(b.x-m.x)<102)return
 const d=a.x<b.x?1:-1
 m.pinza={x:b.x,origen:a.x+96*d,d,duracion:[39,33,28][difficulty]}
 a.d=d;a.move=0;a.guard='';ai={next:tick+1}
 tone(176,.31,.09,'triangle',351)
}
function pasoDoble27(a,b,m,hits){
 const p=m.pinza,w=++m.wind,n=p.duracion
 if(w===11)effect('air',6,.6)
 if(w===n){
  const cerca=(b.x-m.x)*m.d
  const libro=abs(p.x-b.x)<87,hoja=cerca>=0&&cerca<287
  if((libro||hoja)&&!b.down&&!b.invulnerable&&b.y<105)
   hits.push([a,b,'power',hoja?m.d:p.d,249,libro&&hoja?19:11,true,'pinza'])
  pulso23(p.x,.8)
 }
 if(w>n+14){m.wind=0;m.pinza=null;m.recover=38}
}
function parar27(a){
 const m=a.split
 if(m?.pinza&&m.wind<=m.pinza.duracion){m.pinza=null;m.wind=0;m.recover=44}
}
function dibujoDoble27(m){
 const p=m.pinza,w=m.wind,n=p.duracion
 const u=r(w,10,n),x=p.origen+(p.x-p.origen)*u,y=344+44*u-84*sin(pi*u)
 const k=win(w,0,4,n,n+10)
 glow(p.x,637,119,25,'#ff9535',k)
 for(let d of [-1,1]){
  const x=p.x+d*(25+124*(1-w/n))
  line([x+12*d,603,x,615,x+12*d,627],4,gold,k)
 }
 if(w<n){
  for(let j=0;j<6;j++)line([x-p.d*38,y+8*j-21,x-p.d*(49+22*u+j*12),y+8*j-12],2,gold,.57*u)
  glow(x,y,146,122,'#dc632b',.71)
  flyingBook(x,y,p.d,15*u,.67+.22*sin(pi*u))
 }else burst(p.x,387,w-n,36,gold,1.5)
}
function marco27(x,y,w,h,col,k){
 for(let i of [-1,1])for(let j of [-1,1]){
  const a=x+i*w,b=y+j*h
  line([a-i*31,b,a,b,a,b-j*31],3,col,k)
 }
}
function ayuda27(e){
 const t=e.t
 if(e.who===7&&t<26){
  const u=S(t,0,25),x=e.objetivo
  marco27(x,438,170-58*u,216-31*u,blue,u)
  line([x-112,263+u*355,x+112,263+u*355],1.8,blue,u)
  glow(e.x+e.d*92,313,85*u,85*u,'#e7faff',u)
 }
 if(e.who===10&&t<29){
  const u=win(t,0,12,18,29),x=e.x+e.d*96
  for(let j=-1;j<=1;j++)line([x,320,x+e.d*317,396+j*158],2,gold,u*.6)
  glow(x,320,117,85,'#ffcc65',u)
 }
}
function proyeccion27(e){
 const t=e.t,n=e.hits.find(j=>j>=t&&j<=t+25)
 if(n===undefined||t<0)return
 const x=filmX(e,n),u=1-(n-t)/25
 line([x-38*e.d,639,x+306*e.d,639],3,gold,.4)
 line([x-38*e.d,639,x+(-38+344*u)*e.d,639],6,gold)
}
function umbral27(){
 const t=280-intro,u=S(t,0,42),salida=S(t,105,129)
 g.save()
 rect(0,0,W,H,'#060914',.96)
 glow(853,341,474,529,'#824325',.69)
 g.save();g.translate(850,324);g.rotate(-.17+.0015*t)
 for(let j=0;j<18;j++){
  let w=74+21*j+9*S(t,j*2,84)
  g.rotate(pi/2)
  line([-w+41,-w,w,-w,w,w,-w,w,-w,-w+43],1.7,gold,.43-.016*j)
  line([-w+22,-w+43,-w+22,-w+21,-w+61,-w+21],1,gold,.35)
 }
 g.restore()
 person('montonero',0,1162-32*u,-1,1.08,.48*u,717)
 person('enciclopedia',1,602+36*u,1,1.02,.55*u,723)
 figure(6,870,943-22*u,838,-1)
 rect(0,0,W,H,grad(g.createLinearGradient(0,0,1048,0),['#090912','#090912f9','#09091280','#08090d00']))
 rect(0,533,W,187,grad(g.createLinearGradient(0,533,0,720),['#06081000','#060810']))
 frameEdge()
 textAt('V    /    JEFE FINAL',329,198,18,gold,'center',false,4)
 ribbon(225,329,404)
 textAt('JORGE LUIS',329,303,40,cream,'center',true,4)
 textAt('BORGES',329,400,100,gold,'center',true,1)
 ribbon(437,329,404)
 textAt('Dos aliados. Dos Borges.',329,502,30,cream,'center',true)
 textAt('Una sola vida.',329,543,30,cream,'center',true)
 textAt('Al dividirse, los dos comparten la vida. Golpeá al que tengas más cerca.',640,656,21,blue)
 rect(0,0,W,H,'#05060a',salida)
 g.restore()
}
