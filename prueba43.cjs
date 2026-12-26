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
for(let j=0;j<roster.length;j++)for(let k=0;k<roster.length;k++){
 if(j===k||jefes43.includes(k))continue
 p1=j;p2=k;startTour();assert.equal(tour.length,10);assert.equal(tour[0],k);assert(ruta43(tour,j));assert.deepEqual(tour.slice(-3),[17,0,6])
}
function asalto(w){intro=0;actors[1-w].hp=1;roundTime=1;simulate();assert.equal(winIndex,w);const n=ending;for(let j=0;j<n;j++)simulate()}
function dos(w){asalto(w);asalto(w);assert.equal(screenName,'resultado')}
function volver(){goTo('inicio');partida20=leer20();cursor=2;enter();assert.equal(screenName,'archivo');draw();enter()}
for(let nivel=0;nivel<3;nivel++){
 difficulty=nivel;mode=2;p1=20+nivel;p2=11;startTour()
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
for(let i of [20,21,22]){
 assert(ganados29.has(i))
 assert.equal(records27[i-20].autor,i)
}
for(mode of [0,1,2,3])for(let i of [17,0,6]){
 pick=0;assert(!bossLock(i));pick=1;assert.equal(bossLock(i),mode===2)
}
`)
console.log('OK · 440 rutas, tres niveles, reanudación, premios, mandos, avances y guardados anteriores')

run(`
let starts=0,stops=0,vol=0
ac={currentTime:0,createBufferSource(){return {start(){starts++},stop(){stops++},connect(){}}},createGain(){return {gain:{setTargetAtTime(v){vol=v}},connect(){}}}}
cache46[1]={duration:89.48};cache46[2]={duration:51.226}
screenName='inicio';music=sound=focus9=true
cambiar45();clockMusic();clockMusic();assert.equal(starts,1);assert.equal(fuente45.loopEnd,89.48)
screenName='duelo';intro=0;clockMusic();let full=vol;hablando30={};clockMusic();assert(vol<full)
ac.currentTime=4;screenName='pausa';clockMusic();assert.equal(stops,1);assert.equal(offset45,4)
screenName='duelo';clockMusic();assert.equal(starts,2)
toggleMusic();assert.equal(stops,2);toggleMusic();clockMusic();assert.equal(starts,3)
cambiar45();assert.equal(stops,3);assert.equal(tema46,2)
clockMusic();assert.equal(fuente45.loopEnd-fuente45.loopStart,51.2)
cambiar45();assert.equal(tema46,0);assert.equal(stops,4)
cambiar45();assert.equal(tema46,1);assert.equal(offset45,4)
`)

run(`
ready=true;decor=()=>1;effect=tone=announce=strum=sonidoEscena11=()=>{}
const dibujado=[]
g=new Proxy({measureText:()=>({width:80}),width:1024,height:1536,fillText:(s)=>dibujado.push(s)},{get:(o,k)=>o[k]??((...args)=>{assert(!args.some(a=>typeof a==='number'&&!Number.isFinite(a)),String(k));return g})})
images=new Proxy({},{get:()=>g});home=g
mode=1;p1=2;p2=16;newDuel()
let turnos=[],resta=0
decir30=(i,txt)=>{assert(!hablando30);turnos.push(i);hablando30={};resta=129}
sound=activarVoces30=true
for(let k=0;intro&&k<510;k++){if(resta&&!--resta)hablando30=null;simulate()}
assert.equal(intro,0);assert.deepEqual(turnos,[2,16])
assert.equal(tick,0);assert(!hablando30)
winIndex=0;score=[2,0];screenTicks=120;goTo('resultado');resultado42(actors[0])
for(const s of ['TIERRA','CIELO',...'123456789','10'])assert.equal(dibujado.filter(v=>v===s).length,1)
for(let j=0;j<roster.length;j++)for(let lado=0;lado<2;lado++){
 const a=fighter(j,lado)
 assert(recarga28(a)>=360)
 for(let age=1;age<=36;age++)assert(ataque24({...a,age,attack:'upper'}))
}
const [a,b]=actors
a.cd=1;b.bind=30;update(a,b);assert.equal(a.cd,45)
queueInput(a,'power');assert.equal(a.queue.length,0)
b.bind=0;for(let t=0;t<45;t++)update(a,b);assert.equal(a.cd,0)
mode=3;assert.equal(recarga28(a),75)
a.combo=2;b.stun=13;a.serie25=estilos25[a.who].serie;a.attack='kick'
assert(firma25(a,b,'kick'));assert(!firma25(a,b,'power'))
golpeFinal25(a,b,1,'kick',332,445)
for(tick=0;tick<=27;tick++)firmaVisual46(a)
`)

// Todas las secuencias contra un rival a la distancia de Práctica, desde ambos lados.
run(`
ready=true;mode=1;sound=false;decor=()=>1;effect=tone=announce=strum=()=>{}
let depth=0,operaciones=0
const stub=(...args)=>{operaciones++;assert(!args.some(n=>typeof n==='number'&&!Number.isFinite(n)));return g}
g=new Proxy({width:1024,height:1536,measureText:()=>({width:80}),save(){depth++},restore(){assert(depth>0);depth--}},{get:(o,k)=>o[k]??stub})
images=new Proxy({},{get:()=>g});home=g
document.createElement=()=>({getContext:()=>g})
assert.equal(new Set(obras47.map(o=>o[0])).size,roster.length)
const danios=[34,31,32,32,34,33,34,32,32,32,32,33,33,33,33,32,34,33,32,33,33,34,32]
for(let n=0;n<roster.length;n++)for(let lado=0;lado<2;lado++){
 p1=lado?2:n;p2=lado?n:2;newDuel();intro=0
 const a=actors[lado],b=actors[1-lado]
 a.x=lado?731:549;b.x=1280-a.x
 for(const c of estilos25[n].serie)register9(lado,'----PKE-L'.indexOf(c))
 for(let i=0;i<78&&!a.trazo46;i++)simulate()
 assert(a.trazo46);assert.equal(a.combo,3);assert.equal(a.total,danios[n]);assert.equal(a.note,estilos25[n].nombre.toUpperCase())
 const hp=b.hp
 for(let i=0;i<70;i++){
  const antes=JSON.stringify([a,b])
  receptor47(b)
  operaciones=0
  firmaVisual46(a)
  assert.equal(operaciones>0,edad47(a)<48)
  assert.equal(depth,0)
  assert.equal(JSON.stringify([a,b]),antes)
  simulate()
 }
 assert.equal(b.hp,hp)
}
mode=3;p1=2;p2=1;begin(true)
const [a,b]=actors
a.attack='kick';a.combo=2;a.serie25='EPK';b.stun=7;b.guard='high'
connect(a,b,'kick',1,322);assert(!a.trazo46)
a.combo=2;b.stun=0;b.guard='';connect(a,b,'kick',1,322);assert(!a.trazo46)
goTo('inicio');press('KeyZ');assert.equal(screenName,'tecnicas')
press(padCode9(3,0));assert(book9.visor)
for(let i=0;i<roster.length;i++){
 assert.equal(book9.actor,i)
 for(let t of [0,10,29,90]){screenTicks=t;draw();assert.equal(depth,0)}
 screenTicks=0;press('ArrowRight')
}
press('Escape');assert(!book9.visor);press('Escape');assert.equal(screenName,'inicio')
let muestras=0
captureSound=(pcm,vol,pan,delay)=>{
 assert(pcm.length<=hz*.55);assert(pcm.every(x=>Number.isFinite(x)&&abs(x)<.81));assert(pcm.some(x=>abs(x)>.01))
 assert(vol>0&&vol<1&&abs(pan)<1&&delay<.1);muestras++
}
sound=true;for(let i=0;i<roster.length;i++)sonido47(i,55*i)
sound=false;sonido47(2);assert.equal(muestras,roster.length)
`)
console.log('OK · 46 combos de autor, daño, bloqueo, duración, audio y visor')

