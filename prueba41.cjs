// Pruebas sobre el HTML de producción tras ejecutar python web.py.
const fs=require('node:fs'),assert=require('node:assert/strict')
const html=fs.readFileSync('dist/index.html','utf8')
const motor=(p,test)=>{let js=p.split('<script>')[1].split('</script>')[0].split('init().catch')[0];let a=js.indexOf("window.addEventListener('keydown'"),b=js.indexOf("window.addEventListener('focus'");let body=js.slice(0,js.indexOf("async function init()"))+js.slice(a,b);let listeners={},mem=new Map();let document={getElementById:()=>({getContext:()=>({})}),createElement:()=>({getContext:()=>({})})};return new Function('document','window','localStorage','listeners','Math',body+'\n'+test)(document,{addEventListener:(k,f)=>listeners[k]=f},{getItem:k=>mem.get(k)??null,setItem:(k,v)=>mem.set(k,v)},listeners,Object.create(Math))}
const res=motor(html,`
sound=false;ready=true;decor=()=>1;effect=tone=announce=strum=()=>{}
let total=0
for(let i=0;i<20;i++)for(const d of [-1,1]){
 mode=1;p1=i;p2=(i+1)%20;newDuel();intro=0
 const a=actors[0],b=actors[1]
 a.x=640-350*d;b.x=640+350*d;a.d=d;b.d=-d
 const adelante=keys[0][d>0?1:0],atras=keys[0][d>0?0:1]
 press9('dir',adelante);press9('salto',keys[0][2]);releaseKey9('salto')
 for(let t=0;t<12;t++)simulate()
 const inicio=a.air
 releaseKey9('dir');press9('dir',atras);simulate()
 if(!(a.air*d>0&&a.air*d<inicio*d))throw Error('inversión brusca '+i)
 for(let t=0;t<12;t++)simulate()
 if(a.air*d>=0)throw Error('giro incompleto '+i)
 releaseKey9('dir')
 for(const dive12 of [false,true]){
  const q=ventana18({...a,attack:'kick',vuelo18:true,dive12})
  if(q.reach>puntas33.air[i][0]+31||!Number.isFinite(q.z))throw Error('alcance '+i)
  total++
 }
}
let palabras=[]
announce=s=>palabras.push(s);goTo('inicio');press('KeyH');press('Enter');press('Digit5');press('Numpad6')
return [total,palabras.join(' ')]
`)
assert.deepEqual(res,[80,'¡A pelear! ¡Remate!'])
console.log('Giros, alcances y anuncios OK',res)
