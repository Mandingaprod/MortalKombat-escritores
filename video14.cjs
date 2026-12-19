const {load,run,ctx,nodes,key,down,up}=require('./qa.cjs'),fs=require('fs'),{spawn}=require('child_process')
;(async()=>{
await load()
let fr=0,pcm=new Float32Array(24000*125),start=0,meta=';FFMETADATA1\ntitle=Letra muerta · 1420 y El hombrecito del azulejo\n'
ctx.storeSound=(v,a)=>{for(let i=0;i<v.length;i++)pcm[i+fr*400]+=v[i]*a}
run('captureSound=storeSound;Math.random=()=>.335;let detalle=""')
let enc=spawn('ffmpeg',['-v','error','-y','-f','rawvideo','-s','1280x720','-pix_fmt','rgba','-r','60','-i','pipe:0','-c:v','libx264','-threads','5','-pix_fmt','yuv420p','-preset','veryfast','-crf','17','ensayo.mp4'],{stdio:['pipe','inherit','inherit']})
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
  if(label)run('rect(0,662,1280,58,"#0b0b14");textAt('+JSON.stringify(label)+',640,700,22,gold,"center",false,1)')
  if([47,60,84,93,107,133].includes(j))fs.writeFileSync('work/toma'+fr+'.jpg',nodes.game.toBuffer('image/jpeg',88))
  for(let r=0;r<slow;r++)await output()
 }
}
function startFight(a,b,dist,bg){
 run('mode=1;p1='+a+';p2='+b+';newDuel();intro=0;actors[0].x=640-'+dist+'/2;actors[1].x=640+'+dist+'/2;place='+bg+';ground=decor(places[place])')
}
function health(){console.log(run('actors.map(a=>a.hp)'))}
const escuela=[[12,'KeyA'],[16,'KeyS'],[20,'KeyD'],[24,'KeyH']]
const loza=[[12,'KeyS'],[16,'KeyS'],[20,'KeyD'],[24,'KeyG']]
startFight(0,5,496,7)
await clip(147,escuela,'SARMIENTO     /     1420         ·         A    S    D    O',2)
health();chapter('1420 · Sarmiento')
startFight(11,4,566,10)
await clip(173,loza,'MUJICA LÁINEZ     /     EL HOMBRECITO DEL AZULEJO         ·         S    S    D    I',2)
health();chapter('El hombrecito del azulejo · Mujica Láinez')
startFight(0,2,610,1)
await clip(130,[...escuela,[40,'KeyU',66]],'1420     /     Bloqueá de pie con P')
health();chapter('Guardia alta')
startFight(11,0,599,12)
await clip(146,[...loza,[58,'ArrowUp']],'EL HOMBRECITO DEL AZULEJO     /     Saltá con W o cubrite abajo con S')
health();chapter('Salto')
fs.writeFileSync('capitulos.txt',meta)
enc.stdin.end();await new Promise(r=>enc.on('close',r))
let b=Buffer.alloc(fr*800)
for(let i=0;i<fr*400;i++)b.writeInt16LE(Math.round(30000*Math.tanh(1.36*pcm[i])*Math.min(1,(fr*400-i)/9600)),2*i)
fs.writeFileSync('ensayo.raw',b)
})().catch(e=>{console.error(e.stack.slice(-660));process.exitCode=1})
