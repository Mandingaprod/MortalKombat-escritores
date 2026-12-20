const fs=require('fs'),vm=require('vm'),canvas=require('@napi-rs/canvas'),assert=require('assert')
const html=fs.readFileSync('Letra_muerta_v030.html','utf8')
canvas.GlobalFonts.registerFromPath('tipografias/palo.ttf','Cartel');canvas.GlobalFonts.registerFromPath('tipografias/serif.ttf','Edicion')
let nodes={game:canvas.createCanvas(1280,720),load:{},sound:{},music:{},help:{},full:{}},events={},frame
const ctx=vm.createContext({atob,window:{addEventListener:(k,fn)=>events[k]=fn},document:{getElementById:k=>nodes[k],createElement:()=>canvas.createCanvas(1,1)},Image:canvas.Image,performance,requestAnimationFrame:cb=>frame=cb,console,fs,assert})
const run=code=>vm.runInContext(code,ctx)
const down=code=>events.keydown({code,preventDefault(){}}),up=code=>events.keyup({code}),key=code=>{down(code);up(code)}
const show=k=>{run('draw()');fs.writeFileSync(k+'.jpg',nodes.game.toBuffer('image/jpeg',93))}
const sim=n=>run('for(let z=0;z<'+n+';z++)simulate()')
const load=async()=>{await run(html.split('<script>')[1].split('</script>')[0]);assert(run('ready'))}
module.exports={ctx,run,down,up,key,show,sim,load,nodes,assert}
module.exports.combo=(side=0,n=0)=>{const s=run('(()=>{let a=actors['+side+'],k=keys[a.side],seq=sequences9[a.who]['+n+'];return [...seq].map(v=>k[({">":a.d>0?1:0,"<":a.d>0?0:1,v:3,P:4,K:5,E:6})[v]])})()')
 for(let k of s)key(k)}
