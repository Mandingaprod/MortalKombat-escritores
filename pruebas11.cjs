const {load,run,assert,key,sim,show,down,up}=require('./qa.cjs')
;(async()=>{
 await load()
 function cruzar(){
  const dir=run("actors[0].d")>0?'KeyD':'KeyA'
  down(dir);key('KeyH');up(dir)
 }
 run('let back11=decor(places[5]);decor=()=>back11;function duel11(a,b,dist=205,dir=1){mode=1;p1=a;p2=b;newDuel();intro=0;actors[0].x=640-dist/2*dir;actors[1].x=640+dist/2*dir;actors[0].d=dir;actors[1].d=-dir}')
 function init(i,dist=200,d=1,j=0){run('duel11('+[i,j,dist,d]+')')}
 function ck(s){if(!run(s)){console.log(run('JSON.stringify(actors)'));process.exitCode=1;console.log('FALLO',s)}}
 for(let dir of [-1,1]){
  let ahead=dir===1?'KeyD':'KeyA'
  init(0,185,dir);down('KeyP');down('KeyR');key('KeyJ');sim(11);ck('Math.abs(actors[0].vx)<1.4&&actors[0].hp===100')
  init(1,450,dir);key('KeyF');sim(15);ck('!actors[0].attack')
  init(2,270,dir);cruzar();sim(10);ck('actors[1].hp===92')
  init(3,202,dir);key('KeyW');sim(31);key('KeyG');sim(20);ck('actors[1].hp===81')
  init(4,188,dir);cruzar();sim(9);ck('actors[1].hp===88')
  init(5,197,dir);run('actors[0].hp=35');key('KeyF');sim(7);ck('actors[1].hp===91')
  init(6,190,dir);run('actors[0].friendCD=204');key('KeyJ');sim(4);down('KeyR');sim(3);ck('actors[0].friendCD===102')
  init(7,340,dir);down('KeyS');key('KeyG');sim(30);ck('!actors[0].attack')
  init(8,185,dir);down('KeyR');key('KeyJ');sim(6);ck('Math.abs(actors[1].vx)===9')
  init(9,440,dir);key('KeyW');sim(46);ck('!actors[0].y&&actors[0].land===1')
  init(10,174,dir);key('KeyJ');sim(40);key('KeyF');sim(10);ck('actors[1].hp===90')
  init(11,277,dir);key('KeyG');sim(15);ck('actors[1].hp===82')
  init(12,188,dir);down('KeyS');key('KeyG');sim(17);ck('actors[0].rush11>tick&&marcha(actors[0],true)>7')
  init(13,187,dir);key('KeyH');sim(9);ck('actors[1].stun===27')
  init(14,206,dir);key('KeyE');sim(26);ck('actors[1].hp===86')
  init(15,197,dir);key('KeyF');sim(9);key('KeyF');sim(11);ck('actors[1].stun>=29')
  init(16,210,dir);key('KeyG');sim(14);ck('Math.abs(actors[1].vx)>21')
  init(17,190,dir);key('KeyK');sim(10);down('KeyR');sim(5);up('KeyR');cruzar();sim(19);ck('actors[1].hp===88')
  init(18,222,dir);key('KeyY');sim(14);key('KeyF');sim(8);ck('actors[1].hp===87')
  init(19,355,dir);down(ahead);sim(16);up(ahead);key('KeyF');sim(8);ck('actors[1].hp===93')
  console.log('20 estilos OK',dir)
 }
 run('captureSound=s=>assert(s.every(Number.isFinite));for(let n=0;n<20;n++){for(let t=0;t<200;t++)sonidoEscena11(n,t)}')
 console.log('Audio OK')
})().catch(e=>{console.log(e.stack.slice(-450));process.exitCode=1})
