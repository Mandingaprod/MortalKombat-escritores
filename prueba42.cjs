// Pruebas sobre el HTML de producción tras ejecutar python web.py.
const fs=require('node:fs')
const html=fs.readFileSync(process.argv[4]||'dist/index.html','utf8')
const motor=(p,test)=>{let js=p.split('<script>')[1].split('</script>')[0].split('init().catch')[0];let a=js.indexOf("window.addEventListener('keydown'"),b=js.indexOf("window.addEventListener('focus'");let body=js.slice(0,js.indexOf("async function init()"))+js.slice(a,b);let listeners={},mem=new Map();let document={getElementById:()=>({getContext:()=>({})}),createElement:()=>({getContext:()=>({})})};return new Function('document','window','localStorage','listeners','Math',body+'\n'+test)(document,{addEventListener:(k,f)=>listeners[k]=f},{getItem:k=>mem.get(k)??null,setItem:(k,v)=>mem.set(k,v)},listeners,Object.create(Math))}
if(process.argv[2]==='arcade'){
 const inicio=Number(process.argv[3]||0)
 if(!Number.isSafeInteger(inicio)||inicio<0)throw Error('Usá un índice de inicio entero no negativo')
 console.log(motor(html,'const loops=18,offset='+inicio+';'+`
sound=false;decor=()=>1;effect=tone=announce=strum=()=>{};mode=2;ready=true
let seed=1;Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
let brains,nums=Array.from({length:3},()=>Array.from({length:5},()=>[0,0,0,0,0]))
const originales=valor21
valor21=(a,f,n,d)=>a.side?originales(a,f,n,d):n
command=(a,b)=>{ai=brains[a.side];let cmd=intel10(a,b);brains[a.side]=ai;return cmd}
const ids=Array.from({length:20},(_,i)=>i).filter(i=>i!==6)
for(let lvl of [0,1,2])for(let stage=0;stage<5;stage++)for(let i=0;i<19;i++)for(let trial=offset;trial<loops+offset;trial++){
 difficulty=lvl;leg=stage;seed=177+101*trial+37001*i;brains=[{},{}]
 p1=ids[i];p2=stage===4?6:ids[(i+1+trial%18)%19];place=-1;newDuel();mapa27=false;intro=0
 let t=0
 while(!ending&&t++<6100)simulate()
 if(!ending||actors.some(o=>!Number.isFinite(o.x+o.y+o.hp)))throw Error('Estado inválido '+[lvl,i,stage,trial,t])
 const q=nums[lvl][stage];q[0]++;q[1]+=winIndex===0;q[2]+=actors[0].hp-actors[1].hp;q[3]+=t;q[4]+=!!actors[1].split
}
return nums.map(r=>r.map(([n,w,d,t,b])=>[+(100*w/n).toFixed(1),+(d/n).toFixed(1),Math.round(t/n/60),b]))
`))
}else console.log(motor(html,`
sound=false;ready=true
let depth=0,total=0,remates=0,casos=0,estado=''
const ck=(b,s)=>{if(!b)throw Error(estado+' / '+s)}
const fake=(...args)=>{if(args.some(k=>typeof k==='number'&&!Number.isFinite(k)))throw Error(estado+' / coordenada inválida '+args);return g}
g=new Proxy({height:1024,width:1536,save:()=>depth++,restore:()=>ck(--depth>=0,'pila'),measureText:()=>({width:120}),createImageData:()=>({data:new Uint8ClampedArray(48)}),getImageData:()=>({data:new Uint8ClampedArray(48)}),drawImage:(im,...args)=>{ck(!!im,'imagen');fake(...args)}},{get:(o,k)=>o[k]??fake})
document.createElement=()=>({getContext:()=>g})
images=new Proxy({}, {get:(_,k)=>{if(!assets[k]&&!/^andar|^stone|^s8_|^[AB][0-9]|^(paso|caida|golpe)2[012]$/.test(k))throw Error(estado+' falta '+k);return g}})
decor=()=>g;home=g;announce=effect=tone=strum=()=>{}
function pinta(){draw();total++;ck(depth===0,'pila '+depth)}
for(cursor=0;cursor<6;cursor++)pinta()
for(let n=0;n<roster.length;n++){
 estado='escenario '+n
 screenName='seleccion';cursor=n;pick=0;pinta();pick=1;pinta()
 screenName='galeria';gallerySet11(n%places.length-gallery11.n)
 for(let t=0;t<1170;t+=n===15?3:73){gallery11.t=t;pinta()}
 for(let side=0;side<2;side++){
  p1=side?(n+7)%roster.length:n;p2=side?n:(n+7)%roster.length;mode=1;place=n%places.length
  for(let k=0;k<sequences9[n].length;k++){
   estado='técnica '+[n,k,side]
   begin(true);intro=0
   const a=actors[side],b=actors[1-side]
   if([4,6,7,8,14,17].includes(n)){a.x=side?774:506;b.x=1280-a.x}
   for(let t=0;t<18;t++)simulate()
   if(n===6&&k>1)ally(a,k===2?10:7)
   else queueInput(a,'power',k===1,k===2)
   for(let t=0;t<182;t++){
    simulate()
    if(t===1)ck(a.attack==='power'||a.friendCD>0,'activación')
    if(t%4===0)pinta()
    ck(Number.isFinite(a.x+b.x+b.hp+a.hp),'salud')
   }
   casos++
  }
  winIndex=side;ending=0;score=side?[1,2]:[2,0]
  for(let [id] of finales9[n]){
   estado='remate '+[id,n,side]
   selectEnd(id);goTo('remate')
   ck(focos42[id].length===finishes[id][3].length-1,'marcas')
   for(let t=0;t<finLength();t+=2){finalTick=t*2;pinta()}
   goTo('resultado');screenTicks=110;pinta();ck(buttons.length===3,'botones');remates++
  }
 }
}
for(let i=0;i<3;i++){
 for(let j=1;j<5;j++)ck(curva21[i][j]>curva21[i][j-1],'curva')
}
mode=2;leg=4;tour=[1,2,3,4,6];p1=0;p2=6;openBoss=false;newDuel();intro=0;mapa27=false
ck(bossLock(6),'bloqueo');score=[1,0];actors[1].hp=0;simulate()
ck(openBoss&&champion(),'premio');goTo('resultado');pinta();epilogo29=false;pinta();ck(buttons.length===3,'final')
return {total,casos,remates}
`))