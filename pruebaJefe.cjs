const {combo}=require('./qa.cjs')
const {ctx,load,run,key,down,up,show,assert,sim}=require('./qa.cjs')
let saved={}
ctx.localStorage={setItem:(k,v)=>saved[k]=v,getItem:k=>saved[k],removeItem:k=>delete saved[k]}
const check=s=>assert(run(s),s)
;(async()=>{
await load()
key('ArrowDown');key('ArrowDown');key('Enter');key('ArrowDown');key('ArrowRight');key('Enter')
check('cursor===6&&!pick&&!openBoss');show('bloqueado')
key('ArrowRight');key('Enter');key('Enter')
check('mode===2&&leg===0&&tour.length===5&&tour[4]===6&&new Set(tour).size===5')
for(let t=0;t<5;t++){
 check('!openBoss&&leg==='+t)
 if(t===4){
  show('entradaJefe');run('intro=0')
  // La invocación espera si hay una técnica en curso. Cronometrar desde su aviso.
  run('for(let n=0;n<420&&!actors[1].call12;n++)simulate()')
  check('tick>=82&&actors[1].call12===39');show('avisoJefe')
  run('for(let n=0;n<100&&actors[1].call12;n++)simulate()')
  check('actors[1].friendCD===470')
  console.log(run("[tick,p2,actors[1].friend,actors[1].friendCD]"));check('extras.some(e=>e.kind==="friend")');run('actors[0].hp=100')
 }
 run('intro=0;actors[1].hp=1;roundTime=1');sim(102);check('round===2&&!openBoss');run('intro=0;actors[1].hp=1;roundTime=1');sim(56);if(t<4)key('Enter')
}
check('openBoss&&champion()&&permanent');assert.equal(saved[run('bossSave')],'1');show('desbloqueado')
console.log('Arcade, bloqueo inicial, cinco duelos, invocación automática y desbloqueo local OK')
let reset=(l=6,r=19,x=260,y=733)=>run('mode=1;p1='+l+';p2='+r+';newDuel();intro=0;actors[0].x='+x+';actors[1].x='+y)
for(let side of [0,1]){
 const [b,o,Q,E,H,F]=side?[1,0,'KeyO','KeyP','KeyL','KeyF']:[0,1,'KeyQ','KeyE','KeyH','KeyJ']
 let begin=()=>side?reset(19,6,540,1015):reset()
 begin();combo(b,3);sim(23);show('silvina'+side);sim(11);check('actors['+o+'].photo&&actors['+o+'].bind>0');combo(b,2);check('actors['+b+'].friend===7')
 begin();combo(b,2);sim(26);show('bioy'+side);check('extras.some(e=>e.kind==="film")');sim(22);check('actors['+o+'].hp<100')
 begin();run('actors['+b+'].hp=35');sim(32);check('actors['+b+'].split');show('dos'+side);combo(b);sim(25);show('libro'+side);check('missiles.some(m=>m.kind==="book")');sim(24);check('actors['+o+'].hp===85')
 begin();run('actors['+b+'].hp=33');sim(86);check('actors['+o+'].hp===100');sim(29);show('facon'+side);sim(7);check('actors['+o+'].hp===92')
 begin();run('actors['+b+'].hp=33');sim(44);key(F);sim(8);check('actors['+b+'].hp===26')
 begin();run('score=[1,1];actors['+b+'].hp=31;actors['+o+'].hp=5');sim(158);run('actors[winIndex].x=500;actors[1-winIndex].x=700;for(let k of finish9.list[2][1])stepInput9(codes9()[k])');check('screenName==="remate"&&finType===26')
 for(let i of [34,75,105,172,189]){run('finalTick='+i*2);show('sur'+side+'_'+i)}
 console.log('Jefe OK lado',b)
}
reset(17,19,361,554);combo();sim(9);key('KeyJ');sim(13);check('actors[0].hp===100&&actors[1].hp===76')
reset(18,19);key('KeyK');sim(44);combo();sim(46);check('actors[1].hp===82')
reset(19,17);combo(0,1);sim(18);key('ArrowUp');sim(34);check('actors[1].hp===100')
reset();run('mode=3');key('Digit4');sim(3);check('actors[0].split');key('Digit3');check('finType===26&&screenName==="remate"');key('Enter');check('screenName==="duelo"&&!actors[0].split')
console.log('Contrapunto, reproducción de patada, evasión de Enero y atajos OK')
})().catch(e=>{console.error(e.stack.slice(-820));process.exitCode=1})
