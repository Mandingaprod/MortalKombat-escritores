const bossSave='letramuerta.arcade.borges.v1'
let openBoss=false,permanent=false
try{openBoss=localStorage.getItem(bossSave)==='1';permanent=openBoss}catch{}
function unlockBoss(){
 if(!champion()||p2!==6)return
 registrar29(p1)
 openBoss=true
 try{localStorage.setItem(bossSave,'1');permanent=localStorage.getItem(bossSave)==='1'}catch{}}
const jefes43=[17,0,6]
const ganados43=new Set()
let avisoPremio43=''
for(const j of [17,0])try{
 if(localStorage.getItem('letramuerta.arcade.jefe.'+j)==='1')ganados43.add(j)
}catch{}
function libre43(i){return !jefes43.includes(i)||(i===6?openBoss:ganados43.has(i))}
function bossLock(i){return !libre43(i)||mode===2&&!!pick&&jefes43.includes(i)}
function rango43(i){return i===6?'JEFE FINAL':'JEFE '+(3-jefes43.indexOf(i))}
function premio43(){
 avisoPremio43=''
 if(mode!==2||roundOnly||winIndex!==0||score[0]!==2||secreto27||tour[leg]!==p2||libre43(p2)||p2===6)return
 if(tour.length!==10||!ruta43(tour,p1)||leg<7)return
 ganados43.add(p2)
 avisoPremio43=shortName(p2)+' desbloqueado'
 try{localStorage.setItem('letramuerta.arcade.jefe.'+p2,'1')}catch{avisoPremio43+=' en esta sesión'}
}
function ally(a,n){
 if(a.who!==6||a.friendCD||ending||intro||a.hp<=0)return
 const b=actors[1-a.side],d=a.x<b.x?1:-1
 a.anterior21=a.friend
 poder56(a,n===10?2:3)
 a.friendCD=mode===3?140:jefe21(a)?452:590;a.friend=n
 let x=Math.min(1122,Math.max(158,b.x-322*d))
 if(abs(x-a.x)<145)x=Math.min(1122,Math.max(158,b.x+241*d))
 let nd=x<b.x?1:-1
 extras.push({kind:'friend',objetivo:b.x,who:n,d:nd,side:a.side,x,life:66,t:0})
 tone(n===7?784:523,.55,.135,'sine',1047)
}
function splitBoss(a){
 if(a.who!==6||a.split||!a.hp)return
 if(jefe21(a)){a.call12=0;a.queue=[]}
 a.split={x:a.x,clock:0,wind:0,stun:0,next:jefe21(a)?64:93,d:a.d}
 a.cd=0;effect('invoke',6);tone(218,.84,.14,'sine',83)
}
function bossTick(a,b,hits){
 if(a.who!==6)return
 if(a.friendCD)a.friendCD--
 if(a.side===1&&cpuMatch()&&!a.friendCD&&tick>=(jefe21(a)?82:305)){
  const lugar=tour.length!==10||(!a.attack&&abs(a.x-b.x)>[300,320,340][difficulty])
  if(!a.call12&&(!jefe21(a)||(lugar&&!pausaJefe21(a,b)&&a.attack!=='power'))){
   a.call12=a.wait12=[60,39,28][difficulty]
   a.next12=jefe21(a)?aliado21(a,b):a.friend===7?10:a.friend===10?7:b.latest?10:7
   tone(326,.26,.06,'triangle',588)
  }else if(a.call12&&!--a.call12){
   ally(a,a.next12)
   if(a.friendCD)a.friendCD=(jefe21(a)?[615,470,392]:[720,600,545])[difficulty]
  }
 }
 if(a.hp<=35&&!a.down&&!a.bind&&!a.stun)splitBoss(a)
 let m=a.split
 if(!m)return
 m.clock++
 if(m.stun||a.down||a.stun||a.bind||clinch)parar27(a)
 if(m.stun){m.stun--;return}
 if(a.down||a.stun||a.bind||clinch){m.wind=0;m.pinza=null;return}
 if(m.pinza){pasoDoble27(a,b,m,hits);return}
 let dir=a.x<b.x?1:-1,goal=Math.min(1185,Math.max(95,b.x+dir*214))
 if(m.clock<=28){m.x+=(goal-m.x)/(29-m.clock);m.d=-dir;return}
 if(!m.wind){
 if(m.recover>0){m.recover--;return}
 m.x+=Math.max(-6,Math.min(6,goal-m.x));m.d=m.x>b.x?-1:1
 if(m.clock>=m.next&&abs(m.x-b.x)<302&&(!jefe21(a)||(!a.call12&&!b.down&&!b.bind&&a.attack!=='power'&&!ocupado21(a)))){m.wind=1;flancos27(a,b,m);m.next=m.clock+(cpuMatch()&&a.side===1?[183,145,123][difficulty]:139);effect('air',6,.62)}
 }else if(++m.wind===23){
 let dx=(b.x-m.x)*m.d
 if(dx>-18&&dx<296&&!b.down&&!b.invulnerable&&b.y<105)hits.push([a,b,'power',m.d,243,jefe21(a)?11:8,true])
 }else if(m.wind>39){m.wind=0;m.recover=37}
}
function bossStep(e,hits){
 if(e.kind!=='friend')return
 let a=actors[e.side],b=actors[1-e.side]
 if(e.who===10&&e.t===19)libraryMove({...a,x:e.x,d:e.d,who:10,age:17},b)
 if(e.who===7&&e.t===25){
 tone(1319,.12,.11)
 extras.push({kind:'flash',x:e.x+e.d*92,d:e.d,t:0,life:13})
 if((!jefe21(a)||abs(b.x-e.objetivo)<=112)&&abs(b.x-e.x)<515&&!b.down&&!b.invulnerable&&b.y<115)hits.push([a,b,'power',e.d,293,8,false,'flash'])}}
