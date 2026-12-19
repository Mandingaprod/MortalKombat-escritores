const {load,run,key,down,up,sim,show,assert,combo}=require('./qa.cjs')
;(async()=>{
await load()
run('let bg10=decor(places[13]);decor=()=>bg10; sound=false;function check10(i,j,dx=166,m=1){mode=m;p1=i;p2=j;lesson=-1;drill=0;newDuel();intro=0;actors[0].x=640-dx/2;actors[1].x=640+dx/2}')
let chk=s=>{if(!run(s)){console.log(run('JSON.stringify({tick,lesson,completed,clinch:!!clinch,actors})'));throw Error(s)}}
let setup=(i,j,dx=166,m=1)=>run('check10('+[i,j,dx,m]+')')
show('work/home');key('KeyQ');show('work/taller');chk('mode===3&&lesson===0')
key('KeyU');sim(9);key('KeyU');sim(11);key('KeyI');sim(24);chk('completed>0&&actors[1].hp===70')
function next(n){sim(run('completed+freeze+1'));chk('lesson==='+n)}
next(1);down('KeyS');key('KeyI');sim(17);up('KeyS');chk('completed>0')
next(2);key('KeyP');sim(14);show('work/agarre');sim(14);chk('completed>0')
next(3);sim(56);down('KeyO');sim(5);show('work/justo');up('KeyO');chk('completed>0');next(-1)
console.log('Guía completa')
for(let i=0;i<20;i++){
 let j=(i+1)%20
 setup(i,j);down('ArrowDown');key('KeyH');sim(23);chk('actors[1].hp===100')
 setup(i,j);down('KeyD');key('KeyW');sim(12);key('KeyG');sim(13);sim(run('27-tick+freeze'));chk('actors[0].x>640&&actors[0].y>110')
 setup(i,j);down('KeyU');key('KeyE');sim(27);chk('actors[1].hp===86&&actors[1].down>0')
 setup(i,j);down('ArrowDown');key('KeyE');sim(28);chk('actors[1].hp===86&&!clinch')
 setup(i,j);key('ArrowUp');key('KeyE');sim(28);chk('actors[1].hp===100&&!clinch')
 setup(i,j);key('KeyY');sim(15);key('KeyE');sim(17);chk('actors[0].hp===100&&!clinch')
 setup(i,j,222);key('KeyE');sim(15);key('KeyJ');sim(12);chk('actors[0].hp==='+ (j===18?87:90))
 setup(i,j,208);key('KeyK');sim(10);down('KeyR');sim(4);chk('actors[0].note==="BLOQUEO JUSTO"');up('KeyR');key('KeyF');sim(18);chk('actors[1].hp===93')
}
console.log('20 × 8 casos de combate')
for(let i of [5,18])for(let side of [0,1])for(let rev of [0,1])for(let edge of [0,1])for(let guard of [0,1]){
 setup(side?0:i,side?i:0,edge?1028:640)
 if(rev)run('actors.forEach(a=>{a.d=-a.d;a.x=1280-a.x})')
 if(guard)down(side?'KeyR':'KeyU')
 combo(side,1)
 for(let n=1;n<=143;n++){sim(1);if(!side&&!rev&&!guard&&!edge&&[22,32,41,44,50,61,72,81,97].includes(n))show('work/pr'+i+'_'+n)}
 chk('!extras.length&&actors['+(1-side)+'].hp==='+ (guard?97:i===5?81:80))
}
console.log('32 casos de Rocambole y Plata quemada')
setup(5,18,620);combo(0,1);sim(23);key('ArrowUp');sim(70);chk('actors[1].hp===100')
setup(18,5,620);combo(0,1);sim(29);key('ArrowUp');sim(79);console.log('Salto ante billetes',run('actors[1].hp'))
console.log('OK')
})().catch(e=>{console.error(e.stack.slice(-460));process.exitCode=1})
