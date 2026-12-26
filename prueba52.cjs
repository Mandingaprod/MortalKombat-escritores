// Ejecutar después de python3 web.py. No requiere mandos ni acceso a la red.
const fs=require('node:fs'),assert=require('node:assert/strict')
const js=fs.readFileSync('dist/index.html','utf8').split('<script>')[1].split('async function init()')[0]
const doc={getElementById:()=>({getContext(){return {}}}),createElement:()=>({getContext(){return {}}})}
const datos=new Map(),mem={getItem:k=>datos.get(k),setItem:(k,v)=>datos.set(k,v)}
const AsyncFunction=Object.getPrototypeOf(async()=>{}).constructor
const prueba=new AsyncFunction('assert','document','window','navigator','localStorage','setTimeout','clearTimeout','avanzar',js+'\n'+`
sound=false;ready=true;decor=()=>1;effect=tone=announce=strum=()=>{}
const salidas=[[],[]],resets=[0,0]
const mandos=[1,4].map((index,i)=>({index,buttons:Array.from({length:17},()=>({pressed:false})),axes:[0,0],
 vibrationActuator:{effects:['dual-rumble'],playEffect(tipo,p){
  assert.equal(tipo,'dual-rumble')
  assert(p.duration>0&&p.duration<400&&p.strongMagnitude<=1&&p.weakMagnitude<=1)
  salidas[i].push(p);return Promise.resolve('complete')
 },reset(){resets[i]++}}}))
navigator.getGamepads=()=>[null,...mandos]
poll9()
const [izq,der]=salidas
function limpiar(){silencio52();izq.length=der.length=0}
function golpe(m='jab',args={}){
 limpiar();begin(true);intro=0
 const [a,b]=actors
 b.guard=args.guard||'';b.parry=args.parry||0;b.hp=args.hp||100
 if(args.combo){a.attack=m;a.serie25=estilos25[a.who].serie;a.combo=2;b.stun=9}
 connect(a,b,m,1,250)
 return b.hp
}
mode=1;p1=20;p2=22;place=1;ground={}
using9=[true,true]
assert(golpe()<100)
assert(izq[0].strongMagnitude<der[0].strongMagnitude)
const toque=der[0].duration
assert.equal(golpe('jab',{guard:'high'}),100)
assert(der[0].duration<toque)
golpe('jab',{guard:'high',parry:3});avanzar();assert.equal(der.length,2)
golpe('kick');const patada=der[0].duration
golpe('upper');assert(der[0].duration>patada&&patada>toque)
golpe('jab',{combo:true});avanzar();assert.equal(der.length,3)
golpe('power');avanzar();assert.equal(der.length,2)
p1=21;golpe('power');avanzar();assert.equal(der.length,1)
assert.equal(golpe('jab',{hp:1}),0);assert(der[0].duration>=200)
limpiar();winIndex=0;selectEnd();goTo('remate')
finalTick=2*finishes[finType][3].at(-1)-1;simulate();avanzar()
assert.equal(der.length,2);assert(der[1].duration>200)
mode=0;golpe();assert.equal(der.length,0);assert.equal(izq.length,1)
mode=3;golpe();assert.equal(der.length,0);assert.equal(izq.length,1)
mode=1;using9=[false,false];golpe();assert(!izq.length&&!der.length)
red40={mando:true,lado:1};golpe()
assert.equal(der.length,0);assert.equal(izq.length,1)
const recibido=izq[0].strongMagnitude
red40.lado=0;golpe();assert(izq[0].strongMagnitude<recibido)
red40=null;using9=[true,true];golpe('jab',{combo:true});goTo('pausa');avanzar()
assert.equal(izq.length,1);assert.equal(der.length,1);assert(resets.every(n=>n>0))
limpiar();openHelp();press('KeyV');avanzar();assert.equal(izq.length,2);assert(!der.length)
const pulsar=(i,b,v)=>{mandos[i].buttons[b].pressed=v;poll9()}
pulsar(1,7,true);pulsar(1,15,true);pulsar(1,15,false);pulsar(1,0,true);avanzar()
assert.equal(der.length,2);assert(der[0].weakMagnitude>izq[0].weakMagnitude)
assert.deepEqual(JSON.parse(localStorage.getItem(clave52)),[2,3])
limpiar();intensidad52(0,0);prueba52(0);assert(!izq.length)
prueba52(1);mandos[1].connected=false;poll9();avanzar()
assert.equal(der.length,1);assert.equal(pads9[1],null)
intensidad52(0,2)
const pad=mandos[0];pad.vibrationActuator=null;prueba52(0);assert.match(avisos52[0],/soporte/)
pad.vibrationActuator={playEffect:()=>Promise.reject(Error('dispositivo'))}
prueba52(0);await Promise.resolve();assert.equal(activos52[0],null)
pad.vibrationActuator.playEffect=()=>{throw Error('desconectado')}
prueba52(0);assert.equal(activos52[0],null)
navigator.getGamepads=()=>{throw Error('denegado')}
prueba52(0);assert.equal(activos52[0],null)
console.log('OK · golpes, bloqueos, combo, especiales, KO, remate, pausa, mandos locales, online, ajustes y falta de soporte')
`)
const cola=new Map()
let reloj=0
function avanzar(){while(cola.size){const [k,fn]=cola.entries().next().value;cola.delete(k);fn()}}
prueba(assert,doc,{}, {},mem,fn=>{cola.set(++reloj,fn);return reloj},k=>cola.delete(k),avanzar).catch(e=>{console.error(e);process.exitCode=1})
