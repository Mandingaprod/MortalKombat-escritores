const {load,run,ctx,nodes,key,down,up}=require('./qa.cjs'),fs=require('fs'),{spawn}=require('child_process')
;(async()=>{
const datos=new Map()
ctx.localStorage={getItem:k=>datos.get(k)??null,setItem:(k,v)=>datos.set(k,v),removeItem:k=>datos.delete(k)}
await load()
let fr=0,pcm=new Float32Array(24000*125),start=0,meta=';FFMETADATA1\ntitle=Letra muerta · Retratos y combate · 0.32\n'
ctx.storeSound=(v,a)=>{for(let i=0;i<v.length;i++)pcm[i+fr*400]+=v[i]*a}
run('captureSound=storeSound;Math.random=()=>.335;')
let enc=spawn('ffmpeg',['-v','error','-y','-f','rawvideo','-s','1280x720','-pix_fmt','rgba','-r','60','-i','pipe:0','-c:v','libx264','-threads','5','-pix_fmt','yuv420p','-preset','veryfast','-crf','17','work/mudo32.mp4'],{stdio:['pipe','inherit','inherit']})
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



// Demostración en el propio motor, con salud, posiciones y escenarios preparados.
const {combo}=require('./qa.cjs')
function duelo(a,b,fondo,x,y,intro=0){
 run('mode=1;p1='+a+';p2='+b+';newDuel();place='+fondo+';ground=decor(places[place]);actors[0].x='+x+';actors[1].x='+y+';intro='+intro)
}
for(const [i,j,lugar] of [[5,12,13],[13,16,9],[3,15,17],[7,8,2],[11,18,11]]){
 const titulo=run('roster['+i+'][1]+" y "+roster['+j+'][1]')
 duelo(i,j,lugar,404,775)
 await clip(100,[[8,'KeyD',31],[43,'KeyG']],titulo+'  ·  Paso y patada')
 console.log(run('actors.map(a=>a.hp)'))
 duelo(i,j,lugar,380,761)
 await clip(95,[[5,'KeyD',22],[6,'KeyW'],[15,'KeyG']],titulo+'  ·  Voladora'+(i===5?' a media velocidad':''),i===5?2:1)
 console.log(run('actors.map(a=>a.hp)'))
 duelo(j,i,lugar,526,718)
 await clip(103,[[8,'KeyS',16],[13,'KeyG']],titulo+'  ·  Barrido y recuperación')
 console.log(run('actors.map(a=>a.hp)'))
 chapter(titulo)
}
fs.writeFileSync('work/capitulos32.txt',meta)
enc.stdin.end();await new Promise(r=>enc.on('close',r))
let b=Buffer.alloc(fr*800)
for(let i=0;i<fr*400;i++)b.writeInt16LE(Math.round(30000*Math.tanh(1.36*pcm[i])*Math.min(1,(fr*400-i)/9600)),2*i)
fs.writeFileSync('work/muestra32.raw',b)
require('child_process').execFileSync('ffmpeg',['-v','error','-y','-i','work/mudo32.mp4','-f','s16le','-ar','24000','-ac','1','-i','work/muestra32.raw','-i','work/capitulos32.txt','-map_metadata','2','-map_chapters','2','-c:v','copy','-c:a','aac','-b:a','128k','-movflags','+faststart','Combate_v032.mp4'])
})().catch(e=>{console.error(e.stack.slice(-660));process.exit(1)})
