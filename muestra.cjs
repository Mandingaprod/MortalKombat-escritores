const {load,run,show,key,sim,down,up,assert,nodes}=require('./qa.cjs'),can=require('@napi-rs/canvas'),fs=require('fs')
;(async()=>{
await load();show('work/portada')
key('KeyV');assert.equal(run('screenName'),'estudio')
const total=run('Object.keys(atlas9).filter(x=>/^B/.test(x)&&atlas9["A"+x.substr(1)]).length')+1
let plan=can.createCanvas(1080,Math.ceil(total/5)*231),cv=plan.getContext('2d')
for(let j=0;j<total;j++){
 run('changeClip(0);lab.frame=17;draw()')
 cv.drawImage(nodes.game,743,137,432,461,j%5*216,Math.floor(j/5)*231,216,231)
 if([0,1,2,3,7,11,14].includes(j))show('work/v'+j)
 let counts=run(`(()=>{
 let used=new Set()
 for(let i=0;i<count9();i++){
 changeClip(i)
 for(let f=0;f<series8[i].frames.length;f++){
  let a={...series8[i].frames[f].a,who:lab.who}
  if(a.who){
   let [id,n,h,p,x,y]=pose9(a)
   assert(!!atlas9[id],id)
   assert(atlas9[id].cells[n].every(Number.isFinite)&&Number.isFinite(h+p+x+y))
   used.add(id+':'+n)
  }
  if(f===30){lab.frame=f;draw()}
 }
 }
 return used.size
})()`)
 console.log(j,counts);key('ArrowDown')
}
fs.writeFileSync('work/elenco.jpg',plan.toBuffer('image/jpeg',90))
run('lab.who=0;changeClip(1)')
for(let k of [1,5]){
 let b=can.createCanvas(1080,600),c=b.getContext('2d')
 run('changeClip('+k+')')
 for(let n=0;n<15;n++){
  run('lab.frame='+(k===1?8+Math.round(n*1.65):17+Math.round(n*2.9))+';draw()')
  c.drawImage(nodes.game,640,139,640,444,n%5*216,Math.floor(n/5)*180,216,150)
 }
 fs.writeFileSync('work/sar'+k+'.jpg',b.toBuffer('image/jpeg',90))
}
})().catch(e=>{console.error(e.stack.slice(-680));process.exitCode=1})
