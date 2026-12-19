// Las posiciones del suelo y del parlante quedan fijadas en el momento de la invocación.
function verseMove(a,b){
 const t=a.age, d=a.d, side=a.side
 if(a.who===17&&a.alt){if(t===9){extras.push({kind:'cruz',x:a.x-d*309,d,side,t:-1,life:254});announce('Cruz')}return}
 if(a.who===17&&t===9){strum();a.retorted=false}
 if(a.who===17&&t===28&&!a.retorted)extras.push({kind:'cuerda',x:a.x+d*93,d,side,t:-1,life:51})
 if(a.who===18&&a.alt){
 let n=[14,23,32].indexOf(t)
 if(n>=0){extras.push({kind:'cash',side,n,x:a.x+118*d,d,t:-1,life:69});effect('air',18,.75);tone(190+45*n,.13,.044,'triangle',70)}
 return
}
if(a.who===18&&t===13){
  let last=b.latest||'jab'
  extras.push({kind:'grabador',x:b.x+d*125,d,side,t:-1,life:52,last})
  effect('guard',18,.6);tone(1220,.18,.08)}
 if(a.who===19&&!a.alt&&t===11){
 for(let n=0;n<3;n++)extras.push({kind:'hound',side,x:a.x-d*(229+n*159),d,t:-1,n,life:103,target:b.x})
 effect('air',19,.74)
}
if(a.who===19&&a.alt&&t===10)extras.push({kind:'enero',x:b.x,d,side,t:-1,life:62})
}
function respond(a,b,m,dir,z,dmg,echo,kind){
 if(b.who===17&&!b.alt&&b.attack==='power'&&b.age>=9&&b.age<28&&m!=='power'&&!b.retorted){
  b.retorted=true;b.answer=44;b.landed=true;strum(1.5)
  extras.push({kind:'replica',side:b.side,x:b.x,d:b.d,t:0,life:37})
  connect(b,a,'power',b.d,290,24);return
 }
 connect(a,b,m,dir,z,dmg,echo,kind)
}
function verseStep(e,hits){
 if(e.kind==='hound'){dogStep9(e,hits);return}
 if(!['cuerda','grabador','enero'].includes(e.kind))return
 let {kind,d,t,side}=e,a=actors[side],b=actors[1-side]
 if(kind==='cuerda')e.x+=20*d
 if(e.used||b.down||b.invulnerable)return
 if(kind==='cuerda'&&abs(e.x-b.x)<82&&b.y<108){
   e.used=true;hits.push([a,b,'power',d,192,14])}
 if(kind==='grabador'&&t===21){
   let heavy=['kick','sweep','power'].includes(e.last)
   effect(heavy?'heavy':'hit',b.who)
   if(abs(e.x-b.x)<249&&b.y<121)hits.push([a,b,'power',-d,266,e.last==='power'?20:heavy?18:14])}
 if(kind==='enero'&&t===23&&abs(e.x-b.x)<126&&b.y<33)hits.push([a,b,'power',d,40,12])
}
function strum(rate=1){
 let k='rasgueo'+rate
 if(!pcmCache.has(k)){
  let out=new Float32Array(hz*1.23)
  ;[110,164.81,220,261.63,329.63,440].forEach((freq,j)=>{
   for(let n=0;n<out.length;n++){let t=n/hz-.019*j;if(t<0)continue
    let z=tau*t*freq*rate
    out[n]+=.19*Math.min(1,230*t)*exp(-4.7*t)*(sin(z)+.51*sin(2.005*z)*exp(-6*t)+.16*sin(3*z)+.09*sin(5*z))}})
  pcmCache.set(k,out)}
 emit(pcmCache.get(k),.48,k)
}
function waveString(x,y,w,a,phase){
 for(let i=0;i<6;i++){
  let pts=[]
  for(let j=0;j<=60;j++){let u=j/60;pts.push(x+w*u,y+(i-2.5)*15+sin(pi*u)*(12+5*i)*sin(11*u+phase+i*.81))}
  line(pts,6,'#d94d12',a*.34);line(pts,2,i%2?'#ffbd57':'#fff6c7',a)}
}
function soundBox(x,y,t,d){
 g.save();g.translate(x,y);g.scale(d,1)
 let pulse=1+.09*sin(t*1.31)
 rect(-57,-88,114,176,'#181019');rect(-53,-84,108,168,'#984834')
 rect(-47,-77,94,154,'#30252a')
 for(let [h,r] of [[23,42],[-50,17]]){
   for(let [j,col] of [[1,'#af9374'],[.92,'#19131a'],[.74,'#564d47'],[.61,'#231e26'],[.35,'#09090f']])oval(0,h,r*j*pulse,r*j*pulse,col)}
 for(let j=0;j<4;j++){
  let v=(j*.25+t/22)%1
  g.beginPath();g.ellipse(-44,15,12+v*160,20+v*114,0,pi*.64,pi*1.36);g.strokeStyle='#7dede8';g.lineWidth=5-4*v;g.globalAlpha=1-v;g.stroke()}
 g.restore()
}
function noon(x,y,r,t){
 glow(x,y,r*2.75,r*2.75,'#ff8815',.86)
 for(let i=0;i<40;i++){
  let a=i*tau/40+t*.015,u=cos(a),v=sin(a),w=i%2?1.58:1.23
  line([x+u*r*1.05,y+v*r*1.05,x+u*r*w,y+v*r*w],3,'#ffdc72',.81)}
 oval(x,y,r,r,'#ffad3b');oval(x,y,r*.94,r*.94,'#fff6a8')
}
function verseDraw(front){
 for(let e of extras){
  let {t,x,d,kind,life}=e,k=win(t,0,6,life-14,life)
  if(front&&kind==='cuerda'&&!e.used){glow(x,445,124,120,'#fea130',.55);waveString(x-164*d,445,200*d,1,t*.5)}
  if(front&&kind==='replica')waveString(x,347,d*345,k,t*.72)
  if(kind==='grabador'&&k){
    if(!front){g.save();g.translate(Math.min(1219,Math.max(61,x)),374);g.scale(k,k);soundBox(0,0,t,d);g.restore()}
    if(front&&t>=14&&t<29){
      let i=actors[1-e.side].who,p={jab:0,cross:0,body:1,kick:4,sweep:5,power:0}[e.last]
      person('golpe'+i,p,x-d*13,-d,.76,win(t,14,20,22,29)*.66,636,true)}}
  if(kind==='enero'&&k){
    if(!front){noon(x,133+74*k,54*k,t);glow(x,528,205,317,'#ff9c18',k*.68)
    oval(x,637,143*k,20*k,'#ef5219',.84);oval(x,634,117*k,10*k,'#ffef95',.95)}
    else for(let i=0;i<46;i++){
      let u=(rand(i)+t*.029)%1,px=x-126+252*rand(i+11)+7*sin(u*7+i),py=644-160*u
      line([px,py,px+1,py+7],2,'#ffd65e',k*(1-u))}}
 }
}

