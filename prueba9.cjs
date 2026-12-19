const {load,run,key,down,up,show,sim,assert}=require('./qa.cjs')
;(async()=>{
 await load()
 const chk=s=>assert(run(s),s)
 run('let fondoQA=decor(places[13]);decor=()=>fondoQA;sound=false')
 const setup=(i=0,j=1,m=1)=>run('mode='+m+';p1='+i+';p2='+j+';newDuel();intro=0')
 const finish=(side,score='[1,1]')=>{run('score='+score+';intro=0;actors['+(1-side)+'].hp=0');sim(18);chk('!!finish9&&screenName==="duelo"&&winIndex==='+side)}
 const send=s=>{for(let k of s){key(k);sim(1)}}
 setup();let bg=run('place')
 run('actors[1].hp=1;actors[0].x=640;actors[1].x=832');key('KeyF');sim(55);show('work/round1')
 chk('ending>0&&roundOnly&&score[0]===1&&!finish9');sim(60)
 chk('screenName==="duelo"&&round===2&&intro>0&&score[0]===1&&score[1]===0&&actors.every(a=>a.hp===100)&&place==='+bg)
 run('intro=0;roundTime=1;actors[0].hp=80');sim(101);show('work/round3')
 chk('round===3&&intro>0&&score.join("")==="11"')
 finish(0);show('work/finish');send(['KeyS','KeyD','KeyD','KeyH']);chk('screenName==="remate"&&finType===0');key('Enter');chk('screenName==="resultado"&&score.join("")==="21"')
 console.log('1–1, desempate y remate por teclado OK')
 setup();finish(1,'[0,1]');send(['KeyS','KeyD','KeyD','KeyH']);chk('finish9.seq===""')
 sim(209);chk('finish9&&!finish9.fall');sim(57);chk('finish9.fall&&actors[0].down>0');show('work/fall');sim(46);chk('screenName==="resultado"&&score[1]===2')
 setup();run('roundTime=1');sim(101);chk('round===1&&intro>0&&score.join("")==="00"')
 run('intro=0;score=[1,0];roundTime=1;actors[1].hp=35');sim(60);chk('screenName==="resultado"&&!finish9&&score[0]===2')
 console.log('2–0, vencimiento sin remate, empate, definición por tiempo OK')
 let ids=new Set()
 for(let i=0;i<20;i++)for(let side of [0,1])for(let reverse of [0,1]){
  for(let [id,seq,range] of run('finales9['+i+']')){
   setup(side?0:i,side?i:1);finish(side)
   run('actors[winIndex].x='+(reverse?975:305)+';actors[1-winIndex].x='+(reverse?305:975)+';startFinish9();draw()')
   let combo=run('Array.from("'+seq+'",k=>codes9()[k])')
   if(range){send(combo);chk('!!finish9&&finish9.wait>0')
    down(run('codes9()[">"]'));sim(range===1?85:53);up(run('codes9()[">"]'))
    chk('dist9('+range+')===0')}
   send(combo);chk('screenName==="remate"&&finType==='+id);run('draw()');key('Enter')
   ids.add(id)
  }
 }
 assert.equal(ids.size,27);console.log('27 remates por ambos jugadores en las dos orientaciones. 108 combinaciones verificadas, con distancia.')
 setup(6,3,3);key('Digit5');show('work/borges');chk('finish9.list.length===3')
 key('Escape');sim(60);chk('screenName==="pausa"&&finish9.t===0');key('Escape');send(['KeyS','KeyA','KeyD','KeyH']);chk('screenName==="remate"&&finType===7')
 key('Enter');chk('mode===3&&screenName==="duelo"&&!finish9')
 console.log('Ensayo, pausa, vuelta a práctica OK')
})().catch(e=>{console.error(e.stack.slice(-800));process.exitCode=1})
