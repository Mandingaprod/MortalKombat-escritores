// Prueba de la carga progresiva con las imágenes WebP del sitio. Ejecutar tras web.py.
const fs=require('node:fs'),vm=require('node:vm'),canvas=require('@napi-rs/canvas'),assert=require('node:assert/strict')
const html=fs.readFileSync('dist/index.html','utf8')
const game=canvas.createCanvas(1280,720),el={game,load:{},sound:{},help:{},full:{},music:{}}
const env=vm.createContext({window:{addEventListener(){}},document:{getElementById:k=>el[k],createElement:()=>canvas.createCanvas(1,1)},Image:canvas.Image,requestAnimationFrame(){},performance,atob,console,assert,fetch:async()=>({ok:true,json:async()=>require('./voz.json')})})
const run=code=>vm.runInContext(code,env)
;(async()=>{
 await run(html.split('<script>')[1].split('</script>')[0])
 await run(`(async()=>{
 assert(ready&&web20)
 const planchas=Object.keys(poses31)
 assert.equal(planchas.length,6)
 assert(!recursosActor20(5).includes('piglia31'))
 await Promise.all([cargarLote20(planchas),cargarLote20(recursosDuelo20(18,5,13))])
 assert(images.andar18===images.paso18)
 let cantidad=0
 for(const k of planchas){
  const im=images[k]
  assert.equal(im.width,1536)
  for(const [i,[x,y,w,n=0]] of poses31[k].entries()){
   const [sx,sy]=atlas9[k]?.cells[i]||[i%3*512,Math.floor(i/3)*512]
   const [r,g,b,a]=im.getContext('2d').getImageData(sx+x,sy+y,1,1).data
   assert(a>175&&r>0&&n>=0&&n<6,k+' '+i)
   cantidad++
  }
 }
 assert.equal(cantidad,48)
 mode=1;place=13;ground=decor(places[place]);sound=false
 for(const lado of [0,1]){
  p1=lado?5:18;p2=lado?18:5;round=1;begin(true);intro=0
  let a=actors[lado],b=actors[1-lado]
  a.x=lado?847:433;b.x=1280-a.x
  queueInput(a,'power',true)
  const eventos=new Set()
  for(let i=0;i<130;i++){
   simulate()
   for(let e of extras)if(e.kind==='cash')eventos.add(e.n)
   const antes=JSON.stringify(actors)
   drawActor(a)
   assert.equal(JSON.stringify(actors),antes)
  }
  assert.equal(eventos.size,3)
  assert.equal(b.hp,80)
 }
 console.log('Carga concurrente, 48 poses, dos orientaciones, tres billetes y daño total de 20 verificados')
})()`)
})().catch(err=>{console.error(String(err),err.stack.slice(-480));process.exit(1)})
