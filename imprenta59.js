// Los decorados se revelan una vez al cargar. La curva conserva los negros
// de imprenta y deja un tono de papel en las altas luces.
function revelar59(ctx,n){
 if(n<0||typeof ctx.canvas?.width!=='number'||!ctx.getImageData)return
 const pic=ctx.getImageData(0,0,W,H),p=pic?.data
 if(!p?.length)return
 const noche=[1,8,12,16,19].includes(n),sol=[2,4,6,10,11,18].includes(n)
 const contraste=sol?1.19:1.16,sat=sol ? .71 : .74
 let semilla=591+n
 for(let i=0;i<p.length;i+=4){
  const r=p[i],v=p[i+1],b=p[i+2],l=(54*r+183*v+19*b)/256
  semilla=(Math.imul(semilla,1664525)+1013904223)>>>0
  const grano=((semilla>>>24)-128)*.046
  const medio=l/255,aluz=medio*medio,sombra=(1-medio)*(1-medio)
  const y=(l-114)*contraste+114+grano+3
  p[i]=y+(r-l)*sat+6*sombra+(noche?8:18)*aluz
  p[i+1]=y+(v-l)*sat+15*sombra+aluz
  p[i+2]=y+(b-l)*sat+(noche?26:19)*sombra-(noche?15:32)*aluz
 }
 ctx.putImageData(pic,0,0)
}
let lente59=null
function proyeccion59(){
 if(!lente59){
  lente59=grad(g.createRadialGradient(640,365,165,640,365,790),
   ['#ffbd5803','#ca925406','#041e3029','#0206108c'])
 }
 rect(0,0,W,H,lente59)
}
const hoja59='#efdcb1',negro59='#151b20',ocre59='#ab3826',petroleo59='#195261'
function estrella59(x,y,r,c){
 const p=[]
 for(let j=0;j<10;j++){
  const t=pi*j/5-pi/2,l=j%2?r*.43:r
  p.push(x+cos(t)*l,y+sin(t)*l)
 }
 forma28(p,c)
}
function filete59(x,y,w,h,color,ancho=1){
 g.save();g.strokeStyle=color;g.lineWidth=ancho;g.strokeRect(x,y,w,h);g.restore()
}
// Se recorta cada ficha por el eje de los ojos, respetando la proporción
// de la fotografía y el traje elegido. Ambas miradas apuntan al centro.
function busto59(a,x){
 const n=roster[a.who][4],im=images['ficha'+n],d=a.side?-1:1
 const alto=303/(encuadre30[n]??.25),w=alto*im.width/im.height
 const eje=headX[n]+(n===17?.049*im.height/im.width:0)
 g.save();g.translate(x,0);g.scale(d,1)
 g.drawImage(im,-w*eje,a.who===21?127:109,w,alto)
 g.restore()
}
function imprimir59(ctx){
 if(!ctx.getImageData)return
 const pic=ctx.getImageData(0,0,W,H),p=pic?.data
 if(!p?.length)return
 let seed=59
 for(let k=0;k<p.length;k+=4){
  const x=(k/4)%W,y=Math.floor(k/(4*W))
  seed=(Math.imul(1664525,seed)+1013904223)>>>0
  const noise=((seed>>>24)-127)*.12
  const r=p[k],v=p[k+1],b=p[k+2],l=(r*2+v*5+b)/8
  const trama=((x+y)%5===0&&(x-y)%5===0)?-27:0
  const luz=(l-120)*1.13+117+noise+trama
  p[k]=luz+(r-l)*.83+5;p[k+1]=luz+(v-l)*.84;p[k+2]=luz+(b-l)*.86
 }
 ctx.putImageData(pic,0,0)
}
function impresion59(){
 rect(0,0,W,H,hoja59)
 rect(19,19,W-38,680,negro59)
 rect(23,23,W-46,672,hoja59)
 const vs=640
 for(const a of actors){
  const i=a.side,x=i?941:339,c=i?petroleo59:ocre59
  g.save()
  forma28(i?[661,96,1251,96,1251,470,619,470]:[29,96,661,96,619,470,29,470],c)
  g.clip()
  for(let j=0;j<34;j++){
   const t=tau*j/34
   forma28([x,371,x+580*cos(t),371+580*sin(t),x+580*cos(t+.093),371+580*sin(t+.093)],'#fce5ac25')
  }
  for(let k=0;k<4;k++)oval(x,326,211+7*k,211+7*k,hoja59,k===0?.56:.27,k===0?3:1)
  if(ground){
   g.save();g.globalCompositeOperation='multiply';g.globalAlpha=.39
   g.drawImage(ground,0,-62,W,H);g.restore()
  }
  conTraje54(a,()=>busto59(a,x))
  rect(24,370,1232,101,grad(g.createLinearGradient(0,370,0,471),['#07131900','#11131e28','#0f161ec8']))
  const esquina=i?1160:120
  rect(esquina-90,108,180,33,negro59)
  textAt(mesa53?'J'+(i+1)+'  ·  '+turno53(i):variante27(a)?ediciones27[a.who].toUpperCase():i?(mode===1?'JUGADOR 2':'COMPUTADORA'):'JUGADOR 1',esquina,132,17,hoja59,'center',false,2,164)
  g.restore()
  const [nombre,apellido]=roster[a.who]
  const centro=i?944:336
  for(const s of [-1,1]){
   line([centro+s*128,495,centro+s*262,495],1.8,c)
   estrella59(centro+s*113,495,6,c)
  }
  if(nombre)textAt(nombre.toUpperCase(),centro,503,23,c,'center',false,3,191)
  else pluma28(centro,495,.52,c)
  textAt(apellido.toUpperCase(),centro,568,76,negro59,'center',true,-1,554)
 }
 line([661,96,619,468],7,hoja59)
 for(const y of [89,475,582,645])rect(29,y,1222,3,negro59)
 rect(29,96,1222,3,negro59)
 rect(29,467,1222,3,negro59)
 const duelo=mode===2&&round===1
 textAt(duelo?secreto27?'DUELO SECRETO':etapa43():round===3?'DESEMPATE':'ASALTO  0'+round,54,66,24,negro59,'left',false,3,236)
 const archivo=dueto48?'VOCES DE ARCHIVO  ·  MONTAJE':null
 const par=round===1&&!dueto48&&rival53(p1,p2)
 const marca=archivo||(par?'RIVALIDAD  ·  '+par[2].toUpperCase():'')
 textAt(duelo&&marca?marca:red40?'DUELO ONLINE':mesa53?'ENTRE AMIGOS':mode===1?'DOS JUGADORES':levels[difficulty].toUpperCase(),1226,66,24,negro59,'right',false,3,236)
 for(const s of [-1,1]){
  for(let j=0;j<3;j++)line([vs+s*228,48+j*7,vs+s*(318-j*15),48+j*7],3,ocre59)
  estrella59(vs+s*208,55,11,ocre59)
 }
 textAt('LETRA MUERTA',vs,72,52,negro59,'center',true,2,371)
 oval(vs,291,83,83,negro59)
 oval(vs,291,79,79,hoja59,1,4)
 oval(vs,291,71,71,hoja59,1,1)
 estrella59(vs,242,9,hoja59);estrella59(vs,340,9,hoja59)
 textAt('VS',vs,317,80,hoja59,'center',true,0,115)
 const info=marca||(caos55?'LA LITERATURA FANTÁSTICA':'DUELO DE ESCRITORES')
 textAt(places[place][0].toUpperCase(),43,680,22,negro59,'left',false,2,548)
 pluma28(vs,669,.61,ocre59)
 textAt(duelo?consejos21[p2]:info,1237,680,20,negro59,'right',false,duelo?0:2,550)
}
// Guardar solamente la impresión del cruce actual, sin las frases activas.
let afiche59=null
function cartel59(){
 const alfa=S(intro,18,32),original=g
 const cache=typeof g.canvas?.width==='number'&&typeof createCanvas==='function'
 g.save();g.globalAlpha*=alfa
 if(cache){
  if(afiche59?.actor!==actors[0]||afiche59.fondo!==ground||afiche59.dueto!==dueto48||afiche59.round!==round){
   const papel=createCanvas(W,H)
   try{g=papel.getContext('2d');impresion59();imprimir59(g)}finally{g=original}
   afiche59={actor:actors[0],fondo:ground,dueto:dueto48,round,papel}
  }
  g.drawImage(afiche59.papel,0,0)
 }else impresion59()
 if(round===1){
  const turno=(intro>88?0:1)^primero53()
  for(const a of actors){
   const i=a.side,x=i?944:336,habla=turno===i
   const frase=dueto48?fraseArchivo48(i):replica29(a.who,actors[1-i].who,i)
   if(habla)rect(x-304,585,608,60,i?petroleo59:ocre59)
   textAt(frase,x,623,26,habla?'#fff4d9':negro59,'center',true,0,574)
  }
 }else{
  textAt(score.join('    –    '),640,628,39,negro59,'center',true)
  for(const a of actors)textAt(shortName(a.who).toUpperCase(),a.side?944:336,624,22,a.side?petroleo59:ocre59,'center',false,3,460)
 }
 g.restore()
}

