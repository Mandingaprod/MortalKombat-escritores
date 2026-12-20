// Centros en coordenadas de cada recorte, diámetro de referencia, gesto y giro.
// La ficha y los seis retratos provienen de la misma sesión. La plancha se
// compone una sola vez en la carga. Se preservan las celdas, pies y contactos.
const poses31={
 A18:[
  [108,34,59],[107,34,59],[108,34,61],[134,35,61,1,.09],
  [109,34,60,0,.04],[106,35,61,1,.12],[102,35,62,1,.16],[112,35,62,1,.16],
  [62,34,60],[60,34,60],[60,34,60,1,.08],[52,34,60,1,.05]],
 B18:[
  [126,39,74,0,.08],[114,42,77,1,.15],[93,42,76,1,.13],[113,43,76,1,.18],
  [91,34,60],[99,34,61,1,.09],[52,36,64,3,-.21],[161,42,65,3,.46],
  [43,37,72,4,-.15],[86,40,72,3,-.07],[54,40,70,3,-.12],[155,43,75,2,-.08]],
 paso18:[[135,49,86],[226,48,86],[198,47,85,1,.09],[141,49,88,0,.05],[155,48,86],[118,47,85,1,.1]],
 golpe18:[[167,49,89,1,.14],[147,51,90,1,.19],[152,50,91,0,.1],[86,47,84],[83,47,84,1,.08],[141,51,91,1,.17]],
 caida18:[[62,48,88,4,-.17],[209,53,94,3,.22],[175,58,93,3,.23],[54,59,90,4,-.15],[48,55,86,4,-1.04],[283,54,95,2,.1]],
 arte18:[[252,55,90],[248,55,91,2],[250,55,90,0,.07],[240,55,91,1,.1],[244,55,91,2],[246,55,90,5]]
}
// Preservar lo que pasa por delante del rostro, en coordenadas de la celda.
const delante31={
 'A18/7':[70,54,90,49,108,55,118,60,155,61,155,91,70,91],
 'golpe18/2':[128,98,123,86,128,68,136,63,148,66,151,73,145,91,136,102],
 'caida18/2':[160,20,166,9,184,5,200,7,227,22,248,61,234,90,214,85,219,49,217,39,202,28,183,25],
 'B18/2':[76,96,80,80,88,77,100,83,98,96]
}
const cuello31=[
 [139,341,166,342,188,373,250,413,305,431,389,401,437,353],
 [139,347,164,346,185,375,257,423,288,432,350,393,448,365],
 [141,335,166,348,201,387,282,431,335,441,385,424,439,367],
 [142,347,168,351,190,383,276,438,324,439,397,414,452,371],
 [113,365,155,342,236,397,297,419,349,410,396,364,425,328],
 [132,346,166,355,220,405,280,429,342,421,410,392,455,353]
]
function montar31(id,base,caras){
 const lienzo=createCanvas(base.width,base.height),ctx=lienzo.getContext('2d')
 ctx.drawImage(base,0,0)
 const celdas=atlas9[id]?.cells
 // Limpiar el velo alrededor de las siluetas, sin borrar los brillos del traje.
 const pixels=ctx.getImageData(0,0,base.width,base.height),p=pixels.data
 for(let i=3;i<p.length;i+=4){
  if(id==='A18'&&p[i]<255){
   for(let c=i-3;c<i;c++)p[c]=Math.max(0,255-(255-p[c])*255/Math.max(1,p[i]))
   p[i]*=S(p[i],65,229)
  }else if(p[i]<125)p[i]*=S(p[i],20,125)
 }
 ctx.putImageData(pixels,0,0)
 function contorno(puntos){
  ctx.beginPath()
  for(let k=0;k<puntos.length;k+=2)ctx.lineTo(puntos[k],puntos[k+1])
  ctx.closePath();ctx.clip()
 }
 poses31[id].forEach(([x,y,w,n=0,ang=0],i)=>{
  const [sx,sy,an,al]=celdas?celdas[i]:[i%3*512,Math.floor(i/3)*512,512,512]
  ctx.save();ctx.translate(sx,sy)
  ctx.beginPath();ctx.rect(0,0,an,al);ctx.clip()
  ctx.save();ctx.translate(x,y);ctx.rotate(id==="caida18"&&i===4?ang:0)
  ctx.scale(w/385,w/385);ctx.translate(-251,-221)
  // Retirar el perfil anterior hasta la línea de hombros.
  const brazo=id==='A18'&&(i===6||i===7)||id==='B18'&&i===2||id==='golpe18'&&i<2
  const espalda=id==='B18'&&i===7||id==='caida18'&&(i===1||i===5)
  const atras=n===4||n===3&&ang<0
  const fin=brazo?299:atras?267:id==='arte18'&&i===5?396:353
  ctx.save();contorno([17,-50,505,-50,505,fin-48,451,fin-14,400,fin+8,372,atras?315:394,261,398,158,322,102,espalda?260:331,17,espalda?194:283])
  ctx.clearRect(0,-50,512,495);ctx.restore()
  if(id!=='caida18'||i!==4){
   ctx.translate(251,221);ctx.rotate(ang);ctx.translate(-251,-221)
  }
  contorno([11,0,11,308,...cuello31[n],489,292,489,0])
  const tam=caras.width/3
  ctx.imageSmoothingQuality="high";ctx.drawImage(caras,n%3*tam,Math.floor(n/3)*tam,tam,tam,0,0,512,512)
  ctx.restore()
  const delante=delante31[id+'/'+i]
  if(delante){contorno(delante);ctx.drawImage(base,sx,sy,an,al,0,0,an,al)}
  ctx.restore()
 })
 return lienzo
}
// Diario abierto y cerrado sobre los mismos apoyos. El cambio de toma de la
// presentación separa el gesto de lectura de la guardia con las manos libres.
function diario31(a,t,victoria){
 const abierto=victoria?win(t,6,12,34,41):win(t,20,27,56,65)
 const n=abierto>.5?1:victoria||t>=60?5:0
 const k=tall9[18]/491
 glow(a.x,643,157,17,'#02030b',.86)
 g.save();g.translate(a.x,641);g.scale(k*a.d,k)
 const im=images.arte18,xx=(n%3)*512,yy=n>2?512:0
 // Entre la lectura y la mirada al rival el torso acompaña el libro.
 g.drawImage(im,xx,yy+245,512,265,-256,-256,512,265)
 const bajada=4*abierto+1.5*sin(t*.095)
 g.translate(0,-243+bajada);g.rotate(.022*abierto+.007*sin(t*.088))
 g.drawImage(im,xx,yy,512,277,-256,-258,512,277)
 g.restore()
}
// Cada lanzamiento tiene preparación, extensión y recogida. Los tres pases
// por la extensión corresponden a los cuadros de salida de los billetes.
function billetes31(a){
 const t=a.age
 if(t<8||t>=39){
  const pose=marcha26(a,0),q=t<8?S(t,0,8):1-S(t,39,52)
  pose.ang-=q*.046;pose.dy+=q*3.8;pose.dx-=q*4
  return figura26(a,pose)
 }
 const n=t<19?0:t<28?1:2,fase=t-14-9*n
 const tira=win(fase,-5,0,1,5),v=fase< -2||fase>3?4:fase<0||fase>1?5:6
 const [,,w,,,,l,r,H]=atlas9.A18.cells[v],k=tall9[18]/H
 const y=641-(301+[0,30,-16][n])
 pose22(a,'A',v,.995,(w-l-r)*.995*k/2+tira*(9+3*n),-.02+.032*tira)
 if(fase>=-3&&fase<=1){
  const x=a.x+a.d*(85+58*tira)
  glow(x,y,54,56,'#ff6c18',.7*tira)
  if(fase<0){
   const [sx,sy,an,al]=atlas9.cash.cells[n],ancho=28+31*tira
   g.save();g.translate(x,y);g.scale(a.d,1);g.rotate(.18*fase)
   g.drawImage(images.cash,sx,sy,an,al,-ancho*.55,-ancho*.22,ancho,ancho*al/an)
   g.restore()
  }
 }
 return true
}
