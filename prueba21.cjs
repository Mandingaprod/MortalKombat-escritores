// Motor a 60 Hz sin navegador. Al "recargar", se reconstruye la ficha a partir del almacenamiento.
const fs=require('node:fs'),assert=require('node:assert/strict')
const parts=JSON.parse(fs.readFileSync('preparar.py','utf8').split('parts=')[1].split('\n')[0].replaceAll("'",'"')).filter(k=>k!=='entrada')
let js=parts.map(k=>fs.readFileSync(k+'.js','utf8')).join('\n')
const datos=new Map()
let storage={getItem:k=>datos.get(k),setItem:(k,v)=>datos.set(k,v),removeItem:k=>datos.delete(k)}
new Function('places','assert','localStorage',js+`
decor=()=>1;effect=tone=announce=strum=()=>{};sound=false
// Partida en el formato escrito por 0.20.
const ficha={version:1,p1:4,difficulty:1,leg:3,place:7,tour:[0,1,12,7,6],score:[1,1]}
localStorage.setItem('letramuerta.arcade.recorrido.v1',JSON.stringify(ficha))
partida20=leer20();reanudar20()
assert.deepEqual(leer20(),ficha)
assert.deepEqual([p1,p2,place,round,leg,mode,intro],[4,7,7,3,3,2,75])
assert.equal(consejos21.length,roster.length)
let [yo,cpu]=actors
for(difficulty=0;difficulty<3;difficulty++){
 let anterior=0
 for(leg=0;leg<5;leg++){
  mode=2
  const actual=valor21(cpu,0,1,2)
  assert(actual>anterior);anterior=actual
  assert.equal(valor21(yo,0,1,2),difficulty)
  for(mode of [0,1,3])assert.equal(valor21(cpu,0,1,2),difficulty)
 }
}
difficulty=1;leg=2;mode=2;tick=14
Object.assign(yo,{attack:'sweep',turn:1,age:3})
memoria25(cpu,yo);assert.equal(cpu.memoria25.turno,-1)
yo.age=4;memoria25(cpu,yo);memoria25(cpu,yo);assert(!cpu.memoria25.patron)
yo.turn++;tick+=40;memoria25(cpu,yo);assert.equal(cpu.memoria25.patron,'sweep')
assert(respuesta25(cpu,yo,211,0));assert.equal(ai.guard,'low')
tick+=130;memoria25(cpu,yo);assert(!cpu.memoria25.patron)
leg=4;p2=6;newDuel();intro=0;tick=82
;[yo,cpu]=actors
assert.equal(cpu.hp,100);assert.equal(yo.hp,100)
cpu.down=3;bossTick(cpu,yo,[]);assert(!cpu.call12)
cpu.down=0;bossTick(cpu,yo,[]);assert.equal(cpu.call12,39)
assert.equal(cpu.next12,7);assert.match(alerta21(cpu)[0],/SILVINA/)
recordings[0]=Array.from({length:180},(_,i)=>[104,142].includes(i)?{m:'jab',t:6}:{m:''})
assert.equal(aliado21(cpu,yo),10)
cpu.friend=cpu.anterior21=10;assert.equal(aliado21(cpu,yo),7)
cpu.guard='high';connect(yo,cpu,'jab',1,336);assert.equal(cpu.call12,39)
cpu.guard='';connect(yo,cpu,'jab',1,336)
assert.equal(cpu.call12,0);assert.equal(cpu.friendCD,155);assert.equal(cpu.hp,93)
assert.match(yo.note,/INTERRUMPIDA/)
for(let n=0;n<90;n++)bossTick(cpu,yo,[])
assert(!extras.some(e=>e.kind==='friend'))
cpu.hp=35;cpu.stun=0;cpu.guardHit=0;bossTick(cpu,yo,[])
assert(cpu.split);assert.match(alerta21(cpu)[0],/DOS BORGES/)
Object.assign(cpu.split,{clock:70,x:yo.x+140})
missiles=[{kind:'book',side:1}];bossTick(cpu,yo,[])
assert(!cpu.split.wind);assert.match(alerta21(cpu)[0],/LIBRO/)
missiles=[];bossTick(cpu,yo,[]);assert.match(alerta21(cpu)[0],/FACÓN/)
mode=0;cpu.call12=7;cortar21(yo,cpu);assert.equal(cpu.call12,7)
console.log('Partida 0.20, perfiles, lectura de ataques, aliados, interrupción y flancos OK')
`)(require('./escenarios.json'),assert,storage)
