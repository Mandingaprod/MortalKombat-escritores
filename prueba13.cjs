const fs=require('fs')
let parts=JSON.parse(fs.readFileSync('preparar.py','utf8').split('parts=')[1].split('\n')[0].replaceAll("'",'"')).filter(k=>k!=='entrada')
let js=parts.map(k=>fs.readFileSync(k+'.js','utf8')).join('\n')
new Function('places','assert',js+`
decor=()=>1;effect=tone=announce=strum=()=>{};sound=false;mode=1
function sim(n){for(let j=0;j<n;j++)simulate()}
function armar(i,side,d,dx=602,n=1){
 p1=side?i:2;p2=side?2:i;newDuel();intro=0
 let a=actors[side],b=actors[1-side]
 a.x=640-d*dx/2;b.x=640+d*dx/2;a.d=d;b.d=-d
 for(let ch of sequences9[2][n]){
  let index=({v:3,'<':d===1?0:1,'>':d===1?1:0,P:4,K:5})[ch]
  press9('prueba',keys[side][index]);releaseKey9('prueba')
 }
 return [a,b]
}
let total=0
for(let i=0;i<20;i++)for(let side of [0,1])for(let d of [1,-1]){
 let [a,b]=armar(i,side,d)
 sim(60)
 assert.equal(a.x,640-d*301);assert.equal(b.hp,95);assert(b.lana&&b.bind>100)
 let x=b.x
 press9('huida',keys[1-side][d===1?0:1]);register9(1-side,4);sim(b.bind-1)
 assert(b.x===x&&b.bind===1&&!b.attack);sim(1);releaseKey9('huida')
 assert(!b.lana&&!b.bind&&b.x!==x);total++
 ;[a,b]=armar(i,side,d,172);sim(56)
 assert(b.lana&&b.hp===95);queueInput(a,'jab');sim(11);assert(!b.lana&&!b.bind&&b.hp<95);total++
 ;[a,b]=armar(i,side,d);press9('bloqueo',keys[1-side][7]);sim(73);releaseKey9('bloqueo')
 assert(!b.lana&&b.hp===100);total++
 ;[a,b]=armar(i,side,d,610,0);sim(64);assert(!b.lana&&b.hp===84&&a.d===-d);total++
 ;[a,b]=armar(i,side,d);b.hp=5;sim(55);assert(!b.lana&&b.hp===0&&ending);total++
}
let [a,b]=armar(2,0,1,854);sim(35);queueInput(b,'jump');sim(40);assert(!b.lana&&b.hp===100);total++
console.log(total,'casos OK')
`)(require('./escenarios.json'),require('assert'))
