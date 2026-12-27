// Tras generar dist/index.html con web.py, ejecutar node prueba57.cjs
const fs=require('node:fs'),assert=require('node:assert/strict')
const html=fs.readFileSync('dist/index.html','utf8')
const js=html.split('<script>')[1].split('async function init()')[0]
const store=new Map(),mem={getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)}
const doc={getElementById:()=>({getContext:()=>({})}),createElement:()=>({getContext:()=>({})})}
const run=code=>new Function('assert','document','window','navigator','localStorage',js+'\n'+code)(assert,doc,{}, {},mem)
run(`
sound=false;ready=true;decor=()=>1;effect=tone=announce=strum=()=>{}
g=new Proxy({measureText:()=>({width:80}),width:1024,height:1536},{get:(o,k)=>o[k]??((...args)=>{assert(!args.some(a=>typeof a==='number'&&!Number.isFinite(a)),String(k));return g})})
images=new Proxy({},{get:()=>g});home=g
ground=g
const pasos=n=>{for(let i=0;i<n;i++)simulate()}
document.createElement=()=>({getContext:()=>g});g.getImageData=()=>({data:[]})
const poner=(n,j=2,k=5,m=1)=>{
 mode=m;lesson=-1;place=n;p1=j;p2=k;round=1;score=[0,0];begin(true);intro=0
 return actors
}
const ejecutar=()=>{for(const k of claveRemate57)stepInput9(codes9()[k])}
assert.equal(inicio57,30)
assert.equal(ambientales57.length,20)
const dibujos=()=>{for(let t=0;t<finLength();t+=13){finalTick=2*t;draw()}}
for(let n=0;n<20;n++){
 const [destino]=pasajes57[n]
 assert.equal(pasajes57[destino][0],n)
 assert.notEqual(destino,n)
 for(const k of recursosFondo20(destino))assert(recursosDuelo20(2,5,n).includes(k))
 for(const d of [-1,1]){
  const [a,b]=poner(n,n,(n+5)%23)
  a.x=640+202*d;b.x=640+380*d;a.d=d;b.d=-d
  a.hp=65;b.hp=74;a.cd=90
  connect(a,b,'upper',d,323)
  const estado=[a.hp,b.hp,a.cd,roundTime]
  assert(cruce57);assert.equal(roturas54[+(d>0)],0)
  pasos(21);const tiempo=cruce57.t;draw()
  press('Escape');pasos(42);assert.equal(cruce57.t,tiempo)
  press('Escape');pasos(72-tiempo)
  assert.equal(place,destino);assert.equal(cruce57,null);assert(usado57)
  assert.deepEqual(estado,[a.hp,b.hp,a.cd,roundTime]);assert.equal(a.x,640-d*246)
  assert(!missiles.length&&!extras.length);assert.deepEqual(roturas54,[null,null])
  b.x=640+390*d;connect(a,b,'upper',d,323);assert(!cruce57)
  assert.equal(roturas54[+(d>0)],tick);draw()
  begin(true);assert(!usado57&&!cruce57)
 }
 for(let j=0;j<23;j++)for(let lado=0;lado<2;lado++){
  poner(n,lado?2:j,lado?j:5,1)
  winIndex=lado;startFinish9()
  assert(!finales9[j].some(([,seq])=>seq===claveRemate57))
  assert.equal(finish9.list.length,finales9[j].length+1)
  if(j===6)draw()
  ejecutar()
  assert.equal(screenName,'remate');assert.equal(finType,inicio57+n)
  if(j===(n+lado)%23)dibujos()
 }
}
for(let i=0;i<23;i++){
 poner(13,i,2,3);press('Digit7')
 held.add('KeyS');press('KeyS');press('KeyF');held.clear();pasos(24)
 assert(cruce57,shortName(i));pasos(90);assert.equal(place,17)
 press('Digit5');ejecutar();press('Enter');assert.equal(screenName,'duelo')
}
assert(!tiene56('m12'))
for(const x of [630,1008]){
 const [a,b]=poner(6)
 a.x=x-171;b.x=x;b.guard='high'
 connect(a,b,'upper',1,328);assert(!cruce57);assert.deepEqual(roturas54,[null,null])
 b.guard='';b.hp=1;connect(a,b,'upper',1,328);assert(!cruce57)
}
let [a,b]=poner(5)
a.x=430;b.x=612;connect(a,b,'upper',1,328);assert(!cruce57)
;[a,b]=poner(14)
a.x=850;b.x=1021;a.combo=2;a.attack='jab';a.serie25='PPP';b.stun=8
connect(a,b,'jab',1,333);assert(cruce57)
goTo('inicio');assert(!cruce57)
;[a,b]=poner(13,4,2)
winIndex=0;score=[2,0];startFinish9();ejecutar();pasos(finLength()*2)
assert.equal(screenName,'resultado');assert(tiene56('m12'));assert(tiene56('f43'))
heredar56();assert(!tiene56('f4'));assert.equal(datos54[1][4][2],1)
goTo('inicio');press('KeyG');gallerySet11(13-gallery11.n);press('KeyR')
assert.equal(screenName,'proyeccion');draw();assert.equal(finType,43);press('Escape')
assert.equal(screenName,'galeria');assert.equal(gallery11.n,13)
assert.equal(datos54[1][4][2],1)
goTo('inicio');mode=2;p1=1;p2=2;startTour();mapa27=false;intro=0
const origen=place
actors[0].x=855;actors[1].x=1034
connect(...actors,'upper',1,323);pasos(90)
assert.equal(place,pasajes57[origen][0]);assert.equal(partida20.place,place);assert.deepEqual(partida20.score,[0,0]);assert.equal(leg,0)
`)
run(`assert(tiene56('f43'));assert(!tiene56('f4'));assert.equal(datos54[1][4][2],1)`)
console.log('OK · 20 escenarios, 40 cruces, 920 combinaciones de remate, controles, pausa, galería, Arcade y guardado')