function flyingBook(x,y,d,t,k=1){
 g.save();g.translate(x,y);g.scale(k*d,k);g.rotate(-.35+t*.2)
 rect(-41,-54,82,108,'#2b0d1a');rect(-39,-50,81,99,'#f6cf8e');rect(-39,-54,79,99,'#762333');rect(-35,-54,5,99,'#3b1421')
 border(-25,-45,58,79,gold,2);diamond(4,-6,10,gold);line([-14,-29,21,-29],3,gold);line([-14,16,21,16],2,gold)
 g.restore()}
function drawBoss(){
 for(let a of actors){
 let m=a.split
 if(!m||!a.hp)continue
 let x=m.x,d=m.d,t=m.clock,w=m.wind
 if(m.pinza){
  dibujoDoble27(m)
  w=m.wind<m.pinza.duracion?Math.floor(1+21*m.wind/m.pinza.duracion):23+m.wind-m.pinza.duracion
 }
 if(t<46){
 let k=win(t,0,6,28,46)
 rect(0,0,1280,720,'#0b0614',.51*k)
 for(let i=0;i<48;i++){let v=(t*.019+rand(i))%1
  let X=a.x+(x-a.x)*v,Y=449+sin(i*25+v*4)*189
  line([X,Y,X+17,Y-12*sin(t*.3+i)],5,i%3?gold:cream,k)}
 textAt('EL ENCICLOPÉDICO    /    EL MONTONERO',640,195,25,gold,'center',true,2)}
 glow(x,442,175,249,'#db531a',w>0?.67:.19)
 person('montonero',m.stun?2:w===0?(Math.floor(t/17)%2):w<18?3:w<29?4:5,x,d,.825,m.stun?.51:S(t,0,12),641)
 if(!m.pinza&&w>0&&w<23){glow(x,200,100,48,"#e94c19",.92);rect(x-55,181,110,31,"#481a1c",.93);textAt("FACÓN",x,204,19,cream,"center",false,2);line([x-54,214,x-54+108*w/22,214],4,"#ffbd79")}
 if(w>=20&&w<=29){let u=r(w,20,29);line([x+d*88,337+151*u,x+d*258,271+122*u],5,'#ffcb7a',1-u)}
 }
 for(let e of extras)if(e.kind==='friend'){
 let {t,x,d,who}=e,k=win(t,0,9,49,66),p=t<11?0:t<17?1:t<24?2:t<36?3:t<46?4:5
 glow(x,438,218,252,who===7?'#8cdcf4':'#ffb042',k*.8)
 person(who===7?'mov07':'mov06',p,x,d,.79,k,641)
 if(jefe21(actors[e.side]))ayuda27(e)
 if(k>.65)textAt(who===7?'SILVINA  /  INSTANTÁNEA':'BIOY  /  LA MÁQUINA DE MOREL',Math.max(167,Math.min(1113,x)),198,17,cream,'center',false,1)}
}
function sur(){
 let a=win(f,0,35,138,204),k=S(f,80,134),v=S(f,132,180)
 rect(0,0,1280,720,'#080611',a*.82)
 for(let j=0;j<13;j++){
 let u=(f*.006+j/13)%1,z=(1-u)**2
 if(z<.004)continue
 let w=1581*z,h=734*z
 g.save();g.translate(640,412);g.rotate(.07*j*sin(f*.022)*a)
 border(-w/2,-h/2,w,h,j%2?gold:blue,2);g.restore()}
 for(let j=0;j<12;j++){
 let b=j*pi/6+f*.034,x=640+cos(b)*(490-430*k),y=411+sin(b)*(206-170*k)
 if(a>.01)flyingBook(x,y,1,b*5,.68*a)}
 if(f<134)person(loserSheet(),f<77?2:0,640,-1,.91*(1-k),1,640-229*k)
 person('enciclopedia',choose(32,0,56,2,73,3,99,4,210,5),240,1,.89)
 person('montonero',choose(32,0,56,2,76,3,108,4,210,5),1040,-1,.89)
 for(let q of [49,74,93,113,132])burst(640,419,f-q,68,q%2?gold:blue,.83)
 if(v){
 glow(640,413,277,254,'#fd9820',.72*v)
 g.save();g.translate(640,405);g.scale(v,v)
 rect(-137,-194,274,388,'#190b19');rect(-133,-190,266,380,'#661c2c')
 border(-117,-176,234,352,gold,2);border(-110,-169,220,338,gold,1)
 signText('EL SUR',0,-94,44,cream,true);ribbon(-66,0,148)
 clip(-89,-56,178,151,()=>person(loserSheet(),0,0,-1,.39,1,111,true))
 signText(shortName(lost()).toUpperCase(),0,139,20,gold,false)
 g.restore()}}
