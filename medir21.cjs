// Misma CPU de referencia (Normal de Versus) en todas las etapas.
// El azar y las parejas se repiten entre etapas. Las tasas no predicen la dificultad humana.
const fs=require('node:fs'),base=process.argv[2]||'.',ciclosPrueba21=Number(process.argv[3]||8)
const read=n=>fs.readFileSync(base+'/'+n,'utf8')
const parts=JSON.parse(read('preparar.py').split('parts=')[1].split('\n')[0].replaceAll("'",'"')).filter(k=>k!=='entrada')
const js=parts.map(k=>read(k+'.js')).join('\n')
const medir=new Function('Math','places','ciclosPrueba21',js+`
decor=()=>1;effect=tone=announce=strum=()=>{};sound=false;mode=2
let seed,ref
Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const original=command
command=(a,b)=>{
 if(a.side)return original(a,b)
 const anterior=ai,nivel=difficulty
 ai=ref;mode=0;difficulty=1
 const cmd=intel10(a,b)
 ref=ai;ai=anterior;mode=2;difficulty=nivel
 return cmd
}
const elenco=roster.map((_,i)=>i).filter(i=>i!==6),res=[]
for(let nivel=0;nivel<3;nivel++){
 const fila=[]
 for(let fase=0;fase<5;fase++){
  let n=0,gana=0,tiempo=0,margen=0,split=0
  for(let v=0;v<ciclosPrueba21;v++)for(let ix=0;ix<19;ix++){
   difficulty=nivel;leg=fase;ref={};place=-1
   p1=elenco[ix];p2=fase===4?6:elenco[(ix+1+v%18)%19]
   seed=2451+v*24971+ix*1691
   newDuel();intro=0
   let t=0
   while(!ending&&t++<6100)simulate()
   if(!ending||actors.some(o=>!Number.isFinite(o.x+o.y+o.hp)))throw Error('Estado inválido')
   n++;gana+=+(winIndex===1);tiempo+=t;margen+=actors[1].hp-actors[0].hp;split+=+!!actors[1].split
  }
  fila.push({n,gana,porcentaje:+(gana*100/n).toFixed(1),saldo:+(margen/n).toFixed(1),segundos:+(tiempo/60/n).toFixed(1),split})
 }
 res.push(fila)
 console.log(levels[nivel],fila.map(f=>f.porcentaje+'% ('+f.saldo+')').join('   '))
}
return res
`)
const resultado=medir(Object.create(Math),JSON.parse(read('escenarios.json')),ciclosPrueba21)
if(process.argv[4])fs.writeFileSync(process.argv[4],JSON.stringify(resultado,null,2)+'\n')
