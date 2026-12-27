// Obra de entrada, semblanza y lectura de diseño. La última columna es ficción del juego.
const autores56=[
 ['Facundo','Escritor y educador sanjuanino. En 1845, desde Chile, empezó a publicar por entregas su retrato de Facundo Quiroga.','Las sombras y el aula convierten en fuerzas opuestas al caudillo y al proyecto educativo.'],
 ['Árbol de Diana','Poeta nacida en Avellaneda. También estudió pintura con Juan Batlle Planas. Sus poemas breves hacen del silencio parte del verso.','La hoja se pliega hasta formar un barco. Una vez en el aire, las palabras caen como objetos.'],
 ['Rayuela','Nació en Bruselas y creció en la Argentina. Cuentista y novelista, propuso en Rayuela un tablero para saltar entre capítulos.','El pasaje cambia de lado al lector. El suéter vuelve peligroso un gesto cotidiano.'],
 ['Ocre','Nació en Suiza y creció en la Argentina. Poeta y periodista, cuestionó en sus textos las exigencias sociales impuestas a las mujeres.','El agua gana terreno en cada embestida. La jaula traslada al duelo una imagen de su poesía.'],
 ['Los dueños de la tierra','Novelista, dramaturgo y crítico. En los años cincuenta fue una figura central de la revista Contorno. También escribió Dar la cara.','La discusión se hace física. El bigote interrumpe la respuesta del adversario y lo deja expuesto.'],
 ['Los siete locos','Creció en Flores. Escribió novelas, teatro y las Aguafuertes porteñas. Los lanzallamas continúa la historia de Los siete locos.','La rosa de cobre sale del taller de Erdosain. Rocambole trae la aventura de los folletines.'],
 ['El Aleph','Poeta, cuentista y ensayista porteño. Fue director de la Biblioteca Nacional y escribió con Bioy Casares bajo seudónimos compartidos.','Un bastón convoca a otro Borges. La esfera reúne en un punto imágenes de lugares distantes.'],
 ['La furia','Escribió cuentos, poesía y literatura infantil. También pintó. Sus relatos vuelven amenazantes los objetos domésticos y los juegos de la infancia.','Una fotografía detiene al rival. La tela de un vestido puede convertirse en una trampa.'],
 ['Testimonios','Fundó la revista Sur en 1931 y dos años después la editorial del mismo nombre. Su labor como editora conectó escritores de distintas lenguas.','El rechazo editorial se vuelve literal. Los originales regresan hacia quien los envió.'],
 ['Ema, la cautiva','Novelista y traductor de Coronel Pringles. Su producción supera el centenar de libros y circula en numerosos idiomas.','La novela amenaza con seguir escribiéndose. Una interrupción puede ser el principio del siguiente capítulo.'],
 ['La invención de Morel','Novelista y cuentista. Publicó La invención de Morel en 1940 y escribió en colaboración tanto con Borges como con Silvina Ocampo.','La máquina conserva una secuencia del rival y la vuelve a proyectar. El pasado puede golpear dos veces.'],
 ['Bomarzo','Escritor, periodista y crítico de arte porteño. En sus relatos, las casas y los objetos guardan las historias de quienes los habitaron.','Una puerta abre otro espacio en mitad del escenario. Hasta el dibujo de un azulejo puede cruzarla.'],
 ['Los pichiciegos','Sociólogo, publicista y escritor. Cultivó el cuento, la novela y la poesía. En Los pichiciegos narró la guerra de Malvinas desde un refugio.','El subsuelo ofrece una ruta de ataque. El refugio de los pichis se vuelve un acceso secreto.'],
 ['El limonero real','Narrador santafesino. Enseñó historia del cine en la Universidad Nacional del Litoral. El río y sus orillas conectan muchos de sus relatos.','La fruta del título se convierte en proyectil. Aun cuando falla, la cáscara modifica el terreno.'],
 ['Una excursión a los indios ranqueles','Militar, viajero y escritor. Contó en cartas su expedición a territorio ranquel y reunió en ellas diálogos, recuerdos y digresiones.','El bastón impone una pausa. El combate se detiene como el relato cuando el narrador se va por las ramas.'],
 ['El beso de la mujer araña','Nacido en General Villegas, llevó al centro de sus novelas el cine, las conversaciones y el folletín. También escribió Boquitas pintadas.','Los relatos que unen a dos interlocutores se materializan en una red que atrapa al contrincante.'],
 ['Adán Buenosayres','Poeta, dramaturgo y novelista. En Adán Buenosayres, la exploración de la ciudad desemboca en un viaje a la fantástica Cacodelphia.','Una trampilla acorta el camino a la ciudad subterránea. Basta pisar la tabla equivocada.'],
 ['Martín Fierro','Periodista y poeta de la tradición gauchesca. En dos partes contó las desventuras del gaucho Fierro y su regreso.','La payada responde a un golpe con otro. Cruz vuelve a intervenir cuando la pelea se vuelve desigual.'],
 ['La ciudad ausente','Narrador, crítico y profesor. Escribió Respiración artificial y Plata quemada. Su personaje Emilio Renzi reaparece a lo largo de su obra.','La máquina narra de nuevo el ataque del rival. En el segundo especial, el dinero se vuelve combustible.'],
 ['Enero','Escritora y periodista. En su primera novela, Enero, narró el miedo y la soledad de Nefer, una adolescente que vive en el campo.','La jauría sale de Los galgos, los galgos. El calor de Enero se concentra bajo los pies.'],
 ['Operación Masacre','Corrector, traductor y periodista. Publicó Variaciones en rojo antes de investigar los fusilamientos de José León Suárez.','El negativo conserva una prueba. Moverse ante la cámara hace que la imagen se revele.'],
 ['Los sorias','Novelista y narrador oral. Trabajó en el campo, en una empresa telefónica y como corrector. Cultivó el realismo delirante.','El volumen de la novela importa tanto como su argumento. Al caer, el libro genera una onda expansiva.'],
 ['Kalpa Imperial','Nació en Buenos Aires y creció en Rosario. Exploró mundos imaginarios, el policial y la ciencia ficción. También creó al viajero Trafalgar Medrano.','Las fronteras se desplazan. El portal permite aparecer donde el adversario esperaba estar a salvo.']
]
const fuentes56=["https://museosarmiento.cultura.gob.ar/noticia/2-de-mayo-de-1845-domingo-f-sarmiento-comienza-la-publicacion-de-facundo/","https://cultura.gob.ar/alejandra-pizarnik-10448/","https://museo.bn.gov.ar/noticias/26-de-agosto-de-1914-nace-julio-cortazar","https://www.argentina.gob.ar/noticias/alfonsina-storni-88-anos-de-su-fallecimiento-una-voz-esencial-de-la-poesia","https://museo.bn.gov.ar/noticias/28-de-julio-de-1927-nace-david-vinas","https://museo.bn.gov.ar/noticias/26-de-abril-de-1900-nace-roberto-arlt","https://museo.bn.gov.ar/noticias/24-de-agosto-de-1899-nace-jorge-luis-borges","https://www.cultura.gob.ar/silvina-ocampo-10848/","https://www.penguinlibros.com/ar/998778-victoria-ocampo","https://www.planetadelibros.com.ar/autor/cesar-aira/000026288","https://www.fundacionkonex.org/b1901-adolfo-bioy-casares","https://www.bn.gov.ar/noticias/11-de-septiembre-de-1910-nace-en-buenos-aires-manuel-mujica-lainez","https://www.bn.gov.ar/noticias/15-de-julio-de-1941-nace-rodolfo-enrique-fogwill","https://www.fundacionkonex.org/b2631-juan-jose-saer","https://www.penguinlibros.com/ar/grandes-clasicos/157750-libro-una-excursion-a-los-indios-ranqueles-9789873952425","https://www.cultura.gob.ar/88-anos-del-nacimiento-del-escritor-manuel-puig-defensor-de-la-liberta-9940/","https://www.cultura.gob.ar/el-26-de-junio-de-1970-fallece-leopoldo-marechal-9171/","https://www.argentina.gob.ar/noticias/jose-hernandez-y-la-inmortalidad-de-la-gauchesca","https://www.fundacionkonex.org/b2630-ricardo-piglia","https://www.cultura.gob.ar/la-vigencia-de-la-obra-de-sara-gallardo-10240/","https://www.planetadelibros.com.ar/libro-operacion-masacre/386112","https://www.cultura.gob.ar/laiseca-original-realista-y-delirante-10114/","https://www.bn.gov.ar/noticias/angelica-gorodischer-1928-2022"]
const grupos56=[
 ['Sur y sus alrededores',[6,7,8,10],'El círculo de una revista y una editorial.'],
 ['Buenos Aires se transforma',[5,11,16],'De las aguafuertes a la ciudad subterránea.'],
 ['Voces de la poesía',[1,3,7,16],'Cuatro maneras de hacer hablar al verso.'],
 ['Máquinas de narrar',[10,18,15],'Grabaciones, relatos y proyecciones.'],
 ['La literatura fantástica',[2,6,7,10,22],'Una grieta en la realidad cotidiana.'],
 ['Crimen y relato',[5,18,20],'El expediente, la pista y la investigación.'],
 ['Vidas de campo',[13,14,17,19],'Orillas, fronteras y estancias.'],
 ['Escritura y poder',[0,4,17,20],'La historia argentina en disputa.'],
 ['Desmesuras',[9,16,21],'Desde una novela mínima hasta un mundo entero.'],
 ['Territorios imaginados',[12,13,21,22],'Refugios, islas e imperios.']
]
const medallas56=[
 ['El lector ingenuo','Perdé contra la computadora.'],['El escritor y sus fantasmas','Ganá contra tu mismo escritor.'],
 ['La crítica despiadada','Ganá un duelo sin recibir daño.'],['El último lector','Ganá con un punto de vida.'],
 ['El otro','Ganá un Borges contra Borges.'],['Respiración artificial','Remontá con 10 de vida o menos frente a un rival con 50 o más.'],
 ['El juguete rabioso','Ganá sin usar especiales.'],['La parte maldita','Ejecutá diez remates distintos.'],
 ['La biblioteca de Babel','Completá los 23 volúmenes.'],['La inmortalidad','Terminá Arcade con cada escritor.'],
 ['Obras completas','Conseguí todas las demás medallas y fichas.'],['Primera edición','Ganá tu primer duelo.'],
 ['Punto y aparte','Ejecutá un remate.'],['Tres por tres','Completá un combo de autor.'],
 ['Cambio de tinta','Ganá con traje alternativo.'],['La revancha','Ganá después de perder el primer asalto.'],
 ['A cuatro manos','Terminá un duelo local.'],['Correspondencia','Terminá un duelo online.'],
 ['Páginas sueltas','Descubrí una obra fantástica.'],['Antología','Descubrí cinco obras fantásticas.'],
 ['El canon','Descubrí las quince obras fantásticas.'],['Dos mundos','Presenciá un doble acontecimiento.'],
 ['El coleccionista','Completá una colección.'],['El catálogo','Completá las diez colecciones.'],
 ['La primera falta','Ganá un desafío literario.'],['Seis ensayos','Ganá los seis desafíos.'],
 ['Tinta china','Ganale a Hernández en Arcade.'],['El maestro','Ganale a Sarmiento en Arcade.'],
 ['El Aleph','Ganale a Borges en Arcade.'],['Todos los nombres','Jugá con los 23 escritores.']
]
const clave56='letramuerta.babel.v1'
let sellos56=new Set(),local56=true,avisos56=[],pestana56=0,lector56=-1,hoja56=0,opcion56=0,visor56=null
try{
 const v=JSON.parse(localStorage.getItem(clave56))
 if(Array.isArray(v))sellos56=new Set(v.filter(s=>typeof s==='string'&&s.length<20))
}catch{}
const tiene56=k=>sellos56.has(k)
const humano56=a=>red40?a.side===red40.lado:mode===1||!a.side
const remates56=i=>finales9[i].filter(([id])=>tiene56('f'+id))
const volumen56=i=>libre43(i)&&tiene56('v'+i)
const coleccion56=j=>grupos56[j][1].every(volumen56)
const cantidad56=(lista,fn)=>lista.reduce((s,v,i)=>s+Number(fn(i)),0)
function partes56(i){
 return [volumen56(i),tiene56('g'+i),tiene56('c'+i),sequences9[i].every((s,j)=>tiene56('e'+i+'.'+j)),remates56(i).length===finales9[i].length,ganados29.has(i)]
}
function progreso56(){
 const n=autores56.reduce((a,_,i)=>a+partes56(i).filter(Boolean).length,0)
 return [n+cantidad56(obras55,i=>tiene56('o'+i))+cantidad56(grupos56,coleccion56)+cantidad56(medallas56,i=>tiene56('m'+i)),193]
}
function guardar56(){
 try{localStorage.setItem(clave56,JSON.stringify([...sellos56]));local56=true}catch{local56=false}
}
function marca56(k){
 if(tiene56(k))return
 sellos56.add(k)
 avisos56.push(k)
}
function revisar56(){
 const premio=(j,ok)=>{if(ok)marca56('m'+j)}
 const n=cantidad56(obras55,i=>tiene56('o'+i)),c=cantidad56(grupos56,coleccion56)
 premio(7,cantidad56(finishes,i=>tiene56('f'+i))>=10)
 premio(8,autores56.every((_,i)=>partes56(i).every(Boolean)))
 premio(9,ganados29.size===23)
 premio(18,n>0);premio(19,n>=5);premio(20,n===15)
 grupos56.forEach((_,i)=>{if(coleccion56(i))marca56('a'+i)})
 premio(22,c>0);premio(23,c===10)
 premio(24,logros54.some(Boolean));premio(25,logros54.every(Boolean))
 jefes43.forEach((i,j)=>premio(j+26,libre43(i)))
 premio(29,autores56.every((_,i)=>volumen56(i)))
 if(!tiene56('m10')&&progreso56()[0]===192)marca56('m10')
 guardar56()
}
function descubrir56(k){
 if(tiene56(k))return
 marca56(k);revisar56()
}
function heredar56(){
 for(let i=0;i<roster.length;i++){
  const filas=datos54.map(grupo=>grupo[i])
  if(ganados29.has(i)||filas.some(([v,d])=>v+d))marca56('v'+i)
  if(ganados29.has(i)||filas.some(([v])=>v)){marca56('g'+i);marca56('m11')}
  if(filas.some(f=>f[2])){marca56('m12');if(!tiene56('s'+i)&&finales9[i].length===1)marca56('f'+finales9[i][0][0])}
 }
 if(datos54[1].some(([v,d])=>v+d))marca56('m16')
 if(datos54[3].some(([v,d])=>v+d))marca56('m17')
 if(datos54[0].some(([,d])=>d))marca56('m0')
 revisar56();avisos56=[]
}
heredar56()
function abrirDuelo56(){
 if(visor56)return
 for(const a of actors){
  if(!humano56(a)||!libre43(a.who))continue
  if(mode!==3)descubrir56('v'+a.who)
 }
}
let historia56=null
function preparar56(){
 if(round===1||!historia56)avisos56=[]
 if(mode===3){historia56=null;return}
 // Un guardado de Arcade de otra sesión sólo contiene el marcador.
 if(round===1||!historia56){
  const parcial=round>1
  historia56={herido:[parcial,parcial],poder:[parcial,parcial],caida:[score[1]===1&&score[0]===0,score[0]===1&&score[1]===0],vuelta:[false,false]}
 }
 historia56.vuelta=[false,false]
}
function poder56(a,j){
 if(!historia56||mode===3||visor56)return
 historia56.poder[a.side]=true
 if(humano56(a)&&libre43(a.who))descubrir56('e'+a.who+'.'+j)
}
function impacto56(a,b,firma,amount){
 if(!historia56||mode===3||visor56)return
 if(amount>0)historia56.herido[b.side]=true
 if(firma&&humano56(a)){marca56('m13');descubrir56('c'+a.who)}
}
function resultado56(){
 if(visor56||mode===3||!historia56||winIndex<0||score[winIndex]!==2)return
 const a=actors[winIndex],i=a.who,h=historia56
 if(red40)marca56('m17')
 else if(mode===1)marca56('m16')
 if(!humano56(a)){if(!red40)marca56('m0')}
 else{
  marca56('g'+i);marca56('m11')
  if(p1===p2){marca56('m1');if(i===6)marca56('m4')}
  if(!h.herido[a.side]&&a.hp===100&&!score[1-a.side])marca56('m2')
  if(a.hp===1)marca56('m3')
  if(h.vuelta[a.side])marca56('m5')
  if(!h.poder[a.side])marca56('m6')
  if(trajes54[a.side]===i)marca56('m14')
  if(h.caida[a.side])marca56('m15')
  if(remate54&&finType>=inicio57){sellos56.add('s'+i);marca56('f'+finType);marca56('m12')}
  if(remate54&&finales9[i].some(([id])=>id===finType)){marca56('f'+finType);marca56('m12')}
 }
 historia56=null;revisar56()
 if(avisos56.length){
  const orden='ofamvcge'
  avisos56.sort((a,b)=>orden.indexOf(a[0])-orden.indexOf(b[0]))
  maquina56()
 }
}
function pasarFicha56(){
 if(screenName!=='resultado'||!avisos56.length||leyendo29()||screenTicks%132!==0)return
 if(screenTicks/132<avisos56.length&&!hablando30)maquina56()
 if(avisos56.length>1)previousMenu=''
}
function maquina56(){
 if(!sound||!ac||typeof ac.createBuffer!=='function')return
 const p=new Float32Array(Math.floor(hz*.075))
 for(let j=0;j<p.length;j++){const t=j/hz;p[j]=(rand(j)-.5)*(exp(-170*t)+.35*exp(-60*t))+sin(3100*t)*exp(-98*t)*.33}
 for(const t of [0,.086,.17])emit(p,.33,'tecla56',0,t)
}
function novedades56(){
 if(!avisos56.length)return
 const lista=avisos56,k=lista[Math.floor(screenTicks/132)%lista.length]
 const [j,n]=k.slice(1).split('.').map(Number)
 const titulo=({o:obras55[j]?.[1],m:medallas56[j]?.[0],v:roster[j]?.[1],f:finishes[j]?.[0],a:grupos56[j]?.[0],c:estilos25[j]?.nombre,g:autores56[j]?.[0]})[k[0]]??(k[0]==='e'?moveNames9(j)[n]:'')
 rect(52,560,382,82,'#eddbb5',.98);border(57,565,372,72,'#77513c')
 textAt('BABEL   /   '+({o:'NUEVA OBRA',m:'LOGRO',v:'VOLUMEN',f:'REMATE',a:'COLECCIÓN',c:'COMBO',g:'LECTURA',e:'ESPECIAL'})[k[0]]+(lista.length>1?'    '+(lista.indexOf(k)+1)+' / '+lista.length:''),243,591,16,'#79382a','center',false,2)
 textAt(titulo,243,620,24,'#2a1920','center',true,0,342)
}
const secciones56=['Autores','Obras','Colecciones','Logros']
const paginas56=['Semblanza','Obra','Combo','Especiales','Remates','Final','Voces']
let mensaje56=''
function biblioteca56(){
 heredar56();lector56=-1;pestana56=0;goTo('babel');cursor=Math.max(0,roster.findIndex((_,i)=>volumen56(i)))
}
function cambiar56(j,i=0){
 callar30();pestana56=(j+4)%4;cursor=i;lector56=-1;opcion56=hoja56=0;mensaje56='';previousMenu=''
}
function salir56(){
 if(lector56>=0)return cambiar56(0,lector56)
 goTo('inicio');cursor=9
}
function voces56(i){
 const lista=new Set()
 for(const [par,claves] of Object.entries(cruces48)){
  const n=par.split('/').map(Number).indexOf(i)
  if(n>=0)lista.add(claves[n])
 }
 return [...lista]
}
function opciones56(){
 if(hoja56===4)return remates56(lector56).map(([id])=>id)
 if(hoja56===6)return voces56(lector56)
 return []
}
function abrirLibro56(){
 if(pestana56!==0)return
 if(!volumen56(cursor)){mensaje56=libre43(cursor)?'Jugá un duelo con este escritor para abrir el volumen.':'Vencelo en Arcade y después jugá con él.';previousMenu='';return}
 lector56=cursor;hoja56=opcion56=0;mensaje56='';previousMenu=''
}
function reproducir56(){
 const i=lector56,op=opciones56()[opcion56]
 if(hoja56===4&&op!=null){
  mode=3;p1=i;p2=i===2?5:2;place=13;ground=null;pick=0;lesson=-1
  visor56={id:op,listo:false};goTo('proyeccion')
 }else if(hoja56===6){
  unlock()
  if(!sound||!activarVoces30)mensaje56='Activá el sonido con M y las voces con F2.'
  else if(op&&archivo48.has(op)){mensaje56='';reproducirCorte49(archivo48.get(op),'archivo48/'+op)}
  else if(!op)mensaje56=decir30(i,historias29[i][2])?'':'No hay audio disponible en este navegador.'
  else mensaje56='El audio de archivo todavía no está disponible.'
  previousMenu=''
 }else pasar56(1)
}
function pasar56(d){
 callar30();mensaje56='';hoja56=(hoja56+d+7)%7;opcion56=0;previousMenu=''
}
function volverVisor56(){
 const galeria=visor56?.galeria;visor56=null;finish9=null;remate54=false;winIndex=-1;finalTick=0;score=[0,0];round=1
 if(galeria){goTo('galeria');return}
 goTo('babel');cursor=lector56
}
function proyectar56(){
 if(!visor56.listo){
  actors=[fighter(p1,0),fighter(p2,1)];winIndex=0;finalTick=0;ground=decor(places[place])
  selectEnd(visor56.id);visor56.listo=true
 }
 g.drawImage(ground,0,0);playFinish();buttons.push([0,664,1280,56,volverVisor56])
}
function tecla56(k){
 const ok=['Enter','Space','NumpadEnter'].includes(k),x=k==='ArrowRight'?1:k==='ArrowLeft'?-1:0,y=k==='ArrowDown'?1:k==='ArrowUp'?-1:0
 if(screenName==='proyeccion'){if(ok||k==='Escape')volverVisor56();return}
 if(k==='Escape')return salir56()
 if(lector56>=0){
  if(x)return pasar56(x)
  if(y){const n=opciones56().length||1;opcion56=(opcion56+y+n)%n;mensaje56='';callar30();previousMenu=''}
  if(ok)reproducir56()
  return
 }
 if(y)return cambiar56(pestana56+y)
 if(x){
  const n=[23,15,10,30][pestana56]
  cursor=(cursor+x+n)%n;mensaje56=''
 }
 if(ok){if(pestana56===0)abrirLibro56();else tecla56('ArrowRight')}
}
function parrafo56(s,x,y,w,size,color,max=5){
 g.save();g.font='700 '+size+'px Cartel, Arial, sans-serif'
 let linea='',n=0
 for(const palabra of s.split(' ')){
  const nueva=(linea?linea+' ':'')+palabra
  if(linea&&g.measureText(nueva).width>w&&n<max-1){
   textAt(linea,x,y+n*(size+7),size,color,'left',false,0,w);n++;linea=palabra
  }else linea=nueva
 }
 textAt(linea,x,y+n*(size+7),size,color,'left',false,0,w);g.restore()
}
function volumenAbierto56(){
 const i=lector56,[obra,semblanza,lectura]=autores56[i],lista=opciones56(),op=lista[opcion56]
 const [titulo,prosa]=historias29[i],listo=partes56(i)
 const sepia='#40271e',tinta='#261b19',vino='#822d29',azul='#234956'
 const x=508
 rect(60,114,1160,456,'#45261d');border(64,118,1152,448,gold)
 rect(74,125,1132,429,grad(g.createLinearGradient(74,0,1206,0),['#c99d68','#eacda1','#b88d63','#f5e4bf','#edd6a8']))
 rect(452,125,27,429,grad(g.createLinearGradient(452,0,479,0),['#4d230800','#40190793','#50220c00']))
 clip(83,130,363,342,()=>figure(i,265,685,535))
 rect(84,383,362,151,grad(g.createLinearGradient(0,383,0,481),['#e4c49c00','#dfc197','#efd7ac']))
 textAt(roster[i][0],264,469,21,sepia,'center',false,1)
 textAt(roster[i][1],264,503,34,tinta,'center',true,0,343)
 textAt(listo.every(Boolean)?'EDICIÓN DE LUJO':listo.filter(Boolean).length+' DE 6    ·    FICHAS',264,534,15,vino,'center',false,2)
 textAt('VOL. '+String(i+1).padStart(2,'0')+'     /     '+paginas56[hoja56].toUpperCase(),x,167,18,vino,'left',false,2)
 textAt((hoja56+1)+'   /   7',1160,167,16,sepia,'right')
 line([x,185,1164,185],1,'#855d3a')
 function tit(s){textAt(s,x,239,36,tinta,'left',true,0,647)}
 function cuerpo(s,y=289){parrafo56(s,x,y,639,23,sepia)}
 function pie(s){textAt(s,x,515,18,azul,'left',false,.45,606)}
 const abrir=url=>window.open(url,'_blank','noopener,noreferrer')
 if(hoja56===0){
  tit('Vida y escritura');cuerpo(semblanza)
  pie('Consultar fuente    ↗    '+fuentes56[i].split('/')[2])
  buttons.push([x,479,632,62,()=>abrir(fuentes56[i])])
 }else if(hoja56===1){
  tit(obra)
  if(listo[1]){cuerpo(lectura);pie('Del libro al juego    ·    Interpretación de ficción')}
  else cuerpo('Ganá un duelo con '+shortName(i)+' para abrir la nota sobre su obra y sus ataques.')
 }else if(hoja56===2){
  tit(estilos25[i].nombre)
  cuerpo(listo[2]?'Completaste el combo de autor. '+perfiles[i][1]:'Encadená los tres golpes en un duelo para completar esta ficha.')
  pie('Teclado    '+txt9(estilos25[i].serie,1,0)+'         /         Mando    '+txt9(estilos25[i].serie,1,3))
 }else if(hoja56===3){
  tit('Cuaderno de movimientos')
  sequences9[i].forEach((s,k)=>{
   const y=292+48*k
   textAt((tiene56('e'+i+'.'+k)?'◆  ':'◇  ')+moveNames9(i)[k],x,y,21,tinta,'left',false,0,329)
   textAt(txt9(s,1,pads9[0]?3:0),1150,y,20,vino,'right',false,0,284)
  })
  pie('Usalos en duelo para sellarlos    ·    Mirando a la derecha')
 }else if(hoja56===4){
  tit('Remates    ·    '+lista.length+' / '+finales9[i].length)
  if(!lista.length)cuerpo('Ejecutá un remate en un combate para volver a verlo acá. Consultá los comandos con B desde la portada.')
  else{
   lista.forEach((id,k)=>textAt((op===id?'▶   ':'')+finishes[id][0],x,298+k*56,23,k===opcion56?vino:sepia,'left',true,0,631))
   pie('↑ ↓   Elegir      /      Enter o A   Ver la escena')
  }
 }else if(hoja56===5){
  tit(listo[5]?titulo:'Desenlace por descubrir');cuerpo(listo[5]?prosa:'Completá Arcade con '+shortName(i)+' para leer su desenlace.')
  pie('Final de ficción    ·    Letra muerta')
 }else{
  tit(op?'Voz de archivo':'Voz del juego')
  cuerpo('«'+(op?cortes48[op][0]:historias29[i][2])+'»')
  if(op)textAt('Toma '+(opcion56+1)+' de '+lista.length+'    ·    Créditos al pie del juego',x,431,18,sepia,'left')
  pie(mensaje56||(op?'↑ ↓   Elegir toma     /     Enter o A   Escuchar':'Parlamento de ficción    ·    Enter o A   Escuchar'))
 }
 if(hoja56===4||hoja56===6){
  buttons.push([x,259,652,203,()=>tecla56('ArrowDown')],[x,470,652,74,reproducir56])
 }
 btn(273,604,375,'Cerrar volumen',false,salir56,43)
 btn(675,604,320,'‹   Anterior',false,()=>pasar56(-1),43)
 btn(1022,604,320,'Siguiente   ›',true,()=>pasar56(1),43)
 pie53('← →   Pasar página     /     ↑ ↓   Cambiar toma o remate     /     Esc o B   Volver')
}
function dibujarBabel56(){
 const [n,total]=progreso56(),porcentaje=Math.floor(100*n/total)
 g.drawImage(home,0,0);rect(0,0,W,H,'#080a13',.91);frameEdge()
 pluma28(81,60,.66,gold);textAt('La biblioteca de Babel',125,81,42,cream,'left',true,0,675)
 textAt(local56?'CATÁLOGO   ·   '+n+' / '+total:'SOLO ESTA SESIÓN',1081,66,15,gold,'right',false,2)
 rect(822,81,259,5,'#46363a');rect(822,81,259*n/total,5,blue)
 textAt(porcentaje+' %',1190,83,26,cream,'right',true)
 if(lector56>=0)return volumenAbierto56()
 secciones56.forEach((s,j)=>{
  const cifras=[cantidad56(roster,volumen56),cantidad56(obras55,k=>tiene56('o'+k)),cantidad56(grupos56,coleccion56),cantidad56(medallas56,k=>tiene56('m'+k))]
  btn(214+j*284,145,274,s+'   '+cifras[j]+'/'+[23,15,10,30][j],pestana56===j,()=>cambiar56(j),45)
 })
 const i=cursor
 if(!pestana56){
  for(let j=0;j<23;j++){
   const x=86+(j%12)*93,y=j<12?203:379,on=i===j,ok=volumen56(j),h=140-j%3*5
   rect(x-3,y+140,96,11,'#613b27');line([x-3,y+140,x+93,y+140],2,gold)
   const v=on?y+128:y+139
   rect(x,v-h,83,h,ok?['#632b2f','#234451','#4a3a2a'][j%3]:'#141520')
   border(x,v-h,83,h,on?gold:ok?bronce28:'#403536',on?3:1)
   if(ok)face(j,x+7,v-h+9,69,69)
   else{pluma28(x+41,v-h+44,.43,on?gold:bronce28);textAt(String(j+1).padStart(2,'0'),x+41,v-49,16,bronce28)}
   textAt(j===7?'S. Ocampo':j===8?'V. Ocampo':shortName(j),x+42,v-20,17,on||ok?cream:'#c4ae96','center',false,0,76)
   buttons.push([x,y-12,83,153,()=>{cursor=j;mensaje56='';abrirLibro56()}])
  }
  const s=volumen56(i)?'Abrir el volumen   ·   '+partes56(i).filter(Boolean).length+' de 6 fichas':libre43(i)?'Jugá un duelo con este escritor para abrir el volumen.':'Vencelo en Arcade y después jugá con él.'
  textAt(mensaje56||s,640,591,23,volumen56(i)?blue:cream,'center',true,0,761)
 }else{
  const datos=[null,obras55,grupos56,medallas56][pestana56],primero=Math.floor(i/7)*7
  for(let j=primero;j<Math.min(primero+7,datos.length);j++){
   const y=213+54*(j-primero),s=datos[j][pestana56===1?1:0],ok=pestana56===1?tiene56('o'+j):pestana56===2?coleccion56(j):tiene56('m'+j)
   rect(80,y-24,478,48,j===i?'#742c29':'#111725');diamond(107,y,6,ok?blue:bronce28)
   textAt(s,130,y+7,21,ok?cream:'#c7b69f','left',true,0,408)
   buttons.push([80,y-24,478,48,()=>{cursor=j}])
  }
  rect(581,189,619,370,'#181720');border(581,189,619,370,bronce28)
  const [a,b,d,e]=datos[i],obra=pestana56===1,grupo=pestana56===2,ok=obra?tiene56('o'+i):grupo?coleccion56(i):tiene56('m'+i)
  textAt(obra?shortName(a).toUpperCase():grupo?'COLECCIÓN':'LOGRO',623,246,18,gold,'left',false,2)
  textAt(obra?b:a,623,301,32,cream,'left',true,0,526)
  parrafo56(obra?ok?e:'Encontrá este acontecimiento en La literatura fantástica.':grupo?d:b,623,357,532,22,cream,4)
  if(grupo)parrafo56(b.map(j=>(volumen56(j)?'◆ ':'◇ ')+shortName(j)).join('     '),623,418,536,18,blue,3)
  textAt(obra&&ok?d:ok?'Conseguido':'Pendiente',623,520,19,ok?blue:gold,'left',false,0,537)
  textAt((i+1)+' / '+datos.length,330,602,21,gold)
  btn(746,598,247,'‹   Anterior',false,()=>tecla56('ArrowLeft'),41)
  btn(1061,598,247,'Siguiente   ›',false,()=>tecla56('ArrowRight'),41)
 }
 pie53('↑ ↓   Sección     /     ← →   Recorrer     /     Enter o A   Abrir     /     Esc o B   Volver')
 buttons.push([910,640,304,58,salir56])
}
