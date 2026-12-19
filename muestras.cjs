// Registra cada muestra desde el motor. No hay ningún daño ni posición inventados para el visor.
const {load,run,down,up,sim}=require('./qa.cjs'),fs=require('fs')
;(async()=>{
 await load();let series=[]
 run('let fondo8=decor(places[13]);decor=()=>fondo8;sound=false')
 function record(name,caption,keys,events,count,center=640,size=1.025,start=640,rival=1040,fx=false){
 run('mode=1;p1=0;p2=1;newDuel();intro=0;actors[0].x='+start+';actors[1].x='+rival)
 let frames=[]
 for(let i=0;i<count;i++){
 for(let [t,code,d=2] of events){if(i===t)down(code);if(i===t+d)up(code)}
 sim(1)
 let v=JSON.parse(run("JSON.stringify({t:tick,a:actors[0],s:sigils,p:missiles})"))
 v.a.cover8=v.a.guard==='high'?(frames.at(-1)?.a.cover8||0)+1:0;v.a.shock8=v.a.hurt==='body'?19:21;for(let k of ['s','p'])if(!v[k].length)delete v[k]
 for(let k of ['queue','cd','combo','total','show','origin','delay','invulnerable','hp','latest','vx','landed'])delete v.a[k]
 frames.push(v)
 }
 let countPoses=[...new Set(frames.map(v=>v.a.down?'cae':v.a.stun?'impacto':v.a.attack||v.a.guard||'base'))]
 console.log(name,countPoses.join(','),frames.filter(f=>f.a.down).length)
 series.push({name,caption,keys,frames,center,size,fx})
 }
 record('Puño directo','La mano sale de la guardia, alcanza su máxima extensión y vuelve al mentón.','F',[[10,'KeyF'],[46,'KeyF']],79)
 record('Paso y retroceso','El pie delantero abre el paso. El de atrás recupera la distancia de guardia.','D   /   A',[[8,'KeyD',35],[54,'KeyA',44]],109,640,1.01,548)
 record('Salto','Las rodillas se flexionan antes del despegue y amortiguan la caída.','W',[[12,'KeyW']],78,640,.82)
 record('Patada frontal','La rodilla sube antes de que se extienda la pierna. El pie vuelve por el mismo recorrido.','G',[[13,'KeyG']],69)
 record('Puño bajo','El golpe sale desde la posición agachada y vuelve a la guardia baja.','S + F',[[10,'KeyS',46],[22,'KeyF']],76)
 record('Barrido','Una mano toca el suelo para sostener el peso durante el barrido.','S + G',[[9,'KeyS',58],[19,'KeyG']],86)
 record('Guardia alta y baja','El cuerpo se cierra para cubrir la cabeza y baja con las piernas flexionadas.','R   /   S',[[10,'KeyR',22],[43,'KeyS',23]],84)
 record('Directo y cruzado','El segundo puño sale al girar el torso después del primer impacto.','F   ·   F',[[9,'KeyF'],[18,'KeyF']],65,645,1.025,615,816)
 record('Reacción al golpe','El torso acusa el impacto y recupera el equilibrio.','J2   ·   J',[[8,'KeyJ']],59,610,1.025,640,826)
 record('Golpe al cuerpo','El personaje recoge los brazos y protege el abdomen.','J2   ·   ABAJO + J',[[7,'ArrowDown',19],[11,'KeyJ']],62,640,1.025,640,836)
 record('Caída y recuperación','El cuerpo toca el piso, se incorpora sobre un brazo y vuelve a ponerse de pie.','J2   ·   ABAJO + K',[[5,'ArrowDown',18],[10,'KeyK']],102,641,.98,707,917)
 record('Sombra terrible','El gesto de la mano da la orden. La silueta de Facundo Quiroga precede a la tinta.','S   D   D   U',[[8,'KeyS',1],[9,'KeyD',1],[11,'KeyD',1],[12,'KeyF']],97,607,.92,511,1070,true)
 fs.writeFileSync('muestras.json',JSON.stringify(series))
})().catch(e=>{console.log(e.stack.slice(-480));process.exitCode=1})
