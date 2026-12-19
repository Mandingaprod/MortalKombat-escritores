const {load,run,ctx,nodes,key,down,up}=require('./qa.cjs'),fs=require('fs'),{spawn}=require('child_process')
;(async()=>{
await load()
let fr=0,pcm=new Float32Array(24000*125),start=0,meta=';FFMETADATA1\ntitle=Letra muerta · Estilos y escenarios\n'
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
startFight(1,4,323,9)
await clip(166,[[8,'KeyD',19],[28,'KeyF'],[40,'KeyA',29],[54,'KeyL'],[73,'KeyD',28],[103,'KeyF'],[112,'KeyH']],'PIZARNIK     /     Entra, pega y sale del alcance del cruzado')
health();chapter('Pizarnik')
startFight(0,17,201,0)
await clip(157,[[4,'KeyR',79],[16,'KeyJ'],[44,'KeyL'],[83,'KeyD',6],[92,'KeyH'],[102,'KeyG']],'SARMIENTO     /     Cede poco terreno al cubrirse')
health();chapter('Sarmiento')
startFight(4,5,316,6)
await clip(146,[[6,'KeyD',24],[33,'KeyH'],[47,'KeyF'],[59,'KeyG']],'VIÑAS     /     Cuatro puntos extra si abre con un cruzado de cerca')
health();chapter('Viñas')
startFight(2,18,270,12)
await clip(166,[[16,'KeyH'],[64,'KeyW'],[64,'KeyD',51],[120,'KeyH']],'CORTÁZAR     /     Más alcance en el cruzado y más recorrido en el salto')
health();chapter('Cortázar')
run("goTo('inicio');galleryOpen11()")
for(let n of [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19]){
 run("gallerySet11("+n+"-gallery11.n);gallery11.t="+(n===15?140:65))
 await clip(n===15?209:118)
 chapter(run("places[gallery11.n][0]"))
}
fs.writeFileSync('capitulos.txt',meta)
enc.stdin.end();await new Promise(r=>enc.on('close',r))
let b=Buffer.alloc(fr*800)
for(let i=0;i<fr*400;i++)b.writeInt16LE(Math.round(30000*Math.tanh(1.36*pcm[i])*Math.min(1,(fr*400-i)/9600)),2*i)
fs.writeFileSync('ensayo.raw',b)
})().catch(e=>{console.error(e.stack.slice(-660));process.exitCode=1})
