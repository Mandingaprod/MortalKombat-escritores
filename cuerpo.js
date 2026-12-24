// Las ventanas se miden en pasos de simulación. Una pausa de impacto no consume el turno.
let clinch=null,lesson=-1,completed=0
function note10(a,text,n=40){a.note=text;a.notice=n}
function grabKey10(side){
 const a=actors[side]
 a.history9=[]
 if(clinch){
  if(clinch.b===a&&clinch.t<=10)release10(true)
  return
 }
 if(!a.ret12&&!a.y&&!a.launch&&!a.attack&&!a.down&&!a.stun&&!a.bind&&!a.guardHit)queueInput(a,'grab')
}
function release10(escape=false){
 let {a,b}=clinch;clinch=null
 for(let o of [a,b]){
  o.attack='';o.guard='';o.queue=[];o.low=0;o.move=0;o.guardHit=0;o.combo=0
 }
 if(escape){
  for(let o of [a,b]){o.vx=-o.d*11;o.land=6}
  note10(b,'ESCAPE');effect('guard',b.who);freeze=3
 }
}
function grabTick10(){
 if(clinch){
  const {a,b}=clinch
  if(a.down||b.down||a.stun||b.stun||a.bind||b.bind||!a.hp||!b.hp||roundTime<=1){clinch=null;return}
  let t=++clinch.t
  a.age=Math.min(16,9+(t>>1))
  if(t===15){
   let d=a.d
   release10()
   a.land=11
   connect(a,b,'grab',d,204)
   b.vy=7;b.vx=15*d;note10(a,'DERRIBO')
   if(lesson===2&&a.side===0)pass10()
  }
  return
 }
 let active=actors.filter(o=>o.attack==='grab'&&o.age===9)
 for(let a of active){
  let b=actors[1-a.side],dist=(b.x-a.x)*a.d
  if(evading12(b)||dist<0||dist>attacks.grab.reach||b.y||b.launch||b.down||b.invulnerable||b.stun||b.bind||b.guardHit||['body','sweep'].includes(b.attack))continue
  clinch={a,b,t:0}
  if(b.attack==='grab'){release10(true);return}
  for(let o of [a,b]){o.vx=0;o.guard='';o.queue=[];o.move=0;o.land=0;o.notice=0;o.combo=0}
  b.attack='';b.d=-a.d
  effect('guard',a.who,.6);break
 }
}
function drawGrip10(a){
 if(!clinch&&a.attack!=='grab')return false
 let t=clinch?clinch.t:0
 let p={...a,guard:'',low:0,land:0,move:0,attack:'jab',age:clinch?5:a.age<9?Math.min(6,a.age):Math.min(18,6+Math.floor((a.age-9)*.66))}
 if(clinch){
  if(a===clinch.b)Object.assign(p,{attack:'',stun:14,shock8:21,hurt:'body',x:a.x+a.d*(18+11*sin(t*.21))})
  else Object.assign(p,{attack:t<8?'jab':'body',age:t<8?5:4+Math.floor((t-8)*.75),x:a.x+a.d*10})
 }
 if(!p.who)drawSarmiento(p);else if(!elenco9(p))drawLegacy(p)
 return true
}
function intel10(a,b){
 memoria25(a,b)
 const lectura=lectura33(a,b,abs(a.x-b.x))
 if(lectura)return lectura
 const speed=Math.round(valor21(a,24,14,8)),dx=abs(a.x-b.x)
 if(a.ret12||a.down||a.stun||a.bind||a.land||a.guardHit||a.launch){ai={next:tick+1};return ai}
 // El bastón protege arriba durante la separación. Una barrida rompe la defensa.
 if(jefe21(a)&&a.split&&a.split.clock<(tour.length===10?[60,45,33][difficulty]:65)&&!a.attack&&!a.y&&!a.split.wind){
  ai={next:tick+1}
  return {guard:'high'}
 }
 if(jefe21(a)&&a.split?.pinza){
  const m=a.split
  return m.wind>m.pinza.duracion&&m.wind<=m.pinza.duracion+8?{guard:'high'}:{}
 }
 if(a.attack){
  if(continuar25(a,b))return {}
  if(a.attack==='kick'&&a.landed&&a.path12==='PK'&&a.combo===2&&a.age===15&&Math.random()<valor21(a,.07,.38,.70))queueInput(a,'cross')
  if(a.landed&&a.combo&&a.combo<3&&!a.queue.length&&['jab','cross','body'].includes(a.attack)&&a.aiChain!==a.turn){
   a.aiChain=a.turn
   if(Math.random()<valor21(a,.14,.49,.78))queueInput(a,a.combo===2?(a.path12==='BC'?'sweep':'kick'):Math.random()<.68?'cross':'kick')
  }
  return {}
 }
 if(tick<(ai.next||0))return ai
 const u=Math.random(),v=Math.random(),odds=valor21(a,.17,.45,.73)
 const danger=missiles.some(p=>p.side!==a.side&&abs(p.x-a.x)<280)||extras.some(p=>p.side!==a.side&&p.kind==='roc'&&p.t>=10&&p.t<=30)
 ai={move:0,next:tick+speed+Math.floor(Math.random()*6)}
 const hit=(m,alt=false)=>{queueInput(a,m,alt);return ai}

 if(a.who===6&&!jefe21(a)&&a.call12&&!a.y){ai.next=tick+6;return ai}
 if(jefe21(a)&&!a.y){
  if(a.call12||a.split&&(a.split.clock<28||a.split.wind)){
   ai.move=dx<205?-a.d:0;ai.next=tick+6;return ai
  }
  if(!a.split&&!a.cd&&dx>405&&dx<880&&!b.down&&!b.bind&&
     a.friendCD>80&&!ocupado21(a)&&v<valor21(a,.09,.26,.43))return hit('power',true)
 }
 if(a.split&&(jefe21(a)||a.split.clock>=61)&&dx>275&&!a.cd&&a.split.clock>=28&&(!jefe21(a)||!ocupado21(a)))return hit('power')
 if(extras.some(e=>e.kind==='fruit'&&e.side!==a.side&&!e.used&&abs(e.target-a.x)<133&&e.t>=5&&e.t<23)&&v<odds&&!a.y){
  ai.move=-a.d;return hit('jump')
 }
 if(extras.some(e=>e.kind==='lluvia'&&e.side!==a.side&&e.t>9&&e.t<84&&abs(e.x-a.x)<102)&&u<odds&&!a.y){ai.guard='high';ai.move=0;ai.next=tick+17;return ai}
 if(danger&&a.who===8&&!a.cd&&u<.68)return hit('power',true)
 if(danger&&v<odds&&!a.y){
  if(v<odds*.46){ai.guard='high';ai.next=tick+21;return ai}
  ai.move=a.d;return hit('jump')
 }
 if(a.y){
  // Storni puede esperar el descenso sin desperdiciar un turno de decisión.
  if(a.who===3&&a.vy<4&&a.y>80&&dx<342){
   if(dx>254){ai.move=a.d;ai.next=tick+3;return ai}
   return hit('kick',dx>218||b.guard==='low')
  }
  if(dx<310&&a.vy<3&&a.y>66&&v<valor21(a,.18,.49,.74))return hit(u<.33?'jab':'kick',true)
  if(dx<257&&a.vy<0)return hit('kick')
  ai.move=a.d;return ai
 }
 if(b.bind>0&&dx<366&&v<valor21(a,.48,.86,.97)){if(dx<215)return hit('jab');ai.move=a.d;ai.next=tick+5;return ai}
 if(b.down>12){ai.move=dx>221?a.d:dx<184?-a.d:0;return ai}
 if(respuesta25(a,b,dx,Math.random()))return ai
 if(b.attack&&b.attack!=='power'&&b.age>=4&&b.age<=ventana18(b).last&&!b.landed){
  ai.next=tick+4;return ai
 }
 const iniciativa=iniciativa33(a,b,dx,u,v,hit)
 if(iniciativa)return iniciativa
 
 const plan=plan25(a,b,dx,u,v,hit)
 if(plan)return plan
 let choice=tactica11(a,b,dx,u);if(choice&&v<valor21(a,.3,.68,.89))return hit(choice)
 if(dx<185&&b.guard&&u<odds)return hit('grab')
 if(b.guard==='low'&&dx>=185&&dx<310&&u<odds){ai.move=a.d;ai.next=tick+7;return ai}
 if(dx<252&&b.guard==='high'&&u<odds)return hit(dx<212?'body':'sweep')
 if(dx<252&&b.guard==='low'&&v<.66){ai.move=-a.d;return ai}
 if(!a.cd&&a.who===12&&dx>357&&dx<688&&v<.54)return hit('power',dx>560&&b.guard==='low')
 if(!a.cd&&a.who===17&&dx>370&&v<.42)return hit('power',true)
 if(!a.cd&&a.who===11&&dx>456&&dx<756&&v<.46)return hit('power')
 if(a.who===8&&dx>335&&dx<777&&!a.cd&&v<.62)return hit('power')
 if(!a.cd&&!(jefe21(a)&&ocupado21(a))&&dx<(a.split?1120:a.who===14?554:a.who===12?685:a.who===4||a.who===6||a.who===7?465:960)&&u>valor21(a,.88,.76,.62))
  return hit('power',!!secondMoves[a.who]&&(a.who===8?danger:v<(a.who===6?valor21(a,.17,.33,.53):.45)))
 if(dx>277&&dx<440&&v<(a.who===3?valor21(a,.39,.23,.16):.16)){ai.move=a.d;return hit('jump')}
 if(dx<269&&v>valor21(a,.48,.26,.11))return hit(dx>226?u<.32?'sweep':'kick':u<.12?'body':u<.26?'sweep':u<.44?'cross':u<.58?'kick':'jab')
 ai.move=dx>205?a.d:dx<183&&v<.16?-a.d:0
 return ai
}
