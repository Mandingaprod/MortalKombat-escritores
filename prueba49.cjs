// Tras generar dist/index.html con web.py, ejecutar node prueba49.cjs
const fs=require('node:fs'),assert=require('node:assert/strict')
const html=fs.readFileSync('dist/index.html','utf8')
const js=html.split('<script>')[1].split('async function init()')[0]
const store=new Map(),mem={getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)}
const doc={getElementById:()=>({getContext:()=>({})}),createElement:()=>({getContext:()=>({})})}
const run=code=>new Function('assert','document','window','navigator','localStorage',js+'\n'+code)(assert,doc,{}, {},mem)
run(`
assert.equal(paquete49,null)
assert.equal(privados49.size,0)
const muestra=['Prueba',btoa('a'.repeat(hz))]
const paquete={archivo:{A:muestra,B:['Respuesta',muestra[1]]},pares:{'18/1':'AB'},invitado:['B']}
for(const pares of [{'1/18':'AZ'},{'1/1':'AB'},{'18/1':'AB','1/18':'BA'},{'4/3':'AB'},{'20/1':'AB'}])
 assert.throws(()=>leerV49({...paquete,pares}))
assert.throws(()=>leerIV49('<script>invalid</script>'))
usarPrivado49(leerV49(paquete))
assert.equal(invitado49[0].texto,'Respuesta')
activarArchivo48=true;round=1
for(mode of [0,1,2,3])for(const rev of [0,1]){
 p1=rev?1:18;p2=rev?18:1;prepararArchivo48()
 if(mode===3){assert(!dueto48);continue}
 assert.equal(dueto48.primero,rev)
 assert.equal(fraseArchivo48(rev),'Prueba')
 assert.equal(fraseArchivo48(1-rev),'Respuesta')
}
mode=0
red40={};prepararArchivo48();assert(!dueto48)
red40=null;round=2;prepararArchivo48();assert(!dueto48)
round=1;activarArchivo48=false;prepararArchivo48();assert(!dueto48)
activarArchivo48=true;privados49.clear();prepararArchivo48();assert(!dueto48)
sound=true;tick=10
const ondas=[]
captureSound=(p,v,pan,delay)=>ondas.push({p,v,pan,delay})
bancoFoley36.set('hit',[{key:'golpe',pcm:Float32Array.from({length:1200},(_,i)=>.5*sin(i/3))}])
for(let i=0;i<4;i++)effect('hit',6,1,fighter(6,i%2),'jab')
assert(ondas[0].pan<0&&ondas[1].pan>0)
assert.equal(ondas[0].p,ondas[3].p)
assert.equal(new Set(ondas.map(x=>x.p.length)).size,3)
sound=false;mode=1;ready=true;decor=()=>1;newDuel();intro=0
const [a,b]=actors
for(const campo of ['stun','down','bind','heat','guardHit','glare9','web','cage']){
 b[campo]=1;a.cd=1;update(a,b);assert.equal(a.cd,45,campo);b[campo]=0
}
for(let i=0;i<45;i++)update(a,b)
assert.equal(a.cd,0)
mode=3;b.guardHit=2;a.cd=1;update(a,b);assert.equal(a.cd,0)
console.log('OK · carga privada, orden, modos, canales, variación y recarga')
`)
