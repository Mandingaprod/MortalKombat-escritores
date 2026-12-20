const {load,run,ctx,nodes,key,down,up}=require('./qa.cjs'),fs=require('fs'),{spawn}=require('child_process')
;(async()=>{
await load()
let fr=0,pcm=new Float32Array(24000*125),start=0,meta=';FFMETADATA1\ntitle=Letra muerta · Movimiento y sonido · 0.26\n'
ctx.storeSound=(v,a)=>{for(let i=0;i<v.length;i++)pcm[i+fr*400]+=v[i]*a}
run('captureSound=storeSound;Math.random=()=>.335;')
let enc=spawn('ffmpeg',['-v','error','-y','-f','rawvideo','-s','1280x720','-pix_fmt','rgba','-r','60','-i','pipe:0','-c:v','libx264','-threads','5','-pix_fmt','yuv420p','-preset','veryfast','-crf','17','work/mudo26.mp4'],{stdio:['pipe','inherit','inherit']})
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

function duelo(j,rival,bg,x=331,y=949){
 run('mode=1;lesson=-1;round=1;score=[0,0];p1='+j+';p2='+rival+';place='+bg+';begin(true);intro=0;ground=decor(places[place]);actors[0].x='+x+';actors[1].x='+y)
}
duelo(11,6,13)
run('mode=2;leg=4;tour=[0,1,2,3,6];intro=151')
await clip(151)
chapter('Mujica Láinez y Borges · La biblioteca')
duelo(2,7,12,225,1054)
await clip(208,[[3,'KeyD',39],[6,'ArrowLeft',33],[46,'KeyA',20],[80,'KeyD',40],[84,'KeyW'],[102,'KeyG']],'Cortázar   /   Avance, retroceso y patada voladora')
if(run('actors[1].hp')!==85)throw Error('Voladora sin impacto')
chapter('Cortázar · Galería entre Buenos Aires y París')
duelo(3,5,6,492,693)
await clip(205,[[8,'KeyF'],[43,'KeyH'],[76,'KeyV'],[113,'KeyD',10],[132,'KeyS',13],[135,'KeyG']],'Storni   /   Puño alto, puño bajo, patada baja y barrida')
chapter('Storni · Rambla de Mar del Plata')
duelo(13,4,18)
run('queueInput(actors[0],"power")')
await clip(126,[],'Saer   /   El limonero real')
chapter('Saer · El Paraná')
duelo(1,0,17,533,730)
run('actors[1].hp=actors[1].trail=50')
await clip(190,[[21,"KeyF"],[32,"KeyV"],[43,"KeyF"],[122,"KeyD",39],[166,"KeyH"]],'Pizarnik   /   Al bajar a 25 de vida cambia la música')
if(!run('tension26()'))throw Error('Alerta de vida')
chapter('Pizarnik · La imprenta')
duelo(6,2,8)
run('queueInput(actors[0],"power",true)')
await clip(154,[],'Borges   /   El Aleph')
chapter('Borges · El Aleph')
duelo(6,2,13)
run('winIndex=0;score=[2,1];round=3;selectEnd(11);goTo("remate")')
await clip(390)
chapter('Borges · El libro de arena')
await clip(130)
chapter('Victoria de Borges')
duelo(1,4,9)
run('winIndex=0;score=[2,0];goTo("resultado");announce("Gana Pizarnik")')
await clip(115)
chapter('Victoria de Pizarnik')
fs.writeFileSync('work/capitulos26.txt',meta)
enc.stdin.end();await new Promise(r=>enc.on('close',r))
let b=Buffer.alloc(fr*800)
for(let i=0;i<fr*400;i++)b.writeInt16LE(Math.round(30000*Math.tanh(1.36*pcm[i])*Math.min(1,(fr*400-i)/9600)),2*i)
fs.writeFileSync('work/muestra26.raw',b)
require('child_process').execFileSync('ffmpeg',['-v','error','-y','-i','work/mudo26.mp4','-f','s16le','-ar','24000','-ac','1','-i','work/muestra26.raw','-i','work/capitulos26.txt','-map_metadata','2','-map_chapters','2','-c:v','copy','-c:a','aac','-b:a','128k','-movflags','+faststart','Combate_v026.mp4'])
})().catch(e=>{console.error(e.stack.slice(-660));process.exit(1)})
