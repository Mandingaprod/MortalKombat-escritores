// Entrada y salida del especial con las articulaciones y los apoyos del plantel.
// El desplazamiento visual nunca altera el alcance ni el reloj del motor.
function impulso29(a){
 const t=a.age,j=a.who
 // Respetar tiros, desapariciones y movimientos con utilería sincronizada.
 if([0,2,8,9,18].includes(j)||j===1&&!a.alt||a.previo22||a.previo25)return false
 if(t<6||t>=48){
  const carga=t<6?S(t,0,6):1-S(t,47,54),p=marcha26(a,0)
  const peso=t<6?-1:1
  p.dx+=peso*5*carga;p.dy+=5.4*carga;p.ang+=peso*.057*carga
  return figura26(a,p)
 }
 const impulso=win(t,6,16,20,34),retorno=win(t,20,32,33,47)
 const ang=(.023*impulso-.012*retorno)*a.d
 g.save();g.translate(a.x,641);g.rotate(ang);g.translate(-a.x,-641)
 drawActor({...a,pose29:true})
 g.restore();return true
}
// El contacto deja restos del material de la técnica. Cada trayectoria se
// reconstruye por tiempo para que una pausa congele también las partículas.
function fragmentos29(s){
 const j=s.autor
 if(reduce28||![1,3,5,6,8,11,13,18].includes(j))return
 const t=s.t/18,c=tintas26[j]
 g.save();g.translate(s.x,s.y);g.scale(s.dir,1);g.globalAlpha=1-S(t,.52,1)
 for(let i=0;i<9;i++){
  const b=rand(i*2+j+71),u=rand(i*3+j+118)
  const x=(17+190*t)*(u*1.6-.35),y=-(12+238*t)*b+163*t*t
  g.save();g.translate(x,y);g.rotate((i%2?1:-1)*(b+t*5))
  if(j===13||j===3){
   oval(0,0,3+5*b,2+9*b,c,.93);oval(-1,-3,1.4,3,cream)
  }else if(j===5||j===11||j===8){
   forma28([-8,-12,9,-6,6,8,-3,12],c,cream,1)
   line([-7,-6,4,4],2,j===11?'#184493':'#85461c')
  }else if(j===1){
   textAt('SOLEDADES'[i],0,0,21+10*u,c,'center',true)
  }else{
   rect(-10,-6,20,12,j===18?'#ffba62':cream)
   for(let q=-3;q<5;q+=3)line([-7,q,6-b*8,q],1,'#462b21')
   if(j===18)glow(8,4,23,15,'#ff4c1b',.86)
  }
  g.restore()
 }
 g.restore()
}
// Tiempos del núcleo tónico en las pistas españolas a 24 kHz. Se atenúa
// parte de la reverberación ya impresa, sin transponer la voz ni el seseo.
const tonica29=[.865,.74,.749,.77,.57,.598,.617,1.208,1.25,.645,.64,.629,.619,.741,.73,.629,.884,.723,.583,.837]
function claridad29(x,i){
 const y=new Float32Array(x.length)
 let low=0,voz=0
 for(let n=0;n<x.length;n++){
  let s=x[n]
  for(const [retardo,g] of ecos29)if(n>=retardo)s-=x[n-retardo]*g*(i===23?.57:1)
  low+=.14*(s-low);voz+=.69*(s-voz)
  const t=n/hz,acento=i<20?.115*Math.exp(-(((t-tonica29[i])/.093)**2)):0
  const nivel=i<20?.82+.18*S(t,.38,.52)+acento:1
  const v=nivel*(s+.35*(voz-low)-.08*low)
  y[n]=v/(1+.18*Math.abs(v))
 }
 return y
}
const ecos29=[[1010,.055],[1480,.064],[2820,.108],[5380,.06],[8100,.025]]
