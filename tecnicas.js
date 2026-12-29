// Las direcciones se leen al pulsar, según la orientación del personaje.
const sequences9=[
 ['v>>P','<v>E'],['<v>E','v<>K'],['>v<K','v<>P'],['v>>K','<vvP'],['>>vP'],['<>>E','<v<P'],
 ['v><P','<v>>E','<<vP','>>vK'],['vv>P'],['<v>P','>v<K','v>>E'],['><>K','<vvE'],
 ['vv<E'],['v<>P','vv>K'],['>>vE','v<<K'],['<v>K'],['><<P','<>>K'],['v><E'],
 ['vv<K'],['>v<P','<<>E'],['<v<E','vv>K'],['<>>P','vv>E']
]
function moveNames9(i){
 let v=[roster[i][2]]
 if(secondMoves[i])v.push(secondMoves[i])
 if(i===8)v.push('Flecha de Sur')
 if(i===6)v.push('Convocar a Bioy','Convocar a Silvina')
 return v
}
function txt9(s,dir=1,device=0){
 let a=secuencia39(device)
 if(dir<0)[a[0],a[1]]=[a[1],a[0]]
 return [...s].map(k=>a['><vPKEL'.indexOf(k)]).join('  ')
}
function register9(i,j){
 const a=actors[i],d=a.d
 if(j<0||a.lana&&a.bind)return
 const row=keys[i],back=d>0?0:1
 if((j===7&&held.has(row[back])||j===back&&held.has(row[7]))&&retroceso12(a))return
 // La guardia explícita descarta golpes pendientes. No corta el ataque en curso.
 if(j===7){a.queue=a.queue.filter(o=>o.key==='jump');return}
 if(a.ret12&&a.ret12<16)return
 if(j===2){
  a.history9=[]
  if(a.y||a.launch||a.queue.some(o=>o.key==='jump'))return
  queueInput(a,'jump')
  const salto=a.queue.at(-1)
  if(salto?.key==='jump')salto.direccion30=Number(held.has(row[1]))-Number(held.has(row[0]))
  return
 }
 const k=[d>0?'<':'>',d>0?'>':'<','','v','P','K','E','','L'][j]
 a.history9=(a.history9||[]).filter(m=>tick-m.t<=39)
 if(a.history9.length&&tick-a.history9[a.history9.length-1].t>16)a.history9=[]
 a.history9.push({k,t:tick})
 const seq=a.history9.map(m=>m.k).join('')
 a.read9=seq.slice(-6);a.readTick=tick
 if(j<4)return
 a.history9=[]
 const n=sequences9[a.who].findIndex(s=>seq.endsWith(s))
 if(n>=0&&!a.y){
  const friend=a.who===6&&n>=2
  a.match9=(friend?a.friendCD:a.cd)?'En recarga':moveNames9(a.who)[n]
  if(friend)ally(a,n===2?10:7)
  else queueInput(a,'power',n===1,n===2)
  return
 }
 a.match9=''
 const low=held.has(keys[i][3])
 // En vuelo, los botones inferiores piden la variante descendente.
 // Recibir salto y ataque dentro del mismo paso de simulación.
 if(a.y>0||a.launch||a.queue[0]?.key==='jump'){
  queueInput(a,j===5||j===8?'kick':'jab',low||j===6||j===8)
  return
 }
 if(j===6){
  // Resolver el cruzado antes de encolar incluso si se anticipa el tercer golpe.
  const previo=a.queue.at(-1)?.key||a.attack
  const combina=previo==='body'||previo==='kick'&&(a.path12==='PK'||a.path12==='P'&&a.combo===1||a.attack==='jab'||a.queue[0]?.key==='jab')
  const cruza=combina||!low&&held.has(row[1-back])
  queueInput(a,cruza?'cross':'body')
 }else if(j===8)queueInput(a,'shin')
 else if(j===4)queueInput(a,low?'upper':'jab')
 else queueInput(a,low?'sweep':'kick')
}
let book9={actor:0,d:1,screen:'inicio',cursor:0}
function list9(){
 if(screenName==='tecnicas'){goTo(book9.screen);cursor=book9.cursor;return}
 if(!['inicio','seleccion','duelo','pausa','controles'].includes(screenName))return
 const live=['duelo','pausa'].includes(screenName)
 book9={actor:live?p1:screenName==='seleccion'&&cursor<roster.length?cursor:0,d:live?actors[0].d:1,screen:screenName==='duelo'?'pausa':screenName,cursor:screenName==='duelo'?0:cursor}
 goTo('tecnicas')
}
function browse9(code){
 if(code==='KeyM')return toggleSound()
 if(code==='KeyN')return toggleMusic()
 if(code==='KeyV'){abrirFirma47(book9.actor);return}
 if(book9.visor){
  if(['Escape','KeyZ','KeyC'].includes(code)){book9.visor=false;return}
  if(['Enter','NumpadEnter'].includes(code)){abrirFirma47(book9.actor);return}
  if(code==='Space'){book9.d*=-1;abrirFirma47(book9.actor)}
  if(code.startsWith('Arrow'))abrirFirma47((roster.length+book9.actor+(['ArrowLeft','ArrowUp'].includes(code)?-1:1))%roster.length)
  return
 }
 if(['KeyZ','Enter','Escape','KeyC'].includes(code))list9()
 if(code==='Space')book9.d*=-1
 if(code.startsWith('Arrow'))book9.actor=(roster.length+book9.actor+(['ArrowLeft','ArrowUp'].includes(code)?-1:1))%roster.length
}
function techDraw9(){
 if(book9.visor)return muestra47()
 title(true)
 let {actor:i,d}=book9
 textAt(roster[i].slice(0,2).join(' ').trim(),640,142,44,cream,'center',true)
 textAt('ESPECIALES     /     '+String(i+1).padStart(2,'0')+' DE 23      ·      J1 A LA '+(d===1?'IZQUIERDA':'DERECHA'),640,182,17,gold,'center',false,2)
 for(let [n,title] of ['Movimiento','Solo','J1 local','J2 local','Mando J1'].entries())textAt(title,[92,491,671,872,1082][n],238,20,blue,n?'center':'left')
 let names=moveNames9(i)
 if(i===6)names[0]='El otro / Libros en la división'
 for(let [j,s] of sequences9[i].entries()){
  let y=275+j*48
  rect(77,y-30,1126,45,j%2?'#161824':'#25242a')
  textAt(names[j],93,y,21,cream,'left',false,0,303)
  for(let dev=0;dev<4;dev++)textAt(txt9(s,dev===2?-d:d,dev),[491,671,872,1082][dev],y,20,gold,'center',false,.5,199)
 }
 fila25(i)
 textAt('Soltá las direcciones y encadená los tres golpes. Espacio invierte los lados.',93,560,18,blue,'left',false,.25,735)
 btn(1020,554,323,pads9.some(Boolean)?'Ver efecto   ·   Y / V':'Ver efecto   ·   V',true,()=>abrirFirma47(i),42)
 btn(250,630,264,'‹   Anterior',false,()=>browse9('ArrowLeft'))
 btn(640,630,310,'Siguiente   ›',false,()=>browse9('ArrowRight'))
 btn(1020,630,266,'Volver   ·   Esc',true,list9)
 frameEdge()
}
function drill9(){
 if(actors.some(o=>o.y>12))return
 if(lesson>=0){guide10();return}
 const a=actors[0],dev=using9[0]?3:0,v=moveNames9(a.who)
 if(a.split)v[0]='Libros'
 const list=v.map((name,i)=>name+'   '+txt9(sequences9[a.who][i],a.d,dev))
 rect(0,124,W,45,'#090911',.78)
 textAt(list.join('      /      '),24,152,17,gold,'left',false,0,506)
 g.save();g.translate(245,-36);practica25(a,dev);g.restore()
 const recent=a.read9&&tick-a.readTick<105
 textAt(recent?txt9(a.read9,a.d,dev)+'    '+(a.match9||''):'Z   /   Especiales',1252,151,16,recent?blue:cream,'right',false,0,235)
 ayuda54(a)
}
