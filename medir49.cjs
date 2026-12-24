// Ejecutar node medir49.cjs arcade 48 tras python3 web.py. Cada fila informa porcentaje de victorias de J1, diferencia de salud, segundos y desdoblamientos.
const fs=require('node:fs')
const html=fs.readFileSync(process.argv[4]||'dist/index.html','utf8')
const motor=(p,test)=>{let js=p.split('<script>')[1].split('</script>')[0].split('init().catch')[0];let a=js.indexOf("window.addEventListener('keydown'"),b=js.indexOf("window.addEventListener('focus'");let body=js.slice(0,js.indexOf("async function init()"))+js.slice(a,b);let listeners={},mem=new Map();let document={getElementById:()=>({getContext:()=>({})}),createElement:()=>({getContext:()=>({})})};return new Function('document','window','localStorage','listeners','Math',body+'\n'+test)(document,{addEventListener:(k,f)=>listeners[k]=f},{getItem:k=>mem.get(k)??null,setItem:(k,v)=>mem.set(k,v)},listeners,Object.create(Math))}
if(process.argv[2]!=='arcade')throw Error('Usá node medir49.cjs arcade 48')
{
 const inicio=Number(process.argv[3]||0)
 if(!Number.isSafeInteger(inicio)||inicio<0)throw Error('Usá un índice de inicio entero no negativo')
 console.log(motor(html,'const loops=36,offset='+inicio+';'+`
sound=false;decor=()=>1;effect=tone=announce=strum=()=>{};mode=2;tour=Array(10);ready=true
let seed=1;Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
let brains,nums=Array.from({length:3},()=>Array.from({length:10},()=>[0,0,0,0,0]))
const originales=valor21
valor21=(a,f,n,d)=>a.side?originales(a,f,n,d):n
command=(a,b)=>{ai=brains[a.side];let cmd=intel10(a,b);brains[a.side]=ai;return cmd}
const ids=Array.from({length:20},(_,i)=>i).filter(i=>!jefes43.includes(i))
for(let lvl of [0,1,2])for(let stage=0;stage<10;stage++)for(let i=0;i<17;i++)for(let trial=offset;trial<loops+offset;trial++){
 difficulty=lvl;leg=stage;seed=177+101*trial+37001*i;brains=[{},{}]
 p1=ids[i];p2=stage>=7?jefes43[stage-7]:ids[(i+1+trial%16)%17];place=-1;newDuel();mapa27=false;intro=0
 let t=0
 while(!ending&&t++<6100)simulate()
 if(!ending||actors.some(o=>!Number.isFinite(o.x+o.y+o.hp)))throw Error('Estado inválido '+[lvl,i,stage,trial,t])
 const q=nums[lvl][stage];q[0]++;q[1]+=winIndex===0;q[2]+=actors[0].hp-actors[1].hp;q[3]+=t;q[4]+=!!actors[1].split
}
return nums.map(r=>r.map(([n,w,d,t,b])=>[+(100*w/n).toFixed(1),+(d/n).toFixed(1),Math.round(t/n/60),b]))
`))
}
