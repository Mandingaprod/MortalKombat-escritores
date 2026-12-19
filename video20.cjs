const {load,run,ctx,nodes,key,down,up}=require('./qa.cjs'),fs=require('fs'),{spawn}=require('child_process')
;(async()=>{
await load()
let fr=0,pcm=new Float32Array(24000*125),start=0,meta=';FFMETADATA1\ntitle=Letra muerta · Combate y Arcade · 0.20\n'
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
for(const [titulo,events,esperado] of [
 ['U, I, O    /    Puño, patada y cruzado',[[15,'KeyF'],[20,'KeyG'],[25,'KeyH']],'PKC'],
 ['S + U, O, S + I    /    Cambio de nivel',[[14,'KeyS',5],[15,'KeyF'],[20,'KeyH'],[24,'KeyS',4],[25,'KeyG']],'BCS'],
 ['P    /    Bloqueo justo',[[15,'KeyG'],[25,'KeyU',34]],'bloqueo']
]){
 startFight(0,1,180,13)
 await clip(121,events,titulo+'        ·        Controles para un jugador        /        Media velocidad',2)
 const codigo=run('actors[0].path12'),hp=run('actors[1].hp')
 if(esperado==='bloqueo'?hp!==100:codigo!==esperado)throw Error('Serie inesperada '+codigo+' / '+hp)
 chapter(titulo)
}
ctx.localStorage={setItem:(k,v)=>ctx.valor=v,getItem:()=>ctx.valor}
run('mode=2;difficulty=1;p1=0;p2=1;startTour();intro=0;roundTime=1;actors[1].hp=43;simulate();goTo("inicio");partida20=leer20();cursor=2;enter();draw()')
for(let f=0;f<167;f++)await output()
chapter('El marcador se conserva')
key('Enter')
await clip(135,[],'Arcade    /    Inicio del segundo asalto con el marcador guardado')
chapter('Continuar partida')
fs.writeFileSync('capitulos.txt',meta)
enc.stdin.end();await new Promise(r=>enc.on('close',r))
let b=Buffer.alloc(fr*800)
for(let i=0;i<fr*400;i++)b.writeInt16LE(Math.round(30000*Math.tanh(1.36*pcm[i])*Math.min(1,(fr*400-i)/9600)),2*i)
fs.writeFileSync('ensayo.raw',b)
})().catch(e=>{console.error(e.stack.slice(-660));process.exit(1)})
