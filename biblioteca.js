// Historias de tres segundos, una por lado. Cada posición conserva la acción original.
let recordings=[[],[]]
function savePoses(){
for(let a of actors){
let row=recordings[a.side]
let sample={x:a.x,y:a.y,m:a.attack,t:a.age,move:a.move,walk:a.walk,guard:a.guard,down:a.down,stun:a.stun}
row.push(sample);if(row.length>180)row.shift()}}
function libraryMove(a,b){
const d=a.d,t=a.age,z={side:a.side,d,x:a.x,t:-1,life:80}
if(a.who===10&&t===17){
let history=recordings[b.side].map(h=>({...h})),prev=history[0]||{x:b.x,y:0}
let tape=Array.from({length:180-history.length},()=>({...prev,m:'',t:0})).concat(history)
let hits=[]
for(let j=0;j<tape.length;j++){
let {m,t}=tape[j];if(m&&t===attacks[m].first&&(!hits.length||j-hits[hits.length-1]>=20))hits.push(j)}
hits=hits.slice(-3)
if(!hits.length)hits=[17]
extras.push({...z,kind:'film',life:198,tape,hits,origin:b.x})
}
if(a.who===11&&!a.alt&&t===11)extras.push({...z,kind:'door',x:b.x+d*88,target:b.x,life:51})
if(a.who===12&&a.alt&&t===19)extras.push({...z,kind:'tunnel',x:a.x+93*d,target:b.x,life:60})
if(a.who===13&&t===19)extras.push({...z,kind:'fruit',x:a.x+165*d,target:b.x,life:139})
if(a.who===3&&a.alt&&t===19)extras.push({...z,kind:'bird',x:a.x+88*d,life:88})
}
function filmX(e,n){
return e.origin-e.d*181+Math.max(-145,Math.min(145,e.tape[0].x-e.tape[n].x))}
function pieceStep(e,hits){
if(e.used)return
let a=actors[e.side],b=actors[1-e.side],t=e.t,d=e.d
if(!a||!b)return
if(e.kind==='bird')e.x+=13*d
if(e.kind==='tunnel')e.now=e.x+(e.target-e.x)*S(t,0,29)
if(e.kind==='fruit')e.now=e.x+(e.target-e.x)*clamp(t/24)
if(b.down||b.invulnerable)return
function strike(z,amount,dir=d){e.used=true;hits.push([a,b,'power',dir,z,amount,false,e.kind])}
if(e.kind==='film'&&e.hits.includes(t)){
let gap=(b.x-filmX(e,t))*d
if(gap>=-38&&gap<306&&abs(b.y-e.tape[t].y)<126){
let last=t===e.hits[e.hits.length-1]
hits.push([a,b,'power',d,284,last?17-3*(e.hits.length-1):6,false,'morel'])}}
if(e.kind==='door'&&t===17&&abs(b.x-e.target)<151&&b.y<112)strike(270,16,-d)
if(e.kind==='bird'&&abs(e.x-b.x)<68&&b.y<110)strike(307,7)
if(e.kind==='tunnel'&&t>=28&&t<42&&abs(e.now-b.x)<115&&b.y<44)strike(52,18)
if(e.kind==='fruit'&&t>=24&&abs(e.now-b.x)<91&&b.y<47){
 e.used=true;e.hit=t;e.life=t+40;e.blocked=!!b.guard
 hits.push([a,b,'power',d,67,t<=25?26:13,false,'lemon'])
}
}
function drawFilm(e){
let n=Math.max(0,Math.min(179,e.t)),a=actors[1-e.side],x=filmX(e,n),v=e.tape[n],d=e.d
if(jefe21(actors[e.side]))proyeccion27(e)
let amt=win(e.t,0,9,174,197)
if(!amt)return
let h=e.hits.find(t=>n>=t-5&&n<t+7),p=h!==undefined?(v.m==='kick'?4:v.m==='sweep'?5:v.m==='body'?1:0):2
let k='golpe'
if(h===undefined){
if(v.y>40){k='paso';p=4}
else if(v.move){k='paso';p=Math.floor(abs(v.walk)/34)%3}
else if(v.guard==='low'){k='caida';p=2}
else if(v.down){k='caida';p=4}
else if(v.stun){k='caida';p=0}}
let xx=e.x+d*75,yy=290
g.save();g.beginPath();g.moveTo(xx,yy);g.lineTo(x+d*120,209-v.y);g.lineTo(x+d*120,641-v.y);g.closePath();g.fillStyle='#ffe48a42';g.fill()
glow(x,435-v.y,191,243,'#ffc55d',.56*amt)
g.filter='sepia(1)';person(k+a.who,p,x,d,.815,.72*amt,641-v.y,true);g.restore()
for(let j=0;j<80;j++)rect(x-121,244+j*4.9-v.y,242,1,'#ffe8ab',amt*.23)
rect(x-93,164,186,29,'#0c101b',amt*.8);textAt('PROYECCIÓN  ·  '+(n/60).toFixed(1).replace('.',',')+' s',x,184,16,gold)}
function setPieces(front){
for(let e of extras){
let t=e.t,d=e.d
if(!front&&e.kind==='door'){
let v=win(t,0,15,22,49),x=Math.max(114,Math.min(1166,e.x))
g.save();g.translate(x,0);g.scale(d,1);door(0,641,279,449,v,true,v);g.restore()
if(t>=16)burst(e.target,365,t-17,37,gold,.64)}
if(front&&e.kind==='film')drawFilm(e)
if(!front)continue
if(e.kind==='bird'&&!e.used){
let y=306-67*sin(t*.095)
glow(e.x,y,73,55,'#fff457',.72);g.save();g.translate(e.x,y);g.scale(d,1);prop(t%8<4?3:4,0,0,.2);g.restore()}
if(e.kind==='fruit')lemon9(e)
if(e.kind==='tunnel'){
let k=win(t,1,11,36,56)
for(let j=0;j<34;j++){
let x=e.x+(e.now-e.x)*j/34,y=636-12*rand(j)
line([x-8,y,x,y-8,x+11,y+1],5,'#21150f',k)}
oval(e.now,634,91*k,12*k,'#150f11')
for(let i=0;i<40;i++)rect(e.now+(rand(i+42)-.5)*153,628-61*rand(i)*abs(sin(t*.12+i)),3+i%6,4+i%7,i%2?'#aa7743':'#472d1c',k)}}
if(!front)return
for(let a of actors){
if(a.cage){let k=win(80-a.cage,0,10,65,80);prop(2,a.x,644-136*k,.55*k,0,k)}
if(a.who===12&&a.attack==='power'&&!a.alt){
let t=a.age,k=win(t,15,26,31,44)
if(!k)continue
let x=a.x+129*a.d,y=339,w=Math.min(580,abs(a.x-actors[1-a.side].x)-89)
for(let j=0;j<470;j++){
let z=(rand(j)+t*.08)%1
oval(x+a.d*z*w*k,y+sin(j*21+t*.1)*(14+z*39)*rand(j+9),1+rand(j)*3,2,'#f3f7ff',k)}
line([x,y,x+a.d*w*k,y],4,'#fffdf7',k)}}}
