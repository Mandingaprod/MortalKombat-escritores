const fs=require('node:fs'),assert=require('node:assert/strict')
const read=n=>fs.readFileSync(n,'utf8')
const parts=JSON.parse(read('preparar.py').split('parts=')[1].split('\n')[0].replaceAll("'",'"')).filter(k=>k!=='entrada')
const js=parts.map(k=>read(k+'.js')).join('\n')
new Function('places','assert',js+`
decor=()=>1;effect=tone=announce=strum=unlock=()=>{};sound=false
const mando=(index)=>({index,axes:[0,0],buttons:Array.from({length:16},()=>({pressed:false,value:0}))})
const uno=mando(17),dos=mando(26)
let lista=[uno,dos]
const navigator={getGamepads:()=>lista}
function pulsar(p,ks=[],x=0,y=0){
 p.axes=[x,y];p.buttons.forEach((v,i)=>v.pressed=ks.includes(i));poll9()
}
poll9();assert(pads9.every(Boolean))
pulsar(uno,[5]);assert.equal(screenName,'records');pulsar(uno)
pulsar(uno,[1]);pulsar(uno);assert.equal(screenName,'inicio')
mode=1;p1=2;p2=7;newDuel();intro=0
const [a,b]=actors
pulsar(uno,[],.12,-.16);assert.equal(held.size,0)
pulsar(uno,[],.51,0);assert(held.has('KeyD'))
for(let i=0;i<60;i++)pulsar(uno,[],.4+.06*Math.cos(i),0)
assert.equal(a.history9.length,1)
pulsar(uno,[],.27,0);assert(!held.has('KeyD'))
pulsar(uno,[],.96,-.55);assert(held.has('KeyD'));assert(!a.queue.length)
pulsar(uno,[14],.83,-.65);assert(held.has('KeyA'));assert(!held.has('KeyD'));assert(!a.queue.length)
pulsar(uno,[14,15]);assert(!held.size)
pulsar(uno,[],-.71,-.71);assert.equal(a.queue[0].key,'jump');assert(held.has('KeyA'))
pulsar(uno);a.queue=[]
press9('teclado','KeyF');pulsar(uno,[0]);assert.equal(a.queue.length,1)
releaseKey9('teclado');assert(held.has('KeyF'));pulsar(uno);assert(!held.has('KeyF'))
for(let p of [uno,dos])for(let j=0;j<4;j++){
 newDuel();intro=0;pulsar(p,[j]);simulate()
 const propio=actors[+(p===dos)]
 assert.equal(propio.attack,['jab','kick','body','shin'][j])
 assert.equal(actors[1-propio.side].attack,'')
 pulsar(p)
}
newDuel();intro=0;pulsar(uno,[13,1]);pulsar(dos,[6])
simulate();assert.equal(actors[0].attack,'sweep');assert.equal(actors[1].guard,'high')
lista=[uno];poll9();assert.equal(screenName,'pausa');assert(!held.size);assert(!sources9.size)
pulsar(uno);lista=[uno,dos];poll9()
mode=3;p1=0;p2=4;newDuel()
for(const keys28 of [[13],[],[15],[],[15],[],[0],[]])pulsar(uno,keys28)
simulate();assert.equal(actors[0].attack,'power')
for(let i=0;i<20;i++){
 mode=1;p1=i;p2=(i+1)%20;newDuel();intro=0
 const [x,y]=actors;startMove(x,'power');assert.equal(x.cd,recarga28(x))
 y.stun=10;x.combo=2;x.cadenaSuelo28=true;x.total=22
 connect(x,y,'kick',1,321);assert.equal(x.total,34)
}
for(const nivel of curva21)assert(nivel.every((n,i)=>!i||n>nivel[i-1]))
console.log('Dos mandos simulados, diagonales, umbrales, entrada mixta, pausa, especial, recargas y techo de series OK')
`)(require('./escenarios.json'),assert)
