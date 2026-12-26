// Cada suceso tiene un anticipo de 90 pasos y un período activo. Sólo el golpe
// de un personaje puede terminar un asalto. El reloj del modo se detiene en pausa.
const obras55=[
 [2,'Casa tomada','Las paredes se cierran. Buscá el centro.','Una presencia sin nombre obliga a dos hermanos a ceder su casa, cuarto por cuarto.'],
 [2,'Rayuela','Pisá el azul para curarte. Evitá el rojo.','La novela ofrece recorridos de lectura distintos. En la cancha también importa dónde decidís caer.'],
 [10,'La invención de Morel','Los dobles repiten ataques. Alejate de su alcance.','En una isla, la máquina de Morel registra una semana que se reproduce una y otra vez.'],
 [2,'La autopista del sur','El tiempo avanza a media velocidad.','Un embotellamiento interminable convierte a los automovilistas en vecinos.'],
 [5,'Los siete locos','Saltá las siete sombras que cruzan el piso.','Erdosain se acerca a una sociedad secreta. Las siete sombras son una invención del juego.'],
 [18,'Plata quemada','Esquivá las marcas donde caen los billetes.','La novela reconstruye un asalto y la fuga de una banda. El dinero arde durante el cerco.'],
 [13,'El limonero real','Saltá los limones para no resbalar.','Saer vuelve una y otra vez sobre el último día del año en una familia de isleños.'],
 [7,'La furia','Los golpes sin bloquear hacen el doble de daño.','En estos cuentos, lo familiar puede volverse feroz en un instante.'],
 [1,'La condesa sangrienta','Al acertar un golpe recuperás parte de la vida.','Pizarnik reescribe en prosa la historia de la condesa Báthory.'],
 [21,'Los sorias','Salí de la sombra del libro gigante.','La guerra entre imperios ocupa una novela de más de mil páginas. Acá se siente su peso.'],
 [18,'La ciudad ausente','El escenario desaparece por unos segundos.','Una máquina narra historias en una Buenos Aires donde también se disputa la memoria.'],
 [6,'El libro de arena','El reloj retrocede. Los especiales se recargan.','El libro del cuento no tiene primera página ni última. El tiempo de este asalto también se resiste a terminar.'],
 [19,'Enero','Movete para escapar del calor.','En la primera novela de Gallardo, Nefer espera en el campo bajo el calor del verano.'],
 [22,'Kalpa Imperial','Los dos cambian de lugar al sonar la campana.','Una sucesión de narradores cuenta cómo se hace y se deshace un imperio.'],
 [20,'Operación Masacre','Evitá el haz del reflector.','Walsh investigó los fusilamientos de José León Suárez. El reflector es una licencia del juego.']
]
const niveles55=['Realismo','Fantástico','Absurdo'],clave55='letramuerta.fantastica.v1'
let caos55=false,cpu55=0,nivel55=1,permitidos55=obras55.map(()=>true),cola55=[],sucesos55=[],reloj55=0,proximo55=0,medio55=false
try{
 const v=JSON.parse(localStorage.getItem(clave55))
 if(niveles55[v?.nivel]&&Number.isInteger(v.nivel))nivel55=v.nivel
 if(v?.lista?.length===obras55.length&&Array.isArray(v.lista)&&v.lista.every(x=>typeof x==='boolean')&&v.lista.some(Boolean))permitidos55=v.lista
}catch{}
function guardar55(){
 try{localStorage.setItem(clave55,JSON.stringify({nivel:nivel55,lista:permitidos55}))}catch{}
 previousMenu=''
}
function abrir55(){caos55=false;sucesos55=[];goTo('fantastica')}
function iniciar55(){
 caos55=true;cola55=[];mode=cpu55;pick=0;lesson=-1;edicion27=drill=0
 goTo('seleccion')
}
function tecla55(k){
 const ok=['Enter','Space','NumpadEnter'].includes(k),d=k==='ArrowDown'?1:k==='ArrowUp'?-1:0,h=k==='ArrowRight'?1:k==='ArrowLeft'?-1:0
 if(screenName==='lista55'){
  if(k==='Escape'||cursor===15&&ok){abrir55();cursor=4;return}
  if(ok){
   if(permitidos55[cursor]&&permitidos55.filter(Boolean).length===1){tone(105);return}
   permitidos55[cursor]=!permitidos55[cursor];guardar55()
  }else cursor=(cursor+d+8*h+16)%16
  return
 }
 if(k==='Escape'||ok&&cursor===5){goTo('inicio');cursor=8;return}
 if(d){cursor=(cursor+d+6)%6;if(cpu55&&cursor===3)cursor+=d;return}
 if(!ok&&!h)return
 if(cursor===0&&ok)return iniciar55()
 if(cursor===1)cpu55=1-cpu55
 if(cursor===2)nivel55=(nivel55+3+(h||1))%3
 if(cursor===3&&!cpu55)difficulty=(difficulty+3+(h||1))%3
 if(cursor===4)return goTo('lista55')
 guardar55()
}
function menu55(){
 const cant=permitidos55.filter(Boolean).length
 if(screenName==='lista55'){
  cabecera53('Acontecimientos',cant+' de 15 activos     ·     Dejá al menos uno encendido')
  for(let i=0;i<16;i++){
   const x=355+570*Math.floor(i/8),y=204+51*(i%8)
   btn(x,y,535,i===15?'Volver':(permitidos55[i]?'Sí    ·    ':'—    ·    ')+obras55[i][1],cursor===i,()=>{cursor=i;tecla55('Enter')},44)
  }
  textAt(obras55[cursor]?.[2]||'Se guardan tus preferencias en este navegador.',640,619,21,blue)
 }else{
  cabecera53('La literatura fantástica','Cada obra cambia las reglas del asalto')
  const filas=['Elegir escritores',cpu55?'Dos jugadores · Local':'Contra la computadora','‹    '+niveles55[nivel55]+'    ›','Dificultad CPU   ·   '+levels[difficulty],'Acontecimientos   ·   '+cant+'/15','Volver al inicio']
  filas.forEach((s,i)=>{
   if(cpu55&&i===3){textAt('Dos mandos o teclado compartido',327,434,20,blue);return}
   btn(327,222+68*i,474,s,cursor===i,()=>{cursor=i;tecla55('Enter')},53)
  })
  rect(604,184,583,418,'#10121e',.96);border(604,184,583,418,bronce28)
  glow(895,322,218,126,'#ad5126',.27)
  for(let d of [-1,1])for(let i=0;i<6;i++){
   g.save();g.translate(895,360);g.scale(d,1)
   forma28([0,0,128,-20-i*8,128,-88-i*10,0,-68],'#302128',gold,1)
   if(i===5)for(let j=0;j<5;j++)line([17,-16-j*9,111,-64-j*13],1,cream,.68)
   g.restore()
  }
  pluma28(895,249,1.23,gold)
  textAt(niveles55[nivel55],895,411,36,cream,'center',true)
  textAt(['Un efecto suave cada 15 segundos.','Un acontecimiento cada 11 segundos.',cant>1?'Dos acontecimientos juntos cada 10 segundos.':'Un acontecimiento cada 10 segundos.'][nivel55],895,451,21,blue,'center',false,0,548)
  textAt('El aviso te da tiempo para reaccionar.',895,512,21,cream)
  textAt('Cada obra nueva se suma a tu biblioteca.',895,550,19,gold)
 }
 pie53('↑ ↓   Elegir     /     ← →   Cambiar     /     Enter o A   Confirmar     /     Esc o B   Volver')
}
function ronda55(){
 sucesos55=[];reloj55=0;proximo55=[420,300,240][nivel55];medio55=false
}
function activo55(id){return caos55&&sucesos55.some(e=>e.id===id&&e.t>=0)}
function proximoLibro55(excluir=-1){
 const lista=obras55.map((_,i)=>i).filter(i=>permitidos55[i]&&i!==excluir)
 if(!lista.length)return
 if(!cola55.length){
  cola55=lista.slice()
  for(let i=cola55.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1))
   ;[cola55[i],cola55[j]]=[cola55[j],cola55[i]]
  }
  cola55.sort((a,b)=>Number(tiene56('o'+a))-Number(tiene56('o'+b)))
 }
 const id=cola55.shift()
 return {id,t:-90,x:300+Math.floor(Math.random()*680),golpes:new Set(),quieto:[0,0],antes:actors.map(a=>a.x)}
}
function lento55(){
 if(!activo55(3)||ending)return false
 medio55=!medio55
 return medio55
}
const marca55=(e,j)=>165+((e.x+307*j)%950)
const luz55=t=>640+470*sin(t*.031)
function fantasma55(a){
 const h=recordings[a.side]
 return h.length>=94?h[h.length-94]:null
}
function paso55(){
 if(!caos55)return
 if(++reloj55>=proximo55){
  const e=proximoLibro55()
  const otro=nivel55===2&&proximoLibro55(e.id)
  sucesos55=otro?[e,otro]:[e]
  proximo55=reloj55+[900,660,600][nivel55]
  tone(330,.14,.07,'triangle',660)
 }
 for(const e of sucesos55){
  const t=++e.t,id=e.id
  if(t<0)continue
  if(t===0){
   descubrir56('o'+id);if(sucesos55.length>1)descubrir56('m21');tone(622,.18,.075,'triangle',310)
   if(id===13){
    if(clinch)release10()
    const [a,b]=actors;[a.x,b.x]=[b.x,a.x];a.d*=-1;b.d*=-1
   }
  }
  for(const a of actors){
   const i=a.side
   function tocar(k,x,w,danio,altura=60){
    const key=i+'/'+k
    if(e.golpes.has(key)||a.down||a.invulnerable||a.y>altura||abs(a.x-x)>w)return false
    e.golpes.add(key)
    const n=nivel55===0?Math.ceil(danio*.5):danio
    const vida=a.hp
    a.hp=Math.min(100,Math.max(1,a.hp-n))
    if(n&&vida===a.hp)return false
    if(n>0&&historia56)historia56.herido[i]=true
    note10(a,n<0?'+'+(a.hp-vida)+' VIDA':n?'−'+(vida-a.hp)+' VIDA':'RESBALÓN',32)
    if(n)effect(n<0?'guard':'hit',a.who,.35)
    return true
   }
   if(id===0){const d=320*win(t,0,80,235,300);a.x=Math.max(126+d,Math.min(1154-d,a.x))}
   if(id===1)for(let j=0;j<8;j++)tocar(j,185+j*130,53,j%2?6:-6,7)
   if(id===2){
    const h=fantasma55(actors[1-i])
    if(h&&attacks[h.m]&&h.t>=attacks[h.m].first&&h.t<=attacks[h.m].last)tocar('eco'+Math.floor(t/55),h.x,210,5,140)
   }
   if(id===4)for(let j=0;j<7;j++)tocar(j,-70+(t-j*26)*10,46,3,68)
   if(id===5)for(let j=0;j<7;j++)if(t===58+j*32)tocar(j,marca55(e,j),85,6,85)
   if(id===6&&t>48)for(let j=0;j<5;j++)if(tocar(j,marca55(e,j),47,0,10))a.vx=a.d*-18
   if(id===9&&t===94)tocar(1,e.x,186,13,440)
   if(id===11&&t<150){a.cd=0;a.friendCD=0}
   if(id===12){
    if(abs(a.x-e.antes[i])>1||a.y)e.quieto[i]=0
    else if(++e.quieto[i]%60===0)tocar(t,a.x,4,4)
    e.antes[i]=a.x
   }
   if(id===14)tocar(Math.floor(t/90),luz55(t),80,4,220)
  }
  if(id===11&&roundTime>0&&t<150)roundTime=Math.min(3600,roundTime+2)
 }
 sucesos55=sucesos55.filter(e=>e.t<(e.id===13?65:e.id===11?150:300))
}
function pintar55(){
 if(!caos55||ending||intro||finish9)return
 if(activo55(10))rect(-120,-120,1520,900,'#080713',.98)
 for(const e of sucesos55){
  const {id,t,x}=e
  if(t<0)continue
  g.save()
  if(id===0){
   const w=320*win(t,0,80,235,300)
   for(const d of [-1,1]){
    g.save();g.translate(d===1?0:1280,0);g.scale(d,1)
    rect(0,0,w,650,'#120e18',.91)
    for(let p=w;p>0;p-=58){rect(p-56,0,55,650,'#4d2524',.64);line([p-6,80,p-6,634],2,'#946039',.7)}
    line([w,130,w,641],4,gold);g.restore()
   }
  }
  if(id===1)for(let j=0;j<8;j++){
   const x=185+j*130,c=j%2?red:blue
   glow(x,637,72,46,c,.66);border(x-57,603,114,47,c,2);textAt(j+1,x,634,23,c,'center',true)
  }
  if(id===2)for(const a of actors){
   const h=fantasma55(a)
   if(h){
    g.save();g.globalAlpha=.34
    drawActor({...fighter(a.who,a.side),...h,attack:h.m==='power'?'':h.m,age:h.t,d:a.d,sinSombra12:true})
    g.restore();glow(h.x,451-h.y,125,226,'#50dcbc',.29)
   }
  }
  if(id===3)for(let j=0;j<12;j++)diamond(640+135*sin(j*pi/6+t*.018),359-135*cos(j*pi/6+t*.018),6,gold)
  if(id===4)for(let j=0;j<7;j++){
   const u=-70+(t-j*26)*10
   if(u<-90||u>1370)continue
   glow(u,619,62,77,red,.41);oval(u,528,15,19,ink);line([u,547,u+8,591],26,ink)
   for(const d of [-1,1]){const m=d*30*sin(t*.42);line([u,551,u-m,574],9,ink);line([u+8,588,u+m,632],12,ink)}
  }
  if(id===5)for(let j=0;j<7;j++){
   const u=t-j*32,x=marca55(e,j)
   if(u<0||u>78)continue
   glow(x,630,102,30,red,.84)
   if(u<58){const y=140+u*8.3;glow(x,y,56,65,'#ff6f18',.96);rect(x-28,y-14,56,28,'#627455');border(x-25,y-11,50,22,cream);oval(x,y,7,9,cream)}
   else burst(x,610,u-58,22,'#ff9859',.84)
  }
  if(id===6)for(let j=0;j<5;j++){
   const x=marca55(e,j),y=120+505*S(t,0,48)
   oval(x,y,20,14,'#f1c12a');oval(x-7,y-6,8,3,'#fff0a1');oval(x+13,y-13,9,4,'#83b065')
  }
  if(id===7||id===8||id===12)for(const a of actors)glow(a.x,534-a.y,172,185,id===12?'#ff9515':id===8?'#a61a74':'#ff3913',.48)
  if(id===9){
   glow(x,628,220,29,red,.84)
   const y=74+472*S(t,45,94)-97*S(t,95,120)
   g.globalAlpha=1-S(t,105,132)
   rect(x-155,y-82,310,161,'#4a1a21');rect(x-150,y-68,300,133,'#dcb788')
   for(let j=0;j<15;j++)rect(x-147,y-59+j*8,294,2,'#6b4835',.45)
   rect(x-115,y-112,230,56,'#4d2632');border(x-114,y-111,228,54,gold);textAt('LOS SORIAS',x,y-74,25,cream,'center',true,2)
   if(t>=94&&t<110)burst(x,621,t-94,60,gold)
  }
  if(id===11){glow(640,192,265,149,blue,.3);for(let j=0;j<8;j++)rect(150+j*142,612-((j*52+t*2)%420),26,36,cream,.53)}
  if(id===13)for(const a of actors)glow(a.x,435,152,241,'#709fff',1-S(t,10,58))
  if(id===14){
   const u=luz55(t)
   forma28([640,60,u-101,646,u+101,646],'#ffea9945');glow(u,624,116,41,'#ffde64',.79)
  }
  g.restore()
 }
}
function rotulo55(){
 if(!caos55||intro||ending||finish9||!sucesos55.length)return
 sucesos55.forEach(({id,t},j)=>{
  const [i,n,s]=obras55[id],x=sucesos55.length===1?640:j?950:330,y=164
  rect(x-295,y-31,590,70,'#090a13',.94);border(x-295,y-31,590,70,t<0?gold:blue)
  textAt((t<0?'EN '+Math.ceil(-t/60)+' s    ·    ':'')+n+'    /    '+shortName(i),x,y-4,21,t<0?gold:blue,'center',true,0,560)
  textAt(s,x,y+23,18,cream,'center',false,0,559)
 })
}
