// Un paso de simulación equivale a 1/60 s. Altura desde las suelas, en píxeles.
const attacks={
 shin:{first:9,last:12,end:24,reach:241,z:115,h:34,damage:9,stun:17,level:'low'},
 upper:{first:10,last:14,end:36,reach:202,z:328,h:63,damage:17,stun:26,level:'high'},
 grab:{first:9,last:9,end:32,reach:184,z:214,h:38,damage:14,stun:24,level:'grab'},
 jab:  {first:6, last:9, end:19,reach:218,z:336,h:39,damage:7,stun:21,level:'high'},
 cross:{first:7, last:10,end:22,reach:235,z:317,h:47,damage:8,stun:24,level:'high'},
 body: {first:8, last:12,end:23,reach:219,z:199,h:38,damage:8,stun:19,level:'low'},
 kick: {first:13,last:18,end:34,reach:272,z:322,h:40,damage:15,stun:24,level:'high'},
 sweep:{first:14,last:20,end:38,reach:282,z:54,h:36,damage:12,stun:26,level:'low'},
 power:{first:17,last:39,end:54,reach:268,z:103,h:48,damage:21,stun:30,level:'special'}
}
let missiles=[],sigils=[],ending=0,finishReady=false
function fighter(who,side){
return{who,side,flex22:0,enlace22:false,run11:0,turn:0,trail:100,notice:0,parry:0,rest:0,air:0,x:side?949:331,d:side?-1:1,y:0,vy:0,vx:0,move:0,walk:0,land:0,hp:100,cd:0,
guard:'',stun:0,down:0,hurt:'',guardHit:0,attack:'',age:0,landed:false,queue:[],combo:0,total:0,show:0,bind:0,invulnerable:0,origin:0,delay:0,launch:0,low:0}}
function begin(same=false,repeticion=false){
limpiar54();restablecer57();contar54=mode!==3;remate54=false
epilogo29=false;ondas23=[];beat=musicSteps=0
if(!same)escenaTick=0;clinch=null;completed=0;finish9=null;roundOnly=false
extras=[];recordings=[[],[]];gates=[];foams=[];ties=[];
goTo('duelo');actors=[fighter(p1,0),fighter(p2,1)]
if(reto54>=0)place=pruebas54[reto54][3]
else if(!same||place<0)place=red40?.fondo??otroFondo20()
if(reto54===3)actors[0].hp=actors[0].trail=50
if(!same||!ground)ground=decor(places[place]);missiles=[];sigils=[];sparks=[];intro=mode===3?0:round===1&&!same?151:75;roundTime=reto54===1?1800:3600;winIndex=-1;freeze=0;shake=0;tick=0;ai={};ending=0;finishReady=false;finalTick=0;antes27(repeticion);prepararArchivo48();guardar20();ronda55();preparar56();abrirDuelo56();tone(160,.38,.13)}
function queueInput(a,key,alt=false,arrow=false){
if(practica54(a)){limpiarCola20(a);teclaCombo54(a,key)}
if(reto54===5&&!a.side&&key==='power'){a.match9='Sin especiales';note10(a,'SIN ESPECIALES');return}
if(freeze&&a.freno35===tick||clinch||a.down>8||ending||key==='power'&&a.cd)return
limpiarCola20(a)
if(key==='power')a.queue=[]
// Dos o tres pulsaciones pueden llegar antes del siguiente cuadro.
// Solo se reserva el tercer lugar para el combo propio exacto.
const serie=!a.attack&&!a.y&&!a.launch&&!a.land&&!a.stun&&!a.down&&!a.bind&&a.queue.length>0&&
 [...a.queue.map(o=>o.key),key].map(k=>tecla25[k]||(k==='cross'?'E':'-')).join('')
const arranque35=!!serie&&estilos25[a.who].serie.startsWith(serie)
if(a.queue.length>=(arranque35?3:2))return
const enlace20=arranque35||!!prefijo25(a,key)||anticipar20(a,key)
a.queue.push({key,alt,arrow,enlace20,arranque35,aerea18:(key==='kick'||key==='jab')&&!!(a.y||a.launch||a.queue[0]?.key==='jump'),expires:tick+(enlace20?42:a.attack?16:Math.max(10,Math.min(13,a.land)))})}
function command(a,b){
if(a.side&&cpuMatch())return intel10(a,b)
if(a.side&&mode===3){
if(lesson>=0)return coach10(a,b)
if(drill===3&&tick%74===1)queueInput(a,'jump')
return {move:0,guard:drill===1?'high':drill===2?'low':''}}
let row=keys[a.side]
return{move:Number(held.has(row[1]))-Number(held.has(row[0])),guard:held.has(row[3])?'low':held.has(row[7])?'high':''}}
function recarga28(a){
 if(mode===3)return 75
 if(a.who===13)return 450
 if([3,5,12,16,19].includes(a.who))return 375
 if(a.who===9||a.who===4)return 360
 return 405
}
function startMove(a,m){
preparar25(a,m);a.inercia20=0;prepararEstilo(a,m);if(m==="jump"){a.air=a.move*5.6*perfiles[a.who][5];a.launch=4;a.guard='';return}
if(m==='power'){poder56(a,a.arrow?2:a.alt?1:0);a.cd=recarga28(a);a.origin=a.x}
if(m==='jab'&&a.attack==='jab')m='cross'
a.enlace22=!!a.attack&&a.landed
specialAir12(a,m);a.evaded12=false;a.turn++;a.latest=m;a.parry=0
a.attack=m;a.age=0;a.guard='';a.landed=false;a.move=0}
function action(a,b,inpt){
limpiarCola20(a)
let m=a.queue[0]?.key,chain=a.landed&&['jab','cross','body'].includes(a.attack)&&a.age>=attacks[a.attack].last+1&&a.combo>0&&a.combo<3
if(m&&enlace25(a,b,m))chain=true
if(a.attack==='kick'&&a.path12==='PK'&&a.combo===2&&a.landed&&a.age>=18&&a.age<=25&&m==='cross'&&b.stun)chain=true
if(!a.stun&&!a.attack&&!a.launch)a.d=(b.split&&b.split.clock>28&&abs(b.split.x-a.x)<abs(b.x-a.x)&&m!=='power'?a.x<b.split.x:a.x<b.x)?1:-1
// Una picada anticipada espera la altura mínima.
const cargando=m&&a.queue[0].aerea18&&a.queue[0].alt&&a.y<=43&&a.vy>0
if(m&&!a.launch&&!cargando&&(!a.attack||chain&&m!=='jump')&&!(a.y>0&&['jump','power','body','sweep','shin','upper'].includes(m))&&!(m==='power'&&a.cd)){
if(m==='jump')a.move=inpt.move||a.queue[0].direccion30||a.move
a.arrow=!!a.queue[0].arrow;a.alt=!!a.queue.shift().alt
for(const reserva of a.queue)reserva.arranque35=false
startMove(a,m)}
if(a.launch){
if(--a.launch===0){a.vy=perfiles[a.who][4];effect('air',a.who,.47)}
return}
if(!a.attack){
let prev=a.guard
a.guard=a.y===0?inpt.guard||'':''
if(a.guard!==prev&&a.guard&&!a.rest){a.parry=4;a.rest=21}
if(!a.guard)a.parry=0
let moving=a.move; a.move=a.guard?0:inpt.move||0
if(!a.move&&moving&&!a.y&&!a.guard){a.brake12=5;a.inercia20=moving*2.4}
if(a.guard||a.move||a.y)a.inercia20=0
if(a.y){a.walk=0;return}
a.run11=a.move===a.d?a.run11+1:0
if(a.move){
 let speed=marcha(a,a.move===a.d)
 // La zancada se carga en tres cuadros. No se almacena impulso contra la pared.
 if(moving!==a.move)a.paso42=moving?0:1
 const fase=a.paso42??3
 speed*=[.37,.71,.93,1][fase]
 a.paso42=Math.min(3,fase+1)
a.x+=a.move*speed;a.walk+=a.move*a.d*speed
}
else {
 a.walk=0
 if(a.brake12&&a.inercia20){a.x+=a.inercia20;a.inercia20*=.48}
}
return}
m=a.attack;let q=ventana18(a),prevAge=a.age;a.age+=age12(a)
if(prevAge<q.first-4&&a.age>=q.first-4){
effect(m==='power'?'invoke':'air',a.who,m==='jab'?.53:1,a)
if(m==='power'||m==='kick'||m==='cross'||m==='sweep'||m==='upper')effect('voice',a.who,.78,a)}
if(!a.y&&a.age<=q.first){
a.x+=a.d*(pasoAtaque(a,m)+(a.serie25?.length>1?1.35:0))}
if(m==='power'){
if(a.alt&&(a.who===0||a.who===11))invoca14(a,b)
if(a.who===0&&!a.alt&&a.age===10)sigils.push({side:a.side,x:Math.max(192,Math.min(1088,a.x+a.d*(abs(b.x-a.x)>445?140:-267))),d:a.d,t:0})
if(a.who===0&&!a.alt&&a.age===19)missiles.push({side:a.side,x:a.x+77*a.d,d:a.d,t:0})
if(a.who===6&&a.alt){
 if(a.age===17)a.cosmos9=0
 if(a.age===17)extras.push({kind:'aleph',side:a.side,d:a.d,x:a.x+92*a.d,t:-1,life:76})
}else if(a.split){if(a.age===17)missiles.push({kind:'book',x:a.x+a.d*106,t:0,d:a.d,side:a.side})}
else if(a.who>=20)especial51(a,b);else if(a.who>=17)verseMove(a,b);else if(a.who>=14)otherMove(a,b);else if(a.who>=10||a.who===3&&a.alt)libraryMove(a,b);else if(a.who>=5)newAction(a,b);else if(a.who>=2)specialAction(a,b)
if(a.who===1&&a.alt)invoca16(a,b)
if(a.who===1&&!a.alt&&a.age>=14&&a.age<39&&!a.landed)a.x+=a.d*15}
if(a.age>(enVuelo18(a)?q.end:finAtaque(a,m))){soltar18(a);if(['body','sweep'].includes(m))a.release9=6;a.attack=''}}
function update(a,b){
if(a.glare9)a.glare9--;if(a.answer)a.answer--;if(a.heat&&--a.heat===21&&a.stun)a.vy=5.8;if(a.web)a.web--;if(a.cage)a.cage--;if(a.bind&&!--a.bind&&a.lana){a.lana=false;effect("air",a.who,.5)}if(a.invulnerable)a.invulnerable--;if(a.cd){
 a.cd--
 // Si el rival todavía está inmovilizado, dejarle tiempo para defenderse.
 if(mode!==3&&a.cd<45&&(b.bind||b.cage||b.down||b.stun||b.heat||b.guardHit||b.glare9||b.web))a.cd=45
}
if(a.brake12)a.brake12--;if(a.lock12)a.lock12--;if(a.notice)a.notice--
if(a.rest)a.rest--
if(a.parry)a.parry--
if(a.trailWait)a.trailWait--;else a.trail=Math.max(a.hp,a.trail-1.15)
if(a.show)a.show--
if(clinch){if(a.side&&cpuMatch()&&clinch.b===a&&clinch.t===8&&Math.random()<valor21(a,.03,.18,.4))release10(true);return}
if(a.land)a.land--
if(a.guardHit)a.guardHit--
if(a.stun)a.stun--
if(a.down)a.down--
if(!a.down&&!a.stun)a.hit19=null
let inp=command(a,b)
 // Después de bloquear, se puede preparar la otra altura durante el repliegue.
 // La guardia no regala otro bloqueo justo ni acorta la recuperación.
 if(a.guardHit&&a.guard&&inp.guard&&inp.guard!==a.guard){
  a.guard=inp.guard;a.parry=0
 }
if(a.ret12)step12(a);else if(!a.bind&&!a.down&&!a.stun&&!a.guardHit&&!a.land)action(a,b,inp)
// El gesto no inmoviliza al jugador.
if(a.gesto30===null&&a.reto29>tick+20&&!a.attack&&!a.down&&!a.stun&&!a.bind&&!a.move&&!a.guard&&!a.y&&!a.launch&&!a.land)a.gesto30=tick-9
if(a.release9)a.release9--
a.flex22=flexion22(a,a.flex22||0)
a.cover8=a.guard==="high"?(a.cover8||0)+1:0
a.low=Math.min(5,Math.max(0,a.low+(a.guard==='low'?1:-1)))
if((a.y||a.vy>0||a.launch)&&!a.down&&!a.stun){
 if(enVuelo18(a)&&a.contacto30!=null){
 // El apoyo sobre la guardia devuelve parte del impulso, incluso si se sigue avanzando.
 a.air*=.87
 if(a.vy<0)a.vy=Math.max(-15,a.vy-.11)
}else if(active12(a)){a.air*=.967}else if(inp.move){
 // Un giro en vuelo debe frenar el avance antes de invertirlo.
 const giro=a.air*inp.move<0,limite=a.who===9?2.15:1.32
 const objetivo=inp.move*5.71*perfiles[a.who][5]
 a.air+=Math.sign(objetivo-a.air)*Math.min(Math.abs(objetivo-a.air)*(a.who===9?.74:.48),giro?limite:limite*1.4)}
 else a.air*=.968
 if(!a.launch)a.x+=a.air
}else a.air=0
a.y+=a.vy;a.vy-=.665
if(a.y<=0){if(a.vy<-3&&!a.down){a.land=perfiles[a.who][6];a.brake12=a.land+4;
 aterrizar18(a)
 pulso23(a.x,.65)
 paso26(a,true)}a.y=0;a.vy=0;if(!a.launch&&a.queue.length&&a.queue[0].key!=='jump')a.queue=a.queue.filter(o=>!o.aerea18)}
if(a.hit19)suelo19(a);else if(a.down===32){effect('drop',a.who);shake=Math.max(shake,4);sparks.push({x:a.x,y:633,t:0,type:'dust'})}
a.x+=a.vx
// Al llegar al piso, el rozamiento frena la caída. No prolongar el deslizamiento al incorporarse.
a.vx*=a.down?(a.hit19?.suelo!=null ? .69 : .89):.73;a.x=Math.max(126,Math.min(1154,a.x))}
function separate(a,b){
if(abs(a.y-b.y)>127||a.down||b.down)return
let d=a.x<=b.x?1:-1,over=155-abs(a.x-b.x)
if(over<=0)return
let mid=Math.min(1076,Math.max(204,(a.x+b.x)/2));a.x=mid-d*77.5;b.x=mid+d*77.5}
function normal28(a,m){return !a.y&&['jab','body','cross','kick','shin','sweep','upper'].includes(m)}
function connect(a,b,m,dir,z,dmg=0,echo=false,specialType=""){
if(reto54>=0&&!regla54(a,b))return
let q=attacks[m]
const pie=specialType==='pie14'||specialType==='caida14',clase=specialType==='regla14'||specialType==='libro14'
const letras=specialType==='verso16'||specialType==='soledad16'
const blocked=letras?b.guard==='high':pie?b.guard==='low':clase?b.guard==='high':!!b.guard&&(b.guard===q.level||m==='power')
let amount=blocked&&(specialType==='pinza'||letras||pie||clase||specialType==="lana")?0:blocked&&(specialType.startsWith('hound')||specialType.startsWith('cash'))?1:blocked?(m==='power'?3:0):q.damage
if(m==='power'&&!blocked)amount=dmg||[21,21,16,18,8,19,10,9,17,14,17,16,15,19,16,9,17,14,14,12,16,18,15][a.who]
const firma=!blocked&&firma25(a,b,m)
if(!blocked){
  if(!a.y&&['upper','shin','sweep'].includes(m))amount+=estilos25[a.who].fuerza
  if(firma)amount=Math.max(amount,32+estilos25[a.who].fuerza-a.total)
  amount+=combo12(a,b,m)
  if(enVuelo18(a)&&!a.dive12)note10(a,'PATADA VOLADORA')
  if(active12(a)&&m!=='power'){amount+=a.dive12?1:3;note10(a,a.dive12?'PATADA EN PICADA':'PUÑO DESCENDENTE')}
 }
let bonus=blocked?0:premio11(a,b,m)
if(bonus){amount+=bonus;note10(a,perfiles[a.who][0].toUpperCase()+'  +'+bonus)}
// Tres golpes comunes sin una ventana defensiva comparten un techo.
// Los proyectiles, el aire, los agarres y el primer contraataque conservan su daño.
if(!blocked&&b.stun&&a.combo===2&&a.cadenaSuelo28&&normal28(a,m))
 amount=Math.min(amount,Math.max(1,34-a.total))
let x=b.x-dir*(q.level==='low'?58:41),y=641-z
if(enVuelo18(a)){y=641-Math.min(z,b.y+tall9[b.who]-22);x=b.x-dir*19}
if(Object.hasOwn(puntas33,m)) [x,y]=altura33(a,b,m,dir,z,blocked)
let down=!blocked&&(letras?amount>=b.hp||specialType==='soledad16':clase||pie?amount>=b.hp||specialType==="libro14"||specialType==="caida14":specialType==="lana"?amount>=b.hp: specialType==='houndsEnd'||specialType==='cosmosEnd'||specialType!=='cash'&&specialType!=='hound'&&specialType!=='cosmos'&&specialType!=='glare'&&(a.combo>=2&&b.stun>0||m==='sweep'||m==='upper'||m==='grab'||m==='power'&&specialType!=='flash'&&![4,7,19].includes(a.who)&&dmg!==9&&dmg!==7&&dmg!==6&&(a.who!==6||echo)||b.y>33||amount>=b.hp))
const precise=blocked&&b.parry>0&&m!=='power'
const punish=!blocked&&m!=='grab'&&m!=='power'&&b.attack&&b.age>ventana18(b).last&&!b.landed
if(blocked){
 a.queue=a.queue.filter(o=>!o.enlace20)
 if(m!=='power'){a.freno35=tick;a.serie25='';a.path12='';a.queue=a.queue.filter(o=>o.key==='jump')}
 b.guardHit=precise?3:8;b.vx=dir*(precise?1:5);a.combo=0;effect('guard',b.who,precise?.84:1,b,m)
 if(precise){
  note10(b,'BLOQUEO JUSTO');b.parry=0;a.queue=[];a.vx=-dir*2.3
  tone(920,.13,.068,'sine',1360)
  if(lesson===3&&b.side===0)pass10()
 }
bloqueo11(a,b,m,precise)
if(b.lectura33&&m!=="power")b.lectura33.replica={desde:tick+(precise?3:8),hasta:tick+20,turno:a.turn}
}else{
parar27(b);cortar21(a,b)
b.ret12=0;b.inercia20=0;soltar18(b);b.parry=0;b.history9=[];b.air=0
if(variante27(a)&&a.who===10&&specialType==='morel')a.cd=Math.max(0,a.cd-45)
if(punish){let n=a.who===18?6:3;amount+=n;note10(a,'CONTRAATAQUE  +'+(n+bonus))}
b.queue=[];b.attack='';b.guard='';b.guardHit=0;b.launch=0;b.move=0;b.land=0
let count=b.stun>0&&a.combo<(letras?4:3)?a.combo+1:1
a.cadenaSuelo28=normal28(a,m)&&(count===1||a.cadenaSuelo28)
a.total=(count>1?a.total:0)+amount;a.combo=count;a.show=48
b.hurt=m==='body'||m==='sweep'||m==='shin'||m==='power'&&z<205?'body':'head'
b.shock8=q.stun;b.stun=down?0:q.stun;b.down=down?48:0;b.bind=0;b.cage=0;b.web=0;b.heat=0
if(specialType==='flash'&&!down){b.photo=true;b.bind=66;b.stun=0;b.y=0;b.vy=0}
if(m==='power'&&dmg===9&&!down){b.web=85;b.bind=85;b.stun=0;b.y=0;b.vy=0;b.photo=false}
if(m==='power'&&dmg===7&&!down){b.cage=80;b.bind=80;b.stun=0;b.y=0;b.vy=0;b.photo=false}
if(m==='power'&&[4,7].includes(a.who)&&!down){b.photo=a.who===7;b.bind=b.photo?(variante27(a)?96:72):91;b.stun=0;b.y=0;b.vy=0}
b.vx=b.bind?0:dir*(down?12:m==='kick'?(enVuelo18(a)?a.dive12?8:11:14):m==='body'?6:3.5)
if(m==='power'&&a.who===19&&!down&&!specialType){b.heat=40;b.stun=40;b.vy=6.2;b.vx=0}
if(m==='kick'&&a.path12==='PK'&&!down)b.vx=dir*3.2
if(down)b.vy=Math.max(0,b.vy)*.33+4
if(m==='upper'){b.vy=10.6;b.vx=dir*16;note10(a,'GANCHO ASCENDENTE')}
if(m==='shin'&&!down)b.vx=dir*5
if(!down&&a.serie25&&a.attack===m&&a.serie25.length===count&&count<=2){
 b.vx=dir*2.4
 // El tiempo hasta el siguiente contacto incluye dos cuadros de recogida.
 b.stun=b.shock8=Math.max(b.stun,attacks[golpe25[estilos25[a.who].serie[count]]].first+6)
}
b.glare9=0;b.lana=false
if(letras&&!down){b.stun=b.shock8=21;b.vx=.46*dir;b.vy=0;b.y=0}
if(letras&&down){b.vx=dir*11;b.vy=5.4}
if((pie||clase)&&!down){
 b.stun=b.shock8=pie?16:23;b.vx=dir*(pie?.55:1.1);b.hurt=pie?'body':'head'
}
if(pie&&down){b.vy=5.6;b.vx=dir*9}
if(specialType==='lana'&&!down)anudarLana(b)
if(specialType==='glare'&&amount<b.hp){b.bind=b.glare9=86;b.photo=false;b.stun=b.down=b.vx=b.y=b.vy=0}
if(specialType==='lemon'){b.vx=dir*17;b.vy=8.1;shake=10;freeze=9;effect('cierre',13,.66);textura26('agua',.58)}
if(specialType==='cosmos'){b.stun=15;b.down=0;b.y=b.vy=0;b.vx=.8*dir;a.combo=(a.cosmos9||0)+1;a.cosmos9=a.combo;a.show=54;a.total=a.combo*3}
if(specialType==='cosmosEnd'){a.combo=7;a.total=28;a.show=54;a.cosmos9=0}
if(specialType==='hound'||specialType==='cash'){b.down=0;b.stun=18;b.vx=dir*2.1;b.hurt='body'}
if(specialType==='houndsEnd'||specialType==='cashEnd'){b.vy=6;b.vx=dir*13}
impacto11(a,b,m,down)
if(firma)golpeFinal25(a,b,dir,m,x,y)
recibir19(b,m,dir)
if(m==='power'&&b.hit19){
 b.hit19.altura35=z
 if(specialType==='cosmosEnd'){b.vy=8.8;b.vx=dir*15}
 if(specialType==='lemon')b.hit19.limon35=true
}
if(m==='power')acento26(a.who,m)
effect(letras&&!down?'hit':m==='power'?'boom':down?'heavy':m==='kick'?'heavy':'hit',m==='power'?a.who:b.who,1,b,m)
effect('hurt',b.who,down?.95:a.combo>1?.49:m==='jab'?.5:.65,b)}
if(amount){b.trailWait=18;b.trail=b.trailWaitOld&&b.trail>b.hp?b.trail:b.hp;b.trailWaitOld=true}
if(lesson>=0&&a.side===0&&!blocked){
 if(lesson===0&&a.combo===3&&m==='kick')pass10()
 if(lesson===1&&m==='sweep')pass10()
}
if(!blocked&&activo55(7)){a.total+=amount;amount*=2}
if(!blocked&&activo55(8)&&a.hp>0)a.hp=Math.min(100,a.hp+Math.ceil(Math.min(amount,b.hp)/2))
impacto56(a,b,firma,amount)
if(b.hp<=amount)decisive=a.split?'split':m;b.hp=mode===3?Math.max(1,b.hp-amount):Math.max(0,b.hp-amount)
freeze=Math.max(freeze,firma?9:precise?6:blocked?2:down?7:m==='kick'?5:3)
shake=Math.max(shake,blocked?1.5:down?7:m==='kick'?5:3)
if(!blocked)golpe30(a,b,down||firma)
if(!blocked&&b.hp>0&&b.hp<=50&&!a.reto29&&mode!==3){
 a.reto29=tick+132;a.gesto30=null
 if(!hablando30){
  if(rival53(a.who,b.who))decir30(a.who,desafio53(a.who,b.who))
  else frase30(a.who,3)
 }
}
if(enVuelo18(a)&&m==='kick'){
 a.contacto30=a.age
 a.air=dir*(blocked?(precise?-6.6:-4.6):Math.min(1.6,Math.max(0,a.air*dir)*.22))
 if(blocked)a.vy=Math.min(1.5,a.vy)
 else if(a.dive12)a.vy=Math.max(-7.5,a.vy*.74)
}
if(!blocked&&enVuelo18(a)&&m==='kick'){
 freeze=Math.max(freeze,a.dive12?6:5)
 shake=Math.max(shake,5.5)
}
const material=m==='power'?material35(a,specialType,z,dmg):''
if(!blocked){romper54(a,b,down,firma);sacudir57(a,b,m,dir,down,firma);if(reto54===2&&b.side)b.ultimo54=tick}
contacto54(a,blocked,firma)
impacto52(a,b,m,blocked,precise,firma,material)
sparks.push({x,y,t:0,m,autor:a.who,firma,precise,aire35:m==='kick'&&enVuelo18(a),
 material35:material,tipo35:specialType,serie35:blocked?0:a.combo,type:blocked?'guard':down?'heavy':'hit',dir})}
