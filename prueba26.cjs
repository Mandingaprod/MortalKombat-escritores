const fs=require('node:fs'),assert=require('node:assert/strict')
const parts=JSON.parse(fs.readFileSync('preparar.py','utf8').split('parts=')[1].split('\n')[0].replaceAll("'",'"')).filter(k=>k!=='entrada')
const js=parts.map(k=>fs.readFileSync(k+'.js','utf8')).join('\n')
new Function('places','assert','atlas8','atlas9','series8','saltos18',js+`
let depth=0,apoyos=0,clips=0,sonidos=0
const fake=(...args)=>{assert(args.every(k=>typeof k!=='number'||Number.isFinite(k)));return g}
const g=new Proxy({height:1024,width:1536,save:()=>depth++,restore:()=>assert(--depth>=0),canvas:null,measureText:()=>({width:120})},{get:(o,k)=>o[k]??fake})
const createCanvas=()=>g
images=new Proxy({}, {get:()=>g})
decor=()=>g;announce=()=>{};sound=true
const vistos=new Set()
captureSound=(buf,v)=>{assert(Number.isFinite(v));sonidos++;if(!vistos.has(buf)){assert(buf.length>0&&buf.every(Number.isFinite));vistos.add(buf)}}
assert.equal(new Set(sellos26).size,20)
for(let j=0;j<20;j++){
 p1=j;p2=(j+1)%20;mode=1;round=1;place=j;begin(true)
 assert(pistas26[tema26()])
 for(let n=0;n<76;n++){screenTicks++;clockMusic();simulate();if(n%4===0)fight();assert.equal(depth,0)}
 const a=actors[0],k=tall9[j]/250
 for(let sentido of [-1,1]){
  let anterior=null
  for(let i=0;i<297;i++){
   const pos=marcha26(a,i*sentido)
   assert(pos.pies.some(p=>abs(p[1])<1e-7))
   for(let l=0;l<2;l++){
    const p=pos.pies[l],q=anterior?.pies[l]
    if(q&&abs(q[1])+abs(p[1])<1e-8){assert(abs(k*(p[0]-q[0])+sentido)<.001);apoyos++}
   }
   anterior=pos
   if(i%5===0)figura26(a,pos)
   assert.equal(depth,0)
  }
 }
 const base=JSON.stringify(actors)
 for(let t=0;t<124;t+=4){screenTicks=t;celebrar26(a);assert.equal(depth,0)}
 assert.equal(base,JSON.stringify(actors))
 const medir=hp=>{a.hp=hp;let n=0;beat=musicSteps=0;for(let i=0;i<480;i++){let b=beat;clockMusic();if(b!==beat)n++}return n}
 assert(medir(25)>medir(26))
 mode=3;assert(!tension26())
 mode=1;paso26(a);paso26(a,true)
 let n=sonidos;sound=false;paso26(a);clockMusic();assert.equal(sonidos,n)
 sound=true;music=false;clockMusic();assert.equal(sonidos,n);music=true
 for(let [id] of finales9[j]){
  winIndex=0;selectEnd(id);goTo('remate');finalTick=0
  for(let t=0;t<finLength()*2;t++){clockMusic();simulate();if(t%13===0)fight();assert.equal(depth,0)}
  assert.equal(screenName,'resultado');clips++
 }
}
console.log(apoyos,'apoyos, 20 presentaciones y festejos,',clips,'remates,',sonidos,'sonidos finitos, alerta y silencio OK')
`)(require('./escenarios.json'),assert,require('./atlas.json'),require('./elenco.json'),require('./muestras.json'),require('./saltos18.json'))
