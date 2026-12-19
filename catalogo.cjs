const fs=require('fs'),sharp=require('sharp')
const base=require('./original/arte.json'),atlas={},ledger=[]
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
for(let f of fs.readdirSync('poses').filter(n=>n.endsWith('.png'))){
 let k=f.slice(0,-4),file='poses/'+f
 await leer(file,k,k==='S0'?3:4,k==='S0'?2:3)
 if(!fs.existsSync('work/'+k+'.webp'))await sharp(file).webp({quality:91,alphaQuality:93}).toFile('work/'+k+'.webp')
 base[k]='data:image/webp;base64,'+fs.readFileSync('work/'+k+'.webp').toString('base64')
}
for(let j=1;j<20;j++)for(let name of ['golpe','caida','paso']){
 let k=name+j
 let buf=Buffer.from(base[k].split(',')[1],'base64')
 await leer(buf,k,3,2,['caida5','caida8','golpe9','golpe16','paso13','paso12',...(base.matte||[])].includes(k))
}
for(let n of [0,1,2]){let k="jinete"+n;await leer(k+".png",k,3,2);base[k]="data:image/webp;base64,"+(await sharp(k+".png").webp({quality:94}).toBuffer()).toString("base64")}
await leer("cruz.png","cruz",3,2);base.cruz="data:image/webp;base64,"+(await sharp("cruz.png").webp({quality:93}).toBuffer()).toString("base64")
await leer("aleph.png","aleph",3,2);base.aleph="data:image/webp;base64,"+(await sharp("aleph.png").webp({quality:94}).toBuffer()).toString("base64")
await leer("mirada.png","mirada",3,2);base.mirada="data:image/webp;base64,"+(await sharp("mirada.png").webp({quality:94}).toBuffer()).toString("base64")
if(fs.existsSync('galgos.png')){
 await leer('galgos.png','galgos',2,4)
 base.galgos='data:image/webp;base64,'+(await sharp('galgos.png').webp({quality:94}).toBuffer()).toString('base64')
}
for(let k of ["pasos" ,"barrido","golpeBajo"])await leer(Buffer.from(base["s8_"+k].split(",")[1],"base64"),"s8_"+k,3,2)
fs.writeFileSync('elenco.json',JSON.stringify(atlas));fs.writeFileSync('arte.json',JSON.stringify(base));fs.writeFileSync('work/medidas.txt',ledger.join('\n'))
})()
