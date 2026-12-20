const {load,run,ctx,nodes,key,down,up}=require('./qa.cjs'),fs=require('fs'),{spawn}=require('child_process')
;(async()=>{
const datos=new Map()
ctx.localStorage={getItem:k=>datos.get(k)??null,setItem:(k,v)=>datos.set(k,v),removeItem:k=>datos.delete(k)}
await load()
let fr=0,pcm=new Float32Array(24000*125),start=0,meta=';FFMETADATA1\ntitle=Letra muerta · Combate, personajes y música · 0.30\n'
ctx.storeSound=(v,a)=>{for(let i=0;i<v.length;i++)pcm[i+fr*400]+=v[i]*a}
run('captureSound=storeSound;Math.random=()=>.335;')
let enc=spawn('ffmpeg',['-v','error','-y','-f','rawvideo','-s','1280x720','-pix_fmt','rgba','-r','60','-i','pipe:0','-c:v','libx264','-threads','5','-pix_fmt','yuv420p','-preset','veryfast','-crf','17','work/mudo30.mp4'],{stdio:['pipe','inherit','inherit']})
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
duelo(1,14,12,383,728,151)
await clip(151)
await clip(116,[[1,'KeyD',31],[1,'KeyW'],[21,'KeyG']], 'Pizarnik   /   Patada voladora')
chapter('Galería entre Buenos Aires y París · La otra vereda')
duelo(5,4,9,403,748)
await clip(131,[[6,'KeyD',33],[6,'KeyW'],[26,'KeyV']], 'Arlt   /   Patada en picada')
chapter('Café de Flores · Mesa junto a la ventana')
duelo(13,0,11,411,815)
await clip(37)
combo(0,0)
await clip(147,[], 'Saer   /   El limonero real')
chapter('La costa santafesina · El agua que vuelve')
duelo(6,10,13,384,832)
await clip(33)
combo(0,1)
await clip(178,[], 'Borges   /   El Aleph')
chapter('La biblioteca · Fichero nocturno')
duelo(7,8,15,468,667)
run('score=[1,1];round=3;actors[1].hp=9')
await clip(52,[[12,'KeyG']])
if(!run('finish9'))throw Error('No se abrió el remate')
await clip(377)
chapter('Cine de barrio · Última función · Caída al vencer el plazo')
run('goTo("inicio");gallery11.n=18;galleryOpen11()')
await clip(182)
chapter('El Paraná · Islas de barro')
fs.writeFileSync('work/capitulos30.txt',meta)
enc.stdin.end();await new Promise(r=>enc.on('close',r))
let b=Buffer.alloc(fr*800)
for(let i=0;i<fr*400;i++)b.writeInt16LE(Math.round(30000*Math.tanh(1.36*pcm[i])*Math.min(1,(fr*400-i)/9600)),2*i)
fs.writeFileSync('work/muestra30.raw',b)
require('child_process').execFileSync('ffmpeg',['-v','error','-y','-i','work/mudo30.mp4','-f','s16le','-ar','24000','-ac','1','-i','work/muestra30.raw','-i','work/capitulos30.txt','-map_metadata','2','-map_chapters','2','-c:v','copy','-c:a','aac','-b:a','128k','-movflags','+faststart','Combate_v030.mp4'])
})().catch(e=>{console.error(e.stack.slice(-660));process.exit(1)})
