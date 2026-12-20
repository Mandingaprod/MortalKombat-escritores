// Prueba de la carga progresiva con las imágenes WebP del sitio. Ejecutar tras web.py.
const fs=require('node:fs'),vm=require('node:vm'),canvas=require('@napi-rs/canvas'),assert=require('node:assert/strict')
const html=fs.readFileSync('dist/index.html','utf8')
const game=canvas.createCanvas(1280,720),el={game,load:{},sound:{},help:{},full:{},music:{}}
const env=vm.createContext({window:{addEventListener(){}},document:{getElementById:k=>el[k],createElement:()=>canvas.createCanvas(1,1)},Image:canvas.Image,requestAnimationFrame(){},performance,atob,console,assert,fetch:async()=>({ok:true,json:async()=>require('./voz.json')})})
const run=code=>vm.runInContext(code,env)
if(process.argv.length===2){
 for(let i=-1;i<20;i+=i===-1?1:4)require("node:child_process").execFileSync(process.execPath,[__filename,String(i)],{stdio:"inherit"})
 process.exit(0)
}
env.game32=game;env.inicio32=Number(process.argv[2])
;(async()=>{
 await run(html.split('<script>')[1].split('</script>')[0])
 await run(`(async()=>{
 assert(ready&&web20)
 assert(!Object.keys(images).some(k=>k.startsWith('caras32_')))
 let total=0,muestras=0
 if(inicio32===-1)for(const id of elenco32){
  const claves=['A'+id,'B'+id,'paso'+id,'golpe'+id,'ficha'+roster[id][4]]
  await Promise.all([cargarLote20(claves),cargarLote20(claves.slice().reverse())])
  const gestos=new Set()
  for(const k of claves){
   const im=images[k],c=im.getContext('2d')
   assert(recursosActor20(id).includes(plancha32(k).recurso))
   for(let i=0;i<(atlas9[k]?.cells.length||1);i++){
    const p=marca32(k,i,im)
    if(!p)continue
    const {sx,sy,x,y,w,h,n}=p
    assert(x>0&&x<w&&y>0&&y<h,k+' '+i)
    assert(c.getImageData(sx+x,sy+y,1,1).data[3]>170,k+' '+i)
    gestos.add(n);total++
   }
  }
  assert.equal(gestos.size,3)
 }
 if(inicio32===-1){assert.equal(total,288);console.log(total,"encuadres, 27 expresiones");return}
 mode=1;sound=false;place=13;ground=decor(places[place])
 for(let id=inicio32;id<inicio32+4;id++){
  await cargarLote20(id?["A"+id,"B"+id,"paso"+id]:recursosActor20(0))
  for(let side of [0,1]){
   p1=side?5:id;p2=side?id:5;round=1;begin(true);intro=0
   let a=actors[side]
   for(let edad=0;edad<=34;edad++){
    for(let vuelo of [0,1]){
     Object.assign(a,{age:edad,attack:'kick',vuelo18:!!vuelo,y:vuelo?120:0,vy:vuelo?8-edad*.6:0})
     const antes=JSON.stringify(a)
     drawActor(a)
     game32.data()
     assert.equal(JSON.stringify(a),antes)
     muestras++
    }
   }
  }
 }
 console.log(inicio32,"a",inicio32+3,muestras,"cuadros en ambas orientaciones")
})()`)
})().catch(e=>{console.error(e.stack.slice(-680));process.exit(1)})
