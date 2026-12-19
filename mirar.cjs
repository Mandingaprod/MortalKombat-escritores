const {run,load,show,key}=require('./qa.cjs')
;(async()=>{
 await load()
 key('KeyG');key('KeyC')
 for(let t of [143,230,395,565,714,857]){run('gallery11.t='+t);show('work/cine'+t)}
 key('Escape');key('KeyC');show('work/help')
 run('mode=1;p1=5;p2=0;newDuel();intro=0;place=15;ground=decor(places[15]);escenaTick=164');show('work/ring')
})().catch(e=>{console.error(e.stack.slice(-550));process.exitCode=1})
