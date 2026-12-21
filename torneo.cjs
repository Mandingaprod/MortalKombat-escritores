// Dos instancias del mismo controlador, sin dibujar ni emitir audio.
// En el banco de prueba los dos lados pueden invocar aliados y soltarse de un agarre.
const fs=require('fs'),base=process.argv[2]||'.',loops=Number(process.argv[3]||1),destination=process.argv[4]||'work/torneo.json'
const inicio=Number(process.argv[5]||0)
const read=n=>fs.readFileSync(base+'/'+n,'utf8')
let parts=JSON.parse(read('preparar.py').split('parts=')[1].split('\n')[0].replaceAll("'",'"')).filter(k=>k!=='entrada')
let js=parts.map(k=>read(k+'.js')).join('\n').replace('a.side===1&&cpuMatch()&&!a.friendCD','cpuMatch()&&!a.friendCD').replace('a.side&&cpuMatch()&&clinch.b','cpuMatch()&&clinch.b')
let sim=new Function('loops','places','Math','inicio',js+`
decor=()=>1;effect=tone=announce=strum=()=>{};sound=false;mode=0
let seed=1;Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
let brains
command=(a,b)=>{ai=brains[a.side];let cmd=intel10(a,b);brains[a.side]=ai;return cmd}
let rounds=[],info=roster.map((_,i)=>shortName(i))
for(let lvl of [0,1,2])for(let i=0;i<20;i++)for(let j=i+1;j<20;j++)for(let trial=0;trial<loops;trial++)for(let rev=0;rev<2;rev++){
 difficulty=lvl;seed=10001+101*(trial+inicio)+37001*i+443*j+lvl*3001;brains=[{},{}]
 p1=rev?j:i;p2=rev?i:j;place=-1;newDuel();intro=0
 let t=0
 while(!ending&&t++<6100)simulate()
 if(!ending||actors.some(o=>!Number.isFinite(o.x+o.y+o.hp)))throw Error('Estado inválido '+[lvl,i,j,trial,rev,t])
 rounds.push([lvl,p1,p2,winIndex===-1?-1:actors[winIndex].who,t,actors[0].hp,actors[1].hp,Number(!roundTime)])
}
return {info,rounds}`)
let res=sim(loops,JSON.parse(read('escenarios.json')),Object.create(Math),inicio);fs.writeFileSync(destination,JSON.stringify(res))
console.log(res.rounds.length,'asaltos')
for(let i=0;i<20;i++)console.log(res.info[i],...[0,1,2].map(l=>{let rs=res.rounds.filter(r=>r[0]===l&&r.slice(1,3).includes(i));return Math.round(rs.filter(r=>r[3]===i).length*100/rs.length)}))
