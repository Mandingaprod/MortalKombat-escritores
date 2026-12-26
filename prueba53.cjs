// Tras generar dist/index.html con web.py, ejecutar node prueba53.cjs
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
function asalto(w){intro=0;actors[1-w].hp=1;roundTime=1;simulate();assert.equal(winIndex,w);const n=ending;for(let j=0;j<n;j++)simulate()}
function dos(w){asalto(w);asalto(w);assert.equal(screenName,'resultado')}
ground=g
const pads=[0,1].map(index=>({index,axes:[0,0],buttons:Array.from({length:17},()=>({pressed:false}))}))
navigator.getGamepads=()=>pads;poll9()
function boton(lado,b){
 const v=pads[lado].buttons[b]
 v.pressed=true;poll9();v.pressed=false;poll9()
}
boton(0,12);boton(0,0);assert.equal(screenName,'amigos')
boton(1,0);assert.equal(screenName,'inscritos')
boton(0,15);assert.equal(grupo53.n,8);boton(1,14);assert.equal(grupo53.n,4)
boton(1,13);boton(1,0);assert.equal(screenName,'llaves')
boton(1,0);assert.equal(screenName,'seleccion');boton(0,0);boton(1,0)
assert.equal(screenName,'duelo');press('Escape');cursor=2;press('Enter')
assert.equal(screenName,'llaves');assert.equal(mesa53.jugados,0)
function pelear(w){
 assert.equal(screenName,'llaves');draw();press('Enter')
 for(let i=0;i<2;i++){
  cursor=roster.length;draw();press('Enter');assert(!bossLock(i?p2:p1))
 }
 assert.equal(mode,1);assert.equal(screenName,'duelo')
 dos(w);draw();const m=mesa53,j=m.jugados
 anotar53();assert.equal(m.jugados,j)
 assert.deepEqual(leer53(m.tipo),m)
 press('Enter');draw();assert.equal(screenName,'llaves')
}
for(const n of [4,8,16]){
 armar53(0);grupo53.n=n;grupo53.nombres.fill('Renzi')
 nuevo53();assert.equal(screenName,'confirmar');press('Enter');assert.equal(screenName,'inscritos')
 nuevo53();press('ArrowDown');press('Enter')
 const m=mesa53
 assert.equal(new Set(m.nombres).size,n)
 let ronda=m.llaves.slice(0,n)
 while(ronda.length>1){
  const siguiente=[]
  for(let i=0;i<ronda.length;i+=2){
   assert.equal(m.ronda,ronda.length);assert.deepEqual(m.orden,ronda.slice(i,i+2))
   const w=m.jugados%2
   siguiente.push(ronda[i+w]);pelear(w)
  }
  ronda=siguiente
 }
 assert.equal(m.jugados,n-1);assert.equal(m.ronda,1);assert.deepEqual(m.orden,ronda)
}
const copa=leer53(0)
for(const n of [2,3,4,16]){
 armar53(1);grupo53.n=n;sortear53()
 const m=mesa53
 for(const w of [1,1,1,0,1,0,0,1]){
  const antes=m.orden.slice(),ganador=antes[w]
  pelear(w)
  assert.equal(m.orden[w],ganador)
  assert.equal(m.orden[1-w],n===2?antes[1-w]:antes[2])
  if(n>2)assert.equal(m.orden.at(-1),antes[1-w])
 }
 assert.equal(m.mejor,3);assert.equal(m.record,1);assert.equal(m.racha,1)
 assert.deepEqual(leer53(0),copa)
}
goTo('inicio');assert(!mesa53);mode=2;pick=1;p1=5
for(let i=0;i<200;i++){const id=sorteo53();assert(![0,6,17,p1].includes(id))}
mode=1;dueto48=null
assert.equal(rivalidades53.length,12)
for(const [a,b,t,x,y,f,h] of rivalidades53){
 assert(!cruces48[a+'/'+b]&&!cruces48[b+'/'+a],t)
 assert(!cruces29.some(([i,j])=>i===a&&j===b||i===b&&j===a),t)
 for(const lado of [0,1]){
  p1=lado?b:a;p2=lado?a:b
  assert.equal(primero53(),lado);assert.equal(replica29(p1,p2),lado?y:x)
  assert.equal(desafio53(p1,p2),lado?h:f)
 }
}
console.log('Torneos de 4, 8 y 16 · 57 duelos · 2 mandos · 12 rivalidades en ambos sentidos · azar OK')
`)
run(`
assert.equal(guardado53[0].ronda,1);assert.equal(guardado53[1].jugados,8)
amigos53();cursor=2;press('Enter');assert.equal(mesa53.tipo,1)
mesa53.orden[0]=mesa53.orden[1];escribir53();assert.equal(leer53(1),null)
localStorage.setItem(clave53(0),'{}');assert.equal(leer53(0),null)
`)
