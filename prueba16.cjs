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
for(let i=0;i<20;i++)for(let side of [0,1])for(let d of [1,-1]){
 for(let dx of [171,600,1028]){
  const [a,b]=armar(1,i,side,d,dx)
  let initial=a.x,old=b.hp,changes=[]
  for(let t=0;t<114;t++){
   sim(1)
   if(b.hp!==old){changes.push(old-b.hp);old=b.hp}
  }
  assert(a.x===initial,'barco activado')
  assert.deepEqual(changes,[4,4,4,10]);assert(b.down&&a.combo===4&&a.total===22)
  sim(95);assert(!extras.length&&b.hp===78);checks++
 }
 for(let high of [true,false]){
  const [a,b]=armar(1,i,side,d)
  press9('def',keys[b.side][high?7:3]);sim(120);releaseKey9('def')
  assert.equal(b.hp,high?100:78);checks++
 }
 let [a,b]=armar(1,i,side,d,360,0)
 sim(55);assert(b.hp===79&&!extras.length,'Barco '+i+' '+b.hp);checks++
 ;[a,b]=armar(1,i,side,d);b.hp=4;sim(48);assert(!b.hp&&ending);checks++
 ;[a,b]=armar(1,i,side,d,619);sim(13);press9('salida',keys[b.side][d===1?0:1]);sim(122);releaseKey9('salida')
 assert.equal(b.hp,100,'salida '+i);checks++
 ;[a,b]=armar(1,i,side,d);sim(9);connect(b,a,'jab',-d,321);sim(110);assert(!extras.length&&b.hp===100);checks++
}
console.log(checks,'pruebas de Pizarnik correctas')
`)(require('./escenarios.json'),require('assert'))
