const fs=require('node:fs'),assert=require('node:assert/strict')
const parts=JSON.parse(fs.readFileSync('preparar.py','utf8').split('parts=')[1].split('\n')[0].replaceAll("'",'"')).filter(k=>k!=='entrada')
const js=parts.map(k=>fs.readFileSync(k+'.js','utf8')).join('\n')
new Function('places','assert',js+`
decor=()=>1;effect=tone=announce=strum=()=>{};sound=false
let exitos=0,bloqueos=0
function sim(n){while(n-->0)simulate()}
assert.equal(new Set(estilos25.map(e=>e.serie)).size,20)
for(let j=0;j<20;j++)for(let dir of [1,-1])for(let dev=0;dev<5;dev++){
 const pad=dev>=3, side=+(dev===2||dev===4)
 let a,b
 function setup(dist){
  p1=side?(j+1)%20:j;p2=side?j:(j+1)%20
  mode=dev===0?3:1;drill=0;lesson=-1;newDuel();intro=0
  a=actors[side];b=actors[1-side];a.d=dir;b.d=-dir
  a.x=640-dir*dist/2;b.x=640+dir*dist/2
 }
 const seq=txt9(estilos25[j].serie,dir,pad?3:dev).split('  ')
 function cadena(d){
  for(const k of seq){
   const code=pad?padCode9('ABXY'.indexOf(k),side):physical9('Key'+k)
   press9('golpe',code,pad?side:-1);releaseKey9('golpe');sim(d)
  }
  sim(64-3*d)
 }
 for(let pausa of [3,8,12,14])for(let dist of [158,182,198]){
  setup(dist);cadena(pausa)
  assert(a.firma25&&a.combo===3&&b.down&&a.total===100-b.hp,[j,dir,dev,dist,pausa,a.attack,a.serie25,a.combo,b.hp,a.path12,a.turn].join('/'))
  exitos++
 }
 setup(427);cadena(6);assert(!a.firma25&&b.hp===100)
 setup(175);const alta=attacks[golpe25[estilos25[j].serie[0]]].level==='high'
 if(dev===0)drill=alta?1:2
 else press9('guardia',keys[1-side][alta?7:3])
 cadena(2);releaseKey9('guardia');assert(!a.firma25&&b.hp===100,j+' bloqueo');bloqueos++
}
mode=3;p1=0;p2=1;newDuel();press('Digit6')
assert.equal(actors[1].x-actors[0].x,182)
console.log(exitos,'combos,',bloqueos,'bloqueos y otros tantos fuera de alcance.')
mode=0;difficulty=2;p1=1;p2=0;newDuel();intro=0
let [yo,cpu]=actors
for(let n=1;n<=3;n++){
 yo.turn=n;yo.attack='shin';yo.age=3;tick+=40;memoria25(cpu,yo)
 assert.equal(cpu.memoria25.turno,n===1?-1:n-1)
 yo.age=4;memoria25(cpu,yo);memoria25(cpu,yo)
 assert.equal(cpu.memoria25.lista.length,n)
}
assert.equal(cpu.memoria25.patron,'shin')
yo.attack='';assert(respuesta25(cpu,yo,192,0));assert.equal(ai.guard,'low')
yo.attack='jab';yo.turn++;tick+=50;memoria25(cpu,yo);assert(!cpu.memoria25.patron)
tick+=280;memoria25(cpu,yo);assert(!cpu.memoria25.lista.length)
begin(true);assert(!actors[1].memoria25)
for(let j=0;j<20;j++){
 const a=fighter(j,1),b=fighter(0,0);a.x=690;b.x=510
 const hit=m=>m
 assert.equal(plan25(a,b,180,.5,.55,hit),golpe25[estilos25[j].serie[0]],j+' apertura CPU')
}
const azar=Math.random
Math.random=()=>.55
for(let j=0;j<20;j++){
 p2=j;p1=(j+1)%20;newDuel();intro=0
 actors[0].x=550;actors[1].x=730
 sim(65)
 assert(actors[1].firma25,'Combo de la CPU '+j)
}
Math.random=azar
console.log('20 combos de la CPU contra rival pasivo OK')
console.log('Memoria limitada, cambio de altura, reinicio de asalto y aperturas de CPU OK')
`)(require('./escenarios.json'),assert)
