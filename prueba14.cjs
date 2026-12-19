const fs=require('fs')
let parts=JSON.parse(fs.readFileSync('preparar.py','utf8').split('parts=')[1].split('\n')[0].replaceAll("'",'"')).filter(k=>k!=='entrada')
let js=parts.map(k=>fs.readFileSync(k+'.js','utf8')).join('\n')
new Function('places','assert',js+`
decor=()=>1;effect=tone=announce=strum=()=>{};sound=false;mode=1
function sim(n){for(let j=0;j<n;j++)simulate()}
let checks=0
function armar(j,i,side,d,dx=602,n=1){
 p1=side?i:j;p2=side?j:i;newDuel();intro=0
 let a=actors[side],b=actors[1-side]
 a.x=640-d*dx/2;b.x=640+d*dx/2;a.d=d;b.d=-d
 for(let ch of sequences9[j][n]){
  let index=({v:3,'<':d===1?0:1,'>':d===1?1:0,P:4,K:5,E:6})[ch]
  press9('prueba',keys[side][index]);releaseKey9('prueba')
 }
 return [a,b]
}
for(let j of [0,11])for(let i=0;i<20;i++)for(let side of [0,1])for(let d of [1,-1]){
 let hp=j?81:79
 for(let dx of [166,602,1028]){
  let [a,b]=armar(j,i,side,d,dx)
  sim(j?85:68)
  assert(b.hp===hp&&b.down>0&&a.combo===(j?3:2)&&!missiles.length&&!sigils.length,j+' '+i+' '+dx+' '+b.hp+' '+a.combo+' '+b.down)
  sim(100);assert(!extras.length&&b.hp===hp);checks++
 }
 for(let ok of [true,false]){
  let [a,b]=armar(j,i,side,d)
  press9('def',keys[b.side][(ok===!!j)?3:7])
  sim(90);releaseKey9('def');assert(b.hp===(ok?100:hp));checks++
 }
 let [a,b]=armar(j,i,side,d,598,0)
 sim(65);assert(b.hp===(j?84:79),'anterior '+b.hp);checks++
 ;[a,b]=armar(j,i,side,d);b.hp=4;sim(j?52:40);assert(!b.hp&&ending);checks++
 ;[a,b]=armar(j,i,side,d,495);press9('fuga',keys[b.side][d===1?0:1]);sim(86);releaseKey9('fuga');assert(b.hp===100);checks++
 if(j){
  ;[a,b]=armar(j,i,side,d);sim(35);queueInput(b,'jump');sim(48);assert(b.hp===100,'salto '+i+' '+b.hp);checks++
 }
}
console.log(checks,'casos correctos')
`)(require('./escenarios.json'),require('assert'))
