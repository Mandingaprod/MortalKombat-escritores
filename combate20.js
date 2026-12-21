// Se puede anticipar el último botón de una serie. Solo se conserva si
// ambos golpes anteriores hacen blanco. No se extiende el aturdimiento.
function anticipar20(a,key){
 if(a.side&&cpuMatch()||a.y||a.launch||a.bind||a.stun||a.down||!a.attack)return false
 const cola=a.queue.map(e=>e.key)
 const serie=[a.attack,...cola,key].join('/')
 if(serie==='jab/kick/cross'||serie==='body/cross/sweep')return true
 if(cola.length||!a.combo||a.combo>2)return false
 if(a.landed)return a.combo===2&&(a.path12==='PK'&&key==='cross'||a.path12==='BC'&&key==='sweep')
 return a.combo===1&&(a.path12==='P'&&a.attack==='kick'&&key==='cross'||a.path12==='B'&&a.attack==='cross'&&key==='sweep')
}
function limpiarCola20(a){
 a.queue=a.queue.filter(o=>o.expires>=tick&&(!o.aerea18||a.y>0||a.launch||a.queue[0]?.key==='jump')&&(!o.enlace20||a.attack||o.arranque35&&a.queue[0]!==o&&a.queue[0].expires>=tick))
}
function contacto20(s){
 const {dir:d,t,x,y}=s,amparo=s.type==='guard',bajo=s.m==='sweep'
 const fuerza=s.firma?1.53:s.type==='heavy'?1.24:s.m==='kick'?1.09:s.m==='jab'?.75:.92
 const q=clamp(t/16),luz=(1-q)**2,color=amparo?'#88ddff':s.type==='heavy'?'#ff873e':'#ffcb6d'
 g.save();g.translate(x,y);g.scale(d,1)
 if(s.firma){
  const radio=18+93*(1-(1-q)**3)
  g.save();g.globalAlpha=luz*.83;g.strokeStyle='#ffdea0';g.lineWidth=4*luz
  g.beginPath();g.ellipse(0,0,radio*.64,radio,-.35,-2.1,1.6);g.stroke();g.restore()
 }
 glow(0,0,48*fuerza,39*fuerza,color,luz*.54)
 if(amparo){
  g.strokeStyle=s.precise?'#edffff':color
  for(let i=0;i<2;i++){
   g.beginPath();g.lineWidth=(i?2:4)*(1-q);g.globalAlpha=luz
   g.ellipse(28,0,31+i*7+t*1.6,48+i*7+t*1.2,0,pi*.64,pi*1.36);g.stroke()
  }
 }
 for(let i=0;i<(amparo?7:12);i++){
  const angle=(amparo?pi:s.m==='upper'?-1.01:s.m==='shin'?.44:s.m==='kick'?-.49:s.m==='body'?.18:0)+(rand(i+73)-.5)*(bajo?1.65:3.35)-(bajo?.81:.18)
  const largo=fuerza*(12+rand(i+47)*24)*(1-q)
  const distancia=(1-(1-q)**3)*fuerza*(37+90*rand(i+30))+6
  const u=cos(angle),v=sin(angle),py=Math.min(639-y,distancia*v+t*t*.143)
  line([u*distancia,py,u*(distancia+largo),Math.min(639-y,py+largo*v)],(i%3+1)*(1-q),i%3?color:'#fff4d3',luz)
 }
 if(!amparo&&t<5){
  const a=1-t/5
  glow(0,0,24*a,13*a,'#fffbdf',.95)
  line([-38*a,7*a,15*a,-3*a],3,'#fffbdd',a)
 }
 g.restore()
}
