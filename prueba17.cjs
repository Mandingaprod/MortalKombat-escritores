// Pasa por el decodificador y el mezclador del juego. Guarda las muestras que se oyen.
const fs=require('node:fs'), assert=require('node:assert/strict')
const voces=JSON.parse(fs.readFileSync('voz.json'))
const src=['dibujo','voces30','detalle29','sonido'].map(k=>fs.readFileSync(k+'.js','utf8')).join('\n')
const clips=[]
assert.equal(voces.length,24)
new Function('voz9','assert','clips',`
let winIndex=1,actors=[{who:4},{who:6}],sound=true,ac=null

${src}
captureSound=(buf,gain)=>clips.push(Float32Array.from(buf,x=>x*gain))
for(let i=0;i<20;i++){
 winIndex=i%2
 actors[winIndex].who=i
 announce('Gana')
 assert.equal(clips.length,i+1)
 assert(pcmCache.has('locutor'+i))
}
for(const text of ['¡A pelear!', '¡Remate!', 'Empate','Cruz']) announce(text)
assert.equal(clips.length,24)
for(let i=0;i<24;i++){
 const clip=clips[i]
 assert.equal(clip.length,atob(voz9[i]).length)
 const seconds=clip.length/hz, peak=clip.reduce((p,x)=>Math.max(p,abs(x)),0)
 assert(seconds>.50&&seconds<(i===23?4.55:2.8),i+' dura '+seconds+' s')
 assert(peak>.35&&peak<.94)
 assert(abs(clip[0])<.001&&abs(clip[clip.length-1])<.001)
}
sound=false
announce('¡Remate!')
assert.equal(clips.length,24)
`)(voces,assert,clips)
assert.equal(new Set(voces).size,24)
fs.mkdirSync('work',{recursive:true})
for(const [file,order] of [['Muestra',[20,0,6,2,4,14,8,21]],['Elenco',[20,...Array.from({length:20},(_,i)=>i),21,22,23]]]){
 const pcm=Buffer.concat(order.map(i=>Buffer.from(clips[i].buffer)))
 fs.writeFileSync('work/'+file+'.f32',pcm)
 console.log(file,pcm.length/(4*24000),'s')
}
console.log('20 victorias, tres avisos, Cruz y silencio verificados.')
