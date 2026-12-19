const {load,run,ctx,nodes,key,down,up}=require('./qa.cjs'),fs=require('fs'),{spawn}=require('child_process')
;(async()=>{
await load()
let fr=0,pcm=new Float32Array(24000*125),start=0,meta=';FFMETADATA1\ntitle=Letra muerta · Cuatro botones de ataque · 0.24\n'
ctx.storeSound=(v,a)=>{for(let i=0;i<v.length;i++)pcm[i+fr*400]+=v[i]*a}
run('captureSound=storeSound;Math.random=()=>.335;let detalle=""')
let enc=spawn('ffmpeg',['-v','error','-y','-f','rawvideo','-s','1280x720','-pix_fmt','rgba','-r','60','-i','pipe:0','-c:v','libx264','-threads','5','-pix_fmt','yuv420p','-preset','veryfast','-crf','17','work/mudo24.mp4'],{stdio:['pipe','inherit','inherit']})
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

// El muñeco permanece libre. Pasar por físicas y entradas reales de modo individual.
function duelo(j,d,bg){
 run('mode=3;lesson=-1;drill=0;p1='+j+';p2='+(1-j)+';newDuel();intro=0;actors[0].x=640-'+d+'/2;actors[1].x=640+'+d+'/2;place='+bg+';ground=decor(places[place])')
}
for(const [j,dist,bg,events,label,n,esperado] of [
 [0,185,13,[[18,'KeyU']],'U    /    PUÑO ALTO',86,'jab'],
 [0,206,13,[[18,'KeyI']],'I    /    PATADA ALTA',90,'kick'],
 [1,183,9,[[18,'KeyJ']],'J    /    PUÑO BAJO',86,'body'],
 [1,204,9,[[18,'KeyK']],'K    /    PATADA BAJA',88,'shin'],
 [0,181,8,[[9,'KeyS',20],[18,'KeyU']],'S + U    /    GANCHO ASCENDENTE',124,'upper'],
 [1,214,4,[[10,'KeyS',24],[18,'KeyI']],'S + I    /    BARRIDA',120,'sweep'],
 [1,174,12,[[16,'KeyP']],'P    /    AGARRE',118,'grab'],
 [0,180,17,[[13,'KeyU'],[24,'KeyI'],[39,'KeyJ']],'U, I, J    /    REMATE CRUZADO',147,'cross'],
 [1,180,19,[[13,'KeyJ'],[24,'KeyJ'],[38,'KeyS',12],[39,'KeyI']],'J, J, S + I    /    CAMBIO DE NIVEL',147,'sweep']
]){
 duelo(j,dist,bg)
 await clip(n,events,label)
 if(run('actors[0].latest')!==esperado)throw Error(label+' '+run('actors[0].latest'))
 chapter(label)
}
run('goTo("inicio");openLab()')
for(const [j,k] of [[0,13],[1,14]]){
 run('lab.who='+j+';changeClip('+k+');lab.rate=.5')
 for(let frame=0;frame<70;frame++){
  run('lab.frame='+frame+';labDraw(true)')
  if(frame===19)run('effect("air",lab.who)')
  await output();await output()
 }
 chapter(run('shortName(lab.who)+" · "+series8[lab.k].name'))
}
fs.writeFileSync('work/capitulos24.txt',meta)
enc.stdin.end();await new Promise(r=>enc.on('close',r))
let b=Buffer.alloc(fr*800)
for(let i=0;i<fr*400;i++)b.writeInt16LE(Math.round(30000*Math.tanh(1.36*pcm[i])*Math.min(1,(fr*400-i)/9600)),2*i)
fs.writeFileSync('work/muestra24.raw',b)
require('child_process').execFileSync('ffmpeg',['-v','error','-y','-i','work/mudo24.mp4','-f','s16le','-ar','24000','-ac','1','-i','work/muestra24.raw','-i','work/capitulos24.txt','-map_metadata','2','-map_chapters','2','-c:v','copy','-c:a','aac','-b:a','128k','-movflags','+faststart','Combate_v024.mp4'])
})().catch(e=>{console.error(e.stack.slice(-660));process.exit(1)})
