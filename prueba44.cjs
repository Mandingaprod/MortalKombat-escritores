// Tras generar dist/index.html con web.py, ejecutar node prueba44.cjs
const fs=require('node:fs'),assert=require('node:assert/strict')
const html=fs.readFileSync('dist/index.html','utf8')
const js=html.split('<script>')[1].split('async function init()')[0]
const store=new Map(),mem={getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)}
const doc={getElementById:()=>({getContext:()=>({})}),createElement:()=>({getContext:()=>({})})}
const run=code=>new Function('assert','document','window','navigator','localStorage',js+'\n'+code)(assert,doc,{}, {},mem)
console.log(run(`
sound=true;tick=300;mode=0;round=1;intro=0;ending=0;finish9=0
let notas=0,max=0,min=1,pico=0
for(let n=-1;n<20;n++){
 screenName=n===-1?'inicio':'duelo';beat=musicSteps=0;place=n;actors=[{hp:95},{hp:95}]
 let frame=0,mix=new Float32Array(82*hz)
 captureSound=(buf,vol,p,delay)=>{
  assert(Number.isFinite(vol)&&vol>0&&Math.abs(p)<=1&&delay>=0)
  const first=frame*400+Math.round(delay*hz)
  assert(first+buf.length<mix.length)
  for(let i=0;i<buf.length;i++)mix[first+i]+=buf[i]*vol
  notas++
 }
 do{
  actors[0].hp=beat>=256?18:beat>=128?53:93
  clockMusic();frame++
  assert(frame<4800&&banco34.size<=192)
 }while(beat!==0)
 assert(frame>2000)
 let sum=0
 for(const val of mix){pico=Math.max(pico,Math.abs(val));sum+=val*val}
 let rms=Math.sqrt(sum/(frame*400))
 assert(rms>.009&&rms<.08&&pico<.6,[n,rms,pico])
 max=Math.max(max,rms);min=Math.min(min,rms)
}
let p=0
captureSound=(_,vol)=>p+=vol
screenName='duelo';place=13
function pulso(){beat=musicSteps=p=0;clockMusic();return p}
const normal=pulso()
hablando30={};assert(pulso()<normal*.5);hablando30=null
music=false;assert.equal(pulso(),0)
music=true;screenName='pausa';assert.equal(pulso(),0)
return {notas,pico,min,max}
`))
