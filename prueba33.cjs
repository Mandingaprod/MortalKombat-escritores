// Casos del video y comprobaciones geométricas a 60 Hz sin navegador.
const fs=require('node:fs'),assert=require('node:assert/strict')
const parts=JSON.parse(fs.readFileSync('preparar.py','utf8').split('parts=')[1].split('\n')[0].replaceAll("'",'"')).filter(k=>k!=='entrada')
const js=parts.map(k=>fs.readFileSync(k+'.js','utf8')).join('\n')
new Function('places','atlas9','atlas8','Math','assert',js+`
decor=()=>1;effect=tone=announce=strum=()=>{};sound=false;mode=0
let sem,pruebas=0
Math.random=()=>((sem=Math.imul(sem,1664525)+1013904223>>>0)/4294967296)
for(const [j,dx,seed,meta] of [[18,220,9,'bloqueo'],[9,210,42,'esquiva'],[5,315,1,'avance'],[12,260,1,'cebo']]){
 difficulty=1;p1=0;p2=j;place=13;newDuel();intro=0
 const [a,b]=actors;a.x=490;b.x=a.x+dx
 const datos={}
 sem=seed
 for(let f=0;f<105;f++){
  if(!f&&(j===18||j===9))queueInput(a,'kick')
  simulate()
  if(b.guardHit)datos.bloqueo=true
  if(b.ret12)datos.esquiva=true
  if(b.x<735)datos.avance=true
  if(b.lectura33?.cebo)datos.cebo=true
 }
 assert(datos[meta]&&b.hp===100&&a.hp<100,meta)
 begin(true);assert(!actors[1].lectura33)
}
for(let j=0;j<20;j++){
 const b=fighter(j,1),a=fighter(0,0)
 a.attack='kick';a.age=3;a.turn=1
 difficulty=2;tick=1
 assert(!lectura33(b,a,212))
 assert(!b.ret12&&!b.queue.length&&!b.guard)
 for(let m of ['kick','jab','cross','body','sweep','shin','upper']){
  for(let dist of [155,195,240,276])for(let guard of [false,true])for(let edad=attacks[m].first;edad<=attacks[m].last;edad++){
   let puntos=[]
   for(let d of [1,-1]){
    Object.assign(b,{x:640,d,attack:m,age:edad})
    Object.assign(a,{x:640+d*dist,d:-d,attack:'',guard:guard?attacks[m].level:''})
    let [x,y]=altura33(b,a,m,d,attacks[m].z,guard)
    assert((x-b.x)*d>0&&(x-b.x)*d<dist&&y>=641-tall9[a.who]&&y<641)
    puntos.push([x,y]);pruebas++
   }
   assert(Math.abs(puntos[0][0]+puntos[1][0]-1280)<.001&&puntos[0][1]===puntos[1][1])
  }
 }
}
console.log(pruebas,'puntos de contacto, simetría, reacción diferida, reinicio y cuatro duelos OK')
`)(require('./escenarios.json'),require('./elenco.json'),require('./atlas.json'),Object.create(Math),assert)
