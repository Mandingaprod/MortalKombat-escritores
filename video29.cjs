const {load,run,ctx,nodes,key,down,up}=require('./qa.cjs'),fs=require('fs'),{spawn}=require('child_process')
;(async()=>{
const datos=new Map()
ctx.localStorage={getItem:k=>datos.get(k)??null,setItem:(k,v)=>datos.set(k,v),removeItem:k=>datos.delete(k)}
await load()
let fr=0,pcm=new Float32Array(24000*125),start=0,meta=';FFMETADATA1\ntitle=Letra muerta · Historias y personajes · 0.29\n'
ctx.storeSound=(v,a)=>{for(let i=0;i<v.length;i++)pcm[i+fr*400]+=v[i]*a}
run('captureSound=storeSound;Math.random=()=>.335;')
let enc=spawn('ffmpeg',['-v','error','-y','-f','rawvideo','-s','1280x720','-pix_fmt','rgba','-r','60','-i','pipe:0','-c:v','libx264','-threads','5','-pix_fmt','yuv420p','-preset','veryfast','-crf','17','work/mudo29.mp4'],{stdio:['pipe','inherit','inherit']})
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


// Muestra preparada. La quinta pelea empieza con un asalto ganado y el reloj reducido.
run('goTo("inicio");screenTicks=20')
await clip(84,[[26,'ArrowDown'],[40,'ArrowDown'],[54,'ArrowDown'],[69,'Enter']])
await clip(154,[[4,'ArrowDown'],[17,'ArrowRight'],[36,'Enter']])
if(!run('!pick&&bossLock(cursor)'))throw Error('Selección de Práctica')
chapter('Borges bloqueado en Práctica')
run('mode=1;p1=7;p2=8;place=13;newDuel();place=13;ground=decor(places[place]);actors[0].x=463;actors[1].x=810')
await clip(159)
require('./qa.cjs').combo(0,0)
await clip(91)
chapter('Silvina y Victoria Ocampo')
run('mode=2;p1=5;p2=6;tour=[7,8,1,2,6];leg=4;arranque27({run27:{puntos:4870,derrotas:0}});newDuel();jugar27(false);intro=151;place=19;ground=decor(places[place])')
await clip(152)
run('score=[1,0];round=2;actors[1].hp=46;actors[0].x=443;actors[1].x=774;roundTime=124')
require('./qa.cjs').combo(0,0)
await clip(216)
if(!run('leyendo29()&&openBoss'))throw Error('Falta el final')
chapter('Arlt contra Borges · Quinto duelo preparado')
await clip(282)
key('Enter');await clip(102)
chapter('Final individual de Arlt')
key('Escape');key('KeyH')
await clip(170,[[31,'Enter'],[107,'ArrowRight']])
chapter('Galería de finales y frases')
key('Escape');run('cursor=3');key('Enter')
await clip(123,[[9,'ArrowDown'],[25,'ArrowRight'],[75,'Enter']])
if(!run('pick&&p1===6'))throw Error('Falta desbloquear a Borges')
chapter('Borges disponible después de ganar')
fs.writeFileSync('work/capitulos29.txt',meta)
enc.stdin.end();await new Promise(r=>enc.on('close',r))
let b=Buffer.alloc(fr*800)
for(let i=0;i<fr*400;i++)b.writeInt16LE(Math.round(30000*Math.tanh(1.36*pcm[i])*Math.min(1,(fr*400-i)/9600)),2*i)
fs.writeFileSync('work/muestra29.raw',b)
require('child_process').execFileSync('ffmpeg',['-v','error','-y','-i','work/mudo29.mp4','-f','s16le','-ar','24000','-ac','1','-i','work/muestra29.raw','-i','work/capitulos29.txt','-map_metadata','2','-map_chapters','2','-c:v','copy','-c:a','aac','-b:a','128k','-movflags','+faststart','Combate_v029.mp4'])
})().catch(e=>{console.error(e.stack.slice(-660));process.exit(1)})
