function axolotl(){
let v=S(f,17,39),u=S(f,55,83),x=884
let k=win(f,48,70,75,98)
if(v){rect(631,641-506*v,508,506*v,'#084b65',.55*v)
for(let i=0;i<6;i++)line([636,629-i,1138,629-i],1,'#baeaff',.36)}
if(f<83)person(loserSheet(),choose(36,1,55,0,90,1),x,-1,.931*(1-u),1,625-232*u)
if(f>=75)obj('finr',0,851+69*sin(f*.072),391+24*cos(f*.108),.55*S(f,75,91),sin(.1*f)*.12)
if(v){
let top=641-506*v
rect(637,top+16,498,480*v,grad(g.createLinearGradient(628,0,1152,0),['#c2f9ff','#0885a3','#0e586e','#70bed4']),.26)
for(let i=0;i<105;i++){
let b=rand(i),h=(i*33+f*(1+rand(i+71)*3))%476
let xx=653+468*b,yy=620-v*h
oval(xx,yy,1+5*b,1+5*b,'#ccfbff',.51,1)}
for(let i=0;i<112;i++){
let a=f*.23+rand(i)*6.28,y=175+i*4
oval(885+cos(a)*(224-1.4*abs(i-53)),y+26*sin(a),4+14*rand(i+66),3,'#d7ffff',k*.84)}
for(let X of [632,1136]){line([X,top,X,636],9,'#94c8db',.81);line([X+6,top,X+6,636],2,'#f4ffff')}
for(let Y of [top,635]){rect(621,Y-6,528,13,'#212630');rect(623,Y-6,524,3,'#e6eceb')}
for(let j of [108,119])oval(641,277,(f-j)*3,(f-j)*4,'#ddfcff',win(f,j,j+2,j+4,j+24),3)}
let p=choose(16,0,34,2,88,1,102,2,112,3,117,2,126,3,141,4,178,5)
person(id,p,270+163*S(f,77,99)-592*S(f,137,181),1,1,1,641-abs(sin(f*.43))*9*S(f,138,148))}
function vinas(){
let t=S(f,35,95),x=825,w=313-256*t,s=.96-.81*t
oval(x,623,w+50,42-23*t,'#3a241a',S(f,31,42))
for(let i=0;i<120;i++)oval(x+2*(rand(22+i)-.5)*w,624+(rand(i+256)-.5)*(44-t*31),3,1,'#cd9556',S(f,31,41)*.68)
let k=.62-.44*t
if(f>29)obj('finq',5,x,611-218*k,k,0,S(f,29,40))
person(loserSheet(),1,x,-1,s,1,629)
for(let d of [-1,1]){
let xx=x+d*w+d*529*(1-S(f,19,39))
obj('finq',5,xx,643-k*218,k)
for(let j of [38,62,85])sand(x+d*(313-256*S(j,35,95)),624,f-j,32)}
let a=S(f,88,117),b=S(f,133,155)
let px=264+525*a-467*b
if(f>=136)obj('finq',5,810,621,.083)
person(id,choose(19,0,37,1,46,2,60,1,67,2,83,1,95,2,121,3,136,4,184,5),px,1,1,1,641-12*sin(pi*a))
let u=Number(f>=121)
if(f>=95){
let X=px+100*(1-u)+8*u,Y=207+281*u
if(f>=136){X=797;Y=488;rect(X-9,Y,18,153,'#a47542');rect(X-6,Y,3,153,'#d5b47b')}
rect(X-91,Y-39,182,80,'#402614');rect(X-87,Y-35,174,72,'#e3c18b')
for(let [i,v] of ['PROPIEDAD','PRIVADA'].entries())signText(v,X,Y-3+i*27,25,'#28150b',false)
sand(795,628,f-124)}
}
function prop(i,x,y,k,ang=0,a=1){if(a<=0||k<=0)return;g.save();g.translate(x,y);g.rotate(ang);g.globalAlpha=clamp(a);g.drawImage(images.props,i%3*512,Math.floor(i/3)*512,512,512,-256*k,-256*k,k*512,k*512);g.restore()}
function door(x,y,w,h,u,servant=false,a=1){
if(a<=0)return
g.save();g.globalAlpha=a
rect(x-w/2-12,y-h-12,w+24,h+14,'#291311',a)
rect(x-w/2-8,y-h-9,w+16,h+9,'#b48e51',a)
rect(x-w/2,y-h,w,h,'#0e0a0b',a)
if(servant&&u>0)prop(1,x,y-h*.43,h*.00175,.0,u*a)
for(let d of [-1,1]){
let b=u*1.94
for(let i=0;i<82;i++){
let k=i/82,Y=1+k*.19*sin(b),x1=x+d*w*.5*(1-k*cos(b)*Y),x2=x+d*w*.5*(1-(k+1/82)*cos(b)*Y)
g.drawImage(images.props,265+d*(146-146*k)-1,24,2.6,474,Math.min(x1,x2)-.5,y-h*(.5+Y*.5),abs(x2-x1)+1,h*Y)
}}
g.restore()}
function dust(x,y,time,col,n=180,drift=1){
if(time<0||time>64)return
for(let j=0;j<n;j++){
let t=time-rand(j*8+9)*11;if(t<0)continue
let v=rand(j+21),u=rand(j+898),p=rand(j+88)
rect(x+(p-.5)*171+drift*t*(2+v*8),y-405*u+sin(t*.14+u*44)*t*1.15+t*t*.013,1+v*6,1+p*3,col,(1-r(t,2,52))*v)}}
function fragments(i,x,y,t,wind=false){
if(t<0){person('stone',i,x,-1,.98,1,y);return}
let sz=wind?12:32
for(let j=0;j<Math.floor(512/sz);j++)for(let h=0;h<Math.floor(512/sz);h++){
let l=h+j*70,u=rand(l+43),v=rand(l+124),w=rand(l+371)
let t1=Math.max(0,t-u*5-(wind?j*.32:0)),b=t1/30
let dx=244-h*sz,dy=y+j*sz-488
let vx=(v-.43)*(wind?888:485),vy=wind?(w-.54)*302:-90-155*w
let xx=x+dx+(wind?b*b*352+v*335*b:vx*b),yy=dy+b*vy+b*b*(wind?40:854)
if(!wind&&yy>631){yy=634-v*12-abs(sin((b-.25)*13))*Math.max(0,53-b*42)}
g.save();g.globalAlpha=1-S(t1,wind?15:35,wind?40:65)
g.translate(xx,yy);g.rotate((v-.5)*Math.min(b,.94)*12);g.scale(-1,1)
g.drawImage(images.stone,i%3*512+h*sz,Math.floor(i/3)*512+j*sz,sz,sz,-sz/2,-sz/2,sz+1,sz+1);g.restore()
}}
function alfonsina(){
let p=choose(11,0,21,1,34,2,55,3,112,4,200,5)
person(id,p,271-462*S(f,112,174),1,.94)
let t=S(f,49,81)
if(f<81)person('andar'+lost(),0,883,-1,.98)
if(f<110)clip(607,128,552,521*t,()=>person('stone',0,883,-1,.98))
else fragments(0,883,641,f-110,true)
if(f>=34&&f<79){for(let i=0;i<444;i++){
let u=r(f-rand(i)*18,33,60),v=rand(i+24)
rect(404+u*541,263+u*(v-.3)*416+sin(i+f*.14)*26*u,3,3,'#f5ffff',win(u,0,.1,.89,1))}}
if(f>=81&&f<114)for(let k=0;k<4;k++){
let pts=[];for(let j=0;j<=Math.min(f-81,11);j++)pts.push(895+(rand(j*17+k)-.5)*19+j*(k%2?6:-5),318+j*(k>1?12:-9))
line(pts,2.3,'#353d45',.73)}
dust(894,633,f-109,'#ffffff',640)
}
function casa(){
let x=895,marks=[37,66,95],n=marks.filter(k=>f>=k).length
// Las puertas ocultan el cuarto de atrás.
for(let i=0;i<3;i++){
let t=marks[i],v=S(f,t-13,t)
if(!v)continue
let X=790-i*132
glow(X+194,613,246,51,'#05050b',.9*v)
door(X+196,634,378,505,1-v,false,v)}
if(n<3)person(loserSheet(),n===0?1:n===1?0:2,x+64*n,-1,.94-n*.115,1-S(f,84,95))
person(id,choose(20,0,32,1,42,2,54,0,62,1,72,2,81,0,90,1,103,2,133,3,149,4,200,5),376-101*S(f,30,98))
oval(441,636,93,13,'#080709')
for(let i=0;i<10;i++)line([378+i*14,628,369+i*14,644],4,'#444948')
let k=r(f,148,163)
if(f>=147&&k<1){g.save();g.translate(410+45*k,382+253*k*k);g.rotate(5*k);oval(0,0,8,8,'#ffdb7e',1,3);line([7,0,32,0,32,7],4,'#ffdf8c');g.restore()}
burst(432,635,f-163,13,'#ffd489',.29)}
const finishes=[
['La primera edición','01',163,[35,79,110],edition],
['La extracción de la piedra de locura','14',186,[63,89,115],piedra],
['Axolotl','fina20',175,[35,78,108,119],axolotl],
['Tú me quieres blanca','fin10',171,[61,97,112],alfonsina],
['Los dueños de la tierra','fin11',180,[38,62,85,124],vinas],
['Casa tomada','fin20',195,[37,66,95,162],casa],
['El inventor','fin04',174,[37,74,114],arlt],
['La biblioteca de Babel','fina05',192,[43,74,132],babel],
['El vestido de terciopelo','fina07',192,[47,87,110],vestido],
['Edición de lujo','fina08',192,[35,77,122,151],edicion],
['Continuará','fin15',183,[35,62,80,101,121],aira],
['El libro de arena','finf05',195,[76,143],arena],
['La furia','mov07',180,[41,94,119],foto],
['Fe de erratas','finf08',180,[44,69,120],errata],
['La invención de Morel','mov06',180,[34,64,94,124,151],morel],
['Bomarzo','saludo',195,[30,88,102,124],manucho],
['Última línea','fin17',168,[46,95,115],fogwill],
['El asado','fina19',234,[38,155],asado],
['Nadie nada nunca','finf19',210,[47,94,137],rio],
['Una última digresión','fin03',234,[25,151,184],mansilla],
['El beso de la mujer araña','fina16',192,[41,78,103],beso],
['Descenso a Cacodelphia','fin18',225,[36,76,111,147,168,209],marechal],
['Última función','finf16',195,[41,77,99],puig],
['La vuelta de Martín Fierro','arte17',180,[31,51,71,91,111,131],vueltas],
['Los diarios de Emilio Renzi','arte18',180,[31,72,108,134],diarios],
['El país del humo','arte19',177,[35,77,110],humo],['El Sur','enciclopedia',202,[49,74,93,113,132,161],sur]]
let finType=0,decisive=''
function lost(){return actors[1-winIndex].who}
function loserSheet(){return 'caida'+lost()}
function finLength(){return finishes[finType][2]}
function selectEnd(forced){
if(forced===undefined){
finType=actors[winIndex].who
if(finType>=20)finType+=7
else if(finType===6&&decisive==='split')finType=26
else if(finType===2&&decisive!=='power')finType=5
else if(finType>=17)finType+=6
else if(finType>=14){finType=finType===15&&decisive==="power"?22:finType+5}
else if(finType>=10){finType=finType===13&&decisive==='power'?18:finType+4}
else if(finType>=5){
if(decisive==='power'&&[6,7,8].includes(finType))finType+=5
else finType++}
}else finType=forced
if(finType===3||finType===6){
let stone=createCanvas(512,512),s=stone.getContext('2d')
s.drawImage(images['andar'+lost()],0,0,512,512,0,0,512,512)
let raw=s.getImageData(0,0,512,512),p=raw.data
for(let i=0;i<p.length;i+=4){
if(!p[i+3])continue
let t=147+Math.sqrt((p[i]*.3+p[i+1]*.6+p[i+2]*.1)/255)*116
if(finType===6){let v=(t-130)/130;p[i]=74+177*v;p[i+1]=23+109*v;p[i+2]=12+53*v}
else{p[i]=t-3;p[i+1]=t;p[i+2]=t+6}}
s.putImageData(raw,0,0);images.stone=stone}}
function edition(){
let u=S(f,20,55),w=S(f,43,88),v=S(f,87,111),q=S(f,112,143)
person('01',choose(18,0,31,3,50,4,82,5,101,3,117,4,129,5,200,0),271)
let x=854-q*325,y=389-q*124,k=1-q*.61
if(!w)person(loserSheet(),1,x,-1,.94)
if(u){
g.save();g.translate(x,y);g.rotate(q*.14);g.scale(k,k)
if(v<1){
rect(-199*u,-250,398*u,508,'#52241a');rect(-191*u,-243,382*u,490,'#f6e4b9')
for(let i=0;i<42;i++)for(let j=0;j<12;j++)rect(-173*u+29*u*j,-225+i*11,26*u*rand(i*12+j),2,'#472611',.25)
person(loserSheet(),1,0,-1,.94-w*.17,1,222,true)
if(w)clip(-192,-247,381,492*w,()=>{
for(let i=0;i<110;i++)rect(-176,-240+4.4*i,353,2.4,'#ecd5a6',.86)})}
if(v){
rect(-202,-253,408*v,512,'#610f18')
if(v>.7){border(-183,-235,370,474,'#ffa75a',4);border(-172,-224,348,452,'#ffb15a',2)
signText('FACUNDO',0,-42,65,gold,true);ribbon(2,0,220)
signText('D. F. SARMIENTO',0,82,28,cream,false);signText('1845',0,173,27,gold,true)}}
g.restore()}
burst(863,396,f-111,109,gold,.85)}
function playFinish(){
let [title,slot]=finishes[finType]
f=Math.floor(finalTick/2);id=slot;accent='#e1b276'
g.save()
if(finType>=inicio57)finishes[finType][4](ground)
else{
 if(actors[winIndex].x>actors[1-winIndex].x){g.translate(W,0);g.scale(-1,1)}
 finishes[finType][4](ground);secuencia42(finType,finalTick/2);cierre35(finType,finalTick/2)
}
g.restore()
rect(0,0,W,101,'#090911',.88)
textAt(shortName(actors[winIndex].who).toUpperCase(),640,31,17,gold,'center',false,3)
textAt(title,640,76,39,cream,'center',true,0,990)
const puntos=finishes[finType][3],total=finLength()
line([0,99,W,99],2,'#695137')
line([0,99,W*f/total,99],2,gold)
for(const t of puntos)diamond(W*t/total,99,4,f>=t?cream:bronce28)
rect(0,668,W,52,'#070811',.87);textAt('ENTER    /    SALTEAR',640,701,16,gold,'center',false,2)}

