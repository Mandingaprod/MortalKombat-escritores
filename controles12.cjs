const fs=require('fs')
let parts=JSON.parse(fs.readFileSync('preparar.py','utf8').split('parts=')[1].split('\n')[0].replaceAll("'",'"')).filter(k=>k!=='entrada')
let js=parts.map(k=>fs.readFileSync(k+'.js','utf8')).join('\n')
new Function('places','assert',js+`
decor=()=>1;effect=tone=announce=strum=()=>{};sound=false;mode=1
function sim(n){for(let j=0;j<n;j++)simulate()}
function k(j,hold=false){press9('qa'+j,keys[0][j]);if(!hold)up(j)}
function up(j){releaseKey9('qa'+j)}
function setup(i,d=184,direction=1){
 p1=i;p2=(i+1)%20;newDuel();intro=0;actors.forEach((a,j)=>{a.d=direction*(j?-1:1);a.x=640-a.d*d/2})
}
let err=0,n=0
function ck(b,txt){
 n++;if(!b){err++;if(err<16)console.log(txt,p1,tick,actors.map(a=>[a.x,a.y,a.hp,a.attack,a.age,a.path12,a.ret12,a.stun].join('/')))}
}
for(let i=0;i<20;i++)for(let facing of [1,-1]){
 setup(i,176,facing);queueInput(actors[1],'kick');sim(4);k(7,true);k(facing===1?0:1);up(7);sim(32);ck(actors[0].hp===100&&actors[0].note==='ESQUIVA','patada larga')
 setup(i,180,facing);k(4);sim(10);k(5);sim(19);k(6);sim(26);ck(actors[0].path12==='PKC'&&actors[1].down,'PKC')
 setup(i,180,facing);k(3,true);k(6);sim(12);up(3);k(6);sim(14);k(3,true);k(5);sim(24);ck(actors[0].path12==='BCS'&&actors[1].down,'BCS')
 setup(i,231,facing);k(2);sim(20);k(3,true);k(5);up(3);sim(12);ck(actors[0].dive12&&actors[1].hp<=84,'patada')
 setup(i,206,facing);k(2);sim(19);k(3,true);k(4);up(3);sim(10);ck(actors[0].drop12&&actors[1].hp<=90,'puño')
 setup(i,176,facing);queueInput(actors[1],'jab');k(7,true);k(facing===1?0:1);up(7);sim(26);ck(actors[0].hp===100&&actors[0].lock12>0&&abs(actors[0].x-640)>178,'esquiva')
 setup(i,176,facing);k(facing===1?0:1,true);k(7);sim(5);ck(evading12(actors[0]),'esquiva inversa');connect(actors[1],actors[0],'power',-facing,210,12);ck(!actors[0].ret12&&actors[0].hp===88,'especial')
 setup(i,385,facing);k(4);sim(9);k(5);sim(15);k(6);sim(30);ck(actors[1].hp===100&&!actors[0].path12,'fallo')
}
console.log(n,'pruebas,',err,'fallos');assert.equal(err,0)
`)(require('./escenarios.json'),require('assert'))
