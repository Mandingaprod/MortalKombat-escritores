// Tres expresiones por autor en originales de 1254 px de lado.
const elenco32=[5,12,13,16,15,3,7,8,11]
const fotos32=[4,17,19,18,16,10,7,8,9]
const tomas32=[
 [[48,10,317,399],[39,416,344,410],[18,832,387,419]],
 [[438,2,380,411],[427,415,400,411],[418,832,408,414]],
 [[857,5,353,407],[850,415,367,410],[825,831,422,416]],
 [[53,5,316,414],[39,420,360,411],[42,833,376,411]],
 [[449,4,336,405],[443,415,362,404],[424,827,402,409]],
 [[849,2,373,405],[847,419,384,403],[831,832,412,421]],
 [[24,12,367,384],[19,418,374,389],[28,834,379,410]],
 [[428,6,381,395],[425,414,391,403],[425,826,397,411]],
 [[877,11,319,392],[878,418,329,394],[854,835,369,397]]
]
function plancha32(k){
 // Saer ya tiene la cabeza y el cuello en la misma toma, incluso en los golpes.
 if(k==='ficha19'||/^(A|B|paso|golpe)13$/.test(k))return null
 const m=/^(A|B|paso|golpe|ficha)(\d+)$/.exec(k)
 if(!m)return null
 const j=(m[1]==='ficha'?fotos32:elenco32).indexOf(+m[2])
 if(j<0)return null
 return {j,tipo:m[1],recurso:'caras32_'+Math.floor(j/3)}
}
// Medidas relativas a una cabeza de 55 unidades. En el suelo y con manos
// cruzadas sobre la cara se conserva la toma completa del cuerpo original.
function marca32(k,i,base){
 const {j,tipo:f}=plancha32(k),ficha=f==='ficha'
 const [sx,sy,w,h,,cx]=ficha?[0,0,base.width,base.height,0,base.width*headX[fotos32[j]]]:atlas9[k].cells[i]
 let x=cx,y=3,n=0,ang=0
 const z=ficha?h*.16:f==='A'?60:f==='B'?(i<4?76:i<8?62:71):90
 let alto=[54,55,54,56,52,52,52,52,54][j],ancho=[41,49,47,41,44,45,49,50,46][j]
 if(ficha){
  y=[6,4,6,6,6,7,10,13,9][j]
  x+=[0,17,-3,0,-5,-3,-1,0,6][j]*z/55
  alto=[59,62,58,66,56,54,53,49,56][j]
  ancho=[43,54,49,45,44,49,51,49,44][j]
 }else x+=[0,2,1,0,0,0,0,-1,1][j]*z/55
 if(f==='A'){
  n=[3,5,6,7,10,11].includes(i)?1:0
  ang=[0,0,.03,.075,0,.04,.1,.1,0,.03,.05,.08][i]
 }
 if(f==='B'){
  if(i===1||i>=7&&i<=10)return null
  if([2,3,5].includes(i)){n=1;ang=.1}
  if(i===6){n=2;ang=-.13;x+=[-18,-2,0,0,0,1,-19,-17,0][j];ancho+=2}
  if(i===11)ang=.14
 }
 if(f==='paso')ang=i===3?.08:0
 if(f==='golpe'){
  if(i===5){x+=[0,4,5,1,0,3,1,3,0][j];alto+=[2,4,5,13,2,1,2,3,7][j];ancho+=[0,4,4,6,0,3,0,3,5][j]}
  if(i===0&&j===3){alto+=11;ancho+=6}
  if(j===1&&i===4)x=68
  if(j===8&&i===4)x=84
  if(j===3&&i===1){x=354;alto=65;ancho=46}
  n=i===2||i===3?0:1;ang=[.05,.11,0,.02,.04,.15][i]
 }
 const s=z/55
 return {sx,sy,w,h,x,y:(y+alto/2)*s,an:ancho*s,al:alto*s,n,ang}
}
function montar32(k,base){
 const {j,tipo,recurso}=plancha32(k)
 const cv=createCanvas(base.width,base.height),ctx=cv.getContext('2d')
 ctx.drawImage(base,0,0)
 ctx.imageSmoothingQuality='high'
 for(let i=0;i<(atlas9[k]?.cells.length||1);i++){
  const p=marca32(k,i,base)
  if(!p)continue
  const {sx,sy,w,h,x,y,an,al,n,ang}=p
  ctx.save();ctx.translate(sx,sy)
  ctx.beginPath();ctx.rect(0,0,w,h);ctx.clip()
  ctx.save();ctx.translate(x,y);ctx.scale(an,al)
  // Recorte de la corona y el perfil. Respetar la unión con el cuello y el puño.
  const libre=tipo==='ficha'||tipo==='A'&&[0,1,2,3,8,9,10,11].includes(i)
  ctx.save();ctx.beginPath()
  ctx.moveTo(-.61,-.72);ctx.lineTo(.61,-.72);ctx.lineTo(.61,libre?.41:.15)
  ctx.lineTo(.42,libre?.475:.31);ctx.lineTo(.19,libre?.45:.36)
  ctx.lineTo(-.24,.23);ctx.lineTo(-.61,.13)
  ctx.closePath();ctx.clip();ctx.clearRect(-1,-1,2,2);ctx.restore()
  ctx.rotate(ang);ctx.drawImage(images[recurso],...tomas32[j][n],-.5,-.5,1,1)
  ctx.restore()
  if(tipo==='A'&&i===7&&![0,2,6].includes(j)){
   const borde=y+al*[0,.33,0,.32,.31,.38,0,.41,.36][j]
   ctx.beginPath();ctx.moveTo(x-an*.59,borde+.08*al);ctx.lineTo(x-an*.21,borde)
   ctx.lineTo(x+an*.56,borde+al*.072);ctx.lineTo(x+an*.56,h);ctx.lineTo(x-an*.59,h);ctx.closePath()
   ctx.clip();ctx.drawImage(base,sx,sy,w,h,0,0,w,h)
  }
  ctx.restore()
 }
 return cv
}