function signText(message,x,y,size,color,serif){
g.save();g.translate(x,y);if(actors[winIndex].x>actors[1-winIndex].x)g.scale(-1,1)
textAt(message,0,0,size,color,'center',serif);g.restore()}
function bolt(x,y,xx,yy,col,seed){
let pts=[];for(let i=0;i<=14;i++){let t=i/14;pts.push(x+(xx-x)*t,y+(yy-y)*t+sin(t*pi)*58*(rand(seed+i+f*17)-.5))}
line(pts,12,col,.33);line(pts,3,'#fffce3')}
function arlt(){
let t=S(f,38,79),x=807,m=win(f,9,23,82,96)
if(f<43)person('andar'+lost(),0,x,-1,.98)
else if(f<79)person('andar'+lost(),0,x,-1,.98)
if(f<114)clip(524,643-t*513,556,516,()=>person('stone',0,x,-1,.98))
else fragments(0,x,641,f-114)
if(m>0){glow(442,624,173,22,'#0d0907',m);obj('p',3,439,793-302*m,.62,0,m)}
person(id,choose(18,0,31,1,56,2,89,0,105,3,119,4,135,3,181,5),246+236*win(f,85,108,123,149))
if(t>0&&t<1){for(let i=0;i<3;i++)bolt(461,396,782+47*i,623-t*424,'#fd8b36',i*66)
glow(x,643-t*457,245,88,accent,.76)}
burst(686,254,f-114,115,'#ffbf63');sand(809,631,f-129)
}

