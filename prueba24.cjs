// Entradas físicas. Se prueba el mismo traductor que usan el teclado y los dos mandos.
const fs=require('fs'),assert=require('node:assert/strict')
const parts=JSON.parse(fs.readFileSync('preparar.py','utf8').split('parts=')[1].split('\n')[0].replaceAll("'",'"')).filter(k=>k!=='entrada')
let js=parts.map(k=>fs.readFileSync(k+'.js','utf8')).join('\n')
new Function('places','assert',js+`
decor=()=>1;effect=tone=announce=strum=()=>{};sound=false
const g=new Proxy({},{get:()=>()=>g}),createCanvas=()=>g;images=new Proxy({},{get:()=>g})
let especiales=0,remates=0,golpes=0
for(let dev=0;dev<5;dev++)for(let dir of [1,-1]){
 const pad=dev>=3,side=+(dev===2||dev===4),fila=pad?[14,15,12,13,0,1,2,6,3,11]:[
 ['KeyA','KeyD','KeyW','KeyS','KeyU','KeyI','KeyJ','KeyO','KeyK','KeyP'],
 ['KeyA','KeyD','KeyW','KeyS','KeyF','KeyG','KeyH','KeyR','KeyV','KeyE'],
 ['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','KeyJ','KeyK','KeyL','KeyU','KeyI','KeyY']][dev]
 const code=i=>pad?padCode9(fila[i],side):physical9(fila[i])
 const up=i=>releaseKey9('qa'+i)
 function tap(i,hold=false){press9('qa'+i,code(i),pad?side:-1);if(!hold)up(i)}
 function sim(n){for(let j=0;j<n;j++)simulate()}
 let a,b
 function setup(j=0,dist=178){
  mode=dev===0?3:1;lesson=-1;drill=0;p1=side?(j+1)%20:j;p2=side?j:(j+1)%20
  newDuel();intro=0;a=actors[side];b=actors[1-side]
  a.d=dir;b.d=-dir;a.x=640-dir*dist/2;b.x=640+dir*dist/2
 }
 const adelante=dir>0?1:0,atras=1-adelante
 function seq(s){
  const visible=txt9(s,dir,pad?3:dev).split('  ')
  for(const [i,v] of [...s].entries()){
   const idx=({'>':adelante,'<':atras,v:3,P:4,K:5,E:6})[v]
   const txt=pad?({0:'A',1:'B',2:'X',13:'Ab',14:'Izq',15:'Der'})[fila[idx]]:fila[idx].replace('Key','').replace('ArrowDown','Ab').replace('ArrowLeft','Izq').replace('ArrowRight','Der')
   assert.equal(visible[i],txt)
   tap(idx)
  }
 }
 for(let j=0;j<20;j++){
  for(const [boton,m,extra] of [[4,'jab'],[5,'kick'],[6,'body'],[8,'shin'],[4,'upper',3],[5,'sweep',3],[6,'cross',adelante]]){
   setup(j)
   if(extra!=null)tap(extra,true)
   tap(boton);sim(1);assert.equal(a.attack,m,[dev,dir,j,m].join('/'))
   if(extra!=null)up(extra)
   sim(attacks[m].first)
   assert(a.landed&&b.hp<100,m+' sin impacto')
   if(m==='upper')assert(b.vy>9&&b.down)
   if(m==='shin')assert(!b.down&&b.hurt==='body')
   golpes++
  }
  for(const [i,s] of sequences9[j].entries()){
   setup(j);seq(s);sim(1)
   if(j===6&&i>=2)assert.equal(a.friend,i===2?10:7)
   else {assert.equal(a.attack,'power');assert.equal(a.alt,i===1);assert.equal(a.arrow,i===2)}
   especiales++
  }
  for(const [id,s,dist] of finales9[j]){
   setup(j,dist===2?388:198);winIndex=side;startFinish9()
   seq(s);assert.equal(screenName,'remate');assert.equal(finType,id);remates++
  }
 }
 setup();tap(7,true);sim(3);assert.equal(a.guard,'high');up(7);sim(1);assert(!a.guard)
 setup();tap(9);sim(1);assert.equal(a.attack,'grab')
 setup();tap(atras,true);tap(7);up(atras);sim(4);assert(evading12(a))
 setup();tap(2);sim(20);tap(8);sim(1);assert(a.dive12)
 setup();tap(2);sim(20);tap(6);sim(1);assert(a.drop12)
 setup();tap(6);sim(7);tap(6);sim(7);tap(3,true);tap(5);up(3);sim(48);assert.equal(a.path12,'BCS')
 setup();tap(4);sim(7);tap(5);sim(7);tap(6);sim(48);assert.equal(a.path12,'PKC')
}
mode=1
for(const [attack,defend,hit] of [['upper','high',false],['shin','high',true],['shin','low',false],['body','high',true]]){
 p1=0;p2=1;newDuel();intro=0;const [a,b]=actors;a.x=520;b.x=700
 press9('def',keys[1][defend==='high'?7:3]);queueInput(a,attack)
 for(let i=0;i<14;i++)simulate()
 assert.equal(b.hp<100,hit,attack)
}
console.log(golpes,'ataques,',especiales,'especiales,',remates,'remates. Bloqueos, agarres, picadas y combos OK.')
`)(require('./escenarios.json'),assert)
