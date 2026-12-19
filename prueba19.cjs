const fs=require('fs')
let parts=JSON.parse(fs.readFileSync('preparar.py','utf8').split('parts=')[1].split('\n')[0].replaceAll("'",'"')).filter(k=>k!=='entrada')
let js=parts.map(k=>fs.readFileSync(k+'.js','utf8')).join('\n')
new Function('places','assert',js+`
decor=()=>1;effect=tone=announce=strum=()=>{};sound=false;mode=1
function sim(n){for(let j=0;j<n;j++)simulate()}
function k(j,hold=false){press9('qa'+j,keys[0][j]);if(!hold)up(j)}
function up(j){releaseKey9('qa'+j)}
function setup(i,d=184,direction=1){
 p1=i;p2=(i+1)%20;newDuel();intro=0;actors.forEach((a,j)=>{a.d=direction*(j?-1:1);a.x=640-a.d*d/2})
}
let n=0,caidas=0
for(let i=0;i<20;i++)for(let dir of [1,-1]){
 for(let m of ['jab','body','cross','kick','sweep'])for(let estado of ['guardia','normal','aire','ascenso']){
  setup(i,193,dir)
  const [a,b]=actors
  if(estado==='guardia')b.guard=attacks[m].level
  if(estado==='aire')b.y=154
  if(estado==='ascenso'){b.y=103;b.vy=8}
  let ruidos=[]
  effect=nombre=>{if(nombre==='drop')ruidos.push([b.y,b.vy,b.down])}
  connect(a,b,m,dir,attacks[m].z)
  n++
  if(estado==='guardia'){
   assert.equal(b.hp,100);assert.ok(!b.hit19);continue
  }
  assert.equal(b.hit19.m,m)
  const cae=m==='sweep'||estado!=='normal'
  assert.equal(b.down,cae?48:0)
  const pasos=cae?48:b.stun
  for(let t=0;t<pasos;t++){
   update(b,a)
   assert.equal(b.down+b.stun,pasos-1-t)
   if(cae)assert.equal(ruidos.length,b.y?0:1)
  }
  if(cae){
   caidas++;assert.deepEqual(ruidos[0].slice(0,2),[0,0])
   assert.equal(sparks.filter(s=>s.type==='suelo19').length,1)
   assert.ok(estado==='normal'?ruidos[0][2]===34:ruidos[0][2]<32)
  }else assert.equal(ruidos.length,0)
  assert.equal(b.hit19,null)
 }
}
console.log(n,'casos de reacción y bloqueo, incluidas',caidas,'caídas.')
`)(require('./escenarios.json'),require('node:assert/strict'))
