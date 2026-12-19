function reloj(x,y,k,t){
if(!k)return
glow(x,y,227,202,'#ffb743',k*.53);oval(x,y,103,103,'#191527',k*.82)
for(let z of [94,99,104])oval(x,y,z,z,'#f3b66c',k,2)
for(let j=0;j<60;j++){
let a=tau*j/60,r=j%5?84:73
line([x+cos(a)*r,y+sin(a)*r,x+cos(a)*89,y+sin(a)*89],j%5?1:4,'#eaba7b',k)}
for(let [m,r] of [[t,71],[t/12,56]])line([x,y,x+sin(m)*r,y-cos(m)*r],5,'#ffdfa2',k)
oval(x,y,7,7,'#ffdc9e',k)}
function redDeHilo(x,y,k){
if(k<=0)return
for(let j=0;j<14;j++){
let a=j*tau/14
let point=(b,r)=>[x+cos(b)*r*137*k,y+sin(b)*r*181*k]
line([x,y,...point(a,1)],2,'#f8f2e7',.78*k)
for(let l=1;l<=6;l++)line([...point(a,l/6),...point(a+pi/14,l*.146),...point(a+pi/7,l/6)],1.6,'#fffbda',.84*k)}}
function otherMove(a,b){
let t=a.age
if(a.who===14&&a.alt&&t===9){
 for(let n=0;n<3;n++)extras.push({kind:'charge',n,x:a.x-a.d*(240+196*n),side:a.side,d:a.d,t:-1,life:111})
}
if(a.who===14&&!a.alt){
if(t===6){a.invulnerable=17;tone(532,.38,.1,'sine',237)}
if(t>=10&&t<=23&&abs(a.x-b.x)>212)a.x+=14*a.d}
if(a.who===15&&t===18)extras.push({kind:'web',x:a.x+125*a.d,d:a.d,side:a.side,t:-1,life:77})
if(a.who===16&&t===12)extras.push({kind:'trap',x:b.x,d:a.d,side:a.side,t:-1,life:47})}
function otherStep(e,hits){
if(e.used||!['web','trap'].includes(e.kind))return
let a=actors[e.side],b=actors[1-e.side],t=e.t
if(e.kind==='web')e.x+=15*e.d
if(b.invulnerable||b.down)return
if(e.kind==='web'&&abs(b.x-e.x)<77&&b.y<100){e.used=true;hits.push([a,b,'power',e.d,266,9])}
if(e.kind==='trap'&&t===18&&abs(b.x-e.x)<136&&b.y<57){e.used=true;hits.push([a,b,'power',e.d,49,17]);if(!b.guard)b.vy=10}}
function otherPieces(front){
for(let a of actors){
if(a.who===14&&!a.alt&&a.attack==='power'){
let t=a.age
if(!front)reloj(a.origin+a.d*95,313,win(t,4,10,26,43),Math.min(11,t)*.64+S(t,25,43)*5)
else if(t>=19&&t<36){
let x=a.x+174*a.d,y=358,z=win(t,19,23,29,36)
line([x,y,x+a.d*173*z,y+32*z],8,'#291610')
line([x,y-2,x+a.d*173*z,y+30*z],2,gold)
oval(x+a.d*173*z,y+32*z,7,7,gold,z)}}
if(a.web&&front)redDeHilo(a.x,428,win(85-a.web,0,8,68,85))}
for(let e of extras){
if(e.kind==='trap'&&!front){
let u=win(e.t,0,11,29,47)
oval(e.x,630,172*u,21*u,'#100911')
obj('finq',e.t<11||e.t>37?0:1,e.x,634-(e.t<11||e.t>37?49:109),.54,.0,u)
sand(e.x,620,e.t-18,38)}
if(e.kind==='web'&&!e.used&&front){
let y=387-66*sin(e.t*.107)
glow(e.x,y,80,71,'#df587c',.54)
redDeHilo(e.x,y,.33)
for(let d of [-1,1])oval(e.x+d*11,y-4,16,8,'#ed4961')
oval(e.x,y+4,23,7,'#ac1b36');line([e.x-19,y,e.x+19,y],2,'#7c1427')}}}
