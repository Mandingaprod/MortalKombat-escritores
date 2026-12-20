const {load,run,ctx,nodes,key,down,up}=require('./qa.cjs'),fs=require('fs'),{spawn}=require('child_process')
;(async()=>{
const datos=new Map()
ctx.localStorage={getItem:k=>datos.get(k)??null,setItem:(k,v)=>datos.set(k,v),removeItem:k=>datos.delete(k)}
await load()
let fr=0,pcm=new Float32Array(24000*125),start=0,meta=';FFMETADATA1\ntitle=Letra muerta · Ricardo Piglia · 0.31\n'
ctx.storeSound=(v,a)=>{for(let i=0;i<v.length;i++)pcm[i+fr*400]+=v[i]*a}
run('captureSound=storeSound;Math.random=()=>.335;')
let enc=spawn('ffmpeg',['-v','error','-y','-f','rawvideo','-s','1280x720','-pix_fmt','rgba','-r','60','-i','pipe:0','-c:v','libx264','-threads','5','-pix_fmt','yuv420p','-preset','veryfast','-crf','17','work/mudo31.mp4'],{stdio:['pipe','inherit','inherit']})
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
run("mode=1;pick=0;goTo('seleccion');cursor=18;assert.equal(roster[cursor][1],'Piglia')")
await clip(108)
chapter('Ficha de Ricardo Piglia')
duelo(18,5,13,394,837,151)
await clip(154)
chapter('El diario · Apertura')
combo(0,1)
await clip(119,[], 'Plata quemada',2)
chapter('Plata quemada · Media velocidad')
duelo(5,18,9,479,679)
await clip(85,[[9,'KeyF'],[43,'KeyG']], 'La guardia y el impacto',2)
chapter('Impacto y recuperación')
duelo(18,5,17,381,775)
await clip(22)
combo(0,0)
await clip(108,[],'La ciudad ausente')
chapter('La ciudad ausente')
duelo(18,5,13,400,795)
run("winIndex=0;selectEnd(finales9[18][0][0]);goTo('remate');finalTick=0")
await clip(358)
chapter('Los diarios de Emilio Renzi')
fs.writeFileSync('work/capitulos31.txt',meta)
enc.stdin.end();await new Promise(r=>enc.on('close',r))
let b=Buffer.alloc(fr*800)
for(let i=0;i<fr*400;i++)b.writeInt16LE(Math.round(30000*Math.tanh(1.36*pcm[i])*Math.min(1,(fr*400-i)/9600)),2*i)
fs.writeFileSync('work/muestra31.raw',b)
require('child_process').execFileSync('ffmpeg',['-v','error','-y','-i','work/mudo31.mp4','-f','s16le','-ar','24000','-ac','1','-i','work/muestra31.raw','-i','work/capitulos31.txt','-map_metadata','2','-map_chapters','2','-c:v','copy','-c:a','aac','-b:a','128k','-movflags','+faststart','Piglia_v031.mp4'])
})().catch(e=>{console.error(e.stack.slice(-660));process.exit(1)})
