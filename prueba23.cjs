// Pruebas de movimiento y de la galería sin navegador. Ejecutar con node prueba23.cjs.
const fs=require('node:fs'),assert=require('node:assert/strict')
const parts=JSON.parse(fs.readFileSync('preparar.py','utf8').split('parts=')[1].split('\n')[0].replaceAll("'",'"')).filter(k=>k!=='entrada')
const js=parts.map(k=>fs.readFileSync(k+'.js','utf8')).join('\n')
new Function('places','assert','atlas8','atlas9','series8','saltos18',js+`
let mediciones=0,pruebas=0,alturas=0
let depth=0,dibujos=0
const fake=(...args)=>{assert(args.every(k=>typeof k!=='number'||Number.isFinite(k)));return g}
const createCanvas=()=>g
const g=new Proxy({height:1024,width:1536,createImageData:()=>({data:[]}),save:()=>depth++,restore:()=>assert(--depth>=0),canvas:null,drawImage(...a){fake(...a);dibujos++},measureText:()=>({width:120})},{get:(o,k)=>o[k]??fake})
images=new Proxy({}, {get:()=>g})
effect=tone=announce=strum=()=>{};sound=false;mode=1;decor=()=>g
for(let j of [0,1])for(let d of [-1,1])for(let sentido of [-1,1]){
 let a=fighter(j,0)
 a.x=640;a.d=d;a.move=d*sentido
 let prev
 for(let i=0;i<390;i++){
  const antes=a.x
  a.x+=a.move;a.walk+=sentido;avance23(a,antes)
  const actual=postura23(a)
  let quietos=0
  for(let k=0;k<2;k++){
   const pie=actual.pies[k],q=prev?.pies[k]
   assert(pie.h>=0&&pie.h<=25&&abs(pie.x)<36)
   if(q&&pie.h<1e-6&&q.h<1e-6){
    assert(abs(a.x+d*pie.x-(antes+d*q.x))<.0001)
    quietos++;mediciones++
   }
  }
  if(prev)assert(quietos>=1)
  prev=actual
  const foto=JSON.stringify(a)
  assert(pasos23(a));assert.equal(depth,0);assert.equal(foto,JSON.stringify(a))
  pruebas++
 }
 for(let i=0;i<8;i++)avance23(a,a.x)
 assert.equal(pasos23(a),false)
 a.attack='kick';assert.equal(pasos23(a),false)
 a=fighter(j,0);a.d=d;a.x=640
 a.vy=perfiles[j][4]
 do{
  a.y+=a.vy;a.vy-=.665
  if(a.y<=0)break
  avance23(a,a.x);assert(pasos23(a));assert.equal(depth,0)
  assert(postura23(a).pies.every(p=>p.h>0));alturas++
 }while(true)
 a.y=0;a.vy=0;a.land=perfiles[j][6]
 for(let i=0;i<10;i++){
  avance23(a,a.x)
  assert(postura23(a).pies.every(p=>p.h===0))
  if(a.land)a.land--
 }
 assert(!pasos23(a))
}
p1=0;p2=1;newDuel();intro=0
for(const a of actors){a.move=a.d;a.walk=20}
assert.equal(luces23.length,places.length)
for(let i=0;i<20;i++){
 place=i;gallery11.n=i;gallerySet11(0);gallery11.paused=true;galleryInput11('KeyI')
 assert(!gallery11.paused);assert.equal(gallery11.golpe,0)
 for(let t of [0,4,9,18,33,37,126]){
  gallery11.t=t;gallery11.clean=t%2===0;galleryDraw11();assert.equal(depth,0)
  const foto=JSON.stringify(actors)
  ondas23=[{x:694,peso:1,inicio:tick-t}];escenaTick=t;fight()
  assert.equal(depth,0);assert.equal(foto,JSON.stringify(actors))
 }
}
for(let j of [0,1])for(let k of [1,2]){
 lab.who=j;changeClip(k)
 for(let f=series8[k].frames.length-1;f>=0;f--){
  lab.frame=f;labDraw();assert.equal(depth,0)
 }
}
console.log(mediciones,'apoyos sin deslizamiento,',pruebas,'estados de marcha,',alturas,'de vuelo. Visor inverso, pausa y 20 escenarios OK.')
`)(require('./escenarios.json'),assert,require('./atlas.json'),require('./elenco.json'),require('./muestras.json'),require('./saltos18.json'))
