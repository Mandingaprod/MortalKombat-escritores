const W=1280,H=720,pi=Math.PI,{sin,cos,abs,exp}=Math;
let images={},N=108,T,accent,f,id,hit
let clamp=x=>Math.max(0,Math.min(1,x)),r=(x,a,b)=>clamp((x-a)/(b-a)),ease=t=>t*t*(3-2*t),S=(x,a,b)=>ease(r(x,a,b)),win=(x,a,b,c,d)=>S(x,a,b)*(1-S(x,c,d)),rand=x=>{let m=sin(354.543*x+12)*7879.83;return m-Math.floor(m)}
function grad(ctx,stops){stops.forEach((v,i)=>ctx.addColorStop(i/(stops.length-1),v));return ctx}
function glow(x,y,w,h,color,a=1){
if(w<=0||h<=0||a<=0)return;g.save();g.translate(x,y);g.scale(w,h);g.globalAlpha*=clamp(a);g.fillStyle=grad(g.createRadialGradient(0,0,0,0,0,1),[color,color+'68',color+'00']);g.fillRect(-1,-1,2,2);g.restore()}
function line(pts,w,col,a=1){if(a<=0||w<=0)return;g.save();g.globalAlpha*=clamp(a);g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.strokeStyle=col;g.beginPath();for(let i=0;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);g.stroke();g.restore()}
function burst(x,y,t,n=65,col=accent,pow=1){
if(t<0||t>32)return;glow(x,y,162,155,col,exp(-t*.27))
for(let i=1;i<=n;i++){
let v=rand(i)*19+5,b=rand(i+332)*pi*2,m=v*pow*12*(1-exp(-t/12)),tx=x+cos(b)*m,ty=y+sin(b)*m+.28*t*t
line([tx,ty,tx+cos(b)*v*.8,ty+sin(b)*v*.8+.4*t],1+rand(243+i)*3,i%3?col:'#fffddd',1-r(t,4,8+24*rand(i+20)))}
}
function choose(...pairs){for(let i=0;i<pairs.length;i+=2)if(f<pairs[i])return pairs[i+1]}
function person(key,p,x,dir=1,k=1,a=1,ground=641,sil=false){
if(a<=0||k<=0)return;let im=images[key==='film'&&p>=6?'filmb':key==='01'&&p>=6?'01b':key],yy=key==='14'?[483,480,480,494,495,495][p]:key==='01'?[499,499,499,503,503,504,499,500,500,502,503,503][p]:501
g.save();g.globalAlpha=clamp(a);g.translate(x,ground);g.scale(k*dir,k)
if(!sil){glow(0,0,244,24,'#020309',.89);glow(-132,-1,65,9,'#030308',.88);glow(121,-1,76,11,'#020306',.94)}
if(key==="10"&&p===0){g.beginPath();g.rect(-256,-510,512,510);g.clip()}let crop=key==='15'&&p===5?7:0
if(key==='montonero'&&p>=3){
 let [u,v]=[[0,421],[421,1080],[1080,1536]][p-3]
 g.drawImage(im,u,512,v-u,511,u-256-512*(p-3),-yy,v-u,511)
}else if((key==='caida17'||key==='caida19')&&p>=3){
 let [u,v]=[[0,492],[492,1042],[1042,1536]][p-3]
 g.drawImage(im,u,512,v-u,511,u-256-512*(p-3),-yy,v-u,511)
}else g.drawImage(im,512*(p%3)+crop,512*Math.floor(p%6/3),510-crop,511,crop-256,-yy,510-crop,511)
g.restore()
}
const tau=2*pi
function rect(x,y,w,h,color,a=1){if(a<=0)return;g.save();g.globalAlpha*=clamp(a);g.fillStyle=color;g.fillRect(x,y,w,h);g.restore()}
function label(t,x,y,size,col,face='Liberation Sans',a=1){g.save();g.globalAlpha*=clamp(a);g.font='bold '+size+'px "'+face+'"';g.textAlign='center';g.fillStyle=col;g.fillText(t,x,y);g.restore()}
function oval(x,y,w,h,col,a=1,lw=0){if(a<=0||w<=0||h<=0)return;g.save();g.globalAlpha*=clamp(a);g.fillStyle=g.strokeStyle=col;g.beginPath();g.ellipse(x,y,w,h,0,0,tau);if(lw){g.lineWidth=lw;g.stroke()}else g.fill();g.restore()}
function clip(x,y,w,h,fun){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();fun();g.restore()}
function sand(x,y,t,n=120){if(t<0||t>38)return;for(let i=0;i<n;i++){let k=rand(i+182),u=rand(i+233)*tau,d=(1-exp(-.089*t))*(42+178*k)
rect(x+d*cos(u),y+d*sin(u)+.22*t*t,k*4+1,2+4*k,i%2?'#ffd689':'#fdf0ba',(1-r(t,0,26+11*k)))}}
function decor(place){
let stage=createCanvas(W,H),s=stage.getContext('2d'),code=place[1],im=images[code[0]]
if(!im)return null
if(code[1]==='2')s.drawImage(im,0,0,W,H)
else s.drawImage(im,1,im.height*.5*Number(code[1])+2,im.width-2,im.height/2-4,0,0,W,H)
revelar59(s,places.indexOf(place))
s.fillStyle=grad(s.createRadialGradient(640,320,70,640,320,783),['#0812250d','#060e1c3a','#030414b6']);s.fillRect(0,0,W,H);return stage}
function obj(key,i,x,y,k=1,ang=0,a=1){
if(a<=0||k<=.001)return;g.save();g.globalAlpha=clamp(a);g.translate(x,y);g.rotate(ang);g.drawImage(images[key],i%3*512+2,Math.floor(i/3)*512+2,508,508,-254*k,-254*k,508*k,508*k);g.restore()}
function piedra(){
let a=S(f,13,60),b=S(f,68,103),x=263+291*a-218*b
let p=choose(17,0,43,1,72,2,105,3,143,4,190,5)
if(f<76)person(loserSheet(),1,865,-1,1)
else if(f<89)person(loserSheet(),5,864,-1,.96)
else person(loserSheet(),4,873,-1,.91,1,654)
// La plancha de Pizarnik tiene dos filas con diferentes líneas de apoyo.
person(id,p,x,1,1,1,641)
let k=win(f,61,74,133,145),u=win(f,97,113,127,138)
let X=x+(p===2?231:p===3?148:43),Y=p===2?259:p===3?205:207
if(k){
let z=S(f,94,112)*(1-S(f,130,145))
let xx=X+(697-X)*z,yy=Y+(319-Y)*z
glow(xx,yy,139+130*z,133+101*z,accent,k*.58)
const rx=(15+108*z)*k,ry=(12+54*z)*k
oval(xx,yy,rx,ry,'#0e0c13')
if(u){
 g.save();g.beginPath()
 g.ellipse(xx,yy,rx,ry*u,0,0,tau);g.clip()
 obj('p',4,xx,yy,.53)
 g.restore()
 oval(xx,yy,rx,ry*u,'#ecbe72',u*.68,1.6)
}
}
burst(783,259,f-63,31,accent,.48);sand(907,629,f-89,52)}
