// Mezcla en estéreo, a partir de las mismas 384 semicorcheas del visor.
const fs=require('node:fs'),exec=require('node:child_process').execFileSync
const parts=JSON.parse(fs.readFileSync('preparar.py','utf8').split('parts=')[1].split('\n')[0].replaceAll("'",'"')).filter(k=>k!=='entrada')
const src=parts.map(k=>fs.readFileSync(k+'.js','utf8')).join('\n')
fs.mkdirSync('work/disco34',{recursive:true})
const ficha=new Function('places','exec',src+`
screenName='galeria';mode=0;music=sound=true
const pistas=[],extractos=[],orden=[13,17,0,15,8,11]
function mp3(buf,nombre,titulo,numero='0',detalle=''){
 exec('ffmpeg',['-y','-loglevel','error','-f','f32le','-ar',String(hz),'-ac','2','-i','pipe:0','-ar','48000','-codec:a','libmp3lame','-b:a','192k','-metadata','title='+titulo,'-metadata','album=Letra muerta · Música de los escenarios','-metadata','comment='+detalle,'-metadata','track='+numero,'work/'+nombre+'.mp3'],{input:Buffer.from(buf.buffer)})
}
for(const n of [...orden,...Array.from({length:20},(_,i)=>i).filter(i=>!orden.includes(i))]){
 const obra=obras30[n],paso=arreglos34[n][0],track=String(n+1).padStart(2,'0')
 let pos=0
 const inicio=[],mezcla=new Float32Array(Math.ceil((paso*384*400+hz*3)*2))
 beat=musicSteps=0;gallery11.n=n;gallery11.nivel=-1
 captureSound=(v,a,p=0,d=0)=>{
  const ofs=pos+Math.round(d*hz)
  for(let i=0;i<v.length;i++){
   mezcla[(ofs+i)*2]+=v[i]*a*(1-p);mezcla[(ofs+i)*2+1]+=v[i]*a*(1+p)
  }
 }
 do{
  if(!musicSteps&&beat%16===0)inicio.push(pos)
  clockMusic();pos+=400
 }while(beat||musicSteps)
 const root=obra[1]
 for(const m of [0,7,12,19,24])note(root+m,.069,1.65,'piano',(m-12)/48)
 note(root,.131,1,'bajo')
 const out=mezcla.slice(0,(pos+hz*2)*2)
 for(const [t,gain] of [[.027,.12],[.047,.09],[.121,.076],[.175,.087],[.263,.043]]){
  const k=2*Math.round(hz*t)
  for(let i=k;i<out.length;i++)out[i]+=gain*out[(i-k)^1]
 }
 let suma=0
 for(let v of out)suma+=v*v
 const rms=Math.sqrt(suma/out.length)
 if(!isFinite(rms)||rms<.01||inicio.length!==24)throw Error(obra[0])
 for(let i=0;i<out.length;i++)out[i]=.943*Math.tanh(out[i]*.149/rms)*Math.min(1,(out.length-i)/hz)
 mp3(out,'disco34/'+track+' - '+obra[0],obra[0],track,places[n][0])
 if(orden.includes(n)){
  const desde=[0,8,8,16,0,16][orden.indexOf(n)],cant=n===13?8:6
  const frag=out.slice(inicio[desde]*2,(inicio[desde+cant]??pos)*2+hz)
  for(let i=0;i<frag.length;i++)frag[i]*=Math.min(1,i/460,(frag.length-i)/(hz*1.38))
  extractos.push(Buffer.from(frag.buffer))
 }
 console.log(track,obra[0],(out.length/hz/2).toFixed(2),rms.toFixed(4))
 pistas[n]=[places[n][0],obra[0],out.length/hz/2]
}
const reel=Buffer.concat(extractos)
mp3(new Float32Array(reel.buffer,reel.byteOffset,reel.byteLength/4),'Muestra_v034','Seis escenarios · Muestra')
return pistas
`)(require('./escenarios.json'),exec)
fs.writeFileSync('work/disco34/Temas.txt',ficha.map(([a,b],i)=>String(i+1).padStart(2,'0')+'   '+b+'   ·   '+a).join('\r\n')+'\r\n')
exec('python3',['-c','import shutil;shutil.make_archive("work/Banda_sonora_v034","zip","work/disco34")'])
