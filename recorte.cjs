const fs=require('fs'),sharp=require('sharp')
const base=require('./arte.json'),atlas=require('./elenco.json'),ledger=[]
async function leer(file,id,C,N,matte=false){
 const {data:b,info:{width:W,height:H}}=await sharp(file).ensureAlpha().raw().toBuffer({resolveWithObject:true})
 let white=0,alpha=0
 for(let i=0;i<b.length;i+=64){if(b[i+3]<40)alpha++;if(b[i+3]>120&&Math.min(b[i],b[i+1],b[i+2])>190)white++}
 matte=matte||alpha<1700&&white>8000
 let fg=(x,y)=>{let i=(y*W+x)*4;return b[i+3]>161&&(!matte||Math.min(b[i],b[i+1],b[i+2])<165)}
 let cells=[],err=[]
 function gaps(N,expected,rad,scan){
  let answer=0,best=Infinity,qty=0
  for(let i=Math.round(expected-rad);i<=expected+rad;i++){let n=0;for(let j=0;j<N;j++)if(scan(i,j))n++
  let cost=n+Math.abs(i-expected)*.027
  if(cost<best){best=cost;answer=i;qty=n}}
  if(qty>4)err.push([qty,answer])
  return answer}
 const rows=Array.from({length:N+1},(_,j)=>!j?0:j===N?H:gaps(W,H*j/N,H/N*.27,(y,x)=>fg(x,y)))
 for(let j=0;j<N;j++){
 let ya=rows[j],yb=rows[j+1]
 let cut=Array.from({length:C+1},(_,i)=>!i?0:i===C?W:gaps(yb-ya,W*i/C,W/C*.27,(x,y)=>fg(x,y+ya)))
 for(let c=0;c<C;c++){
 let originalYa=rows[j];ya=originalYa;let x0=cut[c],x1=cut[c+1],lines=[],L=W,R=0,A=H,B=0
 if(j===1&&c===1&&id==='caida3'){x0=511;x1=1043;ya=Math.max(ya,854)}
 if(j===1&&c===1&&id==='caida14'){x0=520;x1=1028}
 for(let y=ya;y<yb;y++){
 let line=[]
 for(let x=x0;x<x1;x++)if(fg(x,y))line.push(x)
 if(line.length>=4){L=Math.min(L,line[0]);R=Math.max(R,line.at(-1));A=Math.min(A,y);B=Math.max(B,y);lines[y]=line}}
 let head=lines.slice(A,A+Math.round((B-A)*.1)).flat(),foot=lines.slice(B-8,B+1).flat()
 let midX=Math.round((Math.min(...head)+Math.max(...head))*.5)
 let left=Math.min(...foot),right=Math.max(...foot)
 let x=Math.max(x0,L-5),y=Math.max(ya,A-5),X=Math.min(x1,R+6),Y=Math.min(yb,B+5)
 cells.push([x,y,X-x,Y-y,B-y,midX-x,left-x,right-x,B-A+1])
 }}
 if(err.length||matte)console.log(id,matte?'matte':'',JSON.stringify(err))
 atlas[id]={matte,cells}
 ledger.push([id, ...cells.map(c=>[c[2],c[8],c[5],c[6],c[7]].join('/'))].join(' '))
}
;(async()=>{
 await leer("Rocambole.png","roc",3,2)
 console.log(atlas.roc)
 await leer("Plata_quemada.png","cash",1,3);console.log(atlas.cash)
 base.cash="data:image/webp;base64,"+(await sharp("Plata_quemada.png").webp({quality:95,alphaQuality:95}).toBuffer()).toString("base64")
 base.roc="data:image/webp;base64,"+(await sharp('Rocambole.png').webp({quality:95,alphaQuality:96}).toBuffer()).toString('base64')
 fs.writeFileSync('arte.json',JSON.stringify(base));fs.writeFileSync('elenco.json',JSON.stringify(atlas))
})()
