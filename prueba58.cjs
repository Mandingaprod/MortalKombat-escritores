// Ejecutar después de python web.py
const fs=require('node:fs'),assert=require('node:assert/strict')
const js=fs.readFileSync('dist/index.html','utf8').split('<script>')[1].split('async function init()')[0]
const mem={getItem:()=>null,setItem(){},removeItem(){}}
const ctx=new Proxy({width:1024,height:1536,canvas:{width:1280,height:720},measureText:()=>({width:82})},{get:(o,k)=>o[k]??((...args)=>{
 assert(!args.some(a=>typeof a==='number'&&!Number.isFinite(a)),String(k))
 return ctx
})})
const doc={getElementById:()=>({getContext:()=>ctx}),createElement:()=>({getContext:()=>ctx})}
for(const reduce of [false,true]){
 new Function('assert','document','window','navigator','localStorage','matchMedia',js+`
 sound=false;ready=true;decor=()=>1;effect=tone=announce=strum=()=>{}
 images=new Proxy({},{get:()=>g});home=g;ground=g;mode=1;lesson=-1;score=[0,0];round=1
 assert.equal(colores58.length,places.length)
 assert(!portada20.includes('utileria58'))
 assert.equal(Object.keys(objetos58).length,9)
 for(let n=0;n<places.length;n++){
  assert(recursosDuelo20(13,14,n).includes('utileria58'))
  const [x,y,w,h]=objetos58[pasajes57[n][1]]
  assert(x>=0&&y>=0&&x+w<=1254&&y+h<=1254)
  place=n;p1=13;p2=14;begin(true);intro=0;pasar28=null
  const [a,b]=actors
  a.x=126;b.x=1154;assert.equal(camara58().z,1)
  for(const [ax,bx,alt] of [[550,730,0],[126,320,0],[958,1154,0],[445,630,180],[398,785,0]]){
   tick+=90;a.x=ax;b.x=bx;b.y=alt
   const snapshot=JSON.stringify([a,b,roundTime,tick])
   const q=camara58()
   assert.deepEqual(q,camara58())
   assert(q.z>=1&&q.z<=1.133)
   if(reduce28||alt)assert.equal(q.z,1)
   else if(ax===550)assert(q.z>1.12)
   assert(640+q.dx+(ax-640)*q.z>=119)
   assert(640+q.dx+(bx-640)*q.z<=1161)
   roturas54=alt?[tick-70,tick-5]:[null,null]
   draw()
   assert.equal(JSON.stringify([a,b,roundTime,tick]),snapshot)
  }
 }
 `)(assert,doc,{}, {},mem,()=>({matches:reduce}))
}
console.log('OK · 20 escenarios, 9 objetos, ambos bordes, saltos, encuadre y movimiento reducido')
