// El reloj es el del combate. Durante la pausa de impacto también se congela la pose.
function recibir19(a,m,dir){
 a.hit19=a.down||a.stun?{m,dir,duracion:a.stun,suelo:null}:null
}
function suelo19(a){
 const h=a.hit19
 if(!a.down||!h||h.suelo!==null||a.y||a.vy)return
 h.suelo=48-a.down
 const peso=h.suelo>=21?1.25:h.m==='sweep'?.92:1
 effect('drop',a.who,peso);textura26(luces23[place]?.[4],.39*peso)
 shake=Math.max(shake,5*peso)
 pulso23(Math.max(170,Math.min(1110,a.x+57*h.dir)),peso)
 sparks.push({type:'suelo19',x:Math.max(170,Math.min(1110,a.x+57*h.dir)),t:0,peso,limon35:h.limon35,dir:h.dir})
}
function polvo19(x,t,peso){
 const q=t/19,dist=1-(1-q)**3
 for(const d of [-1,1]){
  const u=x+d*(34+84*dist)
  glow(u,640-9*dist,42+77*q,5+15*q,'#dbc1a2',.33*(1-q))
  for(let i=0;i<11;i++){
   let v=rand(83+i),s=rand(24+i),px=x+d*(16+98*v+dist*(52+s*95)*peso)
   let py=639-Math.max(0,t*(1.5+3*s)*peso-.235*t*t)
   oval(px,py,1+v*2,1+v,'#eed3a8',(1-q)**2*.85)
  }
 }
}
// El anclaje sigue el apoyo del personaje. Ningún cambio de pose altera la colisión.
function reaccion19(a){
 const h=a.hit19,j=a.who,H=tall9[j]
 if(!h||(!a.down&&!a.stun)||a.bind||a.split||a.sway9!==undefined||a.heat||a.attack)return false
 const fig=(key,i,alto,pin=0,dx=0,dy=0)=>render9(a,key+j,i,alto*H,pin,dx,dy)
 function plancha(key,i,dx=0,dy=0){
  const [sx,sy,w,alto,left,top]=atlas8[key].cells[i]
  const k=key==='impacto'?.819:.83
  const eje=key==='impacto'?[278,257,235,278,256,236][i]:256
  const cx=a.x+a.d*(dx+(left+w/2-eje)*k),ancho=w*k
  const x=Math.max(ancho/2,Math.min(1280-ancho/2,cx))
  glow(x,643,186-a.y*.3,19,'#03040a',.86-a.y*.0028)
  if(!a.y)glow(x,642,145,12,'#01030a',.94)
  g.save();g.translate(x,641-a.y+dy);g.scale(k*a.d,k)
  g.drawImage(images['s8_'+key],sx,sy,w,alto,-w/2,top,w,alto);g.restore()
  if(p1===p2)textAt(a.side?(mode===1?'J2':mode===3?'PRÁCTICA':'CPU'):'J1',a.x,Math.max(142,210-a.y),18,a.side?blue:gold)
  return true
 }
 if(!a.down){
  let t=h.duracion-a.stun,body=a.hurt==='body',fuerte=h.m==='kick'||h.m==='cross'||h.m==='power'
  const peak=body?6:fuerte?5:3,fin=h.duracion-1
  const q=t<peak?1-(1-clamp(t/peak))**2:1-clamp((t-peak)/Math.max(1,fin-peak))**2
  const dx=(body?8:fuerte?-18:-9)*q
  if(a.stun<=2)return j?fig('A',4,.985,2):plancha('impacto',0)
  if(!j)return plancha('impacto',(body?3:0)+(t<1||a.stun<5?0:t<peak||a.stun<9?1:2),dx)
  if(t===0||a.stun<=6)return fig('caida',body?1:0,body?.94:.98,0,dx*.6)
  if(body)return fig('B',7,.935-.055*q,0,dx)
  if(fuerte&&t>=peak&&a.stun>10)return fig('B',8,.918,0,dx)
  return fig('B',6,.975,2,dx)
 }
 const n=48-a.down,barrido=h.m==='sweep',piso=h.suelo
 if(piso===null){
  const t=n+(barrido?2:0)
  if(!j)return plancha('caida',phase8(t,[[2,0],[5,1],[8,2],[11,3],[16,4],[99,5]]),barrido?8:0)
  if(t<2)return fig('B',6,.97,2,-7)
  if(t<5)return fig('B',8,.88)
  if(t<8)return fig('caida',3,.69)
  if(t<11)return fig('B',9,.58)
  if(t<15)return fig('B',10,.42)
 }else{
  // La recuperación se acorta en caídas desde el aire para respetar los 48 pasos.
  let edad=n-piso,inicio=Math.max(26,piso+4)
  if(n>=inicio&&inicio<48){
   const t=(n-inicio)*22/(48-inicio)
   if(!j)return plancha('levantar',phase8(t,[[4,0],[8,1],[11,2],[15,3],[19,4],[22,5]]))
   if(t<4)return fig('B',10,.42)
   if(t<9)return fig('caida',5,.706,0,6)
   if(t<13)return fig('B',11,.746,0,6)
   if(t<18)return fig('B',0,.86,0,3)
   return fig('A',4,.98,2)
  }
 }
 const edad=piso===null?0:n-piso
 const rebote=(piso>20?10:barrido?4:7)
 const dy=edad<7?-rebote*4*edad*(7-edad)/49:edad<11?-rebote*.23*(edad-7)*(11-edad)/4:0
 if(!j)return plancha('caida',5,0,dy)
 const c=atlas9['caida'+j].cells[4]
 return fig('caida',4,1.13*c[8]/c[2],0,0,dy)
}
