const {load,run,show,key,sim,down,up,assert,nodes}=require('./qa.cjs'),can=require('@napi-rs/canvas'),fs=require('fs')
;(async()=>{
await load();run('goTo("inicio");openLab()')
let sheet=can.createCanvas(1280,20*123),cv=sheet.getContext('2d')
const frames=['{move:1,walk:88}','{attack:"jab",age:7}','{attack:"cross",age:9}','{attack:"kick",age:15}','{attack:"body",age:8}','{attack:"sweep",age:17}','{y:0,guard:"low",low:5}','{stun:11,hurt:"head"}','{down:39}','{down:26}']
for(let j=0;j<20;j++){
 for(let [k,a] of frames.entries()){
  run('rect(0,0,W,H,"#423d48");drawActor({...fighter('+j+',0),x:640,...'+a+'})')
  cv.drawImage(nodes.game,378,178,524,493,128*k,j*123,128,123)
 }
}
fs.writeFileSync('work/all.jpg',sheet.toBuffer('image/jpeg',91))
})().catch(e=>{console.error(e.stack.slice(-680));process.exitCode=1})
