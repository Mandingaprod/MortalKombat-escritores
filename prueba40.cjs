// Tras ejecutar python web.py, correr node prueba40.cjs.
const fs=require('node:fs')
const html=fs.readFileSync('dist/index.html','utf8')
const motor=(p,test)=>{let js=p.split('<script>')[1].split('</script>')[0].split('init().catch')[0];let a=js.indexOf("window.addEventListener('keydown'"),b=js.indexOf("window.addEventListener('focus'");let body=js.slice(0,js.indexOf("async function init()"))+js.slice(a,b);let listeners={},mem=new Map();let document={getElementById:()=>({getContext:()=>({})}),createElement:()=>({getContext:()=>({})})};return new Function('document','window','localStorage','listeners',body+'\n'+test)(document,{addEventListener:(k,f)=>listeners[k]=f},{getItem:k=>mem.get(k)??null,setItem:(k,v)=>mem.set(k,v)},listeners)}
const probar=(motor,html,h)=>{
const ck=(ok,m)=>{if(!ok)throw Error(m+' '+JSON.stringify(j.map(x=>x.estado())))}
const j=[motor(html,h),motor(html,h)],q=[[],[]],fotos=new Map()
let t=0,total=0,pares=0
function pasar(){for(let i=0;i<2;i++)while(q[i].length&&q[i][0][0]<=t)j[i].recibir(q[i].shift()[1])}
j.forEach((x,i)=>x.init(i,d=>{q[1-i].push([t+2+(t%73===0?8:0)+(i?1:0),d]);total++}))
for(;t<22;t++)pasar()
j[0].tap('ArrowDown');j[0].tap('Enter')
ck(j[0].estado()[0]==='seleccion','Borges')
j[0].tap('ArrowLeft');j[0].tap('Enter');j[1].tap('ArrowRight');j[1].tap('Enter')
j[1].swap()
for(;t<4200;t++){
 pasar()
 for(const [i,x] of j.entries()){
  if(x.estado()[1]!=='juego'||(i&&t>=320&&t<=370))continue
  const frame=x.estado()[2],k=t%142
  if(k===5)x.key(i?'KeyA':'KeyD')
  if(k===40)x.blur()
  if(k===43||k===60)x.tap(i?'KeyI':'KeyU')
  if(k===84){x.pad(1,true);x.pad(1,false)}
  if(k===97)x.tap('KeyW')
  if(frame===530)x.gancho()
  if(frame===650)ck(x.fondo()===17,'cruce sincronizado')
  if(frame===1850)x.remate()
  x.step()
  if(x.estado()[2]!==frame){
   if(fotos.has(frame)){
    ck(fotos.get(frame)===x.foto(),'divergencia '+frame)
    pares++;fotos.delete(frame)
   }else fotos.set(frame,x.foto())
  }
 }
 if(j.every(x=>x.estado()[1]==='fin'))break
}
ck(pares>1850&&j.every(x=>x.estado()[1]==='fin'),'fin')
j[0].tap('Enter')
for(let i=0;i<20;i++){t++;pasar()}
ck(j[1].estado()[6],'oferta');j[1].tap('Enter')
for(let i=0;i<20;i++){t++;pasar()}
ck(j.every(x=>x.estado()[1]==='elegir'&&x.estado()[4]===2),'volver')
for(const [i,x] of j.entries()){
 x.tap('ArrowUp');x.tap('ArrowRight')
 if(i)x.tap('ArrowRight')
 x.tap('Enter')
}
for(let i=0;i<110;i++){t++;pasar();for(const x of j)x.step()}
ck(j.every(x=>x.estado()[1]==='juego'&&x.estado()[2]>50),'segunda pelea')
j[1].tap('Escape');j[1].tap('Escape');j[1].tap('Escape');j[1].tap('Enter')
for(let i=0;i<20;i++){t++;pasar()}
ck(j[1].estado()[0]==='inicio'&&j[0].estado()[1]==='error','desconexión')
return {pares,total,fin:j[0].estado()[5]}
}
console.log(probar(motor,html,"sound=false;ready=true;mode=0;screenName='inicio'\ndecor=()=>1;effect=tone=announce=strum=()=>{}\notroFondo20=()=>13\nfunction pulsar(code,on=true){if(on)listeners.keydown({code,preventDefault(){}});else listeners.keyup({code})}\nfunction toque(code){pulsar(code);pulsar(code,false)}\ntoque('KeyO')\nif(red40?.fase!=='menu')throw Error('menú')\ntecla40('ArrowRight');tecla40('Enter');pegar40('https://example.test/#sala=ABCD-EF23-GH45')\nif(red40.id!=='ABCDEF23GH45')throw Error('código')\nreturn {\n init(i,send){\n const r=red40;r.lado=i;r.fase='conectar';r.activa=true;r.c={send,open:true,close(){}}\n enviar40(['hola',57,i])\n },key:pulsar,tap:toque,recibir:recibir40,\n pad(k,on){if(on)press9('p0_'+k,padCode9(k,0),0);else releaseKey9('p0_'+k)},\n step(){paso40()},blur:liberar40,swap(){[mapa39[0][4],mapa39[0][5]]=[mapa39[0][5],mapa39[0][4]]},\n gancho(){if(red40.frame!==530||usado57)return;actors[0].x=857;actors[1].x=1029;actors[1].guard='';connect(...actors,'upper',1,328)},fondo(){return place},\n remate(){score=[1,0];round=2;actors[1].hp=0},\n estado(){return [screenName,red40?.fase,red40?.frame,score.join(),red40?.n,red40?.nota,red40?.aceptoRival]},\n foto(){return JSON.stringify([screenName,round,place,cruce57?.t,tick,roundTime,score,freeze,winIndex,actors.map(a=>[a.who,a.hp,a.x,a.y,a.attack,a.stun,a.down,a.age,a.guard]),[...held]])}\n}"))
