// El ladrón toma una referencia de la posición inicial. El golpe nunca persigue al rival.
function summon10(a,b){
 let d=-a.d
 if(b.x-d*299<0||b.x-d*299>1280)d=-d
 extras.push({side:a.side,kind:'roc',x:b.x-239*d,aim:b.x,d,t:-1,life:68})
 tone(320,.2,.06,'triangle',93)
}
function thief10(e,hits){
 const {side,d,t}=e,a=actors[side],b=actors[1-side]
 e.x=e.aim-d*(246-48*S(t,4,25)+41*S(t,36,59))
 if(t===21)effect('air',5)
 if(t===29&&!b.down&&!b.invulnerable&&b.y<111&&abs(b.x-e.aim)<111){
  hits.push([a,b,'power',d,308,19,false,'roc'])
 }
}
function thiefDraw10(e){
 const {t,x,d}=e
 const n=phase8(t,[[10,0],[19,1],[27,2],[35,3],[45,4],[68,5]])
 const [sx,sy,w,h,foot]=atlas9.roc.cells[n]
 let alpha=win(t,0,9,52,68)
 glow(x,640,152,21,'#040311',alpha)
 g.save();g.translate(x,641);g.scale(.878*d,.878);g.globalAlpha=alpha
 g.drawImage(images.roc,sx,sy,w,h,-[176,175,177,243,156,152][n],-foot,w,h)
 g.restore()
 if(t<15||t>=51){
  let q=t<15?1-r(t,0,15):r(t,51,68)
  for(let i=1;i<34;i++){
   let tx=x+(rand(i+17)-.5)*(120+224*q),ty=634-rand(23+i)*417-35*q
   glow(tx,ty,26+32*q,48,'#171939',.85*sin(q*pi))
   oval(tx,ty,1.2+q*3,3.2,i%5?'#0e1221':'#edc88f',sin(q*pi))
  }
 }
}
function cashStep10(e,hits){
 let {d,t,side,n}=e,a=actors[side],b=actors[1-side]
 if(e.used)return
 e.x+=18*d;e.z=144+[0,36,-19][n]+21*sin(.24*t+n*1.9)+151*(1-S(t,0,11))
 let gap=(b.x-e.x)*d
 if(gap>=-47&&gap<94&&!b.down&&!b.invulnerable&&b.y<e.z-32){
  e.used=true;e.touch=t;e.life=t+22
  hits.push([a,b,'power',d,e.z,n===2?10:5,false,n===2?'cashEnd':'cash'])
 }
}
function burn10(e){
 let {x,z,n,d,t}=e,y=641-z
 if(!z)return
 if(e.used){let q=t-e.touch;burst(x,y,q,n===2?47:23,'#ff7e26',.56);glow(x,y,113,112,'#ff5911',1-r(q,0,14));return}
 let [sx,sy,w,h]=atlas9.cash.cells[n]
 g.save();g.translate(x,y)
 glow(-34*d,0,144,85,'#ff5e0c',.78)
 for(let i=0;i<19;i++){
  let s=(i/19+t*.065)%1,l=68+94*rand(i)
  let ax=-d*(30+s*l),ay=(rand(20+i)-.56)*49-s*s*47+7*sin(i*51+t*.41)
  line([ax,ay,ax-d*7,ay-1.4],1+2*rand(i),i%2?'#ffb03b':'#fff3ac',1-s)
 }
 g.rotate(.31*sin(t*.31+1.4*n)*d)
 let width=n===2?121:103, height=width*h/w*(.83+.17*cos(t*.32))
 g.drawImage(images.cash,sx,sy,w,h,-width/2,-height/2,width,height)
 g.scale(d,1);g.globalCompositeOperation='lighter'
 for(let i=0;i<15;i++){
  let x0=-width*.49+rand(i+4)*width*.43,y0=(rand(i+11)-.5)*height
  let l=43+30*sin(t*.51+i)+32*rand(i),k=sin(t*.6+2*i)*10
  g.fillStyle=grad(g.createLinearGradient(x0,y0,x0-l,y0-12),['#ffca60ee','#fa4707aa','#ec230000'])
  g.beginPath();g.moveTo(x0,y0+4);g.quadraticCurveTo(x0-28,y0+k+10,x0-l,y0-20+k)
  g.quadraticCurveTo(x0-28,y0+k-10,x0,y0-5);g.fill()
 }
 g.restore()
}
