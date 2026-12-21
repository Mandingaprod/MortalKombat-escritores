// Capturas del HTML portátil. Las posiciones y fondos se fijan para comparar impactos.
const {load,run,nodes,show,combo,assert}=require('./qa.cjs')
const fs=require('node:fs'),exec=require('node:child_process').execFileSync
;(async()=>{
 await load()
 const carpeta='work/capturas35'
 fs.mkdirSync(carpeta,{recursive:true})
 run("mode=1;sound=false;let fondos35=new Map();function armar35(j,dist){p1=j;p2=j===1?0:1;place=(j+8)%20;if(!fondos35.has(place))fondos35.set(place,decor(places[place]));ground=fondos35.get(place);begin(true);intro=0;actors[0].x=640-dist/2;actors[1].x=640+dist/2}")
 const entradas=[]
 function guardar(tipo,nombre,autor){
  const titulo=String(entradas.length+1).padStart(2,'0')+' - '+autor+' - '+nombre
  run('fight()')
  fs.writeFileSync(carpeta+'/'+titulo+'.jpg',nodes.game.toBuffer('image/jpeg',94))
  entradas.push(tipo+'   '+titulo)
 }
 for(let j=0;j<20;j++){
  const [autor,lista]=run('[roster['+j+'][1],moveNames9('+j+')]')
  for(const [n,nombre] of lista.entries()){
   run('armar35('+j+','+([1,2,4,6,7,11,14].includes(j)&&n===0?214:366)+')')
   combo(0,n)
   const meta=run('motivos35['+j+']['+n+']')
   const listo=run('(()=>{for(let u=0;u<295;u++){if(p1===8&&actors[0].alt&&u===8)missiles.push({side:1,x:actors[0].x+170,d:-1,t:0});simulate();if(sparks.some(s=>s.material35==="'+meta+'"&&s.t===4&&(s.material35!=="cosmos"||actors[0].cosmos9===3)))return true}return false})()')
   assert(listo,nombre)
   guardar('Especial',nombre,autor)
  }
 }
 assert.equal(entradas.length,37)
 for(let id=0;id<27;id++){
  const j=run('finales9.findIndex(row=>row.some(z=>z[0]==='+id+'))')
  run("armar35("+j+",410);winIndex=0;goTo('remate');selectEnd("+id+");finalTick=finishes[finType][3].at(-1)*2+9")
  if(id===11){
   run('finalTick=226')
   for(const t of [211,217,222,227,232,238,246]){
    run('finalTick='+t);show('work/folio'+t)
   }
   run('finalTick=206')
  }
  guardar('Remate',run('finishes[finType][0]'),run('roster[p1][1]'))
 }
 assert.equal(entradas.length,64)
 fs.writeFileSync(carpeta+'/Indice.txt',entradas.join('\r\n'))
 exec('python3',['-c','import shutil;shutil.make_archive("work/Capturas_v035","zip","work/capturas35")'])
 console.log('37 especiales y 27 remates capturados')
})().catch(e=>{console.error(e.stack.slice(-800));process.exitCode=1})
