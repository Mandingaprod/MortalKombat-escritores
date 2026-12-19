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
let cases=0,tarde=0,air=0
function ensayo(i,dir,dist,t,picada,rival,rep=false){
 setup(i,dist,dir)
 const [a,b]=actors,forward=dir===1?1:0
 if(rival==='alto')press9('cubrir',keys[1][7])
 if(rival==='salta')queueInput(b,'jump')
 k(forward,true);k(2);sim(t)
 if(!a.y){up(forward);releaseKey9('cubrir');return}
 if(picada)k(3,true)
 k(5);up(3)
 let hits=0,frame=-1,prev=b.hp
 for(let z=0;z<64;z++){
  if(rep&&z===3&&a.y)k(5)
  sim(1)
  if(b.hp<prev){
   hits++;frame=z
   assert(a.y>0&&a.attack==='kick'&&a.vuelo18,'Impacto en tierra '+[i,dir,t,z])
   let q=ventana18(a)
   assert(a.age>=q.first&&a.age<=q.last)
   prev=b.hp
  }
  if(!a.y)assert(!a.vuelo18&&a.attack!=='kick','Persistió la patada')
 }
 assert(hits<=1)
 up(forward);releaseKey9('cubrir')
 assert.equal(a.y,0)
 cases++
 return [hits,frame,b.hp,b.down]
}
for(let i=0;i<20;i++)for(let dir of [1,-1]){
 for(let t=30;t<=48;t++){
  let test=ensayo(i,dir,380,t,false,'quieto')
  if(test)tarde++
  ensayo(i,dir,380,t,true,'quieto',true)
 }
 for(const dive of [false,true]){
  for(const t of [7,12,17,22,27]){
   assert.equal(ensayo(i,dir,380,t,dive,'alto')[0],0,'Guardia')
   assert.equal(ensayo(i,dir,900,t,dive,'quieto')[0],0,'Fuera de alcance')
  }
  const hit=ensayo(i,dir,345,20,dive,'quieto')
  if(!hit[0])console.log('fallo',i,dir,dive)
  assert.equal(hit[0],1)
 }
 const cross=ensayo(i,dir,305,11,false,'salta')
 assert.equal(cross[0],1,'Cruce aéreo '+i);air++
}
console.log(cases,'casos;',tarde,'patadas tardías;',air,'cruces aéreos.')
`)(require('./escenarios.json'),require('node:assert/strict'))
