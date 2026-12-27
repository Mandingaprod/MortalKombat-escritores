// Una receta por remate. > es hacia el rival, < es atrás, v es abajo.
// P, K y E son puño alto, patada alta y puño bajo. 0 libre, 1 cerca y 2 a media distancia.
const finales9=[
 [[0,'v>>E',0]],[[1,'<vvP',1]],[[5,'><vE',2],[2,'vv>K',0]],[[3,'v<vE',0]],[[4,'>>vK',1]],
 [[6,'<v>P',1]],[[7,'v<>E',0],[11,'><<P',2],[26,'>v>K',1]],[[8,'vv<P',1],[12,'<<>E',0]],
 [[9,'<><E',2],[13,'>vvP',0]],[[10,'>v<E',0]],[[14,'<v<E',2]],[[15,'v<vP',1]],
 [[16,'>>vE',2]],[[17,'>v>P',1],[18,'<<vK',0]],[[19,'<>>P',2]],[[20,'v<<P',1],[22,'<v>E',0]],
 [[21,'vv<E',0]],[[23,'v><K',2]],[[24,'><>E',1]],[[25,'<vvK',0]]
]
const limit9=240
let finish9=null
function startFinish9(){
 const w=actors[winIndex],v=actors[1-winIndex]
 held.clear();sources9.clear();missiles=[];sigils=[];extras=[];gates=[];foams=[];ties=[];sparks=[]
 for(const a of actors){
  Object.assign(a,fighter(a.who,a.side),{x:a.x,hp:a.hp,hit19:null,gesto30:undefined,split:null,web:0,heat:0,cage:0,answer:0,friendCD:0,shock8:0,release9:0})
 }
 w.d=w.x<=v.x?1:-1;v.d=-w.d
 if(abs(w.x-v.x)<168){
  const mid=Math.min(1060,Math.max(220,(v.x+w.x)/2))
  v.x=mid+84*w.d;w.x=mid-84*w.d
 }
 // Dejar espacio para alejarse aun cuando se gana de espaldas al borde.
 if(w.d===1&&v.x<448){w.x+=448-v.x;v.x=448}
 if(w.d===-1&&v.x>832){w.x-=v.x-832;v.x=832}
 const list=[...finales9[w.who],ambientales57[place]],cpu=winIndex===1&&mode!==1
 finish9={t:0,wait:0,seq:'',last:-1,fall:0,list,cpu,attempt:cpu&&Math.random()<[.28,.53,.79][difficulty]?list[Math.floor(Math.random()*list.length)]:null,index:0,notice:''}
 ending=0;shake=freeze=0;finishReady=false;finalTick=0
 tone(104,.55,.12);announce('¡Remate!')
}
function dist9(range){
 let d=abs(actors[0].x-actors[1].x)
 return !range?0:d>(range===1?275:545)?1:range===2&&d<276?-1:0
}
function codes9(){
 const a=actors[winIndex],k=keys[winIndex]
 return {'>':k[a.d===1?1:0],'<':k[a.d===1?0:1],v:k[3],P:k[4],K:k[5],E:k[6]}
}
function stepInput9(code,bot=false){
 let f9=finish9
 if(!f9||f9.fall||f9.cpu!==bot||f9.t>=limit9)return
 const m=codes9(),key=Object.keys(m).find(k=>m[k]===code)
 if(!key)return
 let s=f9.seq+key;f9.last=f9.t
 for(let [id,seq,range] of f9.list){
  if(!s.endsWith(seq))continue
  if(dist9(range)){
   f9.wait=38;f9.notice=dist9(range)>0?'Acercate':'Alejate';f9.seq='';tone(112,.15);return
  }
  finish9=null;finalTick=shake=0;selectEnd(id);goTo('remate');return
 }
 while(s&&!f9.list.some(e=>e[1].startsWith(s)))s=s.slice(1)
 f9.seq=s
 if(s)tone(327+s.length*61,.05,.035)
}
function finishTick9(){
 const z=finish9,w=actors[winIndex],v=actors[1-winIndex]
 tick++
 if(z.fall){
  const [,,,dur,cae]=maneras30[v.who]
  if(z.fall++===cae+11+dur%5){effect('drop',v.who);textura26(luces23[place][4],.48)}
  v.down=Math.max(24,48-z.fall)
  if(z.fall>=62){finish9=null;if(mode===3)begin(true);else{goTo('resultado');announce('Gana '+shortName(w.who))}}
  return
 }
 if(z.wait)z.wait--
 if(z.t-z.last>65)z.seq=''
 let move=0
 if(!z.cpu){
  const k=keys[winIndex];move=Number(held.has(k[1]))-Number(held.has(k[0]))
 }else if(z.attempt&&z.t>21){
  const [,seq,range]=z.attempt
  let dir=dist9(range)
  if(dir)move=dir*w.d
  else if(z.t%10===0&&z.index<seq.length){
   stepInput9(codes9()[seq[z.index++]],true)
   if(!finish9)return
  }
 }
 w.move=move
 if(move){
  let x=Math.max(126,Math.min(1154,w.x+move*5.45))
  if((v.x-x)*w.d>=159){w.walk+=(x-w.x)*w.d;w.x=x}
  else w.move=0
 }
 if(++z.t===limit9){z.fall=1;v.down=48;w.move=0;held.clear()}
}
function finishDraw9(){
 const z=finish9,w=actors[winIndex],v=actors[1-winIndex]
 rect(0,0,W,H,'#060912',.24)
 if(z.fall)derrota30(v,z.fall)
 else{
  const h=(z.t+24)%82
  let part=h<10?0:h<23?1:h<32?2:h<40?1:h<51?0:h<65?1:h<73?2:1
  let body=h>=46
  drawActor({...v,stun:[21,18,12][part],shock8:21,hurt:body?'body':'head',sway9:h})
 }
 drawActor(w)
 rect(0,0,W,101,ink,.95)
 textAt(shortName(w.who).toUpperCase(),43,59,24,gold,'left',false,1,330)
 textAt(z.fall?(mode===3?'FIN DEL ENSAYO':'FIN DEL DUELO'):'¡REMATE!',640,66,46,cream,'center',true,3)
 textAt(z.fall?'':z.cpu?'CPU':('J'+(winIndex+1)+'    /    '+((limit9-z.t)/60).toFixed(1).replace('.',',')+' s'),1235,59,24,blue,'right')
 if(z.fall)return
 rect(0,97,W,4,'#39303c');rect(0,97,W*(1-z.t/limit9),4,z.t>180?red:gold)
 const width=1200/z.list.length,labels=codes9()
 for(let i=0;i<z.list.length;i++){
  let [id,seq,range]=z.list[i],cx=40+(i+.5)*width,d=dist9(range),active=seq.startsWith(z.seq)
  let len=Math.min(width-9,539)
  rect(cx-len/2,104,len,106,ink,.91)
  if(id>=inicio57)border(cx-len/2,104,len,106,gold)
  textAt(finishes[id][0],cx,130,19,id>=inicio57?gold:cream,'center',true,.2,len-16)
  for(let j=0;j<seq.length;j++){
   const lab=hint9(seq[j])
   let on=active&&j<z.seq.length,x=cx+58*(j-1.5)
   rect(x-25,139,50,32,on?gold:'#322e39')
   textAt(lab,x,162,lab.length>3?14:18,on?ink:cream)
  }
  textAt(id>=inicio57?'ESCENARIO   ·   LIBRE':d?d>0?'ACERCATE':'ALEJATE':['CUALQUIER DISTANCIA','CERCA','MEDIA DISTANCIA'][range],cx,195,15,d?red:blue,'center',false,1)
 }
 rect(0,657,W,63,ink,.93)
 textAt(z.cpu?'TURNO DE LA COMPUTADORA':z.wait?z.notice+' y volvé a probar': 'Marcá la secuencia en orden. Podés moverte para ajustar la distancia.',640,696,21,z.wait?red:cream)
}
