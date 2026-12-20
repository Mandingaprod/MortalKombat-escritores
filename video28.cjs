const {load,run,ctx,nodes,key,down,up}=require('./qa.cjs'),fs=require('fs'),{spawn}=require('child_process')
;(async()=>{
await load()
let fr=0,pcm=new Float32Array(24000*125),start=0,meta=';FFMETADATA1\ntitle=Letra muerta · Equilibrio y nueva presentación · 0.28\n'
ctx.storeSound=(v,a)=>{for(let i=0;i<v.length;i++)pcm[i+fr*400]+=v[i]*a}
run('captureSound=storeSound;Math.random=()=>.335;')
let enc=spawn('ffmpeg',['-v','error','-y','-f','rawvideo','-s','1280x720','-pix_fmt','rgba','-r','60','-i','pipe:0','-c:v','libx264','-threads','5','-pix_fmt','yuv420p','-preset','veryfast','-crf','17','work/mudo28.mp4'],{stdio:['pipe','inherit','inherit']})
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

// Selección con teclado y dos situaciones de combate preparadas en el motor.
run('goTo("inicio");screenTicks=20')
await clip(142,[[85,"ArrowDown"]])
chapter('Portada · Sarmiento y Pizarnik')
key('Enter')
await clip(222,[[57,'ArrowRight'],[98,'ArrowRight'],[155,'Enter'],[179,'ArrowRight']])
chapter('Elección de los dos personajes')
key('Enter')
run('place=13;ground=decor(places[place]);actors[0].x=520;actors[1].x=709')
await clip(100)
await clip(141,[[7,'KeyH'],[15,'KeyF'],[23,'KeyG']])
if(!run('actors[0].firma25'))throw Error('No se completó el combo')
chapter('Cortázar contra Viñas · Salto de casillero')
run('round=2;score=[1,0];begin(true);actors[0].x=518;actors[1].x=704;actors[1].hp=actors[1].trail=51')
await clip(90)
await clip(132,[[6,'KeyH'],[14,'KeyF'],[22,'KeyG']])
if(!run('actors[1].hp<=25'))throw Error('No se activó la alerta')
chapter('Segundo asalto · Marcador y vida baja')
run('goTo("inicio");cursor=2;partida20=null')
await clip(85)
key("Enter");await clip(46);key("Enter");await clip(52);key("Enter")
await clip(156)
chapter('Arcade · Del menú a la ruta')
key('Enter')
await clip(159)
chapter('Primera pelea de Arcade')
fs.writeFileSync('work/capitulos28.txt',meta)
enc.stdin.end();await new Promise(r=>enc.on('close',r))
let b=Buffer.alloc(fr*800)
for(let i=0;i<fr*400;i++)b.writeInt16LE(Math.round(30000*Math.tanh(1.36*pcm[i])*Math.min(1,(fr*400-i)/9600)),2*i)
fs.writeFileSync('work/muestra28.raw',b)
require('child_process').execFileSync('ffmpeg',['-v','error','-y','-i','work/mudo28.mp4','-f','s16le','-ar','24000','-ac','1','-i','work/muestra28.raw','-i','work/capitulos28.txt','-map_metadata','2','-map_chapters','2','-c:v','copy','-c:a','aac','-b:a','128k','-movflags','+faststart','Combate_v028.mp4'])
})().catch(e=>{console.error(e.stack.slice(-660));process.exit(1)})
