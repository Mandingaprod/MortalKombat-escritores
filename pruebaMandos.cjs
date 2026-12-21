const {load,run,key,sim,show,ctx,assert,combo}=require('./qa.cjs')
;(async()=>{
 await load()
 run('let fondoQA=decor(places[13]);decor=()=>fondoQA;let host9=0;function setup9(i,j=1,m=3){mode=m;p1=i;p2=j;newDuel();intro=0;actors[0].x=300;actors[1].x=810}')
 let pad={index:0,connected:true,axes:[0,0],buttons:Array.from({length:17},()=>({pressed:false,value:0}))},all=[pad]
 ctx.navigator={getGamepads:()=>all}
 let poll=()=>run('poll9()'),tap=n=>{pad.buttons[n].pressed=true;poll();pad.buttons[n].pressed=false;poll()}
 key('KeyZ');show('work/tecnicas');key('Escape');key('KeyC');show('work/ayuda');key('Escape')
 tap(0);tap(0);tap(0)
 assert(run('screenName==="duelo"&&p1===0'))
 sim(run('intro')+1);pad.axes[0]=.83;poll();sim(7);pad.axes[0]=0;poll();assert(run('actors[0].x>340'))
 for(let i of [13,15,15,0])tap(i)
 sim(3);assert(run('actors[0].attack==="power"'))
 all=[];poll();assert(run('screenName==="pausa"&&!held.size'))
 run('goTo("inicio");setup9(0)')
 all=[pad];poll();tap(7);assert(run('finish9!==null'))
 for(let i of [13,15,15,2])tap(i)
 assert(run('screenName==="remate"'));tap(0)
 for(let [code,a] of [['KeyU','jab'],['KeyI','kick'],['KeyJ','body'],['KeyK','shin']]){
  run('setup9(0)');key(code);sim(2);assert.equal(run('actors[0].attack'),a)
 }
 run('setup9(0)');key('KeyS');sim(22);key('KeyD');key('KeyD');key('KeyU');sim(2);assert(run('actors[0].attack==="jab"'))
 console.log('OK mando simulado, recorrido de menú, analógico, desconexión y remate. U I J K y rechazo por demora.')
 let total=0
 for(let j=0;j<20;j++)for(let n=0;n<run('sequences9['+j+'].length');n++)for(let side of [0,1])for(let orientation of [0,1]){
  run('setup9('+(side?1:j)+','+(side?j:1)+',1);if('+orientation+'){actors[0].x=810;actors[1].x=300;actors[0].d=-1;actors[1].d=1}')
  combo(side,n);sim(2)
  let a=run('actors['+side+']')
  if(j===6&&n>=2)assert.equal(a.friend,n===2?10:7)
  else {assert.equal(a.attack,'power');assert.equal(a.alt,n===1);assert.equal(a.arrow,n===2)}
  total++
 }
 console.log('Secuencias en ambos sentidos y para ambos jugadores',total)
 for(let [i,n,len] of [[8,0,61],[8,2,82],[6,1,146],[13,0,82],[19,0,97],[19,1,73],[14,1,108],[17,1,266]]){
  run('setup9('+i+',4,1)');combo(0,n);let old=100,story=[]
  for(let t=1;t<=len;t++){
   sim(1);let hp=run('actors[1].hp')
   if(hp!==old){story.push([t,hp]);old=hp}
   if(t===30&&i===8&&!n)assert(run('actors[1].bind>65'))
   if([24,28,37,41,49,55,64,78,90,108,205,218].includes(t))show('work/x'+i+'_'+n+'_'+t)
  }
  console.log(i,n,story.flat().join(' '))
 }
 for(let [j,n,t] of [[8,1,45],[8,1,142],[6,2,95]]){
  run('setup9('+j+')');key('Digit'+n);run('finalTick='+2*t);show('work/fin'+j+'_'+t)
 }
 console.log('OK')
})().catch(e=>{console.error(e.stack.slice(-610));process.exitCode=1})
