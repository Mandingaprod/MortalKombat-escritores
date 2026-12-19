const {load,run,ctx,nodes,key,down,up}=require('./qa.cjs'),fs=require('fs'),{spawn}=require('child_process')
;(async()=>{
await load()
let fr=0,pcm=new Float32Array(24000*125),start=0,meta=';FFMETADATA1\ntitle=Letra muerta · Combate y especiales\n'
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
  run('screenTicks++;clockMusic();simulate();draw()')
  if(label)run('rect(0,662,1280,58,"#0b0b14");textAt('+JSON.stringify(label)+',640,700,22,gold,"center",false,1)')
  if([15,47,81,110,162,222,310].includes(j))fs.writeFileSync('work/toma'+fr+'.jpg',nodes.game.toBuffer('image/jpeg',88))
  for(let r=0;r<slow;r++)await output()
 }
}
function startFight(a,b,dist,bg){
 run('mode=1;p1='+a+';p2='+b+';newDuel();intro=0;actors[0].x=640-'+dist+'/2;actors[1].x=640+'+dist+'/2;place='+bg+';ground=decor(places[place])')
}
function health(){console.log(run('actors.map(a=>a.hp)'))}
startFight(0,17,433,13)
await clip(159,[[9,'KeyD',40],[51,'KeyF'],[62,'KeyF'],[74,'KeyG']],'DOS PUÑOS Y UNA PATADA      /      U  ·  U  ·  I')
health();chapter('Combinación')
startFight(17,0,207,0)
await clip(146,[[25,'KeyK'],[35,'KeyR',5],[44,'KeyF'],[55,'KeyH'],[68,'KeyG']],'BLOQUEO JUSTO Y RESPUESTA      /      P    y después    U  ·  O  ·  I')
health();chapter('Bloqueo justo')
startFight(0,17,229,4)
await clip(140,[[9,'KeyU',90],[16,'KeyD',10],[31,'KeyE'],[46,'KeyY'],[72,'KeyD',20],[93,'KeyE']],'AGARRE Y ESCAPE      /      J   en modo individual')
health();chapter('Agarre y escape')
startFight(17,0,260,4)
await clip(120,[[9,'KeyU',32],[24,'KeyS',23],[27,'KeyG']],'BARRIDA CONTRA GUARDIA ALTA      /      S  +  I')
health();chapter('Barrida')
for(let [j,i,d,bg,k,title] of [[5,18,454,13,'ASAF','ARLT     /     Rocambole       ·       A  S  A  U'],[18,5,750,5,'SSDG','PIGLIA     /     Plata quemada       ·       S  S  D  I']]){
 startFight(j,i,d,bg)
 let inputs=[...k].map((v,i)=>[7+5*i,'Key'+v,3])
 await clip(139,inputs,title,2)
 health();chapter(title)
}
run("goTo('inicio')");key('KeyQ')
await clip(133,[[53,'KeyU'],[64,'KeyU'],[76,'KeyI']],'Q    /    PRÁCTICA GUIADA DESDE LA PORTADA')
chapter('Práctica guiada')
fs.writeFileSync('capitulos.txt',meta)
enc.stdin.end();await new Promise(r=>enc.on('close',r))
let b=Buffer.alloc(fr*800)
for(let i=0;i<fr*400;i++)b.writeInt16LE(Math.round(30000*Math.tanh(1.36*pcm[i])*Math.min(1,(fr*400-i)/9600)),2*i)
fs.writeFileSync('ensayo.raw',b)
})().catch(e=>{console.error(e.stack.slice(-660));process.exitCode=1})
