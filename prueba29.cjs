// Motor a 60 Hz sin navegador. Al "recargar", se reconstruye la ficha a partir del almacenamiento.
const fs=require('node:fs'),assert=require('node:assert/strict')
const parts=JSON.parse(fs.readFileSync('preparar.py','utf8').split('parts=')[1].split('\n')[0].replaceAll("'",'"')).filter(k=>k!=='entrada')
let js=parts.map(k=>fs.readFileSync(k+'.js','utf8')).join('\n')
const datos=new Map()
let storage={getItem:k=>datos.get(k),setItem:(k,v)=>datos.set(k,v),removeItem:k=>datos.delete(k)}
function probar(codigo,base=storage){
 return new Function('places','assert','localStorage','atob','voz9',js+`
decor=()=>1;effect=tone=strum=()=>{};sound=false
function sim(n){while(n-->0)simulate()}
function asalto(j){
 intro=0;actors[1-j].hp=1;roundTime=1;simulate();sim(ending)
}
function final(i){
 mode=2;p1=i;p2=i?0:1;startTour()
 for(let k=0;k<5;k++){
  assert.equal(leg,k);assert.equal(p2===6,k===4)
  jugar27(false);asalto(0)
  assert(!champion());assert(!leyendo29());assert(!ganados29.has(i))
  asalto(0);if(k<4)enter()
 }
 assert(champion()&&openBoss&&leyendo29()&&ganados29.has(i))
 press('Enter');assert(!leyendo29());assert.equal(screenName,'resultado')
}
`+codigo)(require('./escenarios.json'),assert,base,atob,require('./voz.json'))
}
probar(`
assert(!openBoss)
assert.equal(new Set(historias29.flatMap(r=>r.slice(2))).size,60)
assert.equal(new Set(historias29.map(r=>r[1])).size,20)
for(const [a,b,x,y] of cruces29){assert.equal(replica29(a,b,0),x);assert.equal(replica29(b,a,1),y)}
for(mode=0;mode<4;mode++){
 goTo('seleccion');pick=0;cursor=6;press('Enter')
 assert.equal(pick,0);assert.equal(screenName,'seleccion')
 cursor=5;enter();assert.notEqual(cursor,6);cursor=6;press(padCode9(0,0))
 assert.equal(pick,1);assert.equal(screenName,'seleccion');assert(bossLock(6))
}
mode=2;p1=1;p2=0;startTour();leg=4;p2=6;newDuel();jugar27(false)
asalto(1);asalto(1);assert(!openBoss&&!ganados29.size&&!leyendo29())
goTo('inicio');press(padCode9(10,0));assert(leyendo29());assert.equal(ganados29.size,0)
press('ArrowLeft');assert.equal(cursor,19);press('Enter');assert(frases29);press('Escape')
final(5);assert(permanent);assert.deepEqual([...ganados29],[5])
`)
probar(`
assert(openBoss);assert.deepEqual([...ganados29],[5])
for(mode=0;mode<4;mode++){
 goTo('seleccion');pick=0;cursor=6;enter()
 assert.equal(p1,6);assert.equal(pick,1);assert.equal(bossLock(6),mode===2)
}
for(let i=0;i<20;i++)if(i!==5)final(i)
assert.equal(ganados29.size,20)
goTo('inicio');press('KeyH');assert(leyendo29())
for(let i=0;i<20;i++){assert(ganados29.has(cursor));press(padCode9(15,0))}
let clips=0;sound=true
captureSound=(s,v)=>{assert(s.length>100&&s.every(x=>Number.isFinite(x)&&abs(x)<=1));clips++}
winIndex=0
for(let i=0;i<20;i++){actors[0].who=i;announce('Gana '+shortName(i))}
for(const s of ['Cruz','¡A pelear!','¡Remate!','Empate'])announce(s)
assert.equal(clips,24)
`)
probar('assert.equal(ganados29.size,20)')
datos.clear()
datos.set('letramuerta.arcade.borges.v1','1')
datos.set('letramuerta.arcade.palmares.v1',JSON.stringify([{autor:10,coronas:1,puntos:6000},{autor:7,coronas:0}]))
probar('assert(openBoss);assert.deepEqual([...ganados29],[10])')
const fallo=()=>{throw Error('Sin almacenamiento')}
probar('assert(!openBoss);final(0);assert(!local29&&!permanent)',{getItem:fallo,setItem:fallo,removeItem:fallo})
console.log('4 modos, derrota, 20 recorridos, recarga, récord previo, 60 frases, diálogos, 24 pistas y guardado bloqueado OK')
