// Ficciones del juego. La apertura de Arlt proviene de la planilla del proyecto.
// Título, desenlace, entrada, provocación y victoria. Orden del plantel.
const historias29=[
 ['La primera falta','Sarmiento le alcanzó la tiza a la sombra de Facundo. La sombra escribió su nombre de un tirón y se sentó en el último banco. Al tomar lista, el maestro tuvo que darse vuelta. Desde el pizarrón, alguien acababa de contestar por él.','A ver qué aprendiste.','Mañana te tomo de nuevo.','Que pase el siguiente al pizarrón.'],
 ['El margen','Al caer Borges, una palabra quedó suspendida sobre la sala. Alejandra le acercó una silla. Esperaron juntas a que se fueran los curiosos. De madrugada, la palabra bajó, se sentó y le preguntó en voz muy baja cómo se escribía su nombre.','Traje una palabra sola.','¿Te asusta el silencio?','Hoy la noche duerme afuera.'],
 ['Un cuadrito más','Borges le devolvió la piedrita. Julio la tiró más allá del Cielo. En la vereda de enfrente una nena dibujó con tiza un casillero nuevo, se paró en un solo pie y le hizo señas. La calle que los separaba era el Atlántico.','¿De qué lado vas a caer?','Te salteaste un casillero.','Ahora te toca tirar la piedra.'],
 ['La bañista','Alfonsina salió del agua, sacudió la arena del diario y leyó la crónica de su última pelea. Con el lápiz rojo tachó el último párrafo. Después pidió dos cafés. El otro era para la muchacha que acababa de empezar a escribir la crónica.','Hoy el mar viene conmigo.','Se te está mojando el guion.','El final lo escribo yo.'],
 ['Trabajo práctico','Viñas borró del pizarrón los nombres de los dos contendientes. Dibujó las butacas, marcó cuánto costaba cada entrada y preguntó de quién era el teatro. A las once de la noche seguían discutiendo. Nadie se había ido al recreo.','¿Y a vos quién te banca?','No me corras con el prólogo.','Ahora discutamos quién puso el ring.'],
 ['Patente en trámite','Arlt vendió la rosa de cobre para pagar el alquiler del taller. A la mañana siguiente, por una falla en la soldadura, habían brotado otras seis. El dueño de la pensión, que llegó temprano a cobrar, le pidió un gajo.','Rajá, turrito, rajá','¡Y todavía no enchufé nada!','Por fin un invento que da plata.'],
 ['La errata','El vencedor y el vencido se inclinaron a recoger el mismo bastón. En la página que consignaba el resultado, una mano había cambiado una sola letra. Los dos se pusieron los anteojos para leerla. A uno de ellos le sirvieron.','Ya nos hemos visto.','Conozco ese desenlace.','El otro también se creía el original.'],
 ['La copia','Silvina reveló la foto del último golpe. En el fondo, una nena de espaldas hacía algo con una tijerita. Al ampliar la copia vio que la nena recortaba la silueta del fotógrafo. Guardó la tijerita en un cajón y cerró con llave.','Quedate así, por favor.','Saliste con los ojos cerrados.','La foto salió antes que vos.'],
 ['Fe de erratas','Victoria reservó una página de Sur para que Borges impugnara el fallo. El texto llegó puntual, impecable, firmado por un tal H. Bustos Domecq. Le mandó dos cheques por la mitad del importe y dio el número por cerrado.','Tengo un minuto antes del cierre.','Esto pide una buena poda.','¡A imprenta! Que salga así.'],
 ['Continuará','En Pringles ya vendían la novela de la pelea. Aira compró un ejemplar en la terminal. Le quedaban tres páginas cuando el colectivero frenó en medio del campo para dejar subir a Borges, que traía bajo el brazo el segundo tomo.','Se me acaba de ocurrir algo.','Ya cambié de argumento.','Me sobraron dos páginas.'],
 ['Una semana perfecta','Bioy apagó la máquina. La isla quedó a oscuras y cesaron los aplausos. Cuando encendió un fósforo, Borges seguía allí, tanteando el mantel en busca del pan. Por las dudas, Bioy puso un tercer cubierto.','Hagamos una prueba.','Eso ya lo tengo grabado.','El domingo que viene ganamos de nuevo.'],
 ['El inquilino','El hombrecito azul volvió al azulejo con el bastón de Borges. Manucho quiso devolvérselo, pero la casa se negó a mostrarle el baño. Desde entonces se oye un taconeo de lo más distinguido detrás de la pared del comedor.','Cuidado con la porcelana.','La casa ya te tomó ojeriza.','El bastón queda precioso en el hall.'],
 ['Venta directa','Fogwill preguntó cuánto pagaban por la victoria. Le ofrecieron un porcentaje de la recaudación. Bajó al subsuelo, habló con los que habían cavado el túnel y a la salida del público ya estaban cobrando peaje.','¿Cuánto apostaste en contra?','Te vendieron mal la pelea.','La revancha te va a salir más cara.'],
 ['La vuelta','Wenceslao vio caer un limón. Mucho después, mientras cruzaba el río, le pareció estar viendo todavía el temblor de la rama. De la pelea que en la otra orilla daban por terminada no había llegado hasta la isla ni siquiera el ruido.','Mirá bien la rama.','Todavía está cayendo.','Y eso que recién amanecía.'],
 ['La sobremesa','Mansilla pidió que detuvieran el reloj. Quería contarles a los presentes, antes de irse, una anécdota brevísima sobre el adversario. Al devolverle la cuerda al reloj habían pasado tres ministros y un siglo.','Le robo apenas un minuto.','No me interrumpa lo mejor.','Ahora sí, ¿dónde estaba?'],
 ['Función de trasnoche','En el cine de Villegas se cortó la luz justo antes del golpe. Una voz de mujer siguió contando la película desde la última fila. Cuando volvió la luz, Puig subió a la cabina y le pidió al operador que la cortara otra vez.','Sentate que ya empieza.','¡Qué papelón, con la sala llena!','A mí me gustó más el libro.'],
 ['El octavo piso','En la última puerta de Cacodelphia, Adán encontró un ascensorista dormido. Apretó el botón de la planta baja. Salió a la calle Gurruchaga, compró media docena de medialunas y bajó de nuevo para convidarle tres.','Hoy bajamos por la escalera.','Te queda un círculo más.','De acá me vuelvo a pie a Saavedra.'],
 ['La vuelta de Cruz','Al callarse la guitarra, Fierro oyó una tos del otro lado de la frontera. Dio vuelta el papel donde había anotado los consejos para sus hijos. Con un carbón dibujó el camino de regreso y se lo pasó a Cruz por debajo del alambrado.','A ver si aguantás la vuelta.','Te está faltando una cuerda.','El último verso es de mi compañero.'],
 ['El testigo','Renzi encontró en su diario, bajo la fecha de mañana, una descripción minuciosa de la derrota de Borges. La letra era suya. Esa noche dejó la lapicera sin tinta y se quedó despierto para ver a quién se le ocurría venir a pedirle otra.','Tengo otra versión del asunto.','Te olvidaste del testigo.','La segunda historia sigue en pie.'],
 ['Campo abierto','Los galgos se quedaron quietos junto al alambre. Nefer abrió la tranquera y esperó. Por primera vez en todo enero, nadie le preguntó adónde iba. Los perros, que conocían de sobra el camino a la estancia, tomaron el otro.','Silbá bajito, que oyen todo.','¿Oís cómo viene el campo?','Vamos, que ya abrió la tranquera.']
]
// Cada línea pertenece a su personaje, independientemente del lado del teclado.
const cruces29=[
 [0,17,'Le corregí la ortografía, Hernández.','Y yo le devolví la voz, maestro.'],
 [0,14,'¿Cuánto le llevó cruzar la frontera?','Mucho menos que contárselo.'],
 [1,2,'Julio, se me cayó una palabra al río.','Esperá, que del otro lado la atajo.'],
 [1,3,'¿Hasta dónde llega la noche?','Hasta donde yo plante la sombrilla.'],
 [2,6,'¿Le dibujo la salida, Borges?','Prefiero el placer de perderme.'],
 [4,11,'¿Y quién le limpia el palacio, Manucho?','Hoy le toca al fantasma de guardia.'],
 [4,6,'¿Desde qué vereda mira la historia?','Desde las dos, si me permite.'],
 [5,6,'¿Le molesta el ruido del taller?','Me intriga qué estará fabricando.'],
 [5,18,'Che, ¿de dónde sacaste ese manuscrito?','Me lo vendió un tal Kostia.'],
 [6,10,'¿Cenamos después, Bioy?','Si gana usted, paga Bustos Domecq.'],
 [6,7,'Silvina, ¿quién se esconde en la foto?','Usted, pero todavía no llegó.'],
 [6,8,'¿Me guarda un lugar en Sur?','Si entrega el lunes, le guardo dos.'],
 [7,8,'Victoria, ¿me prestás tus anteojos?','La última vez volvieron con ojos.'],
 [9,13,'Ya escribí tres novelas esta mañana.','Yo sigo mirando la misma mañana.'],
 [10,7,'¿Me dejás probar la máquina?','Si me dejás elegir a quién se repite.'],
 [12,15,'¿Cuánto dura esta película, Puig?','Con vos de galán, diez minutos.'],
 [16,6,'¿Lo llevo a conocer mi infierno?','¿Pasa por Palermo?'],
 [19,17,'¿Me ayudás a abrir la tranquera?','Abran paso, que vienen los galgos.'],
 [6,6,'¿Usted también soñó este duelo?','Sí, pero yo me desperté primero.']
]
function replica29(i,j,lado=0){
 const especial=rival53(i,j)
 if(especial)return especial[i===especial[0]?3:4]
 const par=cruces29.find(([x,y])=>x===i&&y===j||x===j&&y===i)
 return par?par[2+(i===j?lado:+(par[0]!==i))]:historias29[i][2]
}
function reto29(){
 if(ending||intro||finish9)return ''
 const a=actors.find(a=>a.reto29>tick)
 return a?shortName(a.who)+'   ·   '+desafio53(a.who,actors[1-a.side].who):''
}
const clave29='letramuerta.arcade.finales.v1'
let frases29=false,epilogo29=false,local29=true
function leer29(){
 const ganadores=new Set()
 try{
  const ids=JSON.parse(localStorage.getItem(clave29)||'[]')
  if(Array.isArray(ids))for(const i of ids)if(Number.isInteger(i)&&roster[i])ganadores.add(i)
  // Las ediciones anteriores sólo registraban al autor del récord de cada nivel.
  const prev=JSON.parse(localStorage.getItem(clave27)||'null')
  if(Array.isArray(prev))for(const r of prev)if(cuenta27(r?.coronas)&&cuenta27(r.puntos)&&Number.isInteger(r.autor)&&roster[r.autor])ganadores.add(r.autor)
 }catch{}
 return ganadores
}
// El registro de finales se lee después de completar el elenco en trio51.
function registrar29(i){
 ganados29.add(i)
 try{
  for(const j of leer29())ganados29.add(j)
  localStorage.setItem(clave29,JSON.stringify([...ganados29]))
  local29=true
 }catch{local29=false}
}
function leyendo29(){return screenName==='finales'||screenName==='resultado'&&epilogo29&&champion()}
function abrir29(){
 frases29=false;goTo('finales')
 cursor=ganados29.values().next().value??0
}
function cerrar29(){
 if(screenName==='finales')goTo('inicio')
 else{epilogo29=false;screenTicks=0;buttons=[];cursor=0}
}
function cambiar29(){callar30();frases29=!frases29;buttons=[]}
function pasar29(d){
 callar30()
 cursor=(cursor+roster.length+d)%roster.length
 screenTicks=0;tone(350+.5*cursor,.065)
}
function teclas29(k){
 if(screenName==='inicio'&&k==='KeyH'){abrir29();return true}
 if(!leyendo29()||k==='KeyM'||k==='KeyN')return false
 if(screenName==='finales'&&frases29&&/^(Digit|Numpad)[123]$/.test(k))leerFrase30(+k.at(-1)-1)
 else if(screenName==='finales'&&frases29&&/^(Digit|Numpad)[56]$/.test(k))announce(k.endsWith('5')?'¡A pelear!':'¡Remate!')
 else if(screenName==='finales'&&frases29&&['Digit4','Numpad4'].includes(k))escucharGanador38(cursor)
 else if(screenName==='finales'&&['Enter','Space','NumpadEnter'].includes(k))cambiar29()
 else if(['Escape','Enter','NumpadEnter','Space','KeyH'].includes(k))cerrar29()
 else if(screenName==='finales'){
  if(['ArrowRight','ArrowDown','KeyD','KeyS'].includes(k))pasar29(1)
  if(['ArrowLeft','ArrowUp','KeyA','KeyW'].includes(k))pasar29(-1)
 }
 return true
}
function renglones29(prosa){
 const lineas=[]
 g.save();g.font='700 25px Edicion, Georgia, serif'
 for(const s of prosa.split(' ')){
  const l=lineas.at(-1)
  if(!l||g.measureText(l+' '+s).width>663)lineas.push(s)
  else lineas[lineas.length-1]+=' '+s
 }
 g.restore()
 return lineas
}
function pagina29(){
 const gal=screenName==='finales',i=gal?cursor:p1,abierto=ganados29.has(i)&&!(gal&&frases29),pad=pads9.some(Boolean)
 const [titulo,prosa,...voz]=historias29[i],co=abierto?gold:blue
 const n=String(i+1).padStart(2,'0')
 g.drawImage(home,0,0);rect(0,0,W,H,'#060b15',.93)
 glow(220,295,428,491,abierto?'#a14522':'#234169',.79)
 sello28(243,339,215,co)
 g.save();g.beginPath();g.rect(0,92,475,478);g.clip()
 figure(i,240,938,825);g.restore()
 rect(0,343,479,230,grad(g.createLinearGradient(0,343,0,566),['#080b1400','#080b14e8','#080b14']))
 rect(472,94,761,477,'#110f17',.94);border(472,94,761,477,'#755335')
 pluma28(79,57,.68,co)
 textAt(gal?'GALERÍA DE FINALES':'ARCADE   /   EPÍLOGO',114,65,23,co,'left',false,3)
 textAt(!local29?'SOLO EN ESTA SESIÓN':ganados29.size+' DE 23   ·   FINALES DESBLOQUEADOS',1220,63,16,cream,'right',false,2,560)
 textAt(roster[i][0].toUpperCase(),241,490,19,co,'center',false,3)
 textAt(roster[i][1],241,541,46,cream,'center',true,0,414)
 textAt('N.º '+n+'     /     '+(abierto?'FINAL DE ARCADE':frases29?'VOCES DEL JUEGO':'FINAL BLOQUEADO'),516,142,17,co,'left',false,2)
 textAt(abierto?titulo:frases29?'En el ring':'Una historia por ganar',514,203,44,cream,'left',true,0,675)
 line([516,229,1189,229],1,bronce28)
 const parrafo=abierto?prosa:frases29?guia38(i):!libre43(i)?'Primero vencé a '+shortName(i)+' en Arcade. Después elegilo y ganá otra vez para descubrir su final.':'Completá Arcade con '+shortName(i)+' para leer este final.'
 const lineas=renglones29(parrafo)
 lineas.forEach((s,k)=>textAt(s,516,274+k*Math.min(36,168/Math.max(1,lineas.length-1)),25,cream,'left',true,0,663))
 if(!abierto)for(const [k,t] of voz.entries()){
  if(frases29)buttons.push([505,372+k*49,700,45,()=>leerFrase30(k)])
  textAt((frases29?k+1+'   ':'')+['ENTRADA','DESAFÍO','VICTORIA'][k],516,403+49*k,15,co,'left',false,2)
  textAt(t,645,403+49*k,22,cream,'left',true,0,553)
 }
 else{
  ribbon(477,847,269)
  textAt('«'+voz[2]+'»',847,527,24,co,'center',true,0,657)
 }
 if(gal){
  for(let k=0;k<roster.length;k++){
   const x=90+k*50
   if(i===k){rect(x-20,592,40,35,co);border(x-22,590,44,39,co)}
   textAt(String(k+1).padStart(2,'0'),x,616,18,i===k?ink:ganados29.has(k)?gold:'#aaaab5')
   if(ganados29.has(k))diamond(x,634,3,gold)
   buttons.push([x-24,582,48,58,()=>{callar30();cursor=k;screenTicks=0}])
  }
  btn(255,674,248,'Anterior',false,()=>pasar29(-1),44)
  btn(503,674,210,pad?'B    Volver':'Esc    Volver',false,cerrar29,44)
  btn(750,674,238,(pad?'A':'Enter')+(frases29?'    Final':'    Frases'),true,cambiar29,44)
  btn(1025,674,248,'Siguiente',false,()=>pasar29(1),44)
 }else{
  textAt('Podés releer este final desde la portada con '+(pad?'L3':'H')+'.',640,616,20,gold)
  btn(640,671,369,(pad?'A':'Enter')+'    Continuar',true,cerrar29)
 }
}
