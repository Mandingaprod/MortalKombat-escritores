// Ejecutar con node prueba37.cjs desde la raíz del proyecto.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const read=name=>fs.readFileSync(name,'utf8')
const env=`
let sound=true,ac=null,tick=0
const {abs,exp,sin,cos,PI:pi}=Math,tau=2*pi
const S=(v,a,b)=>{let t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t)}
`
const code=env+read('voces30.js')+read('sonido.js')
const test=`
const calls=[]
captureSound=(p,v,pan,delay)=>calls.push({p,v,pan,delay})
for(let who=0;who<20;who++){
 const a={x:220},b={x:1060}
 tick=0
 calls.length=0
 effect('voice',who,.78,a)
 effect('voice',who,.78,b)
 assert.equal(calls.length,2)
 assert.ok(calls[0].pan<0&&calls[1].pan>0)
 assert.notEqual(calls[0].p,calls[1].p)
 tick=2
 effect('voice',who,.78,a)
 assert.equal(calls.length,2)
 tick=31
 effect('hurt',who,.58,a)
 tick=35
 effect('hurt',who,.58,a)
 assert.equal(calls.length,3)
 tick=48
 effect('hurt',who,.95,a)
 assert.equal(calls.length,4)
 assert.equal(calls[3].delay,.048)
 assert.notEqual(calls[2].p,calls[3].p)
 sound=false
 effect('hurt',who,.95,b)
 assert.equal(calls.length,4)
 sound=true
 for(const {p,v} of calls){
  assert.ok(p.length>2400&&p.length<hz*.7)
  assert.ok(p.every(x=>Number.isFinite(x)&&Math.abs(x)<1))
  assert.ok(p.some(x=>Math.abs(x*v)>.06))
 }
}
for(const [id,raw] of Object.entries(banco37)){
 assert.ok(raw.length>3000)
 const pcm=grabacion37(id,0).pcm
 assert.ok(pcm.every(Number.isFinite)&&pcm.some(x=>abs(x)>.2))
}
assert.equal(Object.keys(banco37).length,17)
console.log('OK: 20 personajes, 17 tomas, estéreo, espejo, pausas, reacción fuerte y silencio.')
`
vm.runInNewContext(read('gestos37.js')+code+test,{atob,console,assert})
vm.runInNewContext(code+`
let plays=0
captureSound=pcm=>{assert.ok(pcm.some(x=>abs(x)>.01));plays++}
effect('voice',5);effect('hurt',9);effect('guard',11)
assert.equal(plays,3)
console.log('OK: respaldo sin grabaciones.')
`,{atob,console,assert})
assert.ok(read('combate.js').includes("effect('voice',a.who,.78,a)"))
assert.ok(read('combate.js').includes("effect('hurt',b.who,down?.95:a.combo>1?.49:m==='jab'?.5:.65,b)"))
