// Copia de exhibición. Estreno original a 20 fotogramas por segundo.
// Placas fotográficas a escala uniforme. Las ruedas, bielas, vapor, puente y postes
// usan el desplazamiento del convoy en el mundo, independiente del paneo de la cámara.
let copia12=null,cacheFrame12=-1,plate12=null
function emulsion12(){
 let cv=createCanvas(456,294),ctx=cv.getContext('2d'),b=ctx.createImageData(456,294)
 for(let i=0;i<b.data.length;i+=4){
  let v=rand(i+1541)*255
  b.data[i]=b.data[i+1]=b.data[i+2]=v;b.data[i+3]=255
 }
 ctx.putImageData(b,0,0);return cv
}
function copiaCine12(t){
 const w=736,h=427
 if(!copia12){copia12=createCanvas(w,h);plate12=emulsion12()}
 let q=Math.floor((t%1170)/3)*3
 if(q===cacheFrame12)return
 cacheFrame12=q
 let ctx=copia12.getContext('2d')
 const box=(x,y,width,height,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,width,height)}
 const dot=(x,y,r,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill()}
 function rod(x,y,X,Y,weight,c){
  ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.lineWidth=weight;ctx.strokeStyle=c;ctx.stroke()
 }
 const cut=q<354?0:q<660?1:q<804?2:q<1047?4:3
 const f=q-[0,354,660,1047,804][cut]
 box(0,0,w,h,'#100f0f')
 ctx.save();ctx.translate(rand(q+7)*2.4-1,rand(7*q)*1.7-1)
 if(cut===3){
  box(-2,-2,w+4,h+4,'#171615')
  for(let m of [17,21,25]){ctx.strokeStyle=m===21?'#af956a':'#d3c4ad';ctx.lineWidth=m===21?1.5:.7;ctx.strokeRect(m,m,w-m*2,h-2*m)}
  for(let x of [46,w-46])for(let y of [46,h-46]){
   ctx.strokeStyle='#c4b590'
   ctx.beginPath();ctx.arc(x,y,21,0,tau);ctx.stroke()
   for(let i=0;i<8;i++)dot(x+cos(i*pi/4)*10,y+sin(i*pi/4)*10,2,'#d9cdb7')
  }
  ctx.fillStyle='#f3e6cc';ctx.textAlign='center';ctx.font='700 22px Cartel';ctx.fillText('C I N E M A T Ó G R A F O     D E L     S U R',w/2,109)
  ctx.font='700 72px Edicion';ctx.fillText('El expreso',w/2,202)
  ctx.font='700 66px Edicion';ctx.fillText('de los Andes',w/2,270)
  for(let d of [-1,1])rod(w/2+d*15,323,w/2+d*157,323,1.3,'#dacbaf')
  dot(w/2,323,4,'#dacbaf')
 }else if(cut===4){
  anden42(ctx,f,rod,box,dot)
 }else{
  let sky=images.andes,engine=images.tren
  let k=[.201,.455,.128][cut],speed=1.86,travel=speed*q
  let front=[41+f*3.05,713+f*.62,346+f*3.12][cut]
  let bed=[295,356,249][cut],origin=front-1536*k
  let backScale=[.536,.76,.49][cut]
  ctx.drawImage(sky,-[88+f*.12,89+f*.8,15+f*.32][cut],-[11,35,20][cut],sky.width*backScale,sky.height*backScale)
  // Pórticos triangulados del viaducto, traviesas y tornapuntas.
  let cam=(travel*8.2*k-front),sp=147*(k/.201)
  for(let x=-(cam%sp)-sp;x<900;x+=sp){
   let y=bed+13,deep=sp*.39
   rod(x,y,x+sp,y+deep,5,'#232323');rod(x,y+deep,x+sp,y,5,'#242322')
   rod(x,y,x,y+deep,8,'#282827');rod(x,y+deep,x+sp,y+deep,6,'#242323')
   rod(x,y+deep-4,x+sp,y+deep-4,1,'#9c9990')
   for(let p=0;p<10;p++)box(x+p*sp/10,bed+4,sp*.066,6,'#141314')
   for(let h=0;h<2;h++)dot(x,y+deep*h,4,'#494744')
  }
  box(-4,bed,w+8,5,'#292827');box(-3,bed+9,w+6,8,'#242425')
  rod(0,bed,w,bed,1.5,'#dfd9c7')
  for(let x=-(cam%(sp*3))-2*sp;x<w+2*sp;x+=3*sp){
   rod(x,bed+11,x-27,h+25,11,'#1d1c1a')
   rod(x+39,bed+11,x+66,h+25,11,'#242323')
   rod(x,bed+42,x+57,h+25,5,'#343332')
   rod(x+39,bed+42,x-20,h+25,5,'#343332')
  }
  // Humo impulsado por cada carrera del pistón. El viento lo arrastra.
  let stack=origin+1351*k,roof=bed-426*k
  for(let i=78;i>=0;i--){
   let age=i*1.57+(q%5),s=rand(i+113)
   let x=stack-k*(7.65*age+age*.56*sin(age*.17)+11*sin(age*.11+q*.08)),y=roof-k*(age*3.8+21*sin(age*.17+q*.06))
   let size=k*(48+age*1.48)
   let shade=ctx.createRadialGradient(x,y,0,x,y,size)
   let opacity=(1-age/130)*.51
   shade.addColorStop(0,'rgba(48,47,46,'+opacity+')');shade.addColorStop(.48,'rgba(99,99,96,'+opacity*.56+')');shade.addColorStop(1,'rgba(215,214,210,0)')
   box(x-size,y-size,size*2,size*2,shade)
  }
  ctx.save();ctx.translate(origin,bed-k*476);ctx.scale(k,k)
  for(let i=1;i<5;i++){
   let x=-1543*i
   if(origin+(x+1560)*k<0)break
   box(x+1482,399,104,14,'#252321')
   ctx.drawImage(engine,0,524,1536,500,x,-47,1536,500)
  }
  ctx.drawImage(engine,0,0,1536,508,0,0,1536,508)
  // Velocidad angular = velocidad de traslación dividida por el radio.
  let angle=travel*8.2/80,dx=35*cos(angle),dy=35*sin(angle)
  for(let x of [681,870,1061]){
   dot(x,394,78,'#171717')
   for(let j=0;j<16;j++){
    let a=angle+j*pi/8
    rod(x,394,x+68*cos(a),394+68*sin(a),6,'#656361')
    rod(x,392,x+68*cos(a),392+68*sin(a),1.8,'#b6b4ae')
   }
   ctx.strokeStyle='#b5b2ac';ctx.lineWidth=5;ctx.beginPath();ctx.arc(x,394,74,0,tau);ctx.stroke()
   dot(x,394,17,'#a5a29e');dot(x,394,9,'#393837')
  }
  let px=870+dx+Math.sqrt(342**2-dy**2)
  for(let [ox,oy,X,Y] of [[681+dx,394+dy,1061+dx,394+dy],[870+dx,394+dy,px,394]]){
    rod(ox,oy,X,Y,18,'#333');rod(ox,oy-3,X,Y-3,11,'#d4d2ce')
  }
  for(let x of [681,870,1061]){dot(x+dx,394+dy,14,'#777672');dot(x+dx,394+dy,8,'#ddd')}
  ctx.restore()
  if(cut===1){
   for(let j=0;j<2;j++){
    let x=(1035+j*527-((f*7.5)%1054))
    rod(x,62,x,h,9,'#201f20');rod(x-47,82,x+46,82,8,'#201f20')
    for(let k=-1;k<=1;k++)box(x+k*34-3,70,6,12,'#201f20')
    ctx.strokeStyle='#272526';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(x,70);ctx.quadraticCurveTo(x-263,119,x-527,70);ctx.stroke()
   }
  }
  if(cut===2){
   // La boca del túnel tapa el convoy de derecha a izquierda.
   const x=778-608*S(f,32,142)
   ctx.save();ctx.beginPath();ctx.moveTo(x+230,-5)
   for(let i=0;i<=28;i++){
    const y=16*i
    ctx.lineTo(x+197*Math.max(0,1-y/212)**2+9*sin(i*.79)+3*cos(4*i),y)
   }
   ctx.lineTo(751,443);ctx.lineTo(751,-5);ctx.closePath();ctx.clip()
   ctx.drawImage(sky,0,220,490,651,x-22,-11,674,517)
   box(x-20,-4,780,449,'#151313ad');ctx.restore()
   ctx.save();ctx.translate(x+12,bed+7);ctx.scale(.29,1)
   ctx.beginPath();ctx.arc(0,-45,58,Math.PI,2*Math.PI)
   ctx.lineTo(58,0);ctx.lineTo(-58,0);ctx.fillStyle='#050505';ctx.fill()
   ctx.strokeStyle='#584f42';ctx.lineWidth=6;ctx.stroke();ctx.restore()
  }
  box(0,0,w,h,'#88470219')
 }
 ctx.restore()
 ctx.globalAlpha=.105;ctx.drawImage(plate12,Math.floor(rand(q+19)*78),Math.floor(rand(q+41)*68),368,214,0,0,w,h);ctx.globalAlpha=1
 for(let j=0;j<17;j++)dot(rand(q+j*27)*w,rand(q*17+j)*h,.4+rand(j+q)*1.12,'#fffbeb85')
 if(q%133<71)rod(91+sin(q*.024)*4,0,90+sin(q*.024)*4,h,.7,'#fffff960')
 let shade=ctx.createRadialGradient(368,202,97,368,210,439)
 shade.addColorStop(0,'#08070800');shade.addColorStop(.78,'#0b090935');shade.addColorStop(1,'#0806059c')
 box(0,0,w,h,shade)
 let fade=cut===3?1-win(f,0,11,108,122):cut===0?1-S(f,0,10):cut===2?S(f,126,142):cut===4?1-win(f,0,15,219,243):0
 box(0,0,w,h,'rgba(10,9,11,'+Math.max(fade,.035*rand(q+32))+')')
}
function film11(t){
 copiaCine12(t)
 g.save()
 g.globalAlpha=screenName==='galeria'?.94:.65
 g.drawImage(copia12,264,96,736,427)
 g.restore()
 const tiempo=t%1170,apertura=tiempo>=804&&tiempo<1047?win(tiempo,804,860,964,1047):0
 glow(635,572,467,62,'#d1b282',.105+.027*sin(t*.2)+.19*apertura)
 if(!reduce28)for(let i=0;i<26;i++){
  const u=(t*.0017+rand(i+259))%1
  oval(1160-u*899,117+u*(rand(38*i)*347-65)+6*sin(t*.02+i),1.3,1.3,'#ffe7bf',.46*sin(pi*u))
 }
}