// Dos lomos enfrentados, con nervios de encuadernación y canto dorado.
// Las medidas de vida y recarga se leen siempre desde el retrato.
function dorado59(y,h){
 return grad(g.createLinearGradient(0,y,0,y+h),['#ae743c','#ffde99','#91613b','#e5bd76','#795331'])
}
function medallon59(a,d,col){
 g.save();g.translate(a.side?1218:62,63);g.scale(d,1)
 const aro=dorado59(-48,96)
 rect(-45,-49,90,98,'#10151b')
 filete59(-45,-49,90,98,aro,2)
 filete59(-41,-45,82,90,'#b69361',1)
 for(const j of [-1,1])for(const k of [-1,1]){
  const x=j*43,y=k*47
  forma28([x,y,x-j*18,y,x,y-k*18],aro)
  oval(x-j*5,y-k*5,1.7,1.7,negro59)
 }
 g.beginPath();g.ellipse(0,0,38,43,0,0,tau);g.clip()
 rect(-40,-45,80,90,a.side?'#204454':'#67362b')
 glow(0,-8,49,52,col,.44)
 conTraje54(a,()=>face(a.who,-43,-42,89,88))
 g.restore()
 oval(a.side?1218:62,63,38,43,aro,1,1.6)
}
function salud59(a){
 return {vida:clamp(a.hp/100),rastro:clamp((a.trailWaitOld?Math.max(a.hp,a.trail):a.hp)/100),
  carga:clamp(1-a.cd/recarga28(a)),critica:a.hp<=25&&mode!==3}
}
function lomo59(a,x,d,col,align){
 const {vida,rastro,carga,critica}=salud59(a)
 const leyenda=a.side?(mode===1?'J2':mode===3?'PRÁCTICA':'CPU'):'J1'
 const nombre=(mesa53?turno53(a.side)+'  ·  ':'')+shortName(a.who).toUpperCase()+(variante27(a)?'  ·  '+ediciones27[a.who]:'')
 medallon59(a,d,col)
 const etiqueta=leyenda.length>4?81:43
 textAt(leyenda,x,39,16,col,align,false,1,etiqueta-9)
 textAt(nombre,x+d*etiqueta,40,26,papel28,align,true,.5,mode===3?438-etiqueta:374-etiqueta)
 g.save();g.translate(x,0);g.scale(d,1)
 if(mode!==3)for(let k=0;k<2;k++){
  const u=399+31*k,on=score[a.side]>k
  oval(u,30,12,12,'#11161d')
  oval(u,30,11,11,on?col:bronce28,1,1)
  if(on)glow(u,30,21,20,col,.46)
  estrella59(u,30,on?9:6,on?papel28:'#725c43')
 }
 const oro=dorado59(49,36)
 rect(-6,48,457,37,'#15151a')
 filete59(-6,48,457,37,oro,2)
 filete59(-3,51,451,31,'#916c43',1)
 rect(0,54,445,25,'#2d2425')
 if(critica)glow(444*vida,66,91,29,'#f7351c',reduce28?.26:.31+.14*sin(tick*.14))
 if(rastro>vida){
  rect(0,54,445*rastro,25,'#8c3c36')
  g.save();g.beginPath();g.rect(445*vida,54,445*(rastro-vida),25);g.clip()
  for(let i=Math.floor(vida*445);i<445*rastro+18;i+=7)line([i,54,i-14,79],2,'#f5a16b',.64)
  g.restore()
 }
 const tonos=critica?['#ff9769','#e75031','#a82724']:a.side?['#a4eee1','#50c0bc','#1b838e']:['#ffdc8d','#ecac4e','#bb6827']
 rect(0,54,445*vida,25,grad(g.createLinearGradient(0,54,0,79),tonos))
 // Filetes finos, sin cortes entre las diez divisiones.
 for(let i=0;i<4;i++)rect(0,57+5*i,445*vida,1,'#461e16',.085)
 for(let j=1;j<10;j++){
  const u=44.5*j
  rect(u,54,1,25,negro59,.32)
  for(const y of [54,79])rect(u-1,y,3,y===54?4:-4,'#171217',.67)
 }
 if(vida>0)rect(445*vida-2,54,2,25,'#fff4cd')
 for(const u of [-7,445]){
  rect(u,47,7,39,oro)
  rect(u+2,50,1,33,'#402d28',.55)
 }
 rect(0,89,444,5,'#48393a')
 rect(0,89,444*carga,5,a.cd?'#c5b79c':col)
 g.restore()
}
function reloj28(){
 const libre=mode===3,seg=Math.ceil(roundTime/60)
 const oro=dorado59(7,113)
 g.save();g.translate(640,61)
 for(const d of [-1,1])for(let i=0;i<3;i++){
  line([d*49,16-i*8,d*(64-2*i),16-i*8],2,'#c99b5e')
 }
 oval(0,0,57,57,'#0d1219');oval(0,0,55,55,oro,1,2.4)
 oval(0,0,51,51,'#ae8758',1,1)
 for(let j=0;j<60;j++){
  const ang=j*pi/30,r=j%5?48:45
  line([r*cos(ang),r*sin(ang),50*cos(ang),50*sin(ang)],j%5?1:2,'#dcba79',.89)
 }
 const etiqueta=mode===2?secreto27?'SECRETO':etapa43():'ASALTO '+round
 if(libre){
  pluma28(0,-17,.56,gold)
  textAt('LIBRE',0,20,23,hoja59,'center',false,1)
 }else{
  textAt(etiqueta,0,-19,13,gold,'center',false,.6,65)
  textAt(String(seg).padStart(2,'0'),0,20,45,seg<=10?red:papel28,'center',true,0,70)
  textAt(score.join('  –  '),0,39,15,gold)
 }
 g.restore()
}
