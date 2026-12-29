// Ejecutar sobre la distribución compilada con python web.py
const fs=require('node:fs'),assert=require('node:assert/strict')
const js=fs.readFileSync('dist/index.html','utf8').split('<script>')[1].split('async function init()')[0]
const mem={getItem:()=>null,setItem(){},removeItem(){}}
let depth=0
const ctx=new Proxy({width:1024,height:1536,canvas:{width:1280,height:720},
 save(){depth++},restore(){assert(--depth>=0)},measureText:()=>({width:100}),
 getImageData:()=>({data:[]})},{get:(o,k)=>o[k]??((...args)=>{
 assert(!args.some(v=>typeof v==='number'&&!Number.isFinite(v)),String(k))
 return ctx
})})
const doc={getElementById:()=>({getContext:()=>ctx}),createElement:()=>({getContext:()=>ctx})}
new Function('document','window','navigator','localStorage','assert',js+`
 sound=false;ready=true;effect=tone=announce=strum=()=>{};mode=1;lesson=-1
 images=new Proxy({},{get:()=>g});home=g;ground=g;place=12;score=[0,0]
 const rotulos=[]
 // Observar la composición sin modificar el motor.
 g.fillText=(t,x,y,size)=>{assert(t!=null);assert(!String(t).includes('undefined'));rotulos.push(t)}
 let cantidad=0
 for(p1=0;p1<roster.length;p1++)for(p2=0;p2<roster.length;p2++){
  round=1;place=cantidad%20;begin(true);intro=120;dueto48=null;pasar28=false
  const antes=JSON.stringify([actors,score,roundTime,escenaTick])
  rotulos.length=0;draw()
  for(const i of [p1,p2])assert(rotulos.includes(roster[i][1].toUpperCase()))
  const afiche=afiche59.papel
  intro=88;rotulos.length=0;draw()
  assert.equal(afiche59.papel,afiche)
  for(const a of actors)assert(rotulos.includes(replica29(a.who,actors[1-a.side].who,a.side)))
  for(const hp of [0,25,26,100]){
   const barra=salud59({...actors[0],hp,trail:88,trailWaitOld:true,cd:recarga28(actors[0])})
   assert.equal(barra.vida,hp/100);assert.equal(barra.critica,hp<=25)
   assert.equal(barra.carga,0);assert(barra.rastro>=barra.vida)
  }
  assert.equal(JSON.stringify([actors,score,roundTime,escenaTick]),antes)
  cantidad++
 }
 for(const [par,claves] of Object.entries(cruces48)){
  for(const rev of [false,true]){
   const ids=par.split('/').map(Number)
   p1=ids[+rev];p2=ids[1-rev];begin(true)
   dueto48={primero:+rev,claves:rev?[claves[1],claves[0]]:claves}
   intro=135;rotulos.length=0;draw()
   assert(rotulos.includes(fraseArchivo48(0))&&rotulos.includes(fraseArchivo48(1)))
  }
 }
 for(const r of [2,3]){
  round=r;begin(true);score=[1,r===3?1:0];intro=67
  rotulos.length=0;draw();assert(rotulos.includes(score.join('    –    ')))
 }
 mode=3;begin(true);assert.equal(intro,0)
 assert.equal(salud59({...actors[1],hp:1}).critica,false)
 rotulos.length=0;hud();assert(rotulos.includes('LIBRE'))
 console.log('OK ·',cantidad,'cruces,',Object.keys(cruces48).length,'diálogos de archivo en ambos sentidos, recarga, vida, desempate y práctica')
`)(doc,{}, {},mem,assert)
assert.equal(depth,0)
