const fs=require('node:fs'),assert=require('node:assert/strict')
const parts=JSON.parse(fs.readFileSync('preparar.py','utf8').split('parts=')[1].split('\n')[0].replaceAll("'",'"')).filter(k=>k!=='entrada')
const js=parts.map(k=>fs.readFileSync(k+'.js','utf8')).join('\n')
new Function('places','assert','atlas8','atlas9','series8','saltos18',js+`
let depth=0,apoyos=0,clips=0,sonidos=0
const fake=(...args)=>{assert(args.every(k=>typeof k!=='number'||Number.isFinite(k)));return g}
const g=new Proxy({height:1024,width:1536,save:()=>depth++,restore:()=>assert(--depth>=0),canvas:null,measureText:()=>({width:120})},{get:(o,k)=>o[k]??fake})
const createCanvas=()=>g
images=new Proxy({}, {get:()=>g})
decor=()=>g;announce=()=>{};sound=false
mode=1
function preparar35(j,d,side,dist){
 p1=side?(j+1)%20:j;p2=side?j:(j+1)%20;newDuel();intro=0;place=13
 const a=actors[side],b=actors[1-side]
 a.d=d;b.d=-d;a.x=640-d*dist/2;b.x=640+d*dist/2
 return [a,b]
}
function pulsar35(side,seq,demora=0){
 const a=actors[side],row=keys[side]
 for(const letra of seq){
  const i=({'>':a.d>0?1:0,'<':a.d>0?0:1,v:3,P:4,K:5,E:6,L:8})[letra]
  press9('entrada',row[i]);releaseKey9('entrada')
  for(let t=0;t<demora;t++)simulate()
 }
}
let especiales=0,finales=0,cadenas=0
const sim35=n=>{while(n-->0)simulate()}
for(let j=0;j<20;j++)for(let side of [0,1])for(let d of [1,-1]){
 assert.equal(motivos35[j].length,sequences9[j].length)
 for(let pausa of [0,1,6,12]){
  const [a,b]=preparar35(j,d,side,182)
  pulsar35(side,estilos25[j].serie,pausa);sim35(65-pausa*3)
  assert(a.firma25&&a.combo===3&&a.total<=34&&b.hp===100-a.total,'combo '+[j,d,side,pausa,a.attack,a.combo,a.total])
  cadenas++
 }
 for(const [n,seq] of sequences9[j].entries()){
  const [a,b]=preparar35(j,d,side,215)
  pulsar35(side,seq)
  simulate()
  assert(j===6&&n>=2?a.friend===(n===2?10:7):a.attack==='power')
  const materiales=new Set()
  for(let i=1;i<280;i++){
   if(j===8&&n===1&&i===8)missiles.push({side:b.side,x:a.x+d*170,d:-d,t:0})
   if(i%11===0)fight()
   for(const s of sparks)if(s.material35)materiales.add(s.material35)
   simulate()
  }
  assert.equal(depth,0)
  assert(materiales.has(motivos35[j][n])&&b.hp<100,[j,n,side,d,moveNames9(j)[n],b.hp,...materiales].join('/'))
  especiales++
 }
 for(const [id,seq,rango] of finales9[j]){
  preparar35(j,d,side,rango===2?340:195)
  winIndex=side;startFinish9();pulsar35(side,seq)
  assert.equal(screenName,'remate');assert.equal(finType,id)
  assert(paleta35[finales35[id][0]])
  if(d===1&&side===0)for(finalTick=0;finalTick<finLength()*2;finalTick+=id===11?1:2){fight();assert.equal(depth,0)}
  for(const dt of [-7,0,4,12,20]){
   finalTick=2*Math.min(finLength()-1,finishes[id][3].at(-1)+dt);fight();assert.equal(depth,0)
  }
  finales++
 }
}
for(const d of [1,-1]){
 let [a,b]=preparar35(0,d,0,183)
 press9('defensa',keys[1][7]);sim35(2);pulsar35(0,'P');sim35(6)
 assert(b.guardHit&&b.hp===100)
 press9('baja',keys[1][3]);sim35(freeze+1)
 assert(b.guard==='low'&&!b.parry&&b.guardHit)
 releaseKey9('baja');releaseKey9('defensa')
 ;[a,b]=preparar35(0,d,0,299)
 press9('defensa',keys[1][7]);press9('avance',keys[0][d===1?1:0])
 press9('salto',keys[0][2]);sim35(18);pulsar35(0,'K')
 for(let t=0;t<35&&a.contacto30==null;t++)simulate()
 assert(a.contacto30&&a.air*d<0&&b.hp===100)
 sim35(55);assert.equal(a.y,0);assert(!a.attack)
 for(let k of ['defensa','avance','salto'])releaseKey9(k)
}
console.log(especiales,'especiales,',finales,'remates,',cadenas,'combos, cambio de guardia y rebote OK')
`)(require('./escenarios.json'),assert,require('./atlas.json'),require('./elenco.json'),require('./muestras.json'),require('./saltos18.json'))
