// Los índices 0–19 siguen apuntando a las mismas partidas y premios.
const tipos51=['A','B','paso','golpe','caida']
const bases51=[16,11,8]
function vecino51(i,d){
 const cols=6,inicio=i-i%cols
 if(Math.abs(d)===1)return inicio+(i%cols+d+cols)%cols
 const lim=Math.ceil((roster.length+1)/cols)*cols
 return (i+d+lim)%lim
}
const altas51=[
 {perfil:['Contraprueba','El negativo estalla si tu rival se mueve.',6.1,5.4,14.2,1.06,4],
  combo:['Operación Masacre','PLE',4,1,'réplica',210],orden:['<v>P','vv<E'],fin:['v<>P',2],
  obra:['walsh','El objetivo de la cámara se cierra sobre la prueba.','#ff7969'],
  final:['El último cable','Había mandado la noticia a todas las redacciones. En la calle, un chico voceaba la edición de mañana. Walsh compró un ejemplar y encontró la primera errata. Sacó el lápiz.'],
  pista:'Si ves el negativo, quedate quieto hasta que se borre.',sello:'foto',voz:[.97,1.02,0],motivos:['flash','papel']},
 {perfil:['Peso pesado','La onda de Los sorias se esquiva saltando.',5.1,4.1,13.9,.94,6],
  combo:['El jardín de las máquinas parlantes','LKP',8,2,'largo',252],orden:['vv>P','<v>K'],fin:['>>vE',0],
  obra:['laiseca','Un libro se abre y deja escapar un ojo.','#ffa867'],
  final:['La última página','Laiseca cerró el libro. Del otro lado de la tapa, alguien pedía que siguiera leyendo. Le pareció justo. Acercó la lámpara, volvió al principio y esta vez leyó en voz baja.'],
  pista:'Saltá cuando el libro toque el suelo para esquivar la onda.',sello:'páginas',voz:[.84,.93,2],motivos:['sombra','piedra']},
 {perfil:['Cambio de lugar','Kalpa Imperial te lleva al otro lado del rival.',6.4,5.5,14.4,1.09,3],
  combo:['Bajo las jubeas en flor','LPL',1,0,'salida',187],orden:['>v<P','v>>K'],fin:['<vvE',1],
  obra:['gorodischer','Una frontera de sellos encierra una estrella.','#90e2d3'],
  final:['La capital','La emperatriz le ofreció un país. Gorodischer prefirió la mesa junto a la ventana. Cuando llegó el café, la capital ya se había mudado a Rosario.'],
  pista:'Para esquivar el portal, salí de la marca de café.',sello:'órbitas',voz:[.97,1,1],motivos:['portal','cosmos']}
]
altas51.forEach((datos,n)=>{
 const j=20+n,base=bases51[n],foto=j+1
 const [nombre,apellido,retrato,,mov]=invitados43[n]
 roster.push([nombre,apellido,mov[0][0],mov[0][1],foto])
 secondMoves[j]=mov[1][0]
 perfiles.push(datos.perfil)
 const [titulo,serie,alcance,fuerza,plan,dist]=datos.combo
 estilos25.push({nombre:titulo,serie,alcance,fuerza,plan,dist})
 sequences9.push(datos.orden)
 historias29.push([...datos.final,...mov.map(m=>m[2])])
 consejos21.push(datos.pista)
 obras47.push(datos.obra);tintas26.push(datos.obra[2]);sellos26.push(datos.sello)
 motivos35.push(datos.motivos)
 foley47.push(foley47[[10,16,7][n]])
 finales9.push([[27+n,...datos.fin]])
 finishes.push([mov[2][0],retrato,163,[33,74,117],remate51])
 finales35.push([datos.motivos[0],857,414])
 focos42.push([[845,320],[862,463]])
 reparto30.push(datos.voz)
 perfiles37.push([[0,.93],[1,.87],[3,.96]][n])
 temperamentos33.push([[230,.62,.29,.8,'jab'],[261,.57,.15,.58,'kick'],[188,.43,.46,.6,'shin']][n])
 for(const arr of [tall9,anatomia26,maneras30,articulaciones18,...Object.values(puntas33)])arr[j]=arr[base]
 // Usar las medidas y los apoyos de la misma serie que sirve de base al traje.
 assets['ficha'+foto]=assets[retrato]
 headX[foto]=[.49,.453,.49][n];encuadre30[foto]=[.218,.224,.232][n]
 for(const tipo of tipos51){
  const src=tipo+base,k=tipo+j
  atlas9[k]=atlas9[src]
  for(let q=0;q<atlas9[src].cells.length;q++)apoyos22[k+'/'+q]=apoyos22[src+'/'+q]
 }
})
const records27=historial27()
const ganados29=leer29()
// La victoria de los invitados no comparte índice con los tres anuncios generales.
function ganador51(i){
 if(!sound)return
 callar30()
 if(!reproducir38('g'+i,true))decir30(i,'Gana '+shortName(i),true)
}
async function armar51(tipo,j){
 const id=tipo+bases51[j-20],retrato='ficha'+(j+1)
 await cargarLote20([retrato,id,'epocas54'])
 retrato54(j)
 for(const alt of [false,true])montarTraje54(tipo,j,alt)
}
function montarTraje54(tipo,j,alt){
 const n=j-20,id=tipo+bases51[n],k=tipo+j,retrato='ficha'+(j+1)
 const original=images[id],im=images[(alt?'alt':'')+retrato]
 const cv=createCanvas(original.width,original.height),ctx=cv.getContext('2d')
 ctx.drawImage(original,0,0)
 if(alt)tela54(ctx,cv.width,cv.height,n)
 const [sx,sy,sw,sh]=[[384,3,237,277],[324,4,274,279],[388,5,225,277]][n]
 const A=tipo==='A',B=tipo==='B'
 const cells=atlas9[id].cells
 cells.forEach(([x,y,w,h,pie,cx,l,r,H],i)=>{
  // Los centros automáticos de las láminas no distinguen la cabeza de los puños.
  const centros={
   B:[[142,115,104,136,78,75,50,142,47,91,45,177],
      [123,112,108,110,80,95,45,161,37,83,36,191],
      [133,124,131,131,102,111,66,157,73,78,50,160]],
   caida:[[73,205,176,52,49,267],[50,229,187,51,46,262],[136,250,230,75,56,274]],
   golpe:[[260,350,96,196,191,151],[176,206,161,116,84,122],[165,210,162,153,137,185]],
   paso:[[118,186,228,166,138,123],[113,202,248,171,138,141],[159,213,245,183,180,183]]
  }
  cx=centros[tipo]?.[n][i]??cx
  const normal=A?59:B?i<4?71:i<9?59:67:93
  let ang=A&&[6,7,10,11].includes(i)?.12:0
  let cy=normal*.5+3
  if(B&&i===10){cy=36;ang=-.43}
  if(tipo==='caida'&&i===4){ang=-1.39;cy=[59,48,42][n]}
  if(B&&[6,8,9].includes(i)||tipo==='caida'&&i===0)ang=-.35
  if(tipo==='caida'&&i===3){ang=-.59;cy=[72,97,90][n]}
  if(B&&i===7||tipo==='caida'&&i===1){ang=.4;cy=normal*.58}
  if(B&&i===3||tipo==='golpe'&&i===5)ang=.2
  if(tipo==='caida'&&i===2)cy=normal*.58
  ctx.save()
  ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip()
  ctx.translate(x+cx,y+cy)
  const alto=normal*[1.13,1.12,1.12][n],ancho=alto*sw/sh
  // Recortar la cabeza anterior dentro de la celda, sin borrar el cuello.
  ctx.save()
  ctx.rotate(ang)
  const radio=normal*[.43,.48,.57][n]
  ctx.beginPath();ctx.ellipse(0,-normal*.14,radio,normal*.61,0,0,tau)
  ctx.clip();ctx.clearRect(-normal,-normal,normal*2,normal*2);ctx.restore()
  ctx.rotate(ang+(n===2?-.11:0))
  if(n===1)ctx.scale(-1,1)
  ctx.drawImage(im,sx,sy,sw,sh,-ancho/2,-alto/2,ancho,alto)
  ctx.restore()
 })
 const prefijo=alt?'alt':''
 images[prefijo+k]=cv
 if(tipo==='paso')images[prefijo+'andar'+j]=cv
}
function gesto51(a){
 const t=a.age,u=win(t,5,15,31,48),i=t<8||t>45?0:t<14||t>37?4:5
 return render9(a,'A'+a.who,i,tall9[a.who]*(1-.035*u),2,u*6)
}
// Las marcas se fijan a una coordenada de escenario al lanzar el especial.
function especial51(a,b){
 const n=a.who-20,t=a.age
 if(t!==10)return
 const tipo=n*2+Number(!!a.alt)
 extras.push({kind:'trio',tipo,side:a.side,d:a.d,x:b.x,y:b.y,origen:a.x,t:-1,life:[56,34,43,57,38,41][tipo]})
}
function paso51(e,hits){
 const {t,tipo:k,x,d}=e,a=actors[e.side],b=actors[1-e.side]
 if(e.used||b.down||b.invulnerable||clinch)return
 function golpe(z,valor,dir=d){
  hits.push([a,b,'power',dir,z,valor,false,'trio'])
  e.used=true;e.fin=t
 }
 const cerca=abs(x-b.x)
 if(k===0&&t>=8&&t<48&&(cerca>12||abs(b.y-e.y)>17))golpe(266,17)
 if(k===1&&t===17&&!a.landed&&abs(a.x-b.x)<269&&b.y<125)golpe(241,12)
 if(k===2&&t===17&&cerca<134&&b.y<47){
  golpe(42,9)
  if(!b.guard){b.bind=39;b.vx=0;b.move=0}
 }
 if(k===3&&t>=15&&abs(abs(b.x-e.origen)-(t-15)*29)<68&&b.y<58)golpe(52,19,b.x>e.origen?1:-1)
 if(k===4&&t===13&&!b.guard&&b.y<50&&a.attack==='power'&&!a.stun){
  const inicio=a.x
  a.x=b.x;b.x=inicio;a.d=-d;b.d=d
  golpe(217,9,-d)
 }
 if(k===5&&t===22&&cerca<149&&b.y<139)golpe(303,16,-d)
}
function emblema51(j,t,k,c,d){
 g.save();g.scale(k,k);glow(0,0,179,177,c,.5)
 if(j===20){
  rect(-94,-61,188,122,ink);border(-94,-61,188,122,c,4)
  rect(-65,-73,49,11,c);rect(59,-47,23,12,cream)
  for(const r of [54,44,22])oval(0,0,r,r,c,1,3)
  for(let i=0;i<7;i++){g.rotate(tau/7);line([0,43,31,11,8,-16],2,cream)}
  oval(0,0,21*(1-S(t,5,28)),21*(1-S(t,5,28)),cream)
 }else if(j===21){
  for(const a of [-1,1]){
   g.save();g.scale(a,1)
   forma28([0,-38,36,-57,100,-60,108,63,34,68,0,79],ink,c,3)
   for(let i=0;i<8;i++)line([10,53-i*11,36,45-i*11,89,42-i*11],2,c,.7)
   g.restore()
  }
  oval(0,-29,61,32,ink);oval(0,-29,61,32,c,1,3);oval(0,-29,23,23,c);oval(0,-29,10,21,ink)
 }else{
  border(-85,-85,170,170,c,4)
  for(let i=0;i<4;i++){g.rotate(pi/2);for(let n=-4;n<=4;n++)oval(n*18,86,6,6,c)}
  g.rotate(.03*t*d);for(let i=0;i<8;i++){g.rotate(pi/4);forma28([-10,0,0,-66,10,0],cream,c,1)}
 }
 g.restore()
}
function dibujar51(){
 for(const e of extras){
  if(e.kind!=='trio')continue
  const {t,x,d,tipo:k,origen:o}=e,a=actors[e.side],b=actors[1-e.side]
  const c=tintas26[a.who],p=win(t,-1,6,e.life-9,e.life)
  g.save();g.globalAlpha*=p
  if(k===0){
   g.save();g.translate(x,641-e.y);g.scale(-d,1);g.globalAlpha*=.52
   g.filter='invert(1) grayscale(1)';figure(b.who,0,0,400);g.restore()
   for(const i of [-1,1])for(const j of [-1,1])line([x+117*i,423+j*200,x+135*i,423+j*200,x+135*i,423+j*177],4,c)
   if(e.used)burst(x,395,t-e.fin,26,c)
  }else if(k===1){
   g.translate(a.x+d*116,390);g.rotate(.11*d)
   rect(-75,-111,150,222,cream);border(-72,-108,144,216,ink,2)
   textAt('LA NOTICIA',0,-79,18,ink,'center',true)
   rect(-62,-67,124,3,c)
   for(let j=0;j<15;j++)for(let i=0;i<2;i++)rect(-61+i*65,-54+j*10,43+rand(j+i)*14,3,ink,.75)
  }else if(k===2){
   rect(0,102,1280,558,ink,.51*p);oval(x,636,147,16,'#060510')
   for(let i of [-1,1])for(let q=0;q<5;q++){
    let m=x+i*(21+q*13),u=win(t,4,18,31,42)
    line([x+i*91,631,m+i*39,627-u*85,m,629-u*(101-q*7),m-i*16,631-u*84],10,'#191228')
    oval(m,629-u*(101-q*7),4,5,c)
   }
  }else if(k===3){
   const y=596-550*(1-S(t,0,15))
   rect(o-76,y-42,152,80,'#651d19');rect(o-69,y-36,138,57,cream)
   textAt('LOS SORIAS',o,y+4,19,ink,'center',true)
   if(t>=15)for(let i of [-1,1]){
    const m=o+i*(t-15)*29
    glow(m,614,98,47,c,.9);line([m-i*92,636,m-i*46,616,m,578,m+i*11,637],5,c)
   }
  }else if(k===4){
   for(let j=0;j<12;j++){
    const l=o+(x-o)*j/12,w=(x-o)/12,z=(j%2?1:-1)*34*sin(t/9)
    forma28([l,209+z,l+w,209-z,l+w,589-z,l,589+z],j%2?'#284a52':'#19333c',c,1)
    line([l,279+z,l+w*.5,331+24*sin(j),l+w,279-z],2,cream)
   }
  }else{
   const m=x+d*119
   oval(m,366,56,118,ink);oval(m,366,56,118,c,1,4)
   const u=win(t,10,22,26,37)
   line([m,367,m-d*163*u,367],23,c);oval(m-d*163*u,367,26,23,cream)
   oval(m+28,511,19,16,c,1,5);rect(m-29,487,57,41,cream);oval(m,488,28,7,'#623a23')
  }
  g.restore()
 }
}
function remate51(){
 const j=actors[winIndex].who,t=f,c=tintas26[j],q=S(t,33,117),u=S(t,74,120)
 const x=852,y=393
 conTraje54(actors[winIndex],()=>figure(j,258,641,440))
 glow(x,y,369,335,c,.4)
 g.save();g.translate(x,y)
 if(j===20){
  g.rotate(.15*q);g.scale(1-.83*u,1-.84*u)
  rect(-203,-251,406,502,cream);border(-193,-240,386,480,ink,3)
  signText('ÚLTIMA EDICIÓN',0,-186,31,ink,true)
  rect(-164,-161,328,335,'#35333a')
  figure(lost(),0,166,313,-1)
  for(let i=0;i<4;i++)rect(-156,182+10*i,290-17*i,3,ink)
  const w=404*S(t,60,95)
  if(w){rect(202-w,-250,w,500,'#ceba92');border(202-w,-250,w,500,ink,2)}
 }else if(j===21){
  figure(lost(),0,209+104*q,406*(1-.96*u),-1)
  rect(-211,126,422,90,'#592328');rect(-198,140,392,57,cream)
  signText('LA PÁGINA QUE FALTA',0,181,22,ink,true)
  for(let i=-2;i<=2;i++){
   const h=(127+182*sin(pi*q))*(1-u)
   line([i*15,126,i*24,128-h*.52,i*39,126-h,i*36-17,152-h],20,'#170e21')
  }
  rect(-207,115,414,16,'#932427')
  if(u>.6)rect(38,155,22,94,c)
 }else{
  for(let i=0;i<8;i++){const z=1-.87*S(t,i*8,66+i*8)
   border(-236*z,-242*z,472*z,484*z,c,2)}
  g.scale(1-.87*q,1-.87*q)
  rect(-175,-226,350,452,cream);rect(-157,-207,314,414,'#283c44')
  for(let i=-8;i<=8;i++)for(let a of [-1,1])oval(175*a,i*25,8,8,ink)
  figure(lost(),0,194,358,-1)
  signText('CORREO',0,-169,23,gold,true)
 }
 g.restore()
 burst(x,y,t-117,48,c)
}