// Cuarto plano. Desde la ventanilla, los postes cercanos cruzan más rápido que el andén.
function anden42(ctx,t,rod,box,dot){
 const sky=images.andes
 ctx.drawImage(sky,-72-t*.34,-8,sky.width*.58,sky.height*.58)
 const avance=4.45*t-.0066*t*t
 box(0,317,740,115,'#514c43')
 for(let j=0;j<16;j++){
  const x=j*105-avance%105
  rod(x,317,x+(x-368)*.24,430,2,'#282621')
 }
 for(let j=0;j<4;j++){
  const x=807+265*j-avance
  box(x,80,250,238,'#625c51')
  box(x-12,68,278,22,'#252421')
  for(let l=0;l<3;l++){
   const u=x+23+l*77
   box(u,130,45,88,'#201e1a');box(u+4,134,37,81,'#c7aa7c')
   rod(u+22,133,u+22,215,3,'#282620');rod(u,170,u+45,170,3,'#282620')
  }
 }
 const x=914-avance
 for(const d of [-1,1]){
  const a=x+d*142
  box(a-6,133,12,195,'#1b1b1a');box(a-10,300,20,30,'#373530')
  rod(a,251,a+d*38,204,6,'#191817')
 }
 box(x-198,121,396,93,'#191917');ctx.strokeStyle='#ded1b0';ctx.lineWidth=3;ctx.strokeRect(x-192,127,384,81)
 ctx.textAlign='center';ctx.font='700 42px Cartel';ctx.fillStyle='#f8e8c8';ctx.fillText('L A S   C U E V A S',x,182,352)
 const reloj=x+222
 dot(reloj,100,43,'#27241f');dot(reloj,100,38,'#ede1c0')
 for(let i=0;i<12;i++)dot(reloj+31*cos(i*pi/6),100+31*sin(i*pi/6),2,'#232121')
 rod(reloj,100,reloj-15,89,4,'#1d1916');rod(reloj,100,reloj+6,73,3,'#211e19')
 rod(reloj,144,reloj,322,7,'#292621')
 for(let i=0;i<3;i++){
  const a=x+116+i*41,b=321-i%2*27
  box(a,b-25,39,25,'#30271e');rod(a+7,b-24,a+7,b,3,'#988366');rod(a+32,b-24,a+32,b,3,'#988366')
  rod(a+14,b-25,a+14,b-30,2,'#231e1b');rod(a+14,b-30,a+25,b-30,2,'#231e1b')
 }
 for(let i=0;i<4;i++){
  const z=291+i*561-avance*2.22
  box(z,0,33,430,'#151414');rod(z,154,z+92,0,13,'#1d1b1a')
 }
 box(0,0,740,43,'#161513');box(0,378,740,53,'#161513')
 rod(0,380,740,380,3,'#c4ab80')
}
