const fs=require('fs'),assert=require('node:assert/strict')
const read=n=>fs.readFileSync(n,'utf8')
const parts=JSON.parse(read('preparar.py').split('parts=')[1].split('\n')[0].replaceAll("'",'"')).filter(k=>k!=='entrada')
const js=parts.map(k=>read(k+'.js')).join('\n')
const pronunciadas=[]
const window={speechSynthesis:{getVoices:()=>[{lang:'en',localService:true},{lang:'es_AR',localService:true},{lang:'es',localService:false}],speak:u=>pronunciadas.push(u),cancel:()=>{}}}
new Function('places','assert','window','SpeechSynthesisUtterance','pronunciadas','voz9','atob',js+`
decor=()=>1;sound=false;mode=1
let n=0,tiempo=0
for(p1=0;p1<20;p1++)for(let i of [0,1])for(const signo of [1,-1])for(let boton of [4,5,6,8]){
 p2=p1;newDuel();intro=0
 const a=actors[i],b=actors[1-i],row=keys[i]
 a.d=signo;a.x=640-signo*390;b.x=640+signo*390
 const avanzar=row[+(signo>0)]
 press9('andar',avanzar);press9('saltar',row[2]);press9('golpe',row[boton])
 for(let f of ['andar','saltar','golpe'])releaseKey9(f)
 let espera=0
 while(!a.attack&&espera++<12)simulate()
 assert.equal(a.attack,boton===4||boton===6?'jab':'kick')
 assert(a.y>0&&a.air*signo>0&&espera<=9)
 assert.equal(!!a.dive12,boton===8);assert.equal(!!a.drop12,boton===6)
 tiempo=Math.max(tiempo,espera)
 for(let j=0;j<60;j++)simulate()
 assert(!a.y&&!a.attack&&!a.queue.length)
 n++
}
mode=3;p1=3;p2=8;newDuel();intro=0
for(const code of ['KeyU','KeyI','KeyJ','KeyK']){
 newDuel();intro=0;press9('k',physical9(code));releaseKey9('k');simulate()
 assert.equal(actors[0].attack,({KeyU:'jab',KeyI:'kick',KeyJ:'body',KeyK:'shin'})[code])
}
const pistas=new Set(),voces=new Set()
let temas=[]
const tocar=note
note=(...datos)=>{temas.push(datos);tocar(...datos)}
captureSound=(b,v)=>{assert(Number.isFinite(v)&&b.length&&Number.isFinite(b[1]))}
sound=true;music=true
for(let i=0;i<20;i++){
 place=i;beat=musicSteps=0;temas=[]
 for(let j=0;j<240;j++)clockMusic()
 pistas.add(JSON.stringify(temas));voces.add(renderSound('voice',i).slice(1100,1120).join(','))
}
assert.equal(pistas.size,20);assert.equal(voces.size,20)
cargarVoces30();assert.equal(voces30.length,1)
goTo('inicio');press('KeyH');press('Enter')
for(let i=0;i<20;i++){
 cursor=i
 for(let k=1;k<=3;k++){
  press('Digit'+k)
  const u=pronunciadas.at(-1)
  assert.equal(u.text,historias29[i][1+k]);assert.equal(u.lang,'es_AR')
 }
}
assert.equal(pronunciadas.length,60)
winIndex=0;announce('Gana Storni');assert.equal(pronunciadas.length,61)
press('F2');assert(!activarVoces30);announce('Gana Storni');assert.equal(pronunciadas.length,61)
assert(pcmCache.has('locutor3'))
console.log(n,'entradas simultáneas, máximo',tiempo,'pasos hasta ataque. 20 músicas, 20 timbres, 60 parlamentos simulados, F2 y locutor integrado OK')
`)(require('./escenarios.json'),assert,window,class{constructor(text){this.text=text}},pronunciadas,require('./voz.json'),atob)
