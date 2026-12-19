// Medir el borde de apoyo de cada pose después de limpiar el fondo, fuera del juego.
// En el navegador basta interpolar entre ángulos. No se leen píxeles durante el combate.
const {load,run}=require('./qa.cjs'), fs=require('node:fs')
;(async()=>{
 await load()
 const datos=run(`(()=>{
  const out={},canvas=createCanvas(540,540),c=canvas.getContext('2d')
  function medir(key,i,cell){
   const [x,y,w,h]=cell
   if(w>540||h>540)throw Error(key)
   c.clearRect(0,0,w,h)
   c.drawImage(images[key],x,y,w,h,0,0,w,h)
   const pix=c.getImageData(0,0,w,h).data,base=[]
   for(let u=0;u<w;u++){
    for(let v=h-1;v>=0;v--)if(pix[4*(v*w+u)+3]>140){
     base.push([u+.5-w/2,v+1]);break
    }
   }
   if(!base.length)throw Error(key+i)
   const tabla=[]
   for(let n=-8;n<=8;n++){
    const a=n*.02
    let ymax=0
    for(const [u,v] of base)ymax=Math.max(ymax,u*sin(a)+v*cos(a))
    tabla.push(Math.round(ymax*10))
   }
   out[key+'/'+i]=tabla
  }
  for(let j=0;j<20;j++){
   if(!j){
    for(let n of ['caida','levantar','impacto','golpeBajo','barrido','kick','jab','cruz','salto'])atlas8[n].cells.forEach((v,i)=>medir('s8_'+n,i,v))
   }else{
    for(const [k,ix] of [['A',[0,4,5,6,7,8,9,10,11]],['B',[0,1,2,6,7,8,9,10,11]],['caida',[0,1,3,4,5]],['paso',[3]],['golpe',[2]]]){
     for(let i of ix)medir(k+j,i,atlas9[k+j].cells[i])
    }
   }
  }
  return out
 })()`)
 fs.writeFileSync('apoyos22.js','// Generado por medirApoyos22.cjs. Coordenadas en décimas de píxel.\nconst apoyos22='+JSON.stringify(datos)+'\n')
})().catch(e=>{console.error(e);process.exitCode=1})
