// Esta prueba no dibuja imágenes. Recorre el motor con acceso solo a las
// planchas previstas para ese enfrentamiento y falla ante una referencia ausente.
const fs=require('node:fs'),assert=require('node:assert/strict')
const parts=JSON.parse(fs.readFileSync('preparar.py','utf8').split('parts=')[1].split('\n')[0].replaceAll("'",'"')).filter(k=>k!=='entrada')
let js=parts.map(k=>fs.readFileSync(k+'.js','utf8')).join('\n')
const falso=new Proxy({measureText:()=>({width:104}),width:1536,height:1024,getImageData:()=>({data:[]})},{get:(o,k)=>o[k]??(()=>falso)})
new Function('places','assert','g','atlas8','atlas9','series8','saltos18','assets','fs',js+`
const createCanvas=()=>g
effect=tone=announce=strum=()=>{};sound=false;mode=1
let especiales=0,remates=0,faltan=new Set()
function limitar(lista){
 const conjunto=new Set([...portada20,...lista])
 for(let k of conjunto)if(k!=='voz20')assert(assets[k],k)
 images=new Proxy({}, {get(o,k){
  const ruta=k.replace(/^andar([5-9]|1[0-9])$/,'paso$1')
  if(!conjunto.has(ruta)&&k!=='stone')faltan.add(k+' para '+p1+' vs '+p2)
  return g
 }})
}
limitar([]);home=decor(places[19]);title()
for(let i=0;i<20;i++){
 p1=i;p2=(i+3)%20;place=i
 limitar(recursosDuelo20(p1,p2,i))
 function iniciar(){
  score=[0,0];round=1;ground=null;begin(true);intro=0;actors[0].x=540;actors[1].x=740
 }
 for(let n=0;n<sequences9[i].length;n++){
  iniciar()
  const a=actors[0]
  if(i===6&&n>=2)ally(a,n===2?10:7)
  else queueInput(a,'power',n===1,n===2)
  for(let t=0;t<165;t++){simulate();if(t%4===0)fight()}
  especiales++
 }
 for(let [id] of finales9[i]){
  iniciar();winIndex=0;selectEnd(id);goTo('remate')
  for(finalTick=0;finalTick<finLength()*2;finalTick+=6)fight()
  remates++
 }
 if(i===6){iniciar();splitBoss(actors[0]);for(let t=0;t<110;t++){simulate();if(t%3===0)fight()}}
 goTo('inicio');lab.who=i;limitar(recursosDuelo20(i,i,13));openLab()
 for(let k=0;k<count9();k++){changeClip(k);for(let f=0;f<series8[k].frames.length;f+=9){lab.frame=f;labDraw()}}
}
assert.deepEqual([...faltan],[])
const peso=keys=>[...new Set(keys.map(k=>assets[k]))].reduce((v,k)=>v+fs.statSync('recursos/'+k).size,0)
const antes=peso(Object.keys(assets).filter(k=>k!=='matte')),despues=peso(portada20)
console.log(especiales,'especiales,',remates,'remates, 20 escenarios y visores. Imágenes de portada en bytes:',antes,'->',despues)
`)(require('./escenarios.json'),assert,falso,require('./atlas.json'),require('./elenco.json'),require('./muestras.json'),require('./saltos18.json'),require('./recursos/indice.json'),fs)
