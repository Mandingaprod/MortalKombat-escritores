// Tras generar dist/index.html con web.py, ejecutar node prueba56.cjs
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
const pulsar=(...a)=>a.forEach(press)
const evento=(id,t=-1)=>({...proximoLibro55(),id,t})
const partida=()=>{mode=1;p1=2;p2=5;newDuel();intro=0;place=13;proximo55=9999}
assert.deepEqual(progreso56(),[0,193])
pulsar('ArrowUp','ArrowUp','ArrowUp','Enter')
assert.equal(screenName,'babel');draw();press('Enter');assert.equal(lector56,-1)
pulsar('Escape','ArrowUp','Enter')
assert.equal(screenName,'fantastica');draw()
assert.equal(padCode9(1,0),'Escape')
pulsar('ArrowDown','Enter','ArrowDown','ArrowRight','ArrowDown','Enter')
assert.equal(nivel55,2);assert.equal(cpu55,1);assert.equal(screenName,'lista55');draw()
for(let j=0;j<15;j++)pulsar('Enter','ArrowDown')
assert.equal(permitidos55.filter(Boolean).length,1)
pulsar('Enter','ArrowDown','ArrowDown','Enter')
assert.equal(screenName,'seleccion');assert.equal(mode,1)
pulsar('Enter','Enter');intro=0;pasos(240)
assert.equal(sucesos55.length,1);assert.equal(sucesos55[0].t,-89)
assert(!tiene56('o14'));press('Escape');pasos(100);assert.equal(sucesos55[0].t,-89)
press('Escape');pasos(89);assert(tiene56('o14'));assert(!tiene56('m21'))
permitidos55.fill(true);cola55=[]
partida();proximo55=1;pasos(90);assert.equal(sucesos55.length,2);assert(tiene56('m21'))
assert.notEqual(sucesos55[0].id,sucesos55[1].id)
for(let j=0;j<15;j++){
 partida();pasos(124);sucesos55=[evento(j)]
 for(let k=0;k<340;k++){
  simulate();if([1,59,94,129,220,300].includes(k))draw()
 }
 assert(tiene56('o'+j))
 assert(actors.every(a=>a.hp>0&&a.hp<=100))
 if(j===3)assert.equal(sucesos55.length,1)
 pasos(320);assert(!sucesos55.length)
}
assert(tiene56('m20'))
partida();sucesos55=[evento(12)];actors[0].hp=2;pasos(70);assert.equal(actors[0].hp,1)
partida();sucesos55=[evento(7,1),evento(8,1)]
actors[0].hp=60;connect(...actors,'jab',1,336)
assert.equal(actors[1].hp,86);assert.equal(actors[0].hp,67)
actors[1].hp=0;freeze=0;simulate();assert(!sucesos55.length)
goTo('inicio');assert(!caos55)
partida();let a=actors[0]
a.alt=true;startMove(a,'power');assert(tiene56('e2.1'))
impacto56(a,actors[1],true,1);assert(tiene56('m13'));assert(tiene56('c2'))
score=[2,0];winIndex=0;finType=5;goTo('remate');goTo('resultado');draw()
assert(tiene56('f5'));assert(!tiene56('f2'));assert(tiene56('m16'));assert(!tiene56('m6'))
const historial=JSON.stringify(datos54)
goTo('inicio');biblioteca56();cambiar56(0,2);abrirLibro56()
assert.equal(lector56,2);hoja56=4;reproducir56();draw();assert.equal(screenName,'proyeccion')
pasos(finLength()*2);assert.equal(screenName,'babel');assert.equal(lector56,2)
assert.equal(JSON.stringify(datos54),historial)
assert(!volumen56(6));assert(!volumen56(0));assert(!volumen56(17))
goTo('inicio');mode=3;p1=4;p2=9;newDuel();startMove(actors[0],'power');assert(!volumen56(4));assert(!tiene56('e4.0'))
goTo('inicio')
ganados43.add(0);ganados43.add(17);openBoss=true
for(let i=0;i<23;i++){
 for(let z of ['v','g','c'])marca56(z+i)
 sequences9[i].forEach((_,j)=>marca56('e'+i+'.'+j))
 finales9[i].forEach(([k])=>marca56('f'+k))
 ganados29.add(i)
}
medallas56.forEach((_,j)=>{if(j!==10)marca56('m'+j)})
revisar56()
assert.deepEqual(progreso56(),[193,193])
biblioteca56()
for(let j=0;j<4;j++)for(let i=0;i<[23,15,10,30][j];i++){
 cambiar56(j,i);draw()
 if(!j){abrirLibro56();for(let k=0;k<7;k++){draw();pasar56(1)}}
}
`)
run(`assert(tiene56('m10'));assert(tiene56('o14'));assert.equal(nivel55,2);assert.equal(permitidos55.filter(Boolean).length,1)`)
store.clear()
store.set('letramuerta.historial.v1',JSON.stringify({datos:[{2:[3,1,1],4:[1,0,1]},{7:[0,1,0]}]}))
run(`assert(volumen56(2)&&volumen56(7));assert(tiene56('g2'));assert(tiene56('m12'));assert(tiene56('m16'));assert(tiene56('f4'));assert(!tiene56('f2')&&!tiene56('f5'));assert(!libre43(6))`)
console.log('OK · 15 acontecimientos, pausa, daño, doble efecto, catálogo, visor, 23 volúmenes y persistencia')
