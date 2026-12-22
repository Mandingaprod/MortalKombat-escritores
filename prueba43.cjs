// Tras generar dist/index.html con web.py, ejecutar node prueba43.cjs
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
for(const key of ['ficha19','A13','B13','golpe13','paso13','caida13'])assert.equal(plancha32(key),null)
for(const key of ['A13','B13','golpe13','paso13','caida13'])assert(recursosActor20(13).includes(key))
assert(!recursosActor20(13).includes('caras32_0'))
assert(recursosActor20(12).includes('caras32_0'))
assert.equal(plancha32('A16').j,3)
press('KeyP');assert.equal(screenName,'avance')
for(let i=0;i<3;i++){assert.equal(cursor,i);assert(assets[invitados43[i][2]]);draw();press('ArrowDown');assert.equal(lectura43,1);press('ArrowRight')}
press('Escape')
const pads=[0,1].map(index=>({index,axes:[0,0],buttons:Array.from({length:16},()=>({pressed:false}))}))
navigator.getGamepads=()=>pads;poll9();press('KeyC');assert.equal(guia43,1)
for(let i=0;i<2;i++)for(const b of [6,0,1,2,3,4,5,7,10,11,13]){
 pads[i].buttons[b].pressed=true;poll9();draw();assert.equal(guia43,1+i);assert.equal(screenName,'controles');assert(!editor39)
 pads[i].buttons[b].pressed=false;poll9()
}
press('KeyR');assert.equal(editor39.g,4);elegir39(7);asignar39(1,1);cerrar39(true)
assert.equal(accion43(4,1),'Bloqueo alto');assert.equal(accion43(3,6),'Bloqueo alto')
press('Escape');mode=1;p1=1;p2=2;newDuel();intro=0
pads[0].buttons[6].pressed=true;pads[1].buttons[1].pressed=true;poll9();simulate()
assert.deepEqual(actors.map(a=>a.guard),['high','high'])
pads[0].axes[1]=1;pads[1].buttons[13].pressed=true;poll9();simulate()
assert.deepEqual(actors.map(a=>a.guard),['low','low'])
pads[0].axes[1]=0;pads[1].buttons[13].pressed=false;poll9();simulate()
pads[0].buttons[14].pressed=true;poll9();assert(actors[0].ret12)
for(const m of [0,1,2,3]){
 mode=m;pick=0;goTo('seleccion');assert.equal(cursor,1)
 for(const i of [0,6,17]){cursor=i;enter();assert.equal(pick,0);draw()}
}
mode=2;pick=0
for(let j=0;j<20;j++)for(let k=0;k<20;k++){
 if(j===k||jefes43.includes(k))continue
 p1=j;p2=k;startTour();assert.equal(tour.length,10);assert.equal(tour[0],k);assert(ruta43(tour,j));assert.deepEqual(tour.slice(-3),[17,0,6])
}
function asalto(w){intro=0;actors[1-w].hp=1;roundTime=1;simulate();assert.equal(winIndex,w);const n=ending;for(let j=0;j<n;j++)simulate()}
function dos(w){asalto(w);asalto(w);assert.equal(screenName,'resultado')}
function volver(){goTo('inicio');partida20=leer20();cursor=2;enter();assert.equal(screenName,'archivo');draw();enter()}
for(let nivel=0;nivel<3;nivel++){
 difficulty=nivel;mode=2;p1=2;p2=11;startTour()
 for(let j=0;j<10;j++){
  assert.equal(leg,j);assert(enMapa27());draw();volver();assert.equal(leg,j);assert.equal(p2,tour[j])
  if(j===2||j===4){assert(oferta27);jugar27(true);dos(0);assert(!champion());enter();assert.equal(leg,j)}
  jugar27(false);if(j===7){dos(1);if(!nivel)assert(!libre43(17));enter();assert.equal(leg,j);jugar27(false)}
  asalto(0);volver();assert.deepEqual(score,[1,0])
  if(!nivel&&j>=7)assert(!libre43(p2))
  asalto(0);assert.equal(champion(),j===9)
  if(j>=7)assert(libre43(p2))
  if(j<9)enter()
 }
 assert(!leer20());assert.equal(records27[nivel].coronas,1);assert.equal(records27[nivel].ganados,10)
}
assert(valida20({version:1,p1:0,place:0,leg:4,tour:[17,2,3,4,6],difficulty:1,score:[1,0]}))
assert(!ruta43([1,2,3,4,5,7,8,0,17,6],9))
`)
run(`
for(mode of [0,1,2,3])for(let i of [17,0,6]){
 pick=0;assert(!bossLock(i));pick=1;assert.equal(bossLock(i),mode===2)
}
`)
console.log('OK · 323 rutas, tres niveles, reanudación, premios, mandos, avances y guardados anteriores')

run(`
let starts=0,stops=0,vol=0
ac={currentTime:0,createBufferSource(){return {start(){starts++},stop(){stops++},connect(){}}},createGain(){return {gain:{setTargetAtTime(v){vol=v}},connect(){}}}}
pista45={duration:51.226}
screenName='inicio';music=sound=focus9=true
cambiar45();clockMusic();clockMusic();assert.equal(starts,1)
screenName='duelo';intro=0;clockMusic();let full=vol;hablando30={};clockMusic();assert(vol<full)
ac.currentTime=4;screenName='pausa';clockMusic();assert.equal(stops,1);assert.equal(offset45,4)
screenName='duelo';clockMusic();assert.equal(starts,2)
toggleMusic();assert.equal(stops,2);toggleMusic();clockMusic();assert.equal(starts,3)
cambiar45();assert.equal(stops,3);assert.equal(rock45,false)
`)
