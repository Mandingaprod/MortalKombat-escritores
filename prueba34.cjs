const fs=require('node:fs'),assert=require('node:assert/strict')
const parts=JSON.parse(fs.readFileSync('preparar.py','utf8').split('parts=')[1].split('\n')[0].replaceAll("'",'"')).filter(k=>k!=='entrada')
const src=parts.map(k=>fs.readFileSync(k+'.js','utf8')).join('\n')
new Function('places','assert',src+`
decor=()=>null;music=sound=true
galleryOpen11()
let notas34=0,tiempos34=[],temas34=new Set(),registro34=[]
captureSound=(v,a,p,d)=>{
 assert(v.length&&Number.isFinite(v[v.length>>1])&&a>0&&a<1&&abs(p)<1&&d>=0)
 notas34++;registro34.push(v[v.length>>1]*a)
}
for(let n=0;n<20;n++){
 assert.equal(gallery11.n,n)
 assert.equal(gallery11.nivel,-1)
 registro34=[]
 for(let i=0;i<384;i++){
  while(musicSteps>0)clockMusic()
  const t=performance.now();clockMusic();tiempos34.push(performance.now()-t)
  assert(beat===(i+1)%384)
 }
 assert(banco34.size<=192)
 temas34.add(registro34.slice(0,30).join(','))
 for(let nivel of [0,1,2,-1]){press('KeyT');assert.equal(gallery11.nivel,nivel)}
 press('KeyD')
}
assert.equal(temas34.size,20)
press('Space');clockMusic();assert.equal(beat,0)
press('Space');clockMusic();assert.equal(beat,1)
music=false;for(let i=0;i<50;i++)clockMusic();assert.equal(beat,1)
music=true
actors=[fighter(0,0),fighter(1,1)]
mode=1;screenName='duelo';intro=0;place=13;tick=81
for(const [hp,level] of [[100,0],[56,0],[55,1],[26,1],[25,2],[1,2]]){
 actors[0].hp=hp
 assert.equal(nivel34(false,0),level)
}
mode=3;assert.equal(nivel34(false,16),0)
round=2;actors[0].hp=100;mode=1;assert.equal(nivel34(false,0),1)
const volumen=()=>{beat=musicSteps=0;registro34=[];clockMusic();return registro34.reduce((s,a)=>s+abs(a),0)}
const normal=volumen()
hablando30={};assert(volumen()<normal*.5);hablando30=null
freeze=3;assert(volumen()<normal*.7)
let cortes=0
ac={currentTime:1,createGain:()=>({gain:{setTargetAtTime(){}},connect(){}}),createBuffer:(_,l)=>({getChannelData:()=>new Float32Array(l)}),createBufferSource:()=>({connect(){},start(){},stop(){this.onended();cortes++}}),createStereoPanner:()=>({pan:{},connect(){}})}
captureSound=null;beat=musicSteps=0;clockMusic();effect('hit',1)
assert(sonando34.size>0);cortar34();assert(cortes>0);assert.equal(fuentes26.size,1)
tiempos34.sort((a,b)=>a-b)
console.log('20 temas ·',notas34,'notas · 3 niveles · pausa, silencio, voces y golpes OK · percentil 99 por paso',tiempos34[Math.floor(.99*tiempos34.length)].toFixed(2),'ms · máximo',tiempos34.at(-1).toFixed(2))
`)(require('./escenarios.json'),assert)
