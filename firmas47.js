// Cierres de combo. Solo consumen los datos del impacto, nunca cambian la simulación.
const obras47=[
 ['sarmiento','Una pluma cruza el filo de una espada.','#ffe0a4'],
 ['pizarnik','Las palabras se deshacen en plumas.','#d8b9ff'],
 ['cortazar','La piedrita salta de la Tierra al Cielo.','#a0eeff'],
 ['storni','Una ola se enrosca en una luna de espuma.','#68e1f7'],
 ['vinas','Dos páginas se baten a duelo a puro tachón.','#ff9978'],
 ['arlt','Los engranajes de Erdosain largan chispas.','#9ff185'],
 ['borges','Tres espejos se quiebran al mismo tiempo.','#ffe19c'],
 ['silvina','Un retrato se llena de mariposas nocturnas.','#e7c2ff'],
 ['victoria','La flecha de Sur atraviesa una constelación.','#89e9ff'],
 ['aira','Por un instante, el rival es tetera, paraguas y pera.','#ffc788'],
 ['bioy','Dos negativos se superponen a contraluz.','#80ffee'],
 ['mujica','Un azulejo se quiebra en flores de porcelana.','#9dceff'],
 ['fogwill','Una ráfaga de nieve borra las huellas.','#d7f4ff'],
 ['saer','Tres instantes del mismo cuerpo quedan en el aire.','#fce182'],
 ['mansilla','La aguja de una brújula pierde el norte.','#ffc47a'],
 ['puig','El celuloide se quema en plena proyección.','#ffc9a3'],
 ['marechal','Se abre la espiral de Cacodelphia.','#ff964b'],
 ['hernandez','El facón dibuja una medialuna en el polvo.','#ffda91'],
 ['piglia','Un expediente recibe el sello de confidencial.','#ff876d'],
 ['gallardo','Una ráfaga de enero desgrana las espigas.','#ffdf85']
]
const ecos47=new WeakMap()
function edad47(a){return a?.trazo46?tick-a.firma25:Infinity}
function objeto47(j,t){return j===9&&!reduce28&&t>=3&&t<27}
// Aislar al receptor una sola vez por cuadro. Los reflejos usan la misma
// toma que se ve en el escenario, sin copiar el fondo ni al atacante.
function receptor47(b){
 const a=actors[1-b.side],t=edad47(a)
 if(t<0||t>=48||![6,7,9,10,13,15].includes(a.who))return drawActor(b)
 if(a.who===9){
  if(!objeto47(9,t))drawActor(b)
  return
 }
 const principal=g,marca=a.trazo46
 let copia=ecos47.get(marca)
 if(copia&&a.who!==13)return drawActor(b)
 if(!copia){
  copia={lienzo:createCanvas(440,540)}
  ecos47.set(marca,copia)
 }
 const x=Math.round(b.x),y=Math.round(641-b.y-220)
 try{
  g=copia.lienzo.getContext('2d');g.save()
  g.clearRect(0,0,440,540);g.translate(220-x,270-y)
  drawActor(b);g.restore()
 }finally{g=principal}
 g.drawImage(copia.lienzo,x-220,y-270)
 if(a.who===13&&!reduce28){
  copia.rastro??=[]
  if(copia.rastro.length<3&&t>=copia.rastro.length*5){
   const frame=createCanvas(330,405)
   frame.getContext('2d').drawImage(copia.lienzo,0,0,330,405)
   copia.rastro.push({frame,x,y})
  }
 }
}
// Mezclar tomas del banco de golpes, tela, pasos y libros. Cada motivo
// tiene su propio ritmo, envolvente y color. El audio se prepara una vez.
const foley47=[
 ['air',1.55,'cierre',1.1,.11],['air',.84,'air',1.42,.17],['step',1.25,'step',1.75,.13],
 ['air',.55,'air',.81,.13],['cierre',1.32,'hit',1.42,.08],['guard',1.75,'step',2.1,.09],
 ['guard',1.8,'cierre',1.56,.1],['air',1.53,'air',1.92,.09],['air',1.7,'guard',1.27,.16],
 ['drop',1.47,'step',1.14,.14],['step',1.65,'cierre',1.79,.07],['guard',1.9,'drop',1.3,.12],
 ['step',.75,'air',.78,.12],['drop',.8,'drop',.69,.15],['guard',1.65,'step',1.93,.13],
 ['step',2,'step',1.83,.074],['heavy',.67,'air',.58,.12],['air',1.65,'drop',.76,.11],
 ['air',1.1,'cierre',.88,.14],['air',1.13,'step',.94,.17]
]
function sonido47(j,x=640){
 if(!sound||!ac&&!captureSound)return
 const [a,ra,b,rb,pausa]=foley47[j],banco=bancoFoley36
 const key='firma47/'+j+'/'+banco.size
 if(!pcmCache.has(key)){
  const out=new Float32Array(Math.round(.51*hz))
  function capa(k,rate,inicio,vol){
   const pcm=banco.get(k)?.[j%2]?.pcm||banco.get(k)?.[0]?.pcm
   if(!pcm)return
   const base=Math.round(inicio*hz)
   for(let n=base;n<out.length;n++){
    const q=(n-base)*rate,i=Math.floor(q)
    if(i+1>=pcm.length)break
    out[n]+=vol*(pcm[i]+(q-i)*(pcm[i+1]-pcm[i]))
   }
  }
  capa(a,ra,0,.65);capa(b,rb,pausa,.78)
  if([2,5,6,7,9,10,13,14,15].includes(j))capa(b,rb*(j===13?.93:1.21),2*pausa,.45)
  if(j===15)for(let k=3;k<=5;k++)capa(a,ra,k*pausa,.33)
  const tono=[863,0,574,0,0,0,1513,0,902,385,0,1251,0,0,761,0,77,1244,0,0][j]
  let pico=.001
  for(let i=0;i<out.length;i++){
   const u=i/hz,q=u-pausa,ruido=rand(i+97*j)-.5
   if(tono&&q>0)out[i]+=.145*exp(-13*q)*sin(tau*tono*q)*(1+.4*sin(tau*4.3*tono*q))
   if(j===5)out[i]+=.44*ruido*exp(-6*u)*Math.max(0,sin(121*u+sin(243*u)))
   if(!banco.size)out[i]+=ruido*.38*(exp(-33*u)+exp(-39*abs(q)))
   out[i]*=win(u,0,.003,.395,.51)
   pico=Math.max(pico,abs(out[i]))
  }
  for(let i=0;i<out.length;i++)out[i]*=Math.min(2,.8/pico)
  pcmCache.set(key,out)
 }
 emit(pcmCache.get(key),.46,key,Math.max(-.42,Math.min(.42,(x-640)/1150)),.034)
}
function firmaVisual46(a){
 const t=edad47(a)
 if(t<0||t>=48)return
 const b=actors[1-a.side],m=a.trazo46
 const x=b?.x??m.x,y=421-(b?.y||0)
 pintar47(a.who,t,m.dir,x,y,m.x,m.y,ecos47.get(m))
}
function pintar47(j,edad,d,bx,by,ix,iy,copia){
 const t=reduce28?(j===2?28:16):edad,u=S(t,0,29),k=.3+.7*S(t+3,0,11),c=obras47[j][2]
 const alfa=1-S(edad,30,48)
 const x=Math.max(169,Math.min(1111,ix+(bx-ix)*([2,16,19].includes(j)?.16:.75))),y=Math.max(300,Math.min(474,iy*.55+by*.45))
 const suelo=641-y
 g.save()
 g.globalAlpha*=alfa
 g.translate(x,y)
 g.lineJoin='round';g.lineCap='round'
 const fondo='#0b0e1a',blanco='#fff9e5'
 const local=(X,Y,ang,esc,fn)=>{
  g.save();g.translate(X,Y);g.rotate(ang);g.scale(esc,esc);fn();g.restore()
 }
 function arco(X,Y,r,ini,fin,w,color=c){
  g.beginPath();g.arc(X,Y,r,ini,fin);g.lineWidth=w;g.strokeStyle=color;g.stroke()
 }
 function polvo(n,h,col,w=1){
  for(let i=0;i<n;i++){
   const a=rand(i+5),b=rand(200+i),z=.15+u
   oval((a-.5)*360*z,h-b*(1-b)*330*sin(pi*(.12+.85*u)),(2+6*b)*w,2+2*a,col,.7)
  }
 }
 function hoja(X,Y,angulo,esc){
  local(X,Y,angulo,esc,()=>{
   rect(-49,-68,98,136,'#f4ddb2');border(-49,-68,98,136,'#92664b',2)
   rect(-35,-52,48,6,'#332335')
   for(let j=0;j<9;j++)line([-34,-31+j*9,31-rand(7*j)*19,-31+j*9],2,'#574136',.76)
  })
 }
 function retrato(X,Y,s,alpha,invertir=false,frame=copia?.lienzo){
  if(!frame)return
  g.save();g.translate(X,Y);g.scale(invertir?-s:s,s);g.globalAlpha*=alpha
  g.drawImage(frame,-220,-270,440,540);g.restore()
 }
 glow(0,0,168*k,140*k,c,.22*alfa)
 switch(j){
 case 20:case 21:case 22:
  emblema51(j,t,k,c,d);break
 case 0:{ // Espada y pluma
  local(0,0,.73*d,k,()=>{
   forma28([-9,66,-7,-116,0,-152,8,-116,9,66],blanco,c,2)
   line([0,62,0,-124],2,'#827878');line([-32,69,32,69],9,gold)
   line([0,74,0,112],10,'#6c4033');diamond(0,117,9,gold)
  })
  local(0,0,-.75*d,k,()=>{
   forma28([0,74,-21,16,-19,-33,-10,-43,-21,-39,-17,-73,1,-131,22,-65,25,-31,13,-18,25,-22,19,11],fondo,c,3)
   line([0,-96,0,126],3,c)
   for(let i=0;i<9;i++)line([0,35-12*i,16,14-12*i],1.6,c)
  })
  glow(0,0,65,62,c,.63);diamond(0,0,9,blanco)
  break
 }
 case 1:{
  for(let i=0;i<3;i++){
   g.save();g.globalAlpha*=1-S(t,14+i*3,24+i*3)
   local((i-1)*89*k,(i%2?32:-21)-u*66,(i-1)*.18,k,()=>{
    rect(-52,-20,104,40,'#e4d6ee');textAt(['noche','silencio','sombra'][i],0,8,23,ink,'center',true)
   });g.restore()
  }
  for(let i=0;i<13;i++){
   const a=tau*i/13+.3,r=70+u*110
   local(cos(a)*r,sin(a)*r*.66-u*38,a+u*1.7,(.5+rand(i)*.56)*S(t+2,0,18),()=>{
    forma28([0,23,-8,8,-9,-4,-3,-9,-8,-9,0,-30,9,-9,8,3],ink,c,1.6)
    line([0,-17,0,33],1.4,c)
   })
  }
  break
 }
 case 2:{
  const alturas=[0,1,2,3,3,4,5,5,6,7],columnas=[0,0,0,-1,1,0,-1,1,0,0]
  const base=suelo-22
  rect(-48,base+1,96,24,fondo,.94);textAt('TIERRA',0,base+19,16,c,'center',false,1.5)
  for(let i=0;i<10;i++){
   const n=alturas[i],w=76-2*n,X=columnas[i]*w*.5,Y=base-32*n
   const activo=i===Math.floor(t/2.7)
   rect(X-w/2,Y-32,w,32,activo?c:fondo,.94);border(X-w/2,Y-32,w,32,c,2)
   textAt(String(i+1),X,Y-8,21,activo?ink:blanco,'center',true)
  }
  oval(0,base-276,57,20,c);textAt('CIELO',0,base-270,17,ink,'center',false,2)
  const p=Math.min(10,t/2.7),i=Math.floor(p),v=p-i
  const casilla=i=>i===10?[0,base-276]:[columnas[i]*(38-alturas[i]),base-16-32*alturas[i]]
  const [ax,ay]=casilla(i),[cx,cy]=casilla(Math.min(10,i+1))
  const X=ax+(cx-ax)*v+21,Y=ay+(cy-ay)*v-21*sin(pi*v)
  oval(X,Y,8,7,'#e46a35');oval(X,Y,8,7,blanco,1,2)
  break
 }
 case 3:{
  oval(5,-49,53*k,53*k,'#fff4dc')
  for(let n=0;n<3;n++){
   const p=[]
   for(let i=0;i<=62;i++){
    const a=i*.102*(.51+.49*u),r=147-1.88*i
    p.push(d*(r*cos(a-.39)-6),45+r*sin(.39-a)*.81+n*12)
   }
   line(p,25-4*n,['#0b4b6b','#1ba7bf',c][n]);line(p,3,blanco)
  }
  for(let i=0;i<34;i++)oval((rand(i)-.5)*312*k,-112*rand(i+72)*k+33,1+3*rand(i+2),3,blanco,.9)
  break
 }
 case 4:{
  for(const s of [-1,1]){
   hoja(s*(82-26*u),0,s*.27,k)
   for(let i=0;i<4;i++){
    const X=s*54-46,Y=-41+i*25
    line([X,Y,X+103*S(t+5,i*3,i*3+7),Y-13],6,'#a52628')
   }
  }
  line([-88*d,96,98*d,-97],7,c);line([-88*d,96,98*d,-97],2,blanco)
  break
 }
 case 5:{
  for(let i=0;i<3;i++)local([-97,64,102][i],[-9,-75,66][i],t*.058*(i===1?-1:1),k*[1,.86,.61][i],()=>{
   for(let m=0;m<12;m++){g.rotate(pi/6);rect(-8,-63,16,19,'#d19752')}
   oval(0,0,51,51,'#382e26');oval(0,0,47,47,'#efb461',1,10)
   for(let m=0;m<6;m++){g.rotate(pi/3);line([0,0,0,43],9,'#ba8142')}
   oval(0,0,16,16,ink);oval(0,0,15,15,c,1,3)
  })
  for(let i=0;i<5;i++){
   const a=i*tau/5+.25,p=[0,0]
   for(let m=1;m<=9;m++){
    const h=(rand(i*111+Math.floor(t/4)*79+m)-.5)*52,r=m*21*k
    p.push(r*cos(a)+h*sin(a),r*sin(a)-h*cos(a))
   }
   line(p,9,'#489744',.75);line(p,4,c);line(p,1.6,blanco)
  }
  break
 }
 case 6:{
  const fractura=S(t,16,33)
  for(const s of [-1,0,1])local(s*(86+u*24),s===0?-14:0,s*(.14+.35*fractura),k,()=>{
   g.save()
   g.beginPath();g.ellipse(0,0,47,100,0,0,tau);g.clip()
   rect(-50,-100,100,200,'#24415b')
   retrato(0,1,.46,.91,true)
   line([-50,12,25,-91],9,'#bdf2ff',.45)
   for(let n=0;n<8;n++){
    const a=n*pi/4+s
    line([0,0,19*cos(a),31*sin(a),33*cos(a+.13),52*sin(a+.13),66*cos(a),116*sin(a)],1.8,blanco,S(t,7,18))
   }
   g.restore()
   oval(0,0,49,102,c,1,5);oval(0,0,54,107,'#a97a38',1,2)
  })
  for(let i=0;i<21;i++){
   const a=i*2.39
   local(cos(a)*(94+114*fractura),sin(a)*(74+73*fractura),a+t*.05,k*S(t,8,22),()=>forma28([-9,-5,5,-11,0,22],'#dffbff',gold))
  }
  break
 }
 case 7:{
  local(0,0,-.17,k,()=>{
   rect(-81,-106,162,212,'#f4e3c8');rect(-72,-97,144,167,'#171226')
   retrato(0,-13,.31,.9)
   line([-38,87,37,87],2,'#64353b');diamond(0,87,5,'#64353b')
  })
  for(let i=0;i<7;i++){
   let a=i*2.34
   local(cos(a)*(42+132*u),sin(a)*(63+70*u)-42*u,a*.5,k,()=>{
    for(const s of [-1,1]){
     const w=14+7*sin(.6*t+i)
     forma28([0,1,s*w,-22,s*(w+5),-6,s*10,5,s*17,15,s*7,19],ink,c,2)
     oval(s*12,-5,3,4,c)
    }
    line([0,-7,0,10],2,gold)
   })
  }
  break
 }
 case 8:{
  for(let i=0;i<13;i++){
   const a=2.4*i,r=124*k+29*rand(i)
   diamond(cos(a)*r,sin(a)*r,3+4*rand(i+35),blanco)
  }
  local(0,26-65*u,0,k,()=>{
   forma28([-12,124,-12,-70,-48,-51,0,-139,48,-51,12,-70,12,124],c,blanco,2)
   rect(-68,-21,136,74,'#0e2740');border(-68,-21,136,74,c,2)
   textAt('SUR',0,34,53,blanco,'center',true,3)
  })
  break
 }
 case 9:{
  const n=reduce28?1:Math.min(2,Math.floor(Math.max(0,t-3)/8))
  const Y=by-y
  local(bx-x,Y,.12*sin(t*.49),.78+.22*sin(pi*((t+5)%8)/8),()=>{
   glow(0,0,172,172,'#fc8d8c',.6)
   if(n===0){
    oval(63,0,48,50,c,1,12)
    forma28([-44,-10,-84,-28,-106,-61,-130,-61,-111,-7,-50,48],'#f6d89b',ink,4)
    oval(0,7,82,64,'#9be5e2');oval(0,7,82,64,ink,1,4)
    oval(0,-53,51,12,c);oval(0,-68,12,10,c)
    for(let i=0;i<6;i++)diamond(-54+i*21,9,6,'#28567b')
    line([-48,68,48,68],8,c)
   }else if(n===1){
    line([0,-108,0,81],8,c);arco(21,79,21,0,pi,8)
    for(let s=0;s<4;s++){
     g.beginPath();g.moveTo(0,-92);g.quadraticCurveTo((s-2)*54,-80,(s-2)*59,9)
     g.quadraticCurveTo((s-1.5)*59,-14,(s-1)*59,9);g.quadraticCurveTo((s-1)*54,-80,0,-92)
     g.fillStyle=s%2?'#d8484d':blanco;g.fill();g.strokeStyle=ink;g.lineWidth=2;g.stroke()
    }
   }else{
    g.beginPath();g.moveTo(0,-80);g.bezierCurveTo(61,-80,35,-23,70,13)
    g.bezierCurveTo(122,118,-118,119,-69,13);g.bezierCurveTo(-38,-32,-46,-80,0,-80)
    g.fillStyle='#cce767';g.fill();g.strokeStyle=ink;g.lineWidth=5;g.stroke()
    line([0,-77,6,-110],8,'#704425')
    local(29,-101,-.49,1,()=>oval(0,0,26,10,'#56a466'));oval(-34,13,11,20,blanco,.57)
   }
  })
  break
 }
 case 10:{
  for(let s of [-1,1])local(s*(85-50*u),s*14,s*.13,k,()=>{
   rect(-92,-119,184,238,'#0e1e28',.73)
   const color=s<0?'#ff9579':c
   border(-92,-119,184,238,color,3)
   retrato(0,0,.43,.84)
   rect(-92,-119,184,238,color,.21)
   for(let i=-3;i<=3;i++)for(let d of [-1,1])rect(d*80-5,i*30-5,10,11,color)
   textAt(s<0?'01':'02',0,106,15,color)
  })
  break
 }
 case 11:{
  for(let i=0;i<4;i++)for(let m=0;m<4;m++){
   const v=i*4+m,r=52+24*S(t,11,34)*rand(70+v)
   local((i-1.5)*r,(m-1.5)*r,(rand(v)-.5)*u,k,()=>{
    rect(-25,-25,50,50,'#faf2d8');border(-23,-23,46,46,'#32568d',2)
    for(let b=0;b<4;b++){
     g.rotate(pi/2);oval(0,-11,5,9,'#26508d');diamond(16,16,4,'#52a8c2')
    }
    diamond(0,0,5,'#efa43e')
   })
  }
  break
 }
 case 12:{
  for(let i=0;i<6;i++)local(d*(i-2.5)*48,55-22*i+(i%2?11:-11),d*1.02,k,()=>{
   g.globalAlpha*=1-S(t,11+i*3,20+i*3)
   for(let v=0;v<5;v++)rect(-11,v*7-26,22,5,c)
   rect(-10,14,20,13,blanco)
  })
  for(let i=0;i<55;i++){
   const r=rand(i+52),X=d*((rand(i)*405+t*(3+r*5))%405-202),Y=rand(i+32)*224-104
   line([X,Y,X+34*r*d,Y-13*r],1+2*r,c,.8)
   if(i%5===1)diamond(X,Y,4,blanco)
  }
  break
 }
 case 13:{
  const lista=copia?.rastro
  for(let i=0;i<3;i++){
   const foto=lista?.[i]
   const X=(foto?.x??bx)-x-d*(3-i)*31*k,Y=(foto?.y??by)-y
   retrato(X,Y,1,.19+.12*i,false,foto?.frame)
   oval(X,suelo-5,110-i*12,10+u*8,c,.72,2)
   line([X-36,suelo-5,X+36,suelo-5],1.5,blanco)
  }
  for(let i=0;i<4;i++)oval(0,suelo-5,(44+42*i)*k,(7+6*i)*k,'#a2efff',.56,1.5)
  break
 }
 case 14:{
  oval(0,0,103*k,103*k,fondo,.73)
  for(let h of [93,101,110])oval(0,0,h*k,h*k,c,.94,2)
  for(let i=0;i<32;i++){
   const a=i*pi/16
   line([cos(a)*93*k,sin(a)*93*k,cos(a)*k*84,sin(a)*k*84],2,c)
   if(i%8===0)textAt('ESON'[i/8],70*cos(a)*k,70*sin(a)*k+8,20,blanco)
  }
  local(0,0,tau*(1-u)*d*1.47-.63,k,()=>{
   forma28([0,-100,15,0,-15,0],'#fe6b48',c)
   forma28([0,100,15,0,-15,0],blanco,c);oval(0,0,9,9,gold)
  });break
 }
 case 15:{
  local(0,0,-.18*d,k,()=>{
   rect(-166,-108,332,216,'#251b17',.84)
   for(let s of [-1,1]){
    for(let i=-6;i<=6;i++)rect(i*25-8,s*92-6,16,12,blanco)
    line([-164,s*77,164,s*77],1,c)
   }
   for(let i=-1;i<=1;i++){
    const X=i*104
    rect(X-48,-73,96,146,'#a87955',.56);retrato(X,0,.28,.93)
   }
   for(let i=0;i<7;i++){
    let X=rand(i+Math.floor(t/5))*316-158
    line([X,-73,X+2,73],1,blanco,.4)
   }
   for(let i=0;i<9;i++){
    let X=104+42*cos(i*2.22),Y=-23+38*sin(i*2.22),r=rand(i+13)*47*u
    glow(X,Y,r*1.6,r*1.7,'#ff8027',.91);oval(X,Y,r,r,'#210e0a');oval(X,Y,r,r,'#ffc578',1,2)
   }
  });break
 }
 case 16:{
  glow(0,suelo-14,241,73,'#ca3010',.77)
  oval(0,suelo-14,170*k,37*k,'#190916')
  const p=[]
  for(let i=0;i<=136;i++){
   const a=i*.204+t*.163*d,r=(171-i*1.17)*k
   p.push(r*cos(a),suelo-13+.194*r*sin(a)-i*.95)
  }
  line(p,11,'#bf311e');line(p,4,c);line(p,1.2,blanco)
  for(let i=0;i<29;i++){
   const h=(rand(i)+t/33)%1
   diamond(138*cos(i*5.9)*(1-h),suelo-23-175*h,1+3*(1-h),gold)
  }break
 }
 case 17:{
  local(0,0,.52*d,k,()=>{
   g.scale(d,1)
   g.beginPath();g.moveTo(-182,77);g.quadraticCurveTo(-35,-128,166,-70)
   g.quadraticCurveTo(-33,-77,-149,92);g.closePath()
   g.fillStyle=metal28(-80,96);g.fill();g.strokeStyle=blanco;g.lineWidth=2;g.stroke()
   line([-158,79,-211,122],15,'#703732');line([-184,57,-131,105],7,gold)
   diamond(160,-64,7,blanco)
  })
  polvo(51,suelo-10,c,1.6);break
 }
 case 18:{
  local(0,0,-.14*d,k,()=>{
   rect(-100,-112,104,29,'#b4864f');rect(-100,-91,200,198,'#cca069')
   hoja(-18,0,-.12,1.28);hoja(11,-2,.05,1.26)
   textAt('EXP.  /  62',10,-57,13,'#4c4140','left')
   if(t>=5)local(0,2,-.19,1+.75*(1-S(t,5,12)),()=>{
    rect(-109,-26,218,52,'#ffeccc',.89)
    border(-108,-25,216,50,'#a31919',4);border(-102,-19,204,38,'#bd281e',1)
    textAt('CONFIDENCIAL',0,10,28,'#aa1519','center',false,2,189)
   })
  });break
 }
 case 19:{
  const Y=suelo-4
  for(let i=0;i<11;i++)local((i-5)*29,Y,d*(.15+.72*u)+.23*cos(i),(.6+.45*rand(i))*k,()=>{
   line([0,0,0,-130],2,c)
   for(let m=0;m<6;m++)for(const s of [-1,1])local(s*6,-116-11*m,s*.56,1,()=>{
    oval(0,0,3,10,c);line([0,-9,0,-25],1,c)
   })
  })
  for(let i=0;i<21;i++)local(d*((rand(i)*340+t*4)%340-170),Y-126-rand(120+i)*173,i+t*.1,k,()=>oval(0,0,3,8,c))
  break
 }
 }
 g.restore()
}