function bookText(msg,x,y,size,col,font='',a=1){
g.save();g.globalAlpha=clamp(a);signText(msg,x,y,size,col,font.includes('Serif'));g.restore()}
function novel(x,y,k,a){
g.save();g.translate(x,y);g.rotate(a);g.scale(k,k)
rect(-106,-147,212,294,'#1f1920');rect(-103,-144,202,285,'#e9b64a')
rect(-92,-144,2,285,'#743d22')
bookText('CÉSAR AIRA',4,-105,18,'#452d15','Liberation Serif')
clip(-83,-88,175,168,()=>person(loserSheet(),0,8,-1,.48,1,133,true))
bookText('CONTINUARÁ',5,111,23,'#261f21')
g.restore()}
function aira(){
let a=S(f,35,56),b=S(f,58,83)
person(id,choose(13,0,22,1,31,2,59,3,90,4,110,5,123,4,148,5,158,4,190,5),278)
person(loserSheet(),choose(35,2,69,0,82,1,95,5,184,4),832+65*S(f,35,47),-1,.93)
if(f>=29&&f<84)novel(440+386*a+65*b,236+102*a+276*b-97*sin(pi*a),.24+.91*a-.9*b,.12*sin(a*pi)+b*6.3)
burst(756,255,f-35)
for(let j=0;j<46;j++){
let t=r(f,46+j*1.46,66+j*1.46),x=675+rand(j)*411,y=637-(j/46)*397
if(!t)continue
g.save();g.translate(x,-105+(y+105)*t*t);g.rotate((1-t)*(3+rand(j)*9)+(rand(j)-.5)*.4)
rect(-58,-12,116,24,['#ad4533','#1e605e','#daa443','#543c65'][j%4]);rect(-56,-9,107,15,'#ead6b4');g.restore()}
for(let i of [0,2,1]){let z=S(f,79+12*i,115+11*i),h=[.87,1.13,.79][i]*z
if(z)clip(516,84,752,571,()=>obj('finq',4,675+204*i,645-238*h,h,0,z))}
}
function caida(x,y,k,ang){
g.save();g.translate(x,y);g.rotate(ang);person(loserSheet(),3,0,-1,k,1,215*k,true);g.restore()}
function babel(){
let t=S(f,43,75),k=S(f,17,43),u=win(f,16,31,65,83)
if(f<80){
glow(869,613,332,74,'#ffbb58',u)
if(u) {g.save();g.translate(855,610);g.scale(1,.21);g.beginPath();for(let i=0;i<6;i++)g.lineTo(cos(i*pi/3)*285*u,sin(i*pi/3)*285*u);g.clip();g.drawImage(images.finlibrary,-307,-307,614,614);g.restore()}
clip(410,0,830,617,()=>person(loserSheet(),choose(43,2,52,0,80,1),675+205*t,-1,.93-.54*t,1,615+241*t-92*sin(pi*t)))
for(let d of [-1,1])obj('finq',5,848+d*244,663-97*u,.42,0,u)
person(id,choose(13,1,28,0,39,2,50,3,64,4,84,5),268+132*k)
burst(612,260,f-43,29,'#eeb953',.45)}
if(f>=61){
g.save();g.translate(640,360);g.rotate(-.003*(f-61));g.globalAlpha=S(f,61,76)
let s=740*(1+r(f,61,191)*.75)
g.drawImage(images.finlibrary,-s,-s,2*s,2*s)
g.restore()
let v=r(f,69,201)
if(f>=69)caida(640+138*sin(v*8)*(1-v),355+91*cos(v*8)*(1-v),.86*(1-v)**2+.035,6.8*v)
let a=S(f,127,142)
rect(301,463,678,94,'#130f0a',a*.84)
bookText('V I C T O R I A',640,525,49,'#ffe3a4','Liberation Serif',a)}}
function vestido(){
let t=S(f,32,67),u=S(f,65,90),v=S(f,87,111),b=S(f,114,149)
let x=844
if(f<91)person(loserSheet(),choose(46,2,69,0,91,2),x,-1,.95*(1-u),1-u,636-u*218)
if(f>33&&f<109)obj('finr',1,418+427*t,350+40*t+224*v-55*sin(t*pi),(.69+.32*t)*(1-v),-.12*sin(pi*t))
if(f>=95&&f<147)obj('finr',2,x-36*b,580-b*40,.55*S(f,95,111),0,1-S(f,140,147))
let X=252+375*S(f,28,66)+94*S(f,112,129)-282*S(f,149,173)
person(id,choose(14,0,26,1,36,2,119,0,142,3,163,4,193,5),X,1,.982)
for(let i=0;i<50;i++){
let d=rand(i)*pi*2+f*.08
oval(x+sin(d)*(77+86*rand(i+11)),412+cos(d)*189,2,3,'#ffca72',win(f,55,66,83,103))}
sand(x,608,f-110,21)}
function edicion(){issue9(f)}
function arena(){
let t=S(f,34,76),x=897-437*t,y=632-326*t,k=.95*(1-t),b=win(f,29,56,76,88)
glow(447,301,211,232,'#ffce71',b*.91)
for(let i=0;i<134;i++){
let v=(f*.023+rand(i))%1
rect(444+v*575,298+(191+v*182)*sin(13*i+4*v)*v,2+rand(i+1)*4,4,'#ffe9a7',b*(1-v))}
if(k>.01)person(loserSheet(),choose(15,2,36,2,48,0,80,1),x,-1,k,1,y)
person(id,choose(17,0,28,1,87,2,139,3,157,4,200,5),302)
if(f>=78&&f<150)pages9(finalTick/2)
sand(433,284,f-74);sand(372,298,f-140,32)
let v=S(f,151,166)
if(v){let X=1230-732*v
obj('p',5,X+254,387,1.05)
if(f>=165){rect(X+62,199,21,66,'#802821');for(let y of [202,208,251,259])rect(X+62,y,20,2,'#e7ae5e')}}
}
function foto(){
let p=choose(24,0,49,1,63,2,91,3,116,4,181,5)
person(id,p,274)
let t=S(f,41,64)
if(f<42)person(loserSheet(),choose(20,2,44,0),915,-1,.96)
let q=S(f,92,112),h=S(f,116,141)
if(f>=41){
let w=338-65*t,H=497-140*t,X=924-232*t,Y=379-10*t
for(let i=0;i<4;i++){
let u=i%2?1:-1,v=i<2?-1:1
let z=r(f,117+i*3,158+i*3)
let dx=u*(q*26+h*74+z*94),dy=v*h*33+372*z*z
let a=1-S(f,121+i*6,144+i*6)
clip(941+(i%2-1)*218,153+313*Math.floor(i/2),218,313,()=>{g.save();g.filter='brightness(0)';person(loserSheet(),0,946,-1,1.12,a*.8,700,true);g.restore()})
g.save();g.translate(X+dx,Y+dy);g.rotate(-.1*t+u*q*.09+v*h*.19+z*u*1.35)
clip(u<0?-w/2:0,v<0?-H/2:0,w/2,H/2,()=>{
rect(-w/2,-H/2,w,H,'#fff3de');rect(-w/2+11,-H/2+11,w-22,H-49,'#69564b')
g.filter='grayscale(1)';person(loserSheet(),0,0,-1,(H-62)/448,1,H/2-42,true)})
g.restore()
}}
rect(0,0,W,H,'#fffef4',f>=41?exp(-(f-41)/2.55):0)
}
function errata(){
let a=S(f,70,96)
person(id,choose(20,0,34,1,54,2,70,3,128,4,185,5),247)
if(f<97)person(loserSheet(),f<42?2:0,875,-1,.95,1-a)
let t=S(f,33,45),u=S(f,54,69)
line([653,152,653+397*t,152+451*t],18,'#0146f7',1-a)
line([655,608,655+385*u,608-463*u],19,'#1166ff',1-a)
for(let i=0;i<166;i++){
let b=(f-68-rand(i+12)*12)/30
if(b<=0)continue
let x=871+(rand(i+343)-.5)*278+(rand(i)-.49)*374*Math.min(1,b)
let v=rand(i+49),y=186+v*424+710*b*b-202*b
let limit=628-rand(i+57)*38
if(y>limit)y=limit-abs(sin((b-.24)*12))*Math.max(0,68-b*47)
g.save();g.translate(x,y);g.rotate((i*145+Math.min(1.4,b)*614)*pi/180)
rect(-9,-11,21,27,'#10121a');rect(-9,-11,19,21,i%3?'#756255':'#bba982')
bookText((shortName(lost()).replace(/ /g,'').toUpperCase())[i%shortName(lost()).replace(/ /g,'').length],0,6,16,'#17191e','Liberation Serif')
g.restore()}
let z=S(f,115,125)
if(z>0){rect(466,464,715,78,'#fff3d7',z);bookText('* Suprímase el adversario.',823,517,39,'#142966','Liberation Serif',z)}
}
function manucho(){
let v=win(f,19,47,149,181),t=S(f,49,86),d=f-122
let p=choose(16,0,32,1,70,2,113,3,147,4,200,5)
person('saludo',p,272)
if(v){glow(902,630,328,36,'#140905',v)
clip(570,93,658,552,()=>obj('p',choose(86,0,95,1,101,0,109,1,114,0,122,1,138,0,208,1),906,911-529*v,1.088,0,1))}
if(f<86)person(loserSheet(),choose(39,2,60,0,86,1),653+247*t,-1,.89-.845*t,1,640-169*t-92*sin(t*pi))
if(d>=0){let u=clamp(d/29);obj('p',2,916-300*u,467+144*u-203*sin(u*pi),.305,u*6.28)}
sand(913,623,f-26);sand(900,625,f-158)
}
function fogwill(){
let key=places[place][1],stage=images[key[0]],hh=key[1]==='2'?stage.height:stage.height*.5,top=key[1]==='1'?hh:0
let t=S(f,33,94),p=choose(16,0,27,1,42,2,120,3,139,4,169,5),x=282
let X=x+145,Y=212
if(f>=33){
rect(0,0,W,H,'#faf9f5',reduce28?.86:S(f,32,44))
if(t<1)for(let i=0;i<32;i++)for(let j=0;j<18;j++){
let a=i*40+20,b=j*40+20,k=S(f,32+rand(i+j*32)*27,72+rand(i*18+j+2)*23)
g.save();g.translate(a+(X-a)*k,b+(Y-b)*k-174*sin(pi*k)*sin(i*87+j));g.rotate(k*5*sin(i*44+j));g.scale(1-k,1-k);g.drawImage(stage,i*stage.width/32,top+j*hh/18,stage.width/32,hh/18,-20.5,-20.5,41,41);g.restore()}}
let u=S(f,89,115)
if(u<1)person(loserSheet(),choose(55,2,84,0,119,1),893-459*u,-1,.98*(1-u),1,639-423*u-92*sin(u*pi))
person(id,p,x)
if(f>16&&f<117)for(let i=0;i<71;i++){
let a=r(f,16+rand(i)*54,56+rand(i)*60)
if(a===0||a===1)continue
g.save();g.translate(X+(1-a)*(160+rand(i+406)*721),Y+(1-a)*(rand(i+619)*502-58)+sin(pi*a)*sin(6*a+i)*220);g.rotate(10*a+i);rect(-14,-8,28*(1-a),16*(1-a),['#a6a099','#433828','#ae5730'][i%3]);g.restore()}}
function asado(){
let a=win(f,48,81,139,167),k=1+1.8*a
g.save();g.translate(640,360);g.scale(k,k);g.translate(-640,-360-129*a)
if(f<128)person('andar'+lost(),0,982,-1,.958);else person('victim',2,982,-1,.958)
person(id,choose(17,0,29,1,46,2,69,1,77,2,85,1,96,2,109,1,133,2,145,3,167,4,201,5,212,4,235,5),304)
obj('finr',3,612,457,.753)
let b=win(f,31,61,158,199)
obj('finr',4,612,457,.753,0,b*(.95+.05*sin(.31*f)))
glow(605,453,165,64,'#fb6814',.45*b)
for(let i=0;i<101;i++){
let t=(rand(i)+f*(.012+.013*rand(i+17)))%1
let x=610+(rand(i+91)-.5)*257+21*sin(i+t*7),y=455-t*(84+rand(i+36)*199)
oval(x,y,1,1.9,'#ffb03d',(1-t)*b)
if(i%6===0)glow(x,y,28,53,'#e9dac1',t*(1-t)*.39*b)}
g.restore()}
function rio(){
let cycle=choose(80,0,123,1,162,2,240,3),t=f-[0,80,123,162][cycle]
let d=t-[47,14,14,-60][cycle]
let x=863,y=583
let a=win(f,1,17,178,209)
oval(x,y,362*a,65*a,'#0a1f2b',a)
for(let i=0;i<102;i++){
let z=rand(i)*2-1,v=rand(i+9)*2-1,xx=x+z*318*a,yy=y+v*54*Math.sqrt(1-z*z)*a
line([xx,yy,xx+26*sin(i+f*.065),yy],1.7,i%2?'#bbecff':'#639499',.54*a)}
oval(x,y,364*a,65*a,'#acc3d6',.88*a,2)
let fade=1-S(f,122,165)
person('finf19',choose(11,5,34,4,50,3,92,5,116,4,145,5,220,5),244,1,.87,fade,642)
for(let j=0;j<10;j++)line([88,651+j*2,379-j*8,651+j*2],2,'#0c1116',.35*fade)
if(cycle===0&&d<6){
let v=S(t,16,52)
clip(0,0,W,y,()=>person(loserSheet(),choose(18,2,26,0,40,1,53,3),676+198*v,-1,.74,1,y+390*v-95*sin(pi*v)))}
if(cycle<2&&d>=0){
for(let i=0;i<292;i++){let a=rand(i)*tau,b=d/30,k=rand(i+55)*637+120
let dy=-k*b+958*b*b
if(dy<0)oval(x+cos(a)*b*286,y+dy+sin(a)*9,1.5+rand(i)*2,2+rand(i)*4,'#ffdec2',.8*(1-b))}
glow(x,y,159,49,'#ffedc7',exp(-d/8))}
if(cycle<3&&d>=0)for(let i=0;i<6;i++){let b=d-i*2;if(b>0)oval(x,y,b*7.9,b*1.36,'#ffdabd',.75*(1-r(b,0,28)),1.7)}
if(cycle===2&&d<0)oval(x,y,(d+15)*7,(d+15)*1.5,'#ffdabd',.65,1.7)
rect(0,0,W,H,'#fff4da',cycle>0?.29*(1-S(t,0,5)):0)}
function morel(){
let cycle=Math.min(3,Math.max(0,Math.floor((f-34)/30))),n=(f-34+120)%30
let k=win(f,18,37,139,160),x=891
person(id,choose(13,0,25,1,61,2,90,3,116,2,144,4,185,5),279)
if(f<34)person('andar'+lost(),0,x,-1,.96)
if(k){
g.save();g.beginPath();g.moveTo(385,279);g.lineTo(1101,128);g.lineTo(1101,633);g.closePath()
g.fillStyle=grad(g.createLinearGradient(390,0,1090,0),['#fff9d79c','#ffcf573b','#ffd15c04']);g.globalAlpha=k;g.fill();g.restore()}
let collapse=S(f,128,153)
for(let j=0;j<=cycle&&f>=34;j++){
let frame=(n+7*(cycle-j))%30
let pos=(j-1.5)*133*(1-collapse)
let x1=854+pos+21*sin(frame*.18),h=418*(1-collapse),w=142*(1-collapse)
if(!w)continue
g.save();g.translate(x1,389-101*collapse);g.scale(1-collapse,1-collapse)
rect(-71,-209,142,418,'#100d13');rect(-59,-202,118,404,'#dfbc86',.49)
for(let i=0;i<21;i++)for(let d of [-1,1])rect(d*65-3,-198+i*19,6,10,'#ffecc2')
clip(-58,-199,116,398,()=>{g.filter='sepia(1)';person(frame<10?'andar'+lost():loserSheet(),frame<10?0:frame<18?0:1,0,-1,.73,.92,185,true)})
g.restore()}
if(f>=34&&f<132){rect(563,618,580,40,'#110b0c',.85);signText('PROYECCIÓN    /    00.'+String(n).padStart(2,'0'),853,644,20,gold,false)}
if(f>=145){let v=S(f,146,161),X=850-465*v,Y=290+102*v
oval(X,Y,34,34,'#2f201a');oval(X,Y,31,31,'#d2aa61',1,3)
for(let i=0;i<6;i++)oval(X+cos(i*pi/3+f*.3)*20,Y+sin(i*pi/3+f*.3)*20,6,6,'#ffe8b9')}
burst(854,298,f-151,46,'#ffca75',.64)}
function mansilla(){
let p=choose(17,0,29,1,36,2,65,3,92,4,115,3,141,5,157,4,197,3,260,5)
person(id,p,300,1,.985)
let t=win(f,30,41,153,183),k=Math.floor(r(f,31,160)*3.99)
if(t>0){
let col=['#ffd1ef','#ffec92','#fa9849','#bbf0ff'][k]
glow(674,183,634,414,col,.31*t)
for(let i=0;i<105;i++){
let v=rand(i+2),x=(rand(i*6)*1504+f*(2+v)+40*sin(f/17+i))%1480-107,y=(v*884+f*(2+v*4))%870-127
if(k===1){if(i===0){glow(776,182,137,137,'#ffda61',.9*t);oval(776,182,44,44,'#ffdf89',t)}continue}
g.save();g.translate(x,y);g.rotate(f*.12+i);oval(0,0,2+v*6,2+v*1.5,col,t*.76);g.restore()}
let a=(f-30)*.152;oval(603,212,64,64,'#110d09',.66*t);oval(603,212,65,65,'#e4c290',t,2)
for(let i=0;i<12;i++)line([603+48*cos(tau*i/12),212+48*sin(tau*i/12),603+58*cos(tau*i/12),212+58*sin(tau*i/12)],3,'#ffdfa3',t)
for(let [m,w] of [[a,44],[a/12,29]])line([603,212,603+sin(m)*w,212-cos(m)*w],3,'#ffedc4',t)}
if(f<137)person(loserSheet(),f<81?2:1,923,-1,.98);else if(f<178)person('victim',2,923,-1,.98)
else {let save=images.stone;images.stone=images.victim;fragments(2,923,642,f-178);images.stone=save}
dust(925,631,f-177,'#ceb78c',325)
if(f>198){glow(923,631,148,26,'#947c54',.75);for(let i=0;i<202;i++)rect(830+rand(i)*181,636-rand(i+63)*14,4,3,'#d8be91',.65)}
}
function marechal(){
let a=win(f,12,31,211,224),x=846
if(f<70||f>=193){
if(a) obj('finq',f<36||f>=209?0:1,x,561-(f>=36&&f<209?90:0),.84,0,a)
let z=r(f,37,67)
if(f<68)clip(540,81,653,523,()=>person(loserSheet(),f<37?2:0,x,-1,.94,1,605+511*z*z))
person(id,choose(12,0,25,1,34,2,45,3,67,4,209,4,227,5),264+253*win(f,12,29,43,64))
sand(853,611,f-209)
}
let b=win(f,57,69,193,204)
if(b){
g.save();g.globalAlpha=b
g.drawImage(images.pozo,0,-1200*S(f,69,157),1280,1920)
g.restore()
if(f>=68&&f<169){let progress=r(f,68,167)
caida(621+90*sin(progress*7),-86+672*progress+104*sin(progress*14),.65-progress*.28,progress*11)}
if(f>=156&&f<195){let t=win(f,156,168,173,186)
obj('finq',2,630,-248+568*t,.84,.06)
if(f>=168){g.save();g.translate(644,510);g.rotate(-.121);rect(-229,-53,458,102,'#740e0d');rect(-224,-48,448,92,'#f6dfb2')
bookText('ADMITIDO',0,28,81,'#981c13','Liberation Serif');g.restore();burst(651,511,f-168,84)}}}}
function beso(){
let t=S(f,23,46),u=S(f,49,83),v=S(f,84,123),x=881,y=389-v*128
if(f<147)person(loserSheet(),choose(41,2,59,0,87,1,162,2),x,-1,.924,1,632-v*128,v>0)
person(id,choose(14,0,24,1,43,2,75,3,104,4,196,5),266)
if(f>=17&&f<50){
g.save();g.translate(329+490*t,223+38*t-71*sin(t*pi));g.rotate(-.31+.42*t)
for(let j of [-1,1])oval(j*17,-6,22,11,'#e72e4d')
oval(0,4,31,11,'#b01129');oval(0,0,30,3,'#652132');g.restore()}
burst(826,271,f-41,40,'#da395a',.65)
if(u){
line([x,0,x,201],5,'#f4f2e8',u)
for(let i=0;i<16;i++){
let a=tau*i/16
let point=(a,k)=>[x+cos(a)*k*(368-243*v),y+sin(a)*k*(352-120*v)]
line([x,y,...point(a,u)],2,'#f8f7e6',.83*u)
for(let l=1;l<9;l++)line([...point(a,u*l/8),...point(a+pi/16,u*l/8*.91),...point(a+pi/8,u*l/8)],2,'#f1e7db',.79*u)}
for(let i=0;i<166;i++){
let z=rand(i)*2-1,b=132*Math.sqrt(1-z*z)
line([x-b,y+z*234,x,y+z*218+sin(i)*35,x+b,y+z*229+sin(i)*16],4,'#fbf0dc',v*.75)}}
let a=S(f,115,146)
rect(0,0,W,H,'#040406',a)
bookText('F I N',640,344-32*a,92,'#fff0d3','Liberation Serif',a)
bookText('Una película de Manuel Puig',640,403-25*a,37,'#f0dfbe','Liberation Serif',a)
bookText('CON '+shortName(lost()).toUpperCase()+' EN SU ÚLTIMO PAPEL',640,468-18*a,17,'#b6a78e','Liberation Sans',a)}
function puig(){
let u=S(f,26,53),v=S(f,98,149)
let p=choose(13,0,21,1,30,2,41,3,117,4,197,5)
if(f<29)person(loserSheet(),2,896,-1,.96)
let x=895-46*u,y=623-88*u
if(f>=27){
for(let X of [473,1141])rect(X,538,14,102,'#201a13',u);rect(428,132,765,430,'#ad936a',u);rect(435,140,750,412,'#171415',u)
for(let i=0;i<9;i++)rect(444,141+47*i,737,1,'#ffffff',rand(f+i)*.081)
clip(442,141,742,408,()=>{
g.filter='grayscale(1)';person(loserSheet(),choose(48,2,56,5,64,0,70,5,76,0,83,1,200,0),x,-1,.72,1,y,true)
for(let j=0;j<21;j++)rect(465+rand(j)*691,142,1,411,'#dddacf',.22*rand(j*4+f))
for(let a of [62,77])oval(769,321,(f-a)*9,(f-a)*9,'#fff',win(f,a,a+3,a+3,a+19),2)
for(let i=0;i<15;i++){
let t=r(f,98+i,149),X=808+sin(i*51)*i*14,Y=339+cos(i*22)*i*7
if(!t)continue
glow(X,Y,320*t,243*t,'#ff720f',1-v)
oval(X,Y,(255+i*4)*t,213*t,'#ffe5a6',1-v)
oval(X,Y,(255+i*4)*t-7,213*t-7,'#070609')}
rect(442,141,742,408,'#090606',v)
})
for(let sign of [-1,1])for(let i=0;i<9;i++)rect(817+sign*(376*u+i*45)-23,139,47,429,grad(g.createLinearGradient(794+sign*(376*u+i*45),0,841+sign*(376*u+i*45),0),['#33050b','#851d1d','#45060f']),win(f,27,31,52,62))
}
if(f<42)line([392,65,392,choose(28,197,46,445)],4,'#e6c57e')
person(id,p,267)
let a=S(f,145,166)
if(a>0){glow(815,512,258,229,'#ffdb9f',a*.48)
obj('finq',3,818,529,.486,0,a)}}
