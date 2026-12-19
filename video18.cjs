const {load,run,ctx,nodes,key,down,up}=require('./qa.cjs'),fs=require('fs'),{spawn}=require('child_process')
;(async()=>{
await load()
let fr=0,pcm=new Float32Array(24000*125),start=0,meta=';FFMETADATA1\ntitle=Letra muerta · Patadas voladoras · 0.18\n'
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
  if([40,55,62,70,76,84,95,105,119,125,137,142,155].includes(j))fs.writeFileSync('work/toma'+fr+'.jpg',nodes.game.toBuffer('image/jpeg',88))
  for(let r=0;r<slow;r++)await output()
 }
}
function startFight(a,b,dist,bg){
 run('mode=1;p1='+a+';p2='+b+';newDuel();intro=0;actors[0].x=640-'+dist+'/2;actors[1].x=640+'+dist+'/2;place='+bg+';ground=decor(places[place])')
}
function health(){console.log(run('actors.map(a=>a.hp)'))}
function duelo18(i,dist,bg){
 startFight(i,1-i,dist,bg)
 run('actors[0].x-=40;actors[1].x-=40')
}
function verificar18(vida){
 const hp=run('actors[1].hp')
 if(hp!==vida)throw Error('Impacto inesperado '+hp+' / '+vida)
}
const salto18=t=>[[11,'KeyD',t],[11,'KeyW'],[11+t,'KeyG']]
duelo18(0,395,13)
await clip(101,salto18(22),'01    /    VOLADORA          ·          D + W    y después    I          /          Media velocidad',2)
verificar18(85);chapter('Patada voladora')
duelo18(1,370,12)
await clip(103,[...salto18(19).slice(0,2),[30,'KeyS'],[30,'KeyG']],'02    /    EN PICADA          ·          D + W    y después    S + I          /          Media velocidad',2)
verificar18(84);chapter('Patada en picada')
duelo18(0,337,13)
await clip(118,[...salto18(12),[11,'ArrowUp']],'03    /    CRUCE EN EL AIRE          ·          Anticipá la patada para interceptar el salto')
verificar18(85);chapter('Cruce en el aire')
duelo18(1,370,12)
await clip(105,[...salto18(19).slice(0,2),[30,'KeyS'],[30,'KeyG'],[4,'KeyU',70]],'04    /    BLOQUEO          ·          La guardia alta detiene la picada')
verificar18(100);chapter('Guardia alta')
duelo18(0,380,13)
await clip(102,salto18(39),'05    /    FUERA DE TIEMPO          ·          Si ya tocaste el suelo, la patada pierde efecto')
verificar18(100);chapter('Ataque tardío')
fs.writeFileSync('capitulos.txt',meta)
enc.stdin.end();await new Promise(r=>enc.on('close',r))
let b=Buffer.alloc(fr*800)
for(let i=0;i<fr*400;i++)b.writeInt16LE(Math.round(30000*Math.tanh(1.36*pcm[i])*Math.min(1,(fr*400-i)/9600)),2*i)
fs.writeFileSync('ensayo.raw',b)
})().catch(e=>{console.error(e.stack.slice(-660));process.exitCode=1})