// El visor usa su propio reloj. No toca la partida en pausa ni los desbloqueos.
function abrirFirma47(i){
 book9.actor=i;book9.visor=true;book9.inicio=screenTicks
 sonido47(i)
}
function enlace47(){
 if(red40||typeof location==='undefined')return
 const slug=new URLSearchParams(location.search).get('combo')
 const i=obras47.findIndex(([s])=>s===slug)
 if(i<0)return
 list9();abrirFirma47(i)
}
function muestra47(){
 const i=book9.actor,[,pie,col]=obras47[i],e=estilos25[i],edad=screenTicks-book9.inicio
 const t=reduce28?16:Math.min([1,12].includes(i)?18:29,Math.floor(edad*.48))
 g.drawImage(home,0,0);rect(0,0,W,H,'#080912',.79);frameEdge()
 const px=334,cx=899
 textAt('COMBOS PROPIOS',94,88,18,gold,'left',false,4)
 textAt(String(i+1).padStart(2,'0')+'   /   23',1186,88,19,gold,'right',false,3)
 line([94,111,1186,111],1,bronce28)
 line([579,148,579,539],1,bronce28,.7);diamond(579,148,4,gold);diamond(579,539,4,gold)
 const im=images['ficha'+roster[i][4]]
 glow(px,225,186,147,col,.22)
 if(im){
  g.save();g.beginPath();g.arc(px,218,78,0,tau);g.clip()
  face(i,px-84,136,168,164);g.restore()
 }else pluma28(px,218,1.65,col)
 oval(px,218,78,78,gold,1,2);oval(px,218,83,83,bronce28,1,1)
 textAt(roster[i].slice(0,2).join(' ').trim(),px,345,24,cream,'center',false,1,420)
 textAt(e.nombre,px,399,37,col,'center',true,.3,443)
 for(let n=0;n<2;n++){
  const y=459+n*51
  textAt(n?'MANDO':'TECLADO',139,y+6,16,gold,'left',false,2)
  const teclas=txt9(e.serie,1,n?3:0).split('  ')
  for(let m=0;m<3;m++){
   const x=295+m*86
   const activo=reduce28||edad>=m*5
   rect(x-28,y-19,56,38,activo?col:ink);border(x-28,y-19,56,38,col)
   textAt(teclas[m],x,y+7,20,activo?ink:col,'center',false,.5,52)
   if(m!==2)textAt('›',x+43,y+7,24,bronce28)
  }
 }
 glow(cx,311,308,224,col,.12)
 for(let r of [154,165])oval(cx,315,r,r,col,.25,1)
 for(let l=0;l<40;l++){
  const a=l*pi/20
  line([cx+165*cos(a),315+165*sin(a),cx+171*cos(a),315+171*sin(a)],1,col,.52)
 }
 const copia={lienzo:images[i===1?'ficha1':'ficha14']}
 if(copia.lienzo){
  // Recortar la ficha en proporción al marco del visor.
  if(!book9.modelo||book9.ficha!==copia.lienzo){
   book9.ficha=copia.lienzo
   const cv=createCanvas(440,540),ctx=cv.getContext('2d'),im=copia.lienzo
   const k=466/im.height
   ctx.drawImage(im,(440-k*im.width)/2,38,im.width*k,466)
   book9.modelo=cv
  }
  copia.lienzo=book9.modelo
 }
 const escala=i===13?.66:i===2?.89:.82
 g.save();g.translate(cx,i===16?233:i===2?265:307);g.scale(escala,escala);g.translate(i===13?-594:-640,-421)
 pintar47(i,t,book9.d,640,421,640,421,copia)
 g.restore()
 textAt(pie,cx,539,22,cream,'center',true,0,556)
 line([94,570,1186,570],1,bronce28)
 btn(215,620,234,'‹   Anterior',false,()=>browse9('ArrowLeft'))
 btn(490,620,270,'Repetir   ·   Enter',true,()=>abrirFirma47(i))
 btn(773,620,248,'Siguiente   ›',false,()=>browse9('ArrowRight'))
 btn(1056,620,259,'Tabla   ·   Esc',false,()=>browse9('Escape'))
 textAt('Cámara lenta     ·     ← / →  Cambiar de escritor     ·     Esc  Volver a la tabla',640,676,16,gold,'center',false,1)
}
