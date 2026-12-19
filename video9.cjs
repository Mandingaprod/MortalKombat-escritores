const {load,run,ctx,nodes,key,down,up}=require('./qa.cjs'),fs=require('fs'),{spawn}=require('child_process')
;(async()=>{
await load()
let fr=0,pcm=new Float32Array(24000*125),start=0,meta=';FFMETADATA1\ntitle=Letra muerta · Duelos y remates\n'
ctx.storeSound=(v,a)=>{for(let i=0;i<v.length;i++)pcm[i+fr*400]+=v[i]*a}
run('captureSound=storeSound;Math.random=()=>.335;let detalle=""')
let enc=spawn('ffmpeg',['-v','error','-y','-f','rawvideo','-s','1280x720','-pix_fmt','rgba','-r','60','-i','pipe:0','-c:v','libx264','-threads','5','-pix_fmt','yuv420p','-preset','veryfast','-crf','17','ensayo.mp4'],{stdio:['pipe','inherit','inherit']})
async function output(){
 if(!enc.stdin.write(nodes.game.data()))await new Promise(r=>enc.stdin.once('drain',r))
 fr++
}
function chapter(title){
 meta+='[CHAPTER]\nTIMEBASE=1/60\nSTART='+start+'\nEND='+fr+'\ntitle='+title+'\n';console.log(title,start,fr);start=fr}

async function clip(n,events=[],label=''){
 for(let j=0;j<n;j++){
  for(let [t,k,d=2] of events){if(j===t)down(k);if(j===t+d)up(k)}
  run('screenTicks++;clockMusic();simulate();draw()')
  if(label)run('rect(0,662,1280,58,"#0b0b14");textAt('+JSON.stringify(label)+',640,700,22,gold,"center",false,1)')
  if([15,47,81,110,162,222,310].includes(j))fs.writeFileSync('work/toma'+fr+'.jpg',nodes.game.toBuffer('image/jpeg',88))
  await output()
 }
}
if(process.argv[2]==='novedades'){
 let list=[[6,1,5,166,13],[19,0,12,143,0],[8,0,4,156,4],[13,0,10,145,11],[14,1,15,153,0],[17,1,16,311,17],[19,1,3,143,6]]
 for(let [j,n,b,N,bg] of list){
  run('mode=1;p1='+j+';p2='+b+';newDuel();intro=0;actors[0].x=301;actors[1].x=885;place='+bg+';ground=decor(places[place])')
  let seq=run('sequences9[p1]['+n+']'),tag=run('shortName(p1)+"    /    "+moveNames9(p1)['+n+']+"       ·       "+txt9(sequences9[p1]['+n+'],1,0)')
  let inputs=[...seq].map((c,i)=>[8+i*4,({'>':'KeyD','<':'KeyA',v:'KeyS',P:'KeyF',K:'KeyG',E:'KeyH'})[c],1])
  await clip(j===17?35:N,inputs,tag)
  if(j===17)await clip(N-35)
  console.log(run('actors[1].hp'));chapter(tag)
 }
 for(let [j,n,b] of [[8,1,11],[6,2,1]]){
  run('mode=3;p1='+j+';p2='+b+';newDuel();ground=decor(places[13])')
  key('Digit'+n);let name=run('finishes[finType][0]')
  await clip(run('finLength()*2-1'));chapter(name)
 }
}else if(process.argv[2]==='elenco'){
 let pairs=[[0,1],[2,3],[5,4],[7,8],[6,10],[11,14],[13,12],[16,15],[17,18],[19,9]]
 for(let [k,[a,b]] of pairs.entries()){
  run('mode=1;p1='+a+';p2='+b+';newDuel();intro=0;actors[0].x=445;actors[1].x=745')
  let title=run('roster[p1].slice(0,2).join(" ").trim()+"    /    "+roster[p2].slice(0,2).join(" ").trim()')
  let sets=[
   [[8,'KeyD',18],[29,'KeyF'],[39,'KeyF'],[78,'ArrowLeft',16],[96,'ArrowDown',31],[99,'KeyK'],[158,'KeyW']],
   [[10,'ArrowLeft',14],[26,'KeyK'],[62,'KeyD',20],[84,'KeyS',35],[89,'KeyG'],[145,'ArrowUp'],[147,'ArrowLeft',17]],
   [[7,'KeyD',16],[24,'KeyS',26],[27,'KeyF'],[62,'ArrowLeft',15],[80,'KeyJ'],[89,'KeyJ'],[135,'KeyD',20],[157,'KeyG']],
   [[7,'KeyW'],[11,'KeyD',18],[55,'ArrowDown',32],[58,'KeyK'],[118,'KeyD',19],[139,'KeyG']]
  ]
  await clip(197,sets[k%4],title)
  console.log(run('actors.map(a=>a.hp)'));chapter(title)
 }
}else{
 run('mode=1;p1=0;p2=1;newDuel();intro=0;ground=decor(places[13]);actors[0].x=528;actors[1].x=743;actors[1].hp=10;actors[0].hp=26')
 await clip(149,[[20,'KeyG']],'PRIMER ASALTO     /     Sarmiento gana con una patada')
 run('assert(round===2&&intro>0)')
 await clip(run('intro'))
 run('actors[0].x=535;actors[1].x=739;actors[0].hp=6;actors[1].hp=16;roundTime=594')
 await clip(147,[[20,'KeyJ']],'SEGUNDO ASALTO     /     Pizarnik empata la serie')
 run('assert(round===3&&intro>0)')
 await clip(run('intro'))
 chapter('Los dos primeros asaltos')
 run('actors[0].x=515;actors[1].x=759;actors[1].hp=13;actors[0].hp=9;roundTime=886')
 await clip(79,[[9,'KeyD',9],[21,'KeyF'],[30,'KeyF']])
 run('assert(finish9&&winIndex===0)')
 await clip(125,[[44,'KeyS'],[67,'KeyD'],[87,'KeyD'],[110,'KeyH']])
 run('assert(screenName==="remate"&&finType===0)')
 await clip(run('finLength()*2-finalTick+145'))
 chapter('Desempate y La primera edición')
 run('newDuel();intro=0;score=[1,0];round=2;actors[0].x=489;actors[1].x=721;actors[0].hp=52;actors[1].hp=12;roundTime=1320')
 await clip(58,[[16,'KeyG']],'OTRO DESENLACE     /     Si dejás pasar los cuatro segundos…')
 run('assert(finish9)')
 await clip(448)
 run('assert(screenName==="resultado"&&score[0]===2)')
 chapter('Victoria sin remate')
}
fs.writeFileSync('capitulos.txt',meta)
enc.stdin.end();await new Promise(r=>enc.on('close',r))
let b=Buffer.alloc(fr*800)
for(let i=0;i<fr*400;i++)b.writeInt16LE(Math.round(30000*Math.tanh(1.36*pcm[i])*Math.min(1,(fr*400-i)/9600)),2*i)
fs.writeFileSync('ensayo.raw',b)
})().catch(e=>{console.error(e.stack.slice(-660));process.exitCode=1})