// Tres remates independientes del escenario. La figura del rival procede de la partida activa.
function vueltas(){
 let x=899,d=S(f,131,156),beat=Math.max(0,Math.min(6,1+Math.floor((f-31)/20))),u=S(f,11,31)
 person(id,choose(11,0,25,1,134,2+Math.floor((f-25)/10)%2,155,4,181,5),307,1,.96)
 for(let i=0;i<6;i++){
  let a=f-31-20*i,y=195+74*i,m=win(a,-12,0,3,18)
  if(a>=0&&a<16)burst(x,y,a,36,'#ffcb57',.52)
  let w=774*u,pts=[]
  for(let j=0;j<=48;j++){
   let v=j/48
   pts.push(328+w*v,385+(y-385)*v+sin(18*v-f*.53)*m*28*sin(pi*v))}
  line(pts,2+m*4,'#ffd181',u*(1-d))
  if(m)glow(x,y,237,94,'#ffc841',m)}
 if(f<31)person(loserSheet(),2,x,-1,.94)
 else for(let j=0;j<6;j++){
  let age=f-(31+j*20),v=S(age,0,25),xx=x-v*533
  if(v<1)clip(580,137+84*j,640,84,()=>person(loserSheet(),0,x,-1,.94,1-v))
  if(age>=0&&v<1){
    let y=195+74*j+(385-195-74*j)*v
    oval(xx,y,16,12,'#ffe5a3');line([xx+14,y,xx+14,y-61,xx+34,y-50],4,'#ffe5a3')}}
 if(f>=148)burst(402,369,f-148,61,'#fece79',.67)
}
function diarios(){
 let a=S(f,18,41),b=S(f,57,105),c=S(f,114,147),x=891-14*c,y=374
 person(id,choose(13,0,38,1,68,2,93,3,113,4,181,5),278,1,.96)
 if(f<61)person(loserSheet(),2,889,-1,.95)
 if(a){
 g.save();g.translate(x,y);g.scale(a,a)
 rect(-233,-247,466,512,'#441318');rect(-224,-237,448,492,'#e5ceb0')
 for(let i=0;i<24;i++)line([-204,-211+19*i,205,-211+19*i],1,'#876e50',.49)
 if(f>=61&&b<1)clip(-216,-228+466*b,432,466*(1-b),()=>person(loserSheet(),1,0,-1,.91,1,225,true))
 for(let j=0;j<Math.floor(b*24);j++){
  for(let l=0;l<15;l++)rect(-201+l*27,-220+j*19,9+16*rand(j*76+l),4,'#281e26')}
 if(f>=58&&f<109)line([-233,-232+b*470,233,-232+b*470],4,'#fff8db')
 if(c){
  rect(-233,-247,466*c,512,'#72222b');rect(-224,-238,11,493,'#350d15')
  if(c>.87){border(-191,-210,384,436,'#ddad66',2);bookText('DIARIOS',0,-46,52,'#f4d692','Serif');bookText('DE EMILIO RENZI',0,8,28,'#f5dca0','Serif')
   bookText(shortName(lost()).toUpperCase(),0,150,22,'#ffeacc','Serif')}}
 g.restore()}
 burst(875,368,f-140,42,'#f9d179',.51)
}
function humo(){
 let a=S(f,13,43),b=S(f,55,121),u=S(f,110,164),x=879
 person(id,choose(13,0,31,1,61,2,91,3,137,4,181,5),300,1,.96)
 if(a>0)noon(x,190+220*u,71*a*(1-u),f)
 glow(x,595,315,225,'#e7720c',a*(1-u))
 if(b<1)clip(560,145,640,501*(1-b),()=>person(loserSheet(),f<42?2:0,x,-1,.97))
 for(let i=0;i<235;i++){
   let v=r(f,45+rand(i)*67,101+rand(i)*67)
   if(!v||v===1)continue
   let xx=x+(rand(i*21)-.5)*191+sin(v*6+i)*47+316*v*v,yy=640-rand(i)*420-v*249
   oval(xx,yy,9+30*v,9+25*v,i%3?'#eed8b7':'#676075',sin(pi*v)*.3)}
 for(let i=0;i<100;i++){
   let v=(rand(i)+f*.013)%1
   oval(x+115*sin(i*17)+v*154,633-532*v,2,3,'#ffd573',a*(1-u)*(1-v))}
}