function simulate(){
if(screenName==='proyeccion'&&!visor56?.listo)return
if(screenName==='remate'||screenName==='proyeccion'){
if(finType===11&&[181,206,232,257].includes(finalTick))textura26('página',.31)
if(++finalTick>=finLength()*2){if(visor56)return volverVisor56();if(mode===3){begin(true);return}goTo('resultado');announce('Gana '+shortName(actors[winIndex].who));return}
if(finalTick%2===0&&finishes[finType][3].includes(finalTick/2)){const ultimo=finishes[finType][3].at(-1)===finalTick/2;if(!visor56)remate52(ultimo);if(finType>=inicio57)textura26(luces23[place][4],.66);effect(ultimo?'cierre':'invoke',actors[winIndex].who,ultimo?.78:.61);acento26(actors[winIndex].who,'fin')}
return}
if(screenName!=='duelo')return
if(repetir54){if(++repetir54.t>=86)terminar54();return}
if(finish9){finishTick9();return}
if(enMapa27())return
if(intro){escenaTick++;if(microfono30())return;if(--intro===17){tone(612,.27);announce('¡A pelear!')};return}
if(freeze>0){freeze--;return}
if(cruce57){avanzar57();return}
if(lento55())return
tick++;if(lesson>=0&&completed&&!--completed){lesson++;if(lesson>3){lesson=-1;drill=0;begin(true);note10(actors[0],'PRÁCTICA COMPLETA',120)}else reset10();return}if(!ending)sonidoEscena11(place,++escenaTick);gates=gates.filter(o=>++o.t<45);foams=foams.filter(o=>++o.t<22);ties=ties.filter(o=>++o.t<18);shake*=.59;sparks=sparks.filter(j=>++j.t<19);sigils=sigils.filter(p=>++p.t<51)
let [a,b]=actors
if(ending){
if(finishReady){
 for(const o of actors){
  o.y=Math.max(0,o.y-16)
  if(o.side!==winIndex){
   o.stun=5+ending
   o.x=Math.max(126,Math.min(1154,o.x+o.vx))
   o.vx*=.78
  }else if(o.attack&&++o.age>attacks[o.attack].end)o.attack=''
 }
}else for(let o of actors){if(o.down>23||o.down>0&&o.y>0)update(o,actors[1-o.side]);else if(!o.down){o.attack='';o.guard='';o.move=0;o.stun=0;o.y=Math.max(0,o.y-10)}}
if(!--ending){
if(roundOnly){
 round=1+score[0]+score[1]
 roundOnly=false
 begin(true,true)
 return
}
if(finishReady){if(!camara54())startFinish9();return}
goTo('resultado');announce(winIndex<0?'Empate':'Gana '+shortName(actors[winIndex].who))}
return}
if(mode!==3&&!actors.some(a=>a.who===14&&!a.alt&&a.attack==="power"&&a.age>=5&&a.age<28))roundTime--
else if(mode===3)for(let a of actors)if(a.hp<100&&!a.stun&&!a.down&&!a.bind&&tick%4===0)a.hp=Math.min(100,a.hp+2)
const xA23=a.x,xB23=b.x;update(a,b);update(b,a);separate(a,b);avance23(a,xA23);avance23(b,xB23);savePoses()
let impacts=[];bossTick(a,b,impacts);bossTick(b,a,impacts)
for(let o of actors){
let m=o.attack,t=actors[1-o.side]
if(!m||m==="grab"||o.landed||o.evaded12||t.down||t.invulnerable)continue
if(m==='power'&&(o.who!==1||o.alt)){
if(o.who===14&&!o.alt&&o.age===24&&abs(t.x-o.x)<369&&t.y<115){o.landed=true;impacts.push([o,t,m,o.d,291])}
if(o.who===12&&!o.alt&&o.age===26&&(t.x-o.x)*o.d>0&&abs(t.x-o.x)<715&&t.y<118){o.landed=true;impacts.push([o,t,m,o.d,309])}
if(!o.split&&o.who>=5&&o.who<10)extraHit(o,t,impacts)
if(o.who===2&&!o.alt&&o.age>=30&&o.age<=34&&abs(o.x-t.x)<256&&t.y<117){o.landed=true;impacts.push([o,t,m,o.d,282])}
if(o.who===4&&o.age===23&&abs(o.x-t.x)<500&&t.y<91){o.landed=true;impacts.push([o,t,m,o.d,242])}
continue}
let q=ventana18(o),dx=(t.x-o.x)*o.d,z=(m==='upper'?282+26*clamp((o.age-10)/4)*4:q.z)+o.y-(o.drop12&&m==='jab'?78:0),top=t.y+((t.guard==='low'||['body','sweep'].includes(t.attack)||t.attack==='upper'&&t.age<7)?260:tall9[t.who])
if(t.split&&t.split.clock>28&&!t.split.stun&&o.age>=q.first&&o.age<=q.last&&abs(t.split.x-o.x)<Math.min(q.reach,abs(t.x-o.x))&&o.y<100){
  let mnt=t.split;parar27(t);mnt.stun=37;mnt.wind=0;o.landed=true
  let save=t.x;t.x=mnt.x;let block=t.guard;t.guard='';connect(o,t,m,mnt.x>o.x?1:-1,z);t.x=save;t.guard=block;t.vx=0;continue}
if(m!=='power'&&evading12(t)&&o.age>=q.first&&o.age<=q.last&&dx>=0&&dx<=q.reach){o.evaded12=true;note10(t,'ESQUIVA');continue}
if(o.age>=q.first&&o.age<=q.last&&dx>=0&&dx<=q.reach&&z-q.h<top&&z+q.h>t.y+8){
o.landed=true;impacts.push([o,t,m,o.d,z])}}
for(let e of extras.slice())if(e.kind==="friend")bossStep(e,impacts)
extras=extras.filter(e=>{
e.t++;if(e.kind==='trio')paso51(e,impacts);if(e.kind==='lluvia')cae16(e,impacts);if(e.kind==='aula'||e.kind==='loza')paso14(e,impacts);if(e.kind==='roc')thief10(e,impacts);if(e.kind==='cash')cashStep10(e,impacts);if(e.kind==='cruz')cruzStep9(e,impacts);if(e.kind==='aleph')alephStep9(e,impacts);if(e.kind==='charge')chargeStep9(e,impacts);pieceStep(e,impacts);otherStep(e,impacts);verseStep(e,impacts)
if(e.kind==='twin'&&e.t===60){
let a=actors[e.side],b=actors[1-e.side]
if(!b.invulnerable&&!b.down&&abs(e.x-b.x)<368&&b.y<111)impacts.push([a,b,'power',e.d,289,12,true])
effect('air',6)}
return e.t<e.life})
missiles=missiles.filter(l=>{
let t=actors[1-l.side]
if(t.who===20&&t.attack==='power'&&t.alt&&t.age>=5&&t.age<43&&abs(l.x-t.x)<185&&l.side!==t.side){
 l.side=t.side;l.d=t.d;l.t=-10;l.kind='pack';l.x=t.x+118*t.d;l.wave=false;t.landed=true
 effect('guard',20);return true}
if(t.who===8&&t.attack==='power'&&t.alt&&t.age>4&&t.age<43&&abs(l.x-t.x)<192&&l.kind!=='pack'){
l.side=t.side;l.d=t.d;l.t=-10;l.kind='pack';l.x=t.x+120*t.d;l.wave=false;t.landed=true
effect('guard',8);return true}
if(l.kind)return shotStep(l,t,impacts)
l.x+=(l.wave?12:15)*l.d;l.t++
if(l.wave){
if(abs(l.x-t.x)<93&&t.y<137&&!t.down&&!t.invulnerable){
impacts.push([actors[l.side],t,'power',l.d,143]);foams.push({x:t.x,d:l.d,t:0});return false}
return l.t<92&&l.x>-130&&l.x<1410}
if(abs(l.x-t.x)<88&&t.y<112&&!t.down&&!t.invulnerable){impacts.push([actors[l.side],t,'power',l.d,98]);return false}
return l.t<75&&l.x>-50&&l.x<1330})
for(let entry of impacts){
 if(entry[7]==='pinza'&&!entry[0].split?.pinza)continue
 respond(...entry)
}
grabTick10()
if(caos55&&a.hp&&b.hp&&roundTime)paso55()
if(historia56)for(const o of actors)if(o.hp>0&&o.hp<=10&&actors[1-o.side].hp>=50)historia56.vuelta[o.side]=true
observar54(a,b)
if(reto54===2&&b.hp>0&&b.hp<100&&tick-(b.ultimo54??0)>180&&tick%12===0)b.hp++
if(!a.hp||!b.hp||!roundTime){
cruce57=null;sucesos55=[]
winIndex=reto54===1&&!roundTime&&b.hp>0?1:a.hp===b.hp?-1:a.hp>b.hp?0:1
if(mode!==3&&winIndex>=0)score[winIndex]++
if(round===1&&winIndex>=0&&historia56)historia56.caida[1-winIndex]=true
roundOnly=mode!==3&&Math.max(...score)<2
guardar20(true)
finishReady=!roundOnly&&winIndex>=0&&!actors[1-winIndex].hp
if(finishReady){
 const victim=actors[1-winIndex]
 Object.assign(victim,{down:0,stun:21,shock8:21,guard:'',attack:'',vh:0,vy:0,cage:0,bind:0,split:null})
}
ending=finishReady?16:roundOnly?97:51;missiles=[];sigils=[];tone(170,.61,.09,'triangle',84)}}
