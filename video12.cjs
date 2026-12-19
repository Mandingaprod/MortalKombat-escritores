const {load,run,ctx,nodes,key,down,up}=require('./qa.cjs'),fs=require('fs'),{spawn}=require('child_process')
;(async()=>{
await load()
let fr=0,pcm=new Float32Array(24000*125),start=0,meta=';FFMETADATA1\ntitle=Letra muerta · El expreso de los Andes y combate\n'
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
  if([15,47,81,110,162,222,310].includes(j))fs.writeFileSync('work/toma'+fr+'.jpg',nodes.game.toBuffer('image/jpeg',88))
  for(let r=0;r<slow;r++)await output()
 }
}
function startFight(a,b,dist,bg){
 run('mode=1;p1='+a+';p2='+b+';newDuel();intro=0;actors[0].x=640-'+dist+'/2;actors[1].x=640+'+dist+'/2;place='+bg+';ground=decor(places[place])')
}
function health(){console.log(run('actors.map(a=>a.hp)'))}
run("goTo('inicio');galleryOpen11();gallerySet11(15);gallery11.t=802")
await clip(123)
key('Enter')
await clip(801)
chapter('Cine de barrio · El expreso de los Andes')
startFight(0,17,180,15)
await clip(160,[[23,'KeyF'],[33,'KeyG'],[52,'KeyH']],'PUÑO, PATADA Y CRUZADO      /      U  ·  I  ·  O')
health();chapter('Remate cruzado')
startFight(2,4,184,12)
await clip(154,[[22,'KeyS',6],[23,'KeyF'],[35,'KeyH'],[47,'KeyS',8],[49,'KeyG']],'CAMBIO DE NIVEL      /      S + U  ·  O  ·  S + I')
health();chapter('Cambio de nivel')
startFight(1,5,176,9)
await clip(151,[[16,'KeyK'],[19,'KeyR',6],[20,'KeyA',5],[49,'KeyD',15],[66,'KeyF'],[77,'KeyH']],'ESQUIVA      /      Atrás  +  P     ·     Después, avanzá y respondé')
health();chapter('Esquiva')
startFight(3,14,232,6)
await clip(104,[[11,'KeyW'],[29,'KeyS',7],[31,'KeyG']],'PATADA EN PICADA      /      W    y en el aire    S + I',2)
health();chapter('Patada en picada')
startFight(4,18,206,17)
await clip(100,[[12,'KeyW'],[29,'KeyS',7],[31,'KeyF']],'PUÑO DESCENDENTE      /      W    y en el aire    S + U',2)
health();chapter('Puño descendente')
startFight(1,6,620,13)
run('mode=2;leg=4;difficulty=0;tick=70;actors[1].cd=250')
await clip(168,[],'BORGES      /      El aviso anticipa la llegada de su aliado')
health();chapter('La convocatoria')
fs.writeFileSync('capitulos.txt',meta)
enc.stdin.end();await new Promise(r=>enc.on('close',r))
let b=Buffer.alloc(fr*800)
for(let i=0;i<fr*400;i++)b.writeInt16LE(Math.round(30000*Math.tanh(1.36*pcm[i])*Math.min(1,(fr*400-i)/9600)),2*i)
fs.writeFileSync('ensayo.raw',b)
})().catch(e=>{console.error(e.stack.slice(-660));process.exitCode=1})
