// Motor a 60 Hz sin navegador. Al "recargar", se reconstruye la ficha a partir del almacenamiento.
const fs=require('node:fs'),assert=require('node:assert/strict')
const parts=JSON.parse(fs.readFileSync('preparar.py','utf8').split('parts=')[1].split('\n')[0].replaceAll("'",'"')).filter(k=>k!=='entrada')
let js=parts.map(k=>fs.readFileSync(k+'.js','utf8')).join('\n')
const datos=new Map()
let storage={getItem:k=>datos.get(k),setItem:(k,v)=>datos.set(k,v),removeItem:k=>datos.delete(k)}
new Function('places','assert','localStorage',js+`
decor=()=>1;effect=tone=announce=strum=()=>{};sound=false
function sim(n){for(let j=0;j<n;j++)simulate()}
function k(j,hold=false){press9('qa'+j,keys[0][j]);if(!hold)up(j)}
function up(j){releaseKey9('qa'+j)}
function setup(i,d=180,direction=1){
 p1=i;p2=(i+1)%20;newDuel();intro=0;actors.forEach((a,j)=>{a.d=direction*(j?-1:1);a.x=640-a.d*d/2})
}
mode=1
let series20=0
for(let j of [3,5,7,9,11,13])for(let i=0;i<20;i++)for(let d of [-1,1]){
 setup(i,180,d);k(4);sim(j);k(5);sim(j);k(6);sim(48);assert.equal(actors[0].path12,'PKC');assert(actors[1].down)
 setup(i,180,d);k(3,true);k(6);sim(j);up(3);k(6);sim(j);k(3,true);k(5);up(3);sim(48);assert.equal(actors[0].path12,'BCS');assert(actors[1].down)
 setup(i,180,d);k(4);sim(j);k(4);sim(j);k(5);sim(48);assert.equal(actors[0].path12,'PCK');assert(actors[1].down)
 series20+=3
}
setup(0);k(4);sim(3);k(5);sim(3);k(6);k(7,true);sim(40);assert.equal(actors[0].guard,'high');assert.equal(actors[0].turn,1);up(7)
setup(0,390);k(4);sim(3);k(5);sim(3);k(6);sim(64);assert.equal(actors[1].hp,100);assert.equal(actors[0].turn,1)
setup(0);press9('guarda',keys[1][7]);k(4);sim(3);k(5);sim(3);k(6);sim(62);assert.equal(actors[1].hp,100);assert(actors[0].turn<3);releaseKey9('guarda')
console.log(series20,'series, guardia, fallo y bloqueo OK')
function recargar(){
 const v=leer20()
 assert(v);goTo('inicio');mode=0;score=[0,0];tour=[];leg=0;difficulty=0;place=-1;p1=0;p2=1
 partida20=v;cursor=2;enter();assert.equal(screenName,'archivo');enter()
 assert.equal(screenName,'duelo');assert.equal(place,v.place);assert.equal(difficulty,2)
 assert.deepEqual(score,v.score);assert.deepEqual(tour,v.tour);assert.equal(p2,v.tour[v.leg]);assert.equal(p1,3)
 assert.equal(round,1+score[0]+score[1]);assert.equal(actors[0].hp,100)
}
function ganar(i){
 intro=0;actors[1-i].hp=1;roundTime=1;simulate()
}
mode=2;difficulty=2;p1=3;p2=8;startTour()
const ruta=tour.slice()
assert.equal(ruta.length,5);assert.equal(ruta[4],6);assert.equal(leg,0)
recargar();ganar(1);recargar();assert.deepEqual(score,[0,1]);ganar(1);recargar()
assert.deepEqual(score,[0,0]);assert.equal(leg,0)
for(let i=0;i<5;i++){
 assert.equal(leg,i);assert.deepEqual(tour,ruta)
 ganar(0);recargar();assert.deepEqual(score,[1,0]);ganar(1);recargar();assert.deepEqual(score,[1,1])
 ganar(0)
 if(i<4){recargar();assert.equal(leg,i+1);assert.deepEqual(score,[0,0])}
}
assert(openBoss&&permanent);assert.equal(leer20(),null)
assert.equal(localStorage.getItem(bossSave),'1')
localStorage.setItem(ranura20,'{');assert.equal(leer20(),null)
localStorage.setItem(ranura20,JSON.stringify({...partida20,leg:35}));assert.equal(leer20(),null)
localStorage.setItem=()=>{throw Error('Almacenamiento bloqueado')}
mode=2;p1=3;p2=8;startTour();assert(!local20&&partida20);const copia=partida20
goTo('inicio');cursor=2;enter();cursor=1;enter();assert.equal(screenName,'seleccion');assert.equal(partida20,copia)
mode=3;newDuel();assert.equal(partida20,copia)
console.log('Arcade, desempates, revancha, cinco rivales, desbloqueo, guardado dañado y almacenamiento bloqueado OK')
`)(require('./escenarios.json'),assert,storage)
