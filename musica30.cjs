const fs=require('node:fs'),exec=require('node:child_process').execFileSync
const parts=JSON.parse(fs.readFileSync('preparar.py','utf8').split('parts=')[1].split('\n')[0].replaceAll("'",'"')).filter(k=>k!=='entrada')
const src=parts.map(k=>fs.readFileSync(k+'.js','utf8')).join('\n')
fs.mkdirSync('work/disco',{recursive:true})
const listado=new Function('places','fs','exec',src+`
screenName='galeria';mode=0;music=sound=true
const fichas=[]
for(let j=0;j<20;j++){
 const obra=obras30[j],muestras=obra[2]*128*400,track=String(j+1).padStart(2,'0')
 const mezcla=new Float32Array(muestras+24000)
 let pos=0
 beat=musicSteps=0;gallery11.n=j
 captureSound=(v,a)=>{for(let i=0;i<v.length;i++)mezcla[pos+i]+=v[i]*a}
 for(;pos<muestras;pos+=400)clockMusic()
 const pico=mezcla.reduce((p,v)=>Math.max(p,abs(v)),0)
 if(!Number.isFinite(pico)||pico<.01)throw Error(obra[0])
 const nombre=track+' - '+obra[0]+'.mp3'
 exec('ffmpeg',['-y','-loglevel','error','-f','f32le','-ar','24000','-ac','1','-i','pipe:0','-af','volume='+.82/pico,'-c:a','libmp3lame','-b:a','112k','-metadata','title='+obra[0],'-metadata','track='+track,'-metadata','album=Letra muerta · Escenarios','-metadata','comment='+places[j][0],'work/disco/'+nombre],{input:Buffer.from(mezcla.buffer)})
 fichas.push([places[j][0],obra[0],mezcla.length/hz])
}
return fichas
`)(require('./escenarios.json'),fs,exec)
fs.writeFileSync('work/disco.json',JSON.stringify(listado))
exec('python3',['-c','import shutil;shutil.make_archive("Musica_v030","zip","work/disco")'])
console.log(listado.length,'piezas ·',listado.reduce((s,r)=>s+r[2],0),'segundos')
