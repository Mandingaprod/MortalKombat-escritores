const {load,run,ctx,nodes,key,down,up}=require('./qa.cjs'),fs=require('fs'),{spawn}=require('child_process')
;(async()=>{
const datos=new Map()
ctx.localStorage={getItem:k=>datos.get(k)??null,setItem:(k,v)=>datos.set(k,v),removeItem:k=>datos.delete(k)}
await load()
let fr=0,pcm=new Float32Array(24000*125),start=0,meta=';FFMETADATA1\ntitle=Letra muerta · Impactos y rivales · 0.33\n'
ctx.storeSound=(v,a)=>{for(let i=0;i<v.length;i++)pcm[i+fr*400]+=v[i]*a}
run('captureSound=storeSound;Math.random=()=>.335;')
let enc=spawn('ffmpeg',['-v','error','-y','-f','rawvideo','-s','1280x720','-pix_fmt','rgba','-r','60','-i','pipe:0','-c:v','libx264','-threads','5','-pix_fmt','yuv420p','-preset','veryfast','-crf','17','work/mudo33.mp4'],{stdio:['pipe','inherit','inherit']})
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
for(const [a,b,fondo,m,titulo,n] of [[5,12,13,'jab','Puño al rostro',65],[13,16,9,'body','Golpe al cuerpo',67],[3,15,17,'shin','Patada baja',65],[7,8,2,'kick','Patada alta',73],[0,5,0,'upper','Gancho y caída',94],[18,11,10,'sweep','Barrido y recuperación',97]]){
 duelo(a,b,fondo,510,m==='upper'?684:m==='kick'?736:710)
 await clip(13)
 run('queueInput(actors[0],"'+m+'")')
 await clip(n,[],titulo+'   ·   Media velocidad',2)
 console.log(m,run('actors[1].hp'))
 chapter(titulo)
}
run('let semilla33;Math.random=()=>((semilla33=Math.imul(semilla33,1664525)+1013904223>>>0)/4294967296)')
for(const [j,dx,seed,titulo] of [[18,220,9,'Piglia   ·   Bloqueo y réplica'],[9,210,42,'Aira   ·   Esquiva'],[5,315,1,'Arlt   ·   Presión'],[12,260,1,'Fogwill   ·   Provocación']]){
 duelo(0,j,13,490,490+dx)
 run('mode=0;difficulty=1;semilla33='+seed)
 if(j===18||j===9)run("queueInput(actors[0],'kick')")
 await clip(105,[],titulo+'   /   CPU',1)
 console.log(j,run('actors.map(a=>a.hp)'))
 chapter(titulo)
}
fs.writeFileSync('work/capitulos33.txt',meta)
enc.stdin.end();await new Promise(r=>enc.on('close',r))
let b=Buffer.alloc(fr*800)
for(let i=0;i<fr*400;i++)b.writeInt16LE(Math.round(30000*Math.tanh(1.36*pcm[i])*Math.min(1,(fr*400-i)/9600)),2*i)
fs.writeFileSync('work/muestra33.raw',b)
require('child_process').execFileSync('ffmpeg',['-v','error','-y','-i','work/mudo33.mp4','-f','s16le','-ar','24000','-ac','1','-i','work/muestra33.raw','-i','work/capitulos33.txt','-map_metadata','2','-map_chapters','2','-c:v','copy','-c:a','aac','-b:a','128k','-movflags','+faststart','Impactos_v033.mp4'])
})().catch(e=>{console.error(e.stack.slice(-660));process.exit(1)})
