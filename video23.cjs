const {load,run,ctx,nodes,key,down,up}=require('./qa.cjs'),fs=require('fs'),{spawn}=require('child_process')
;(async()=>{
await load()
let fr=0,pcm=new Float32Array(24000*125),start=0,meta=';FFMETADATA1\ntitle=Letra muerta · Pasos, saltos y escenarios · 0.23\n'
ctx.storeSound=(v,a)=>{for(let i=0;i<v.length;i++)pcm[i+fr*400]+=v[i]*a}
run('captureSound=storeSound;Math.random=()=>.335;let detalle=""')
let enc=spawn('ffmpeg',['-v','error','-y','-f','rawvideo','-s','1280x720','-pix_fmt','rgba','-r','60','-i','pipe:0','-c:v','libx264','-threads','5','-pix_fmt','yuv420p','-preset','veryfast','-crf','17','work/mudo23.mp4'],{stdio:['pipe','inherit','inherit']})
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
  if(label)run('rect(0,662,1280,58,"#0b0b14");textAt('+JSON.stringify(label)+',640,700,23,gold,"center",false,1)')
  for(let r=0;r<slow;r++)await output()
 }
}

function duelo(j,d,bg){
 run('mode=1;p1='+j+';p2='+(1-j)+';newDuel();intro=0;actors[0].x=640-'+d+'/2;actors[1].x=640+'+d+'/2;place='+bg+';ground=decor(places[place])')
}
duelo(0,575,8)
await clip(182,[[8,'KeyD',34],[9,'KeyW'],[18,'ArrowLeft',24],[70,'KeyS',22],[71,'KeyG']])
if(run('actors[1].hp')!==88)throw Error('Falta el barrido en el agua')
chapter('El cuarto inundado · Salto y barrido')
run('goTo("inicio");openLab()')
for(const [j,k,repetir] of [[0,1,2],[1,1,2],[1,2,4],[0,2,4]]){
 run('lab.who='+j+';changeClip('+k+');lab.rate='+(1/repetir))
 const n=run('series8[lab.k].frames.length')
 for(let frame=0;frame<n;frame++){
  run('lab.frame='+frame+';labDraw(true)')
  if(k===1&&[18,32,59,76].includes(frame))run('effect("step",lab.who,.42)')
  if(k===2&&frame===15)run('effect("air",lab.who,.48)')
  if(k===2&&frame===58)run('effect("step",lab.who,.65)')
  for(let v=0;v<repetir;v++)await output()
 }
 chapter(run('shortName(lab.who)+" · "+series8[lab.k].name'))
}
duelo(1,470,9)
await clip(158,[[8,'KeyD',21],[9,'KeyW'],[18,'ArrowLeft',13],[65,'KeyF'],[98,'KeyG']])
if(run('actors[1].hp')>=100)throw Error('Falta el golpe en el café')
chapter('Café de Flores · Pizarnik')
duelo(0,395,13)
await clip(156,[[6,'KeyD',34],[52,'KeyS',23],[53,'KeyG']])
if(run('actors[1].hp')!==88)throw Error('Falta el barrido en la biblioteca')
chapter('La biblioteca · Sarmiento')
duelo(1,434,4)
await clip(155,[[5,'KeyD',30],[8,'ArrowLeft',10],[48,'KeyS',26],[49,'KeyG']])
if(run('actors[1].hp')!==88)throw Error('Falta el barrido en el jardín')
chapter('Jardín de San Isidro · Pizarnik')
fs.writeFileSync('work/capitulos23.txt',meta)
enc.stdin.end();await new Promise(r=>enc.on('close',r))
let b=Buffer.alloc(fr*800)
for(let i=0;i<fr*400;i++)b.writeInt16LE(Math.round(30000*Math.tanh(1.36*pcm[i])*Math.min(1,(fr*400-i)/9600)),2*i)
fs.writeFileSync('work/muestra23.raw',b)
require('child_process').execFileSync('ffmpeg',['-v','error','-y','-i','work/mudo23.mp4','-f','s16le','-ar','24000','-ac','1','-i','work/muestra23.raw','-i','work/capitulos23.txt','-map_metadata','2','-map_chapters','2','-c:v','copy','-c:a','aac','-b:a','128k','-movflags','+faststart','Combate_v023.mp4'])
})().catch(e=>{console.error(e.stack.slice(-660));process.exit(1)})
