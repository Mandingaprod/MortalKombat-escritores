// Tras generar dist/index.html con web.py, ejecutar node prueba54.cjs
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
const pulsar=s=>{for(const k of s)register9(0,'----PKE-L'.indexOf(k))}
function practica(j=20,x=549){
 mode=3;p1=j;p2=5;lesson=-1;drill=0;newDuel();actors[0].x=x;actors[1].x=1280-x
 return actors[0]
}
for(let j=0;j<roster.length;j++){
 const a=practica(j)
 pulsar(estilos25[j].serie);pasos(62)
 assert.match(a.pista54.s,/completo/,shortName(j))
}
let a=practica(20,250);pulsar('P');pasos(18);assert.match(a.pista54.s,/lejos/)
a=practica();pulsar('P');pasos(43);pulsar('L');assert.match(a.pista54.s,/Tarde/)
a=practica();actors[1].down=25;pulsar('P');assert.match(a.pista54.s,/pronto/)
a=practica();pulsar('E');assert.match(a.pista54.s,/incorrecto/)
a=practica();drill=1;pulsar('P');pasos(20);assert.match(a.pista54.s,/Bloqueado/)
assert(!localStorage.getItem(clave54))
for(place=0;place<20;place++){
 begin(true);const [a,b]=actors
 for(const x of [235,1098]){
  b.x=x;connect(a,b,'upper',1,323)
  assert.equal(roturas54[+(x>640)]!==null,!!mueble54())
 }
 for(tick=0;tick<90;tick+=5)utileria54()
 begin(true);assert.deepEqual(roturas54,[null,null])
}
goTo('inicio');press('ArrowUp');press('ArrowUp');press('Enter')
assert.equal(screenName,'desafios')
for(let j=0;j<6;j++){
 cursor=j;draw();press('Enter');assert.equal(reto54,j);assert.equal(place,pruebas54[j][3])
 intro=0;const [a,b]=actors
 switch(j){
  case 0:connect(a,b,'jab',1,308);assert.equal(b.hp,100);a.y=68;connect(a,b,'kick',1,283);assert(b.hp<100);break
  case 1:assert.equal(roundTime,1800);roundTime=1;b.hp=5;simulate();assert.equal(winIndex,1);break
  case 2:b.hp=45;tick=191;simulate();assert.equal(b.hp,46);break
  case 3:assert.equal(a.hp,50);break
  case 4:connect(a,b,'jab',1,295);assert.equal(b.hp,100);a.x=1110;connect(a,b,'jab',-1,295);assert(b.hp<100);break
  case 5:queueInput(a,'power');assert(!a.queue.length);queueInput(b,'power');assert(b.queue.length);break
 }
 press('Escape');assert.equal(screenName,'pausa');cursor=1;press('Enter');assert.equal(screenName,'desafios')
 press('Enter');score=[1,0];intro=0;actors[1].hp=0;simulate();assert.equal(winIndex,0);pasos(ending);assert(finish9)
 finish9.t=239;pasos(75);assert.equal(screenName,'resultado');assert(logros54[j]);draw()
 press('Escape')
}
assert(!openBoss&&!partida20)
goTo('inicio');cursor=1;press('Enter');cursor=21;press('KeyX');press('Enter');cursor=21;press('Enter')
assert.deepEqual(trajes54,[21,-1])
score=[1,0];intro=0;actors[1].hp=0;simulate();pasos(ending)
assert(finish9);for(const k of finales9[21][0][1])stepInput9(codes9()[k])
assert.equal(screenName,'remate');press('Enter');assert.equal(screenName,'resultado')
goTo('resultado');assert.deepEqual(datos54[1][21],[1,0,1]);assert.deepEqual(datos54[2][21],[0,1,0])
goTo('inicio');press('KeyR');press('ArrowRight');assert.equal(screenName,'cifras')
for(let i=0;i<4;i++){for(let j=0;j<3;j++){draw();press('ArrowDown')}press('ArrowRight')}
goTo('inicio');cursor=2;press('Enter');cursor=22;press('KeyX');press('Enter');cursor=2;press('Enter')
assert.equal(partida20.traje54,22);goTo('inicio');reanudar20();assert.equal(trajes54[0],22)
goTo('inicio')
mode=1;p1=2;p2=18;newDuel();score=[0,1];winIndex=1;intro=0
for(let i=0;i<14;i++)cinta54.push({lienzo:g,impacto:i>=7})
assert(camara54());pasos(65);draw();assert.equal(tick,0)
winIndex=1;press('Enter');assert(finish9);assert.equal(finish9.t,0);assert(!repetir54)
goTo('inicio');red40={lado:1};winIndex=0;score=[2,0];contar54=true;remate54=false;cerrar54()
assert.deepEqual(datos54[3][18],[0,1,0]);assert.deepEqual(datos54[3][2],[0,0,0])
`)
run(`
assert(logros54.every(Boolean));assert.deepEqual(datos54[1][21],[1,0,1])
assert.equal(datos54[0].reduce((n,z)=>n+z[0],0),6)
console.log('OK · 23 combos, 5 respuestas, 20 escenarios, 6 desafíos, trajes, repetición, remates y guardado')
`)
