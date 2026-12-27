// Parejas de escenarios. Los dos fondos se cargan antes de empezar el duelo.
// Destino, objeto lateral, título del remate y tipo de escena.
const pasajes57=[
 [11,'cerco','La última tormenta','rayo'],
 [16,'vidrio','Pararrayos','rayo'],
 [7,'baranda','El río se lleva el nombre','ola'],
 [8,'vidrio','La imagen perpetua','cine'],
 [5,'maceta','El jardín insaciable','jardin'],
 [4,'mesa','La casa devora al huésped','marco'],
 [15,'baranda','Sudestada','ola'],
 [2,'pizarra','Borrado del programa','tiza'],
 [3,'vidrio','Sube la marea','ola'],
 [12,'mesa','Café para uno','cafe'],
 [18,'cajon','El peso del ancla','ancla'],
 [0,'cerco','Crecida del río','ola'],
 [9,'vidrio','Del otro lado del espejo','marco'],
 [17,'estante','Sepultado en libros','libros'],
 [19,'mesa','Retrato de un vencido','marco'],
 [6,'cartel','Última función','cine'],
 [1,'mesa','La casa a oscuras','rayo'],
 [13,'mesa','Fuera de imprenta','prensa'],
 [10,'cajon','Al fondo del Paraná','ancla'],
 [14,'estante','El derrumbe del canon','libros']
]
const inicio57=finishes.length,claveRemate57='vvvP'
const ambientales57=pasajes57.map(([,,titulo,fin],i)=>{
 finishes.push([titulo,null,153,[29,60,96],()=>desenlace57(i,fin,f)])
 return [inicio57+i,claveRemate57,0]
})
let cruce57=null,usado57=false,publico57=-500
function restablecer57(){
 cruce57=null;usado57=false;publico57=-500;roturas54=[null,null]
}
const borde57=x=>Math.min(x,W-x)<=310
function sacudir57(a,b,m,dir,down,firma){
 if(!down&&!firma)return
 publico57=tick
 if(usado57||cruce57||lesson>=0||!a.hp||!b.hp||roundTime<=0||ending||finish9)return
 if(m!=='upper'&&!firma||!borde57(b.x)||(b.x-640)*dir<=0)return
 cruce57={t:0,origen:place,destino:pasajes57[place][0],lado:b.side,dir,ax:a.x,bx:b.x,by:b.y}
 usado57=true
}
// La pausa de impacto precede al cruce. El reloj, los sucesos y los tiempos de
// recarga quedan detenidos. Sólo se limpian ataques y objetos del plano anterior.
function avanzar57(){
 const c=cruce57,t=++c.t
 if(t===1){
  for(const a of actors)a.queue=[]
  textura26('madera',.55)
 }
 if(t===15){
  ruido57(pasajes57[c.origen][1]==='vidrio'?'vidrio':'madera')
  lado52(c.lado,[[80,.77,.95],[115,.62,.32]],1,3)
 }
 if(t===49){
  effect('drop',actors[c.lado].who,.88)
  textura26(luces23[c.destino][4],.64)
 }
 if(t<72)return
 place=c.destino;ground=decor(places[place]);escenaTick=0
 roturas54=[null,null];publico57=-500;ondas23=[];clinch=null
 missiles=[];sigils=[];sparks=[];gates=[];ties=[];foams=[];extras=[];recordings=[[],[]]
 for(const a of actors){
  const golpeado=a.side===c.lado,d=golpeado?-c.dir:c.dir
  const quieto=fighter(a.who,a.side)
  // Conservar el estado de la partida y el desdoblamiento de Borges.
  for(const k of ['hp','trail','cd','friendCD','turn','split','anterior21','reto29','gesto30','ultimo54','lectura33','call12']){
   if(a[k]!==undefined)quieto[k]=a[k]
  }
  quieto.x=640-d*246;quieto.d=d
  if(quieto.split){quieto.split.x=quieto.x-110*d;quieto.split.wind=0;quieto.split.pinza=null}
  if(golpeado){quieto.down=19;quieto.hit19={m:'upper',suelo:24,dir:c.dir}}
  huellas23.delete(a)
  for(const k of Object.keys(a))delete a[k]
  Object.assign(a,quieto)
 }
 ai={};shake=0;freeze=0;limpiar54();cruce57=null
 if(mode===2)guardar20()
}
function ruido57(tipo){
 if(tipo!=='vidrio'){textura26(tipo==='maceta'?'teja':tipo==='cartel'?'papel':'madera',.66);return}
 if(!sound||!ac&&!captureSound)return
 const key='cristal57'
 if(!pcmCache.has(key)){
  const p=new Float32Array(Math.floor(hz*.52))
  for(let i=0;i<26;i++){
   const inicio=Math.floor(rand(i*30+7)**3*hz*.34),f=1320+4950*rand(i+91)
   for(let j=0;j<hz*.155;j++){
    const t=j/hz
    p[j+inicio]+=(sin(tau*f*t)*.094+.093*(rand(j+i)-.5))*exp(-t*37)
   }
  }
  pcmCache.set(key,p)
 }
 emit(pcmCache.get(key),.62,key)
}
function publicoLateral57(){
 if(![7,9,15].includes(place))return
 for(const d of [-1,1]){
  g.save();g.translate(d===1?0:W,0);g.scale(d,1)
  for(let j=0;j<4;j++){
   const t=tick-publico57-2*j,q=reduce28?0:win(t,0,9,23,53),x=42+j*58,y=519+j%2*16-q*(30+16*rand(j+5))
   const color=j%2?'#1c1820':'#141321'
   oval(x,y,17,22,color);oval(x,y+74,34,56,color);line([x-12,y-14,x,y-21,x+10,y-20],2,bronce28,.51)
   for(const s of [-1,1]){
    const u=x+s*34,h=y+64-68*q
    line([x+s*17,y+38,u,h,u+s*5,h+19-54*q],12,color)
    oval(u+s*5,h+19-54*q,6,10,color)
   }
  }
  g.restore()
 }
}
function cascotes57(tipo,x,y,d,t,n=28){
 if(t<0)return
 const cristal=tipo==='vidrio',papel=tipo==='cartel'
 for(let i=0;i<n;i++){
  const q=rand(i+91),k=rand(3*i+71),v=reduce28?80:Math.min(80,t)
  const u=x+d*((i%5-2)*27+(1-(1-v/80)**3)*(k*300-18))
  const piso=624-q*19,h=y+(i%7-3)*15-(5+q*10)*v+.41*v*v
  const top=Math.min(h,piso)-Math.min(52,Math.max(0,h-piso)*.51)*(1-S(v,27,58))
  const w=7+k*13,l=9+q*27
  g.save();g.translate(u,top);g.rotate(i*1.3+v*.24*(i%2?1:-1)*S(85-v,0,33))
  if(cristal)forma28([-w,-l,w,-l*.45,w*.3,l,0,4],'#82bdca9c','#d8ffff',1.3)
  else if(papel){rect(-w,-l*.47,2*w,l,'#e5d2a4');line([-w*.7,0,w*.7,0],2,ink)}
  else forma28([-w,-l,w,-l*.4,w*.7,l,-w*.6,l*.8],tipo==='maceta'?'#a1553b':'#583c31','#b88a62')
  g.restore()
 }
}
function objeto57(tipo,t){
 const entero=t<0
 glow(100,619,171,24,'#0b0814',.83)
 if(tipo==='vidrio'){
  const x=14,y=236
  rect(x,y,161,372,'#100f16',.39)
  for(const dx of [0,153]){rect(x+dx,y,10,377,'#312532');line([x+dx+2,y,x+dx+2,611],2,bronce28)}
  for(const dy of [0,368]){rect(x,y+dy,163,10,'#4e3731');rect(x,y+dy,163,2,gold)}
  if(entero){
   rect(24,245,143,359,'#80bddb',.25)
   for(const dx of [0,34])forma28([27+dx,421,124+dx,247,135+dx,247,27+dx,457],'#d6faff40')
   for(const h of [360,488])line([22,h,169,h],5,'#4e3731')
   line([94,245,94,604],5,'#493234')
  }else for(let i=0;i<8;i++)forma28([23+i*18,246,40+i*18,246,29+i*18,253+54*rand(i+71)],'#91dce460','#dcefff99')
 }else if(tipo==='cerco'||tipo==='baranda'){
  const metal=tipo==='baranda',c=metal?'#202632':'#603c25'
  for(let i=0;i<5;i++){
   const x=11+i*41
   g.save();g.translate(x,617);g.rotate(entero?0:S(t,0,22+i*3)*(i%2?-1.4:1.5))
   rect(-7,-156,14,161,c);line([-4,-155,-4,0],2,bronce28)
   if(metal)oval(0,-155,10,9,'#97754a')
   g.restore()
  }
  for(let i=0;i<2;i++){
   g.save();g.translate(3,464+i*81+(entero?0:S(t,0,38)*(128-i*64)))
   g.rotate(entero?0:.16-i*.17);rect(0,-9,206,18,c);rect(0,-9,206,3,'#be9561');g.restore()
  }
 }else if(tipo==='maceta'){
  if(entero){
   for(let j=0;j<32;j++){
    const x=92+(rand(j+16)-.5)*158,y=304+rand(j+37)*142
    line([92,532,x,y],4,'#475727');oval(x,y,24,12,'#39502a')
    for(let k=0;k<4;k++)oval(x+9*cos(k*1.57),y+8*sin(k*1.57),9,7,j%2?'#d68a79':'#dfccb4')
   }
   forma28([30,491,161,491,141,615,55,615],'#a65838','#edaf73',2)
   rect(21,477,150,26,'#713324');rect(21,478,150,4,'#eaab69')
  }else for(let i=0;i<22;i++)oval(20+rand(i)*278,615-16*rand(i+7),19,9,'#425832')
 }else if(tipo==='cajon'){
  for(let i=0;i<(entero?2:1);i++){
   const x=12+i*13,y=512-i*108
   rect(x,y,165,105,'#59362a');border(x,y,165,105,'#bb8654',4)
   for(let j=1;j<5;j++)line([x+j*33,y+2,x+j*33,y+102],2,'#261821')
   line([x+6,y+5,x+158,y+97],10,'#a47046')
   textAt('↑ ↑',x+48,y+76,23,cream)
  }
 }else{
  const cine=tipo==='cartel'
  for(const dx of [24,154])rect(dx,426,13,190,'#493328')
  if(entero){
   rect(11,317,176,253,cine?'#64222a':'#1a352f');border(11,317,176,253,'#a47147',9)
   border(22,330,154,225,cream)
   textAt(cine?'HOY':'CLASE',99,383,22,gold,'center',false,4)
   if(cine){
    for(let j=0;j<4;j++)line([44,469+j*12,92,405+j*12,153,471+j*12],4,'#eed5ae')
    textAt('EL EXPRESO',99,531,17,cream)
   }else{
    textAt('A B C',99,462,35,cream,'center',true)
    line([43,477,158,477],2,cream)
    textAt('1 + 1 = 2',99,532,22,cream)
   }
  }else rect(16,558,177,42,'#402d25')
 }
 if(!entero)cascotes57(tipo,106,tipo==='vidrio'?412:479,1,t)
}
function dibujarCruce57(){
 const c=cruce57,{t,dir,lado,destino}=c
 const v=actors[lado],a=actors[1-lado]
 const w=reduce28?+(t>32):S(t,12,48)
 c.fondo??=decor(places[destino])
 const d=dir*W*w
 g.drawImage(ground,-d,0,W,H)
 g.drawImage(c.fondo,dir*W-d,0,W,H)
 if(!reduce28){
  // El marco cruza la pantalla con los dos fondos. Los fragmentos avanzan por delante.
  const borde=(dir>0?W:0)-d
  g.save();g.translate(borde,0);g.scale(dir,1)
  rect(-38,0,77,720,'#1f1720')
  for(let i=0;i<6;i++)line([-34+i*13,0,-34+i*13,720],i%2?2:6,i%2?bronce28:'#573630')
  if(t>=15){
   rect(-39,179,78,429,'#100f17')
   for(const h of [179,607])for(let j=0;j<7;j++)forma28([-38+11*j,h,-26+11*j,h,-33+11*j,h+(h<300?1:-1)*(14+rand(j+13)*66)],'#785744')
  }
  g.restore()
 }
 const bx=c.bx+(640+dir*246-c.bx)*w
 const ax=c.ax+(640-dir*246-c.ax)*w
 const vuelo=reduce28?0:sin(pi*clamp(t/49))
 const y=Math.max(0,c.by*(1-clamp(t/49))+159*vuelo)
 drawActor({...fighter(a.who,a.side),x:ax,d:dir,move:t<47?1:0,walk:t*6})
 if(reduce28&&t<33)drawActor({...fighter(v.who,lado),x:bx,d:-dir,stun:15,hurt:'head',shock8:21})
 else conTraje54(v,()=>caida22({...fighter(v.who,lado),x:bx,d:-dir,hp:0,y,vy:10-t*.39,down:48-Math.min(43,Math.floor(t*.63)),hit19:{m:'upper',dir,suelo:t<49?null:30}}))
 if(!reduce28){
  cascotes57(pasajes57[c.origen][1],c.bx-d+dir*111,341,dir,t-14,38)
  if(t>=14&&t<=23)glow(c.bx,318,346,342,'#fbddb6',.8*(1-S(t,14,23)))
  if(t>=49)reaccionSuelo23(destino,bx,t-49,1.2)
 }
 rect(0,0,W,88,ink,.95);rect(0,636,W,84,ink,.95)
 textAt(places[c.origen][0].toUpperCase(),640,53,19,gold,'center',false,3)
 textAt(places[destino][0],640,690,37,cream,'center',true)
 line([0,636,W,636],1.5,bronce28);line([0,636,W*t/72,636],3,gold)
}
function tomo57(x,y,w,h,ang,j){
 const c=['#703233','#27444b','#604435','#232433','#314737','#8a5732'][j%6]
 g.save();g.translate(x,y);g.rotate(ang)
 rect(-w/2+3,-h/2+6,w,h,'#160f17',.52)
 rect(-w/2,-h/2,w,h,c);border(-w/2,-h/2,w,h,'#160f14',2)
 rect(-w/2,-h/2,w,2,'#ffdba8',.56)
 if(j%4===0){
  rect(-w/2+8,-h/2+4,w-10,h-8,'#d7bc8d')
  for(let k=6;k<h-4;k+=4)rect(-w/2+10,-h/2+k,w-12,1,'#9b784e')
 }else{
  for(let k of [-1,1])for(const off of [11,15])rect(k*(w/2-off),-h/2+2,2,h-4,gold,.81)
  rect(-w*.23,-h*.35,w*.46,h*.7,'#191622',.7);diamond(0,0,3.8,gold)
 }
 g.restore()
}
function alud57(t){
 for(let i=0;i<85;i++){
  const fila=Math.floor(i/10),j=i%10
  const inicio=22+fila*6.3+rand(i+9)*12,u=clamp((t-inicio)/(23+rand(i+23)*6))
  if(!u)continue
  const x=848+(j-4.5)*(74-4*fila)+rand(i)*39-21
  const y=625-31*fila-22*rand(i+83)+Math.max(0,fila-3)*abs(j-4.5)*10
  const rebote=sin(pi*clamp((t-inicio-29)/10))*19
  tomo57(x+113*(rand(i+11)-.5)*(1-u),-84+(y+84)*u*u-rebote,85+52*rand(i+21),23+19*rand(i+31),(rand(i+17)-.5)*(.56+9*(1-u)),i)
 }
}
function ola57(t,i){
 const q=win(t,17,67,84,129),fase=t*.068
 if(t>=91){
  const a=S(t,92,132)
  for(let j=0;j<6;j++)oval(847,618,1+(40+j*31)*a,2+j*3*a,'#91e2df',.67*(1-j/7),2)
  tomo57(849+16*sin(t*.07),600-12*sin(t*.15),139,33,.08*sin(t*.1),1)
 }
 if(q<=0)return
 for(let k=0;k<4;k++){
  const xy=[1333,679],color=['#163040','#265265','#346876','#478591'][k]
  for(let x=1320;x>=406;x-=9){
   const h=clamp((x-406)/240)
   const y=695-h*q*(614-55*k+38*sin(x*.013-fase+k)+14*cos(x*.054+fase))
   xy.push(x,y)
   if(x%3===0)oval(x,y,8,2+5*rand(x+k),'#b9f2e6',q*.61)
  }
  forma28([...xy,403,682],color+'e3')
 }
 for(let j=0;j<48;j++){
  const x=484+rand(j+24)*787
  oval(x,653-q*(365+296*rand(150+j))+sin(t*.13+j)*37,4+j%5,4+j%6,'#d8fcf6',.7*q)
 }
 if(i===8)glow(845,286,150,136,'#b5e5fa',.43*q)
}
function marco57(t,i,v){
 const p=S(t,29,70),x=847,y=374
 g.save();g.translate(x,y+206*S(t,104,127));g.rotate(.11*sin(t*.43)*win(t,64,72,94,107)-.17*S(t,104,127))
 const w=343*p,h=463*p
 if(w>1){
  rect(-w/2,-h/2,w,h,'#211a21')
  for(const [j,c] of ['#4d301f','#af763f','#edc780','#69472c','#d6ad67'].entries()){
   const a=j*6*p
   border(-w/2+a,-h/2+a,w-2*a,h-2*a,c,6*p)
  }
  if(p>.12)clip(-w*.42,-h*.44,w*.84,h*.88,()=>{
   rect(-152,-214,305,428,'#403134')
   glow(0,-65,167,235,i===12?'#7b8c96':'#c69054',.76)
   figure(v.who,0,458,644,-1)
   rect(-152,-214,305,428,'#b97238',.14)
   if(i===12)for(let j=0;j<12;j++)line([0,0,40*cos(j*.52),37*sin(j*.52),180*cos(j*.52+.12)*S(t,74,88),236*sin(j*.52)*S(t,74,88)],1,'#daffff',S(t,69,88))
  })
  if(p===1){rect(-117,199,234,26,gold);textAt(shortName(v.who),0,218,17,ink,'center',true,0,216)}
 }
 g.restore()
}
function decorado57(tipo,t,i,v){
 const q=S(t,31,64),x=846
 if(tipo==='libros')alud57(t)
 if(tipo==='ola')ola57(t,i)
 if(tipo==='marco')marco57(t,i,v)
 if(tipo==='rayo'){
  for(const golpe of [29,60,96]){
   const u=t-golpe
   if(u<0||u>=14)continue
   const px=x+74*sin(golpe)
   glow(px,406,265,512,'#95bfff',1-u/14)
   if(!reduce28){
    const pts=[px-55,92]
    for(let j=0;j<=12;j++)pts.push(px+118*(rand(j+golpe+Math.floor(u/3))-.5),106+43*j)
    line(pts,16,'#516acc',.6);line(pts,5,'#dcffff',1-u/14)
    for(let j=0;j<6;j++)line([pts[4*j],pts[4*j+1],px+141*sin(j*4),195+82*j],2,'#d6faff',.71)
   }
  }
  if(t>94)for(let j=0;j<48;j++)glow(x+rand(j)*480-240,632-(t-94)*rand(j+14)*4,6,9,'#ffab39',1-S(t,104,150))
 }
 if(tipo==='ancla'){
  const y=-270+833*S(t,24,61)-21*win(t,61,65,66,74)
  for(let h=y-260;h>86;h-=26)oval(x,h,8,18,'#ac8c67',1,6)
  for(const [w,c] of [[39,'#171721'],[26,'#605750'],[4,'#d4b28b']]){
   line([x,y-218,x,y],w,c)
   line([x-91,y-175,x+91,y-175],w,c)
   line([x-156,y-79,x-91,y-22,x,y,x+91,y-22,x+156,y-79],w,c)
  }
  oval(x,y-247,24,24,'#a79781',1,11)
  for(let d of [-1,1])forma28([x+176*d,y-120,x+159*d,y-39,x+103*d,y-88],'#494341',gold,2)
  for(let j=0;j<38;j++){
   const h=Math.min(35,t-59)
   if(h>0)oval(x+(rand(j)-.5)*19*h,628-h*(7+rand(j+64)*9)+.43*h*h,6,10,'#a5d8e3',1-S(h,14,35))
  }
 }
 if(tipo==='cine'){
  const u=S(t,12,29)
  g.save();g.globalAlpha*=u
  forma28([44,163,1120,108,1120,637,44,221],'#f7d78c3a')
  rect(535,130,608,487,'#171415');rect(571,153,536,441,'#dcc596')
  for(let j=0;j<16;j++)for(const a of [544,1115])rect(a,143+29*j,18,18,'#decaa3')
  clip(571,153,536,441,()=>{
   const y=689+522*S(t,78,104)
   figure(v.who,841,y,508,-1)
   rect(571,153,536,441,'#bf9168',.21)
   for(let j=0;j<17;j++)rect(580+rand(j)*520,153,1,441,'#4a3420',.4)
   if(t>=78){rect(571,-288+441*S(t,78,104),536,441,'#251c20');textAt(i===15?'FIN':'COPIA ÚNICA',839,-50+441*S(t,78,104),63,cream,'center',true)}
  })
  g.restore()
 }
 if(tipo==='prensa'){
  const h=474*S(t,29,62)-441*S(t,74,111)
  for(const d of [-1,1]){rect(x+d*280-16,111,32,515,'#363239');rect(x+d*280-9,111,5,515,'#ab8c64')}
  rect(x-312,43+h,624,85,'#35323a');border(x-312,43+h,624,85,bronce28,5)
  for(let j=0;j<9;j++)oval(x-269+j*67,81+h,7,7,gold)
  if(t>73){
   const u=S(t,74,111)
   g.save();g.translate(x,876-472*u);g.rotate(-.07)
   rect(-174,-206,348,411,'#ecdcb2');border(-161,-192,322,383,ink,2)
   textAt('ÚLTIMA EDICIÓN',0,-139,31,ink,'center',true)
   clip(-143,-109,286,233,()=>figure(v.who,0,309,409))
   for(let j=0;j<5;j++)line([-142,137+j*9,142,137+j*9],3,ink)
   g.restore()
  }
 }
 if(tipo==='tiza'){
  const u=S(t,16,33)
  g.save();g.globalAlpha*=u
  rect(540,129,598,479,'#203e37');border(540,129,598,479,'#986944',16)
  border(558,149,562,440,'#d7e1c7',2)
  const w=519*S(t,55,104)
  clip(580+w,162,519-w,401,()=>{
   figure(v.who,838,724,497,-1)
   textAt(shortName(v.who),837,209,29,cream,'center',true)
  })
  for(let j=0;j<42;j++)rect(558+w,167+9*j,rand(j)*37,9,'#d4e4c2',.45)
  rect(558+w,170,42,400,'#b58855')
  if(t>=105)textAt('AUSENTE',836,386,51,cream,'center',true,6)
  g.restore()
 }
 if(tipo==='jardin'){
  for(let j=0;j<21;j++){
   const h=S(t,23+j,69+1.6*j),x=596+rand(j+8)*489
   const puntos=[]
   for(let k=0;k<=22;k++)puntos.push(x+46*sin(.63*k+j),644-h*k*(17+rand(j+42)*6))
   line(puntos,7,'#243c27');line(puntos,2,'#709344')
   for(let k=4;k<23;k+=3)oval(puntos[k*2],puntos[k*2+1],h*27,h*16,'#487245')
   for(let k=0;k<6;k++)oval(puntos[44]+23*cos(k*1.048),puntos[45]+24*sin(k*1.048),18*h,17*h,k%2?'#c47269':'#edb090')
   oval(puntos[44],puntos[45],12*h,12*h,'#f1cb72')
  }
 }
 if(tipo==='cafe'){
  const y=604-839*(1-q)
  oval(x,y+13,270,32,'#41302e');oval(x,y+4,270,28,'#e0d6c4')
  oval(x+168,y-89,99,78,'#e4d2ad',1,25)
  forma28([x-199,y-183,x+199,y-183,x+124,y-5,x-122,y-5],'#eedbbb','#ae804b',6)
  oval(x,y-183,198,41,'#fff2cf');oval(x,y-183,180,32,'#47231b')
  textAt('FLORES',x,y-81,29,'#6b4330','center',true,5)
  for(let j=0;j<19;j++){
   const u=t-62
   if(u>0&&u<47)oval(x+(rand(j)-.5)*u*16,y-187-u*(7+rand(47+j)*9)+.4*u*u,8,14,'#733a23',1-S(u,28,47))
  }
  if(t>69)for(let j=0;j<4;j++)line([x+55*j-87,403,x-71+52*j+25*sin(.14*t),341,x-85+56*j,286],11,cream,.22)
 }
}
function desenlace57(i,tipo,t){
 const v=actors[1-winIndex],a=actors[winIndex]
 // Composición fija de exhibición para que los textos se lean desde ambos lados.
 rect(0,0,W,H,'#090b19',.28+.39*S(t,15,55))
 glow(850,403,431,384,luces23[i][3],.37)
 drawActor({...fighter(a.who,a.side),x:285,d:1})
 const b={...fighter(v.who,v.side),x:846,d:-1,hp:0}
 if(tipo==='rayo'||tipo==='libros'||tipo==='ancla'||tipo==='prensa'||tipo==='cafe'){
  const edad=Math.max(0,t-(tipo==='rayo'?81:34))
  g.save()
  if(tipo==='prensa'||tipo==='cafe')g.globalAlpha*=1-S(t,54,63)
  if(!edad)drawActor({...b,stun:16,shock8:21,hurt:'head'})
  else if(t<63||!['prensa','cafe'].includes(tipo))conTraje54(v,()=>derrota30(b,Math.min(61,edad*1.8)))
  g.restore()
 }else{
  const fin=tipo==='ola'||tipo==='jardin'?69:tipo==='marco'?51:28
  if(t<fin){g.save();g.globalAlpha*=1-S(t,fin-10,fin);drawActor({...b,stun:18,shock8:21,hurt:'body'});g.restore()}
 }
 decorado57(tipo,t,i,v)
 rect(0,103,W,38,ink,.86);textAt(places[i][0].toUpperCase(),640,129,17,gold,'center',false,3)
}
