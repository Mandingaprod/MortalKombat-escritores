// Después de python3 web.py, ejecutar node prueba48.cjs
const fs=require('node:fs'),assert=require('node:assert/strict')
const html=fs.readFileSync(process.argv[2]||'dist/index.html','utf8')
const js=html.split('<script>')[1].split('</script>')[0]
new Function(js)
const choices48=[...html.matchAll(/data-duelo="(\d+\/\d+)"/g)].map(m=>({dataset:{duelo:m[1]}}))
const vals={},doc={getElementById:k=>vals[k]??={focus(){},getContext(){return{}},setAttribute(){},addEventListener(t,f){this[t]=f},querySelectorAll(){return choices48}},createElement:()=>({getContext:()=>({})})}
const check=String.raw`
ready=true;mode=0;round=1;lesson=-1;screenName='inicio'
const log=[],active=new Set()
let frame=0
ac={state:'running',destination:{},createBuffer:(a,n,r)=>({duration:n/r,getChannelData:()=>new Float32Array(n)}),createGain:()=>({gain:{},connect(){}}),createBufferSource:()=>({connect(){},start(){this.end=frame+Math.ceil(this.buffer.duration*60);active.add(this)},stop(){active.delete(this);this.onended?.()}})}
const orig=emit
emit=function(p,v,k,...r){
 if(k?.startsWith('archivo48/')){assert.equal(hablando30,null);log.push([k.slice(-1),frame,p.length/hz]);assert(p.length>0)}
 return orig(p,v,k,...r)
}
tone=()=>{};announce=()=>{}
const total=Math.max(...Object.values(cortes48).map(x=>x[2]))
const samples=new Float32Array(total)
window.OfflineAudioContext=class{async decodeAudioData(datos){assert(datos.byteLength>100000);return {sampleRate:hz,getChannelData:()=>samples}}}
iniciarArchivo48()
while(estado48==='cargando')await Promise.resolve()
assert.equal(estado48,'listo')
assert.equal(archivo48.size,40)
assert.equal(invitado49.length,3)
assert.equal(Object.keys(cruces48).filter(ij=>ij.split('/').includes('15')).length,6)
assert.equal(Object.keys(cruces48).length,29)
const panel=el('fuentes48')
panel.open=true;panel.toggle()
assert.equal(choices48.length,29)
assert.equal(choices48.filter(b=>b.disabled).length,4)
function click(b){panel.onclick({target:{closest:()=>b}})}
click(choices48.find(b=>b.disabled))
assert.equal(screenName,'inicio')
click(choices48.find(b=>!b.disabled))
assert.equal(screenName,'duelo')
assert(dueto48)
function sim(){
 log.length=0
 for(frame=0;frame<800&&intro;frame++){
  for(let a of active)if(a.end<=frame){a.onended();active.delete(a)}
  simulate()
 }
 assert.equal(intro,0);assert(!hablando30);assert(!active.size)
}
let count=0
for(const [ij,keys] of Object.entries(cruces48)){
 assert(choices48.some(b=>b.dataset.duelo===ij))
 for(let rev of [0,1])for(mode of [0,1,2]){
  ;[p1,p2]=ij.split('/').map(Number)
  if(rev)[p2,p1]=[p1,p2]
  newDuel()
  if(enMapa27())jugar27(false)
  assert.equal(dueto48.primero,rev)
  assert.equal(fraseArchivo48(rev),cortes48[keys[0]][0])
  assert.equal(fraseArchivo48(1-rev),cortes48[keys[1]][0])
  sim()
  assert.equal(log.map(x=>x[0]).join(''),keys)
  assert(log[0][1]+log[0][2]*60<=log[1][1])
  count++
 }
}
assert(!openBoss&& !libre43(6))
mode=0;p1=11;p2=8;newDuel();cambiarArchivo48();sim();assert.equal(log.length,2)
newDuel();assert(!dueto48);cambiarArchivo48()
sound=false;newDuel();sim();assert.equal(log.length,0)
sound=true;activarVoces30=false;newDuel();sim();assert.equal(log.length,0)
activarVoces30=true;newDuel();simulate();simulate();simulate();assert(hablando30);toggleSound();assert(!hablando30);assert.equal(active.size,0);toggleSound()
round=2;begin(true);assert(!dueto48)
mode=3;newDuel();assert(!dueto48)
mode=0;red40={};prepararArchivo48();assert(!dueto48);red40=null
p1=15;p2=2;newDuel();assert(dueto48)
p1=2;p2=2;newDuel();assert(!dueto48)
window.OfflineAudioContext=undefined;await cargarArchivo48();assert.equal(estado48,'error')
p1=11;p2=8;newDuel();assert(!dueto48)
console.log(count,'aperturas OK · selector, controles, jefes, modos y respaldo OK')
`
const AsyncFunction=Object.getPrototypeOf(async()=>{}).constructor
new AsyncFunction('assert','document','window','navigator','localStorage','choices48',js.split('async function init()')[0]+'\n'+check)(assert,doc,{}, {},{getItem:()=>null,setItem(){}},choices48).catch(e=>{console.error(e);process.exitCode=1})
