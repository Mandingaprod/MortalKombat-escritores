let gates=[],foams=[],ties=[]
function specialAction(a,b){
if(a.who===2){
if(a.alt)return lanzarLana(a)
if(a.age===5){gates.push({x:a.x,t:0,d:a.d});tone(190,.43,.07,'sine',602)}
if(a.age===15)a.invulnerable=11
if(a.age===20){
let d=a.d
if(d>0)b.x=Math.min(b.x,972)
else b.x=Math.max(b.x,308)
a.x=b.x+178*d;a.d=-d;a.vx=0
if(!b.attack)b.d=d
gates.push({x:a.x,t:7,d:a.d});tone(620,.28,.064,'sine',192)}
}else if(a.who===3&&a.age===20){
missiles.push({side:a.side,wave:true,x:a.x+a.d*126,d:a.d,t:0});effect('invoke',0,.85)
}else if(a.who===4&&a.age===13){ties.push({side:a.side,t:0});tone(128,.16,.05,'sine',456)}}
function drawGate(o){
let k=win(o.t,0,9,26,43);if(k<.001)return
let x=o.x;glow(x,640,255*k,32,'#ffc561',.8)
g.save();g.translate(x,642);g.scale(k,1)
g.beginPath();g.moveTo(-115,0);g.lineTo(-115,-343);g.arc(0,-343,115,pi,2*pi);g.lineTo(115,0);g.closePath()
g.strokeStyle='#eaa656';g.lineWidth=17;g.stroke();g.lineWidth=7;g.strokeStyle='#fff4bb';g.stroke();g.clip()
g.drawImage(images.D,o.d===1?0:412,670,392,655,-115,-458,230,458)
rect(-116,-458,232,458,'#ffd699',.15);g.restore()
for(let i=0;i<55;i++){let h=(rand(i)*521+o.t*6)%462,xx=x+(i%2?1:-1)*k*(112+rand(i+71)*18)*Math.sqrt(1-clamp((h-342)/120)**2)
line([xx,642-h,xx+sin(i)*3,633-h],2,'#ffeacf',k*.83)}}
let waveTile
function drawWave(o,foam=false){
let t=o.t
if(!waveTile)waveTile=createCanvas(512,512)
let m=waveTile.getContext('2d');m.clearRect(0,0,512,512)
let v=foam?4+S(t,0,15):Math.min(3,t/8),n=Math.floor(v)
for(let i of [n,n+1]){
if(i>5)continue
m.globalAlpha=1-abs(v-i);m.drawImage(images.movola,512*(i%3),512*Math.floor(i/3),512,512,0,0,512,512)}
m.globalCompositeOperation='destination-in';m.globalAlpha=1
m.fillStyle=grad(m.createLinearGradient(0,0,127,0),['#0000','#0009','#000']);m.fillRect(0,0,512,512)
m.fillStyle=grad(m.createLinearGradient(457,0,512,0),['#000','#000a','#0000']);m.fillRect(0,0,512,512)
m.fillStyle=grad(m.createLinearGradient(0,411,0,490),['#000','#0008','#0000']);m.fillRect(0,0,512,512);m.globalCompositeOperation='source-over'
g.save();g.translate(o.x,641);g.scale(o.d,1);g.globalAlpha=foam?1-S(t,10,22):.92
g.drawImage(waveTile,-369,-448,510,510)
for(let j=0;j<42;j++){let a=(rand(j+431)+t*.033)%1,b=rand(j+116)
oval(55-349*a,1-131*b*sin(pi*a),3,2,'#d6ffff',1-a)}
g.restore()
if(foam)burst(o.x,548,t,93,'#c9fffe',.92)}
function drawTies(){
for(let o of ties){
let a=actors[o.side],b=actors[1-o.side],d=a.d
if(a.attack!=='power')continue
let len=win(o.t,0,10,11,18)
let x1=a.x+d*(a.age<21?70:146),y1=a.age<21?297:360
let x2=x1+d*Math.min(418,Math.max(40,abs(x1-b.x)))
for(let side of [-1,1])for(let i=-1;i<7;i++){
let pts=[]
for(let j=0;j<=30;j++){
let t=j/30*len
pts.push(x1+(x2-x1)*t,y1+(433-y1)*t+side*sin(t*pi)*(27+27*sin(t*6+o.t*.4))+i*1.8)}
line(pts,i<0?15:2,i<0?'#433628':i%2?'#fff2c8':'#b3ac9e',len)}}
for(let b of actors)if(b.bind&&!b.lana&&!b.glare9&&!b.photo&&!b.cage&&!b.web){
let x=b.x
for(let y of [390,427,465,502])for(let j=-1;j<7;j++){
let pts=[]
for(let k=0;k<=21;k++){let a=k/21*pi;pts.push(x+cos(a)*103,y+23*sin(a)+14*cos(a)+j*1.6)}
line(pts,j<0?16:2,j<0?'#49372d':j%2?'#fff2c8':'#bcb4a5')}
glow(x,452,120,125,'#ffc357',.10+.08*sin(tick*.15))}}
let extras=[]
function newAction(a,b){
let n=a.who,t=a.age,d=a.d
if(n===5&&a.alt){if(t===15)summon10(a,b);return}
if((n===5&&t===20)||(n===8&&t===23&&a.arrow)){
missiles.push({side:a.side,kind:n===5?'rose':'arrow',x:a.x+d*138,d,t:0})
tone(n===5?370:850,.23,.06,'triangle',110)}
if(n===6){
if(t>=8&&t<20)a.x+=d*9
if(t===20)extras.push({kind:'twin',x:a.x,d,side:a.side,t:-1,life:84})}
if(n===7&&t===22){extras.push({kind:'flash',x:a.x+92*d,d,t:0,life:13});tone(1227,.091,.052)}
if(n===9&&!a.alt){
if(t===12){a.invulnerable=16;extras.push({kind:'pages',x:a.x,t:0,life:27})}
if(t===23){
a.x=b.x-184*d
if(a.x<126||a.x>1154){a.d=-d;a.x=b.x+184*d}
a.vx=0;extras.push({kind:'pages',x:a.x,t:0,life:27})}}
}
function extraHit(a,b,hits){
let t=a.age,dx=(b.x-a.x)*a.d
if(dx<0||b.y>118)return
if(a.who===8&&!a.alt&&!a.arrow&&t===25&&dx<798){
 a.landed=true;hits.push([a,b,'power',a.d,319,10,false,'glare'])
}
let on=a.who===6&&!a.alt&&t===20&&dx<342||a.who===7&&t===22&&dx<513||a.who===9&&(a.alt?t>=14&&t<35&&dx<145+(t-14)*23:t===31&&dx<251)
if(on){a.landed=true;hits.push([a,b,'power',a.d,a.who===9?192:305,a.who===9&&a.alt?18:0])}}
function shotStep(o,b,hits){
if(o.kind==='lana')return pasoLana(o,b,hits)
o.t++
if(o.t<0)return true
o.x+=o.d*(o.kind==='rose'?13:o.kind==='pack'?30:18)
let z=shotHeight(o)
if(!b.invulnerable&&!b.down&&abs(o.x-b.x)<76&&z>b.y+10&&z<b.y+(b.guard==='low'?263:422)){
hits.push([actors[o.side],b,'power',o.d,z,o.kind==='pack'?23:o.kind==='book'?15:0,false,o.kind])
if(o.kind==='rose')extras.push({kind:'petals',x:o.x,y:641-z,t:0,life:34})
return false}
return o.x>-85&&o.x<1365&&o.t<100}
function shotHeight(o){return o.kind==='book'?302+21*sin(o.t*.19):o.kind==='rose'?273+50*cos(o.t*.085):o.kind==='arrow'?320+58*sin(o.t*.1):242}
function drawShot(o){
if(o.kind==='lana')return vuelo13(o)
if(o.kind==='book'){let y=641-shotHeight(o);glow(o.x,y,136,82,'#ec9731',.72);for(let j=0;j<9;j++)line([o.x-o.d*(34+13*j),y+sin(j+o.t*.39)*35,o.x-o.d*(42+13*j),y+sin(j+o.t*.39)*35+11],5,'#ffefb8',1-j/9);flyingBook(o.x,y,o.d,o.t,.9);return}
let arrow=o.kind==='arrow',x=o.x,y=641-shotHeight(o),t=clamp(o.t/32)
g.save();g.translate(x,y);g.scale(o.d,1)
if(o.kind==='pack'){
rect(-66,-42,132,84,'#c0935e');border(-62,-38,124,76,'#815534',3)
line([-65,0,65,0],2,cream);line([0,-40,0,40],2,cream)
g.scale(o.d,1);g.rotate(-.17);rect(-57,-15,114,30,'#f0d1a6');border(-57,-15,114,30,'#b83030',2)
textAt('RECHAZADO',0,7,19,'#ac2525')
g.restore();return}
let col=arrow?'#67d0ff':'#ff9941'
for(let j=1;j<25;j++){
let h=shotHeight(o)-shotHeight({...o,t:o.t-j*.43})
line([-j*7,h,-j*7+9,h],(1-j/25)*14,col,.5-j*.02)
oval(-j*7,h+24*sin(j*7+o.t*.24),2,2,col,.84-j*.03)}
glow(0,0,106,91,col,.76)
if(arrow){
g.rotate(-.32*cos(o.t*.1));g.scale(.45+.75*S(t,0,.32),.45+.75*S(t,0,.32))
g.beginPath();for(let [i,j] of [[-55,-9],[4,-9],[4,-29],[55,0],[4,29],[4,9],[-55,9]])g.lineTo(i,j)
g.closePath();g.fillStyle=grad(g.createLinearGradient(0,-17,0,22),['#47cfff','#0024a5','#183cd4']);g.strokeStyle='#97ebff';g.lineWidth=2;g.fill();g.stroke()
}else{
g.rotate(t*6.28-.3);g.scale(.6+.65*S(t,0,.33),.6+.65*S(t,0,.33))
line([-72,12,-44,10,-14,0,0,0],4,'#6d281d');line([-72,11,-44,9,-14,-1,0,-1],2,'#ffd37c')
for(let l=0;l<2;l++){g.save();g.translate(-39+l*12,7);g.rotate(l?.5:-.7);g.fillStyle='#b96233';g.beginPath();g.ellipse(-12,0,15,5,0,0,2*pi);g.fill();g.restore()}
for(let j=17;j>=0;j--){let b=j*2.4,w=3+.76*j;g.save();g.rotate(b);g.translate(0,-.72*j);g.beginPath();g.ellipse(0,0,w,.67*w,0,0,pi*2);g.fillStyle=grad(g.createLinearGradient(0,-.67*w,0,.67*w),['#ffdc90','#d26528','#4e180e']);g.fill();g.lineWidth=1;g.strokeStyle='#ffc780';g.stroke();g.restore()}
}g.restore()}
function drawExtra(){
for(let a of actors){
if(a.photo&&a.bind){
let k=Math.min(1,a.bind/13)
for(let j of [-1,1])for(let i of [-1,1]){
let x=a.x+j*139,y=439+i*204
line([x-j*39,y,x,y,x,y-i*39],5,'#e5ffff',k)}
glow(a.x,437,177,254,'#9fdeed',k*.38)}
if(a.who===9&&a.attack==='power'&&a.alt){
g.save();g.translate(a.x+90*a.d,412);g.scale(a.d,1)
let w=474*win(a.age,13,34,37,51)
for(let j=0;j<10;j++){
let x=w*j/10
rect(x,-41,w/10+1,106,j%2?'#f6dcb0':'#bf986f')
for(let i=0;i<9;i++)rect(x+3,-30+i*9,Math.max(0,w/10-8)*(.59+.36*rand(i+j*10)),1.6,'#452a20',.74)}
g.restore()}}
for(let e of extras){
let t=e.t
if(e.kind==='twin'){
let k=win(t,1,16,66,82),x=e.x-e.d*167*(1-S(t,25,58))
glow(x,384,189,317,'#ffe9ba',k*.57)
person('mov05',t<42?3:t<56?4:t<68?5:4,x,e.d,.82,k*.9,641,true)}
if(e.kind==='flash'){
glow(e.x,313,713,481,'#fff2ce',.93*exp(-.24*t))
for(let j=0;j<13;j++)line([e.x,313,e.x+247*cos(j*.483),313+248*sin(j*.483)],6,'#ffffff',exp(-.27*t))}
if(e.kind==='petals')for(let j=0;j<22;j++){
let x=e.x+t*(rand(j)-.5)*16,y=e.y+(.45*t-rand(66+j)*17)*t
oval(x,y,8,3+2*sin(j+t),j%2?'#ffbf6f':'#da662e',1-t/34)}
if(e.kind==='pages')for(let j=0;j<39;j++){
let p=(rand(j)*6+t*.16),x=e.x+131*sin(p),y=608-(rand(j+1)*350+5*t)
g.save();g.translate(x,y);g.rotate(p);rect(-22,-14,44,28,'#fff3cc',win(t,0,5,14,27))
for(let i=0;i<4;i++)rect(-16,-8+i*5,31,1,'#5b372b',win(t,0,5,14,27));g.restore()}}}
