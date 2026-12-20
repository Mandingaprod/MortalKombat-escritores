// Transiciones de combate. Los tiempos están expresados en pasos de 1/60 s.
function retroceso12(a){
 if(a.ret12||a.lock12||a.attack||a.down||a.stun||a.bind||a.guardHit||a.y||a.land||a.launch||clinch||intro||ending)return false
 a.ret12=1;a.lock12=55;a.queue=[];a.history9=[];a.guard='';a.move=0;a.low=0;a.run11=0
 a.match9='';a.vx=0;effect('air',a.who,.55)
 return true
}
function step12(a){
 let t=a.ret12
 a.x=Math.max(126,Math.min(1154,a.x-a.d*(t<=15?11.3*sin(pi*t/16):0)))
 a.ret12=t<22?t+1:0
}
function evading12(a){return a.ret12>=4&&a.ret12<=12}
function specialAir12(a,m){
 a.contacto30=null
 a.vuelo18=m==='kick'&&a.y>0
 a.dive12=(a.y>43&&m==='kick'&&a.alt)
 a.drop12=(a.y>43&&m==='jab'&&a.alt)
 if(a.dive12||a.drop12){
  a.vy=Math.min(a.vy,-1.8);a.air=a.d*(a.dive12?9.4:5.8)
  a.history9=[]
 }
}
function age12(a){
 if(enVuelo18(a))return 1
 if(a.drop12&&a.age<6)return 2
 return 1
}
function active12(a){return a.dive12&&a.attack==='kick'||a.drop12&&a.attack==='jab'}
function pose12(a){
 // Las poses intermedias de guardia y de aterrizaje se eligen por apoyo, sin estirar el dibujo.
 if(!a.stun&&!a.y&&!a.down&&!a.split&&!a.bind&&!clinch&&!a.ret12&&!a.attack&&!a.launch&&!a.land&&!a.move&&!a.guard&&!a.low&&!a.release9&&a.brake12){
  let p={...a,move:0,walk:0,guard:'',attack:'jab',age:a.brake12>2?2:18}
  if(a.who===0)drawSarmiento(p);else render9(a,'A'+a.who,a.brake12>2?4:0,tall9[a.who]*(a.brake12>2?.984:1),2)
  return true
 }
 if(a.stun||a.down||a.bind||clinch||a.split)return false
 if(a.ret12){
  let t=a.ret12,step={...a,attack:'',move:0,guard:t<5||t>=17?'high':'low',low:t<5||t>=17?0:t<8||t>=14?2:4,cover8:5}
  if(!step.who)drawSarmiento(step);else if(!elenco9(step))drawLegacy(step)
  return true
 }
 if(enVuelo18(a)&&a.y>0)return dibujarVuelo18(a)
 if(a.drop12&&active12(a)&&a.y>0){
  // Se conserva la pose entera y se inclina desde la cadera al entrar en picada.
  let v=win(a.age,1,6,10,17)
  glow(a.x,643,196-a.y*.3,22,'#03040a',.86-a.y*.0028)
  a={...a,sinSombra12:true}
  let px=a.x,py=641-a.y-192
  g.save();g.translate(px,py);g.rotate(a.d*v*.34);g.translate(-px,-py)
  if(!a.who)drawSarmiento(a);else if(!elenco9(a))drawLegacy(a)
  g.restore();return true
 }
 return false
}
function combo12(a,b,m){
 let path=b.stun&&a.combo>0?(a.path12||''):''
 path+=({body:'B',jab:'P',kick:'K',cross:'C',sweep:'S',shin:'L',upper:'H'})[m]||'-'
 a.path12=path.slice(-3)
 if(a.path12==='PKC'){note10(a,'REMATE CRUZADO   +2');return 2}
 if(a.path12==='BCS'){note10(a,'CAMBIO DE NIVEL   +3');return 3}
 return 0
}
function esquivaCPU12(a,b,dx,u){
 if(a.lock12||a.y||a.attack||a.guardHit||b.y||!b.attack||b.landed||b.age<3||b.age>=attacks[b.attack].first||dx>278||dx<157)return false
 if(b.attack==='power'||a.d>0&&a.x<253||a.d<0&&a.x>1027)return false
 return u<valor21(a,.05,.17,.28)&&retroceso12(a)
}
function avisoJefe12(){
 const boss=actors[1]
 if(!cpuMatch()||boss.who!==6||ending||finish9)return
 if(jefe21(boss))return aviso21(boss)
 if(!boss.call12)return
 let name=boss.next12===7?'SILVINA':'BIOY'
 rect(455,131,370,37,'#0d0f18',.91)
 textAt('BORGES CONVOCA A '+name,640,156,17,gold,'center',false,1.5)
 rect(455,168,370*(1-boss.call12/boss.wait12),3,gold)
}
