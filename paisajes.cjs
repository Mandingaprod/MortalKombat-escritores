const {load,run,assert,key,sim,show,down,up,nodes}=require('./qa.cjs')
;(async()=>{
 await load()
 const chk=s=>assert(run(s),s)
 show('work/inicio')
 key('KeyG');chk('screenName==="galeria"');key('ArrowLeft');chk('gallery11.n===19');key('ArrowRight')
 key('Space');chk('gallery11.paused');key('Space');key('Enter');chk('gallery11.clean');key('Enter')
 const screens=[]
 for(let n=0;n<20;n++){
  chk('gallery11.n==='+n)
  run('gallery11.t=102');show('work/gal'+n)
  run('gallery11.t=147;draw()')
  const a=Buffer.from(nodes.game.data())
  run('gallery11.t=193;draw()')
  const b=nodes.game.data()
  let count=0
  for(let i=0;i<b.length;i+=4)if(Math.abs(a[i]-b[i])>5||Math.abs(a[i+1]-b[i+1])>5)count++
  screens.push(count)
  key('ArrowRight')
 }
 console.log('Píxeles distintos',screens.join(' '));assert(Math.min(...screens)>100)
 key('Escape');key('Enter');key('ArrowRight');show('work/select1');key('ArrowRight');show('work/select2')
 key('Escape');key('KeyQ');chk('lesson===0');key('KeyQ')
 let p=run('place')
 key('PageDown');chk('place==='+((p+1)%20));key('PageUp');chk('place==='+p)
 for(let n=0;n<20;n++){run('place='+n+';ground=decor(places[place]);escenaTick=101');sim(4);show('work/ring'+n)}
 console.log('OK')
})().catch(e=>{console.error(e.stack.slice(-520));process.exitCode=1})
