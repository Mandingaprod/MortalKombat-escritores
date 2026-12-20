// Motor a 60 Hz sin navegador. Al "recargar", se reconstruye la ficha a partir del almacenamiento.
const fs=require('node:fs'),assert=require('node:assert/strict')
const parts=JSON.parse(fs.readFileSync('preparar.py','utf8').split('parts=')[1].split('\n')[0].replaceAll("'",'"')).filter(k=>k!=='entrada')
let js=parts.map(k=>fs.readFileSync(k+'.js','utf8')).join('\n')
const datos=new Map()
let storage={getItem:k=>datos.get(k),setItem:(k,v)=>datos.set(k,v),removeItem:k=>datos.delete(k)}
new Function('places','assert','localStorage',js+`
decor=()=>1;effect=tone=announce=strum=()=>{};sound=false
const sim=n=>{for(let j=0;j<n;j++)simulate()}
function salir(){goTo('inicio');partida20=leer20();cursor=2;enter();enter()}
function asalto(j){
 intro=0;actors[1-j].hp=2;roundTime=1;simulate()
 assert.equal(winIndex,j);sim(ending)
}
function dos(j){asalto(j);asalto(j);assert.equal(screenName,'resultado')}
for(const nivel of [0,1,2]){
 mode=2;p1=2;p2=11;difficulty=nivel;startTour()
 const ruta=tour.slice()
 assert(enMapa27());sim(250);assert.equal(tick,0);assert.equal(padCode9(0,0),'Enter')
 press('Enter');sim(151);assert(!intro)
 asalto(0);asalto(1);asalto(0);enter();assert.equal(leg,1);assert(!oferta27)
 jugar27(false);dos(0);enter();assert.equal(oferta27,7)
 salir();assert.equal(oferta27,7);assert.deepEqual(tour,ruta)
 press(padCode9(0,0));assert.equal(p2,7);assert.equal(secreto27,7);assert(variante27(actors[1]))
 asalto(0);salir();assert.deepEqual(score,[1,0]);assert.equal(p2,7);assert(!enMapa27())
 asalto(0);assert(!champion());assert(disponible27(7));enter()
 assert.equal(leg,2);assert.equal(p2,ruta[2]);assert.equal(secreto27,0)
 jugar27(false);dos(1);enter();assert.equal(leg,2);assert.equal(run27.derrotas,1)
 jugar27(false);dos(0);enter();jugar27(false);dos(0);enter()
 assert.equal(oferta27,10);assert.equal(p2,6)
 if(!nivel){press('ArrowRight');press('Enter');assert(!secreto27);assert(!leer20().oferta27)}
 else{press('Enter');assert.equal(p2,10);dos(nivel===1?1:0);assert(!champion());enter();assert.equal(leg,4);assert.equal(p2,6);jugar27(false)}
 assert.equal(intro,280);sim(280);assert.equal(tick,0);dos(0);assert(champion());assert(!leer20())
 const h=historial27()[nivel]
 assert.deepEqual([h.coronas,h.ganados,h.perdidos,h.autor,h[7],h[10]],[1,5,1,2,1,+(nivel===2)])
 assert.equal(h.puntos,6800+(nivel===2?500:0))
}
goTo('inicio');press(padCode9(5,0));assert.equal(screenName,'records');press('Escape')
for(const i of [7,10]){
 goTo('inicio');cursor=2;enter();if(screenName==='archivo'){cursor=1;enter()}cursor=i;press(padCode9(2,0));enter();salir()
 assert.equal(p1,i);assert(variante27(actors[0]));const [a,b]=actors
 a.cd=200;connect(a,b,'power',1,279,17,false,'morel')
 if(i===7)assert.equal(b.bind,96);else assert.equal(a.cd,155)
}
for(difficulty=0;difficulty<3;difficulty++)for(const lado of [-1,1])for(const caso of ['golpe','guardia','salto','corte','doble']){
 mode=2;p1=2;p2=6;leg=4;tour=[0,1,3,4,6];arranque27();newDuel();jugar27(false);intro=0
 const [b,a]=actors;b.x=640;a.x=640-305*lado;a.d=lado;a.hp=35;a.friendCD=600
 splitBoss(a);const m=a.split
 Object.assign(m,{clock:66,x:b.x+208*lado});ai={next:100};simulate()
 assert(m.pinza);const n=m.pinza.duracion
 if(caso==='guardia')held.add('KeyR')
 if(caso==='salto')queueInput(b,'jump')
 if(caso==='corte')connect(b,a,'jab',-lado,310)
 if(caso==='doble')queueInput(b,'jab')
 sim(n)
 if(caso==='corte'||caso==='doble')assert(!m.pinza)
 assert.equal(b.hp,caso==='golpe'?81:100,caso)
}
console.log('Tres rutas, reanudación de secretos, premios, derrotas, récords y 30 pruebas de pinza OK')
`)(require('./escenarios.json'),assert,storage)
