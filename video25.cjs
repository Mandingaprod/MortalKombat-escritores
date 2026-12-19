const {load,run,ctx,nodes,key,down,up}=require('./qa.cjs'),fs=require('fs'),{spawn}=require('child_process')
;(async()=>{
await load()
let fr=0,pcm=new Float32Array(24000*125),start=0,meta=';FFMETADATA1\ntitle=Letra muerta · Combos y rivales · 0.25\n'
ctx.storeSound=(v,a)=>{for(let i=0;i<v.length;i++)pcm[i+fr*400]+=v[i]*a}
run('captureSound=storeSound;Math.random=()=>.335;let detalle=""')
let enc=spawn('ffmpeg',['-v','error','-y','-f','rawvideo','-s','1280x720','-pix_fmt','rgba','-r','60','-i','pipe:0','-c:v','libx264','-threads','5','-pix_fmt','yuv420p','-preset','veryfast','-crf','17','work/mudo25.mp4'],{stdio:['pipe','inherit','inherit']})
async function output(){
 if(!enc.stdin.write(nodes.game.data()))await new Promise(r=>enc.stdin.once('drain',r))
 fr++
}
function chapter(title){
 meta+='[CHAPTER]\nTIMEBASE=1/60\nSTART='+start+'\nEND='+fr+'\ntitle='+title+'\n';console.log(title,start,fr);start=fr}

async function clip(n,events=[],label='',slow=1){
 for(let j=0;j<n;j++){
  for(let [t,k,d=2] of events){if(j===t)down(k);if(j===t+d)up(k)}
  run('screenTicks++;clockMusic();if(screenName==="galeria")sonidoEscena11(gallery11.n,++gallery11.t);else simulate();draw()')
  if(label)run('rect(0,662,1280,58,"#0b0b14");textAt('+JSON.stringify(label)+',640,700,24,gold,"center",false,1)')
  for(let r=0;r<slow;r++)await output()
 }
}

function duelo(j,rival,bg){
 run('mode=3;lesson=-1;drill=0;p1='+j+';p2='+rival+';place='+bg+';begin(true);ground=decor(places[place])')
 key('Digit6')
}
for(const [j,rival,bg] of [[0,1,13],[1,0,9],[2,1,8],[7,2,4],[11,7,12],[18,11,19]]){
 duelo(j,rival,bg)
 const [nombre,orden]=run('([estilos25[p1].nombre,txt9(estilos25[p1].serie)])')
 const accion=orden.split('  ').map((k,n)=>[21+n*12,'Key'+k])
 const titulo=run('shortName(p1)')+'   /   '+nombre+'      ·      '+orden.split('  ').join('   ')
 await clip(130,accion,titulo,j===0?2:1)
 if(!run('actors[0].firma25'))throw Error(titulo)
 chapter(titulo)
}
duelo(2,0,0)
run('actors[0].x=410;actors[1].x=788')
await clip(113,[[6,'KeyD',40],[9,'KeyW'],[29,'KeyI']],'Cortázar   /   Patada voladora',2)
if(run('actors[0].latest')!=='kick')throw Error('vuelo')
chapter('Patada voladora')
run('mode=0;difficulty=2;p1=0;p2=1;place=6;newDuel();intro=0;ground=decor(places[6]);actors[0].x=514;actors[1].x=705;let semilla25=321;Math.random=()=>((semilla25=Math.imul(semilla25,1664525)+1013904223>>>0)/4294967296)')
await clip(310,[[16,'KeyU'],[52,'KeyD',73],[55,'KeyK'],[85,'KeyK'],[112,'KeyK'],[145,'KeyW'],[164,'KeyI'],[200,'KeyO',33],[248,'KeyJ'],[263,'KeyK']],'Pizarnik   /   Rival controlada por la computadora   ·   Difícil')
chapter('Contra la computadora')
run('goTo("inicio");list9();book9.actor=6')
await clip(128,[],'Z   /   Especiales y combos de cada personaje')
chapter('Cómo consultar los combos')
fs.writeFileSync('work/capitulos25.txt',meta)
enc.stdin.end();await new Promise(r=>enc.on('close',r))
let b=Buffer.alloc(fr*800)
for(let i=0;i<fr*400;i++)b.writeInt16LE(Math.round(30000*Math.tanh(1.36*pcm[i])*Math.min(1,(fr*400-i)/9600)),2*i)
fs.writeFileSync('work/muestra25.raw',b)
require('child_process').execFileSync('ffmpeg',['-v','error','-y','-i','work/mudo25.mp4','-f','s16le','-ar','24000','-ac','1','-i','work/muestra25.raw','-i','work/capitulos25.txt','-map_metadata','2','-map_chapters','2','-c:v','copy','-c:a','aac','-b:a','128k','-movflags','+faststart','Combate_v025.mp4'])
})().catch(e=>{console.error(e.stack.slice(-660));process.exit(1)})
