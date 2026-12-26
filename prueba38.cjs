// node prueba38.cjs. Verifica el reparto y las rutas de reproducción con Web Audio simulado.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const read=k=>fs.readFileSync(k+'.js','utf8')
const pistas=[0,1,2,3,4].map(i=>read('pista38_'+i))
const guion=read('amigos53').slice(read('amigos53').indexOf('const rivalidades53='))+'\n'+read('historias29').split('function reto29')[0]
const init=`
const {sin,cos,abs,PI:pi,exp}=Math,tau=pi*2
let screenName='finales',previousMenu='',sound=true,cursor=0,ac=null,actors=[],winIndex=0
const voz9=[],sonando34=new Map()
const shortName=i=>String(i)
`
const pruebas=`
;(async()=>{
 await Promise.all(pendientes38)
 assert.equal(pistas38.size,122)
 assert.equal(textos38.size,98)
 assert.equal([...pistas38.values()].filter(p=>p.nueva).length,21)
 for(const [actor,total] of [[5,5],[7,6],[14,2],[17,5],[19,3]]){
  for(let n=0;n<total;n++)assert.ok(pistas38.get(actor+'_'+n).nueva)
 }
 const plays=[]
 captureSound=(x,v)=>{assert.ok(x.length>5000&&x.length<4*hz&&x.every(Number.isFinite));plays.push(x)}
 for(cursor=0;cursor<20;cursor++){
  for(let j=0;j<3;j++)leerFrase30(j)
  escucharGanador38(cursor)
 }
 assert.equal(plays.length,80)
 for(const [i,j,a,b] of cruces29){
  assert.equal(replica29(i,j,0),a)
  assert.equal(replica29(j,i,1),b)
  assert.ok(decir30(i,a))
  assert.ok(decir30(j,b))
 }
 for(const t of ['¡A pelear!','¡Remate!','Empate','Cruz'])announce(t)
 assert.equal(new Set(plays).size,122)
 cambiarVoces30()
 assert.equal(decir30(2,historias29[2][2]),false)
 announce('¡A pelear!')
 assert.equal(plays.length,123)
 cambiarVoces30()
 sound=false
 announce('¡A pelear!')
 assert.equal(decir30(0,historias29[0][2]),false)
 assert.equal(plays.length,123)
 sound=true
 ac=mockAudio()
 cursor=6
 leerFrase30(0)
 const anterior=hablando30
 leerFrase30(1)
 assert.ok(anterior.stopped)
 anterior.onended()
 assert.ok(hablando30&&hablando30!==anterior)
 callar30()
 assert.equal(hablando30,null)
 console.log('OK: 98 parlamentos, 23 anuncios, Cruz, F2, silencio e interrupciones.')
})()
`
function mockAudio(){
 return {createBuffer:()=>({getChannelData:()=>({set(){}})}),createBufferSource:()=>({connect(){},start(){},stop(){this.stopped=true}}),createGain:()=>({gain:{},connect(){}})}
}
class OfflineAudioContext{
 async decodeAudioData(b){
  assert.equal(Buffer.from(b,0,4).toString(),'OggS')
  assert.ok(Buffer.from(b).includes('OpusHead'))
  const x=new Float32Array(24000*100).fill(.25)
  return {duration:100,sampleRate:24000,getChannelData:()=>x}
 }
}
vm.runInNewContext([init,guion,read('voces30'),read('sonido'),...pistas.reverse(),pruebas].join('\n'),{atob,console,assert,window:{OfflineAudioContext},mockAudio}).catch(e=>{console.error(e);process.exitCode=1})
