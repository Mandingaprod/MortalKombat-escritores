const {load,run,ctx,nodes,key,down,up}=require('./qa.cjs'),fs=require('fs'),{spawn}=require('child_process')
;(async()=>{
await load()
let fr=0,pcm=new Float32Array(24000*125),start=0,meta=';FFMETADATA1\ntitle=Letra muerta · Arcade y Borges · 0.27\n'
ctx.storeSound=(v,a)=>{for(let i=0;i<v.length;i++)pcm[i+fr*400]+=v[i]*a}
run('captureSound=storeSound;Math.random=()=>.335;')
let enc=spawn('ffmpeg',['-v','error','-y','-f','rawvideo','-s','1280x720','-pix_fmt','rgba','-r','60','-i','pipe:0','-c:v','libx264','-threads','5','-pix_fmt','yuv420p','-preset','veryfast','-crf','17','work/mudo27.mp4'],{stdio:['pipe','inherit','inherit']})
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

// Escenas de demostración. La posición y la vida inicial se fijan para cada toma.
const ruta=(leg,extra=0)=>run("partida20={version:1,difficulty:1,p1:2,tour:[1,11,14,4,6],leg:"+leg+",place:13,score:[0,0],oferta27:"+extra+",run27:{puntos:"+leg*1320+"}};reanudar20()")
ruta(2,7)
await clip(1,[],'',196)
chapter("La ruta y el desafío de Silvina")
key("Enter");await clip(140)
chapter("Un duelo fuera de la ruta")
ruta(4,10)
await clip(1,[],'',105);key('ArrowRight');await clip(1,[],'',45)
key("Enter");await clip(280)
chapter("El desafío de Bioy y la llegada de Borges")
function adversario(){
 ruta(4);run("jugar27(false);intro=0;ai={next:999};actors[0].x=512;actors[1].x=881;tick=81")
}
adversario()
await clip(146,[],"Silvina   /   El flash inmoviliza a quien queda dentro del marco")
if(!run("actors[0].hp<100"))throw Error("Sin instantánea")
chapter('Instantánea')
adversario()
run("recordings[0]=Array.from({length:180},(_,j)=>({x:512,y:0,m:j===100?'jab':j===146?'kick':'',t:j===100?6:j===146?13:0}))")
await clip(202,[],"Bioy   /   La máquina de Morel te devuelve tus propios ataques")
if(!run("actors[0].hp<100&&actors[1].friend===10"))throw Error("Sin película")
chapter('La máquina de Morel')
function dividir(){
 adversario()
 run("actors[0].x=593;actors[1].x=921;actors[1].hp=actors[1].trail=35;actors[1].friendCD=355;actors[1].cd=205;splitBoss(actors[1]);actors[1].cd=205")
}
dividir()
await clip(66,[],"Con 35 puntos de vida, Borges se desdobla")
await clip(40,[],"El libro y el facón convergen sobre Cortázar",2)
await clip(32,[],"Si ambos aciertan, el daño se cuenta una sola vez",2)
if(!run('actors[0].hp===81'))throw Error('Pinza sin impacto')
chapter('Borges enciclopédico y montonero')
dividir()
run('for(let j=0;j<47;j++)simulate()')
await clip(85,[[24,'KeyO',44]],"Mantené O o LT para bloquear el ataque de los dos lados",2)
if(!run('actors[0].hp===100'))throw Error('Bloqueo')
chapter('Defensa contra la pinza')
run("goTo('inicio');press('KeyR')")
await clip(1,[],'',177)
chapter("Récords por dificultad")
fs.writeFileSync('work/capitulos27.txt',meta)
enc.stdin.end();await new Promise(r=>enc.on('close',r))
let b=Buffer.alloc(fr*800)
for(let i=0;i<fr*400;i++)b.writeInt16LE(Math.round(30000*Math.tanh(1.36*pcm[i])*Math.min(1,(fr*400-i)/9600)),2*i)
fs.writeFileSync('work/muestra27.raw',b)
require('child_process').execFileSync('ffmpeg',['-v','error','-y','-i','work/mudo27.mp4','-f','s16le','-ar','24000','-ac','1','-i','work/muestra27.raw','-i','work/capitulos27.txt','-map_metadata','2','-map_chapters','2','-c:v','copy','-c:a','aac','-b:a','128k','-movflags','+faststart','Combate_v027.mp4'])
})().catch(e=>{console.error(e.stack.slice(-660));process.exit(1)})
