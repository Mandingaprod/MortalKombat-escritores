function draw(){
buttons=[]
if(screenName==='galeria')galleryDraw11();else if(screenName==='tecnicas')techDraw9()
else if(screenName==='indice')indexDraw9()
else if(screenName==='estudio')labDraw()
else if(screenName==='inicio')title()
else if(screenName==='seleccion')selection()
else if(screenName==='controles')help()
else fight()}
let prevTime=0,previousMenu=''
function step(time){
if(listen9)poll9()
let delta=Math.min(.1,Math.max(0,(time-prevTime)/1000));prevTime=time;elapsed+=delta
while(elapsed>=1/60){screenTicks++;clockMusic();if(screenName==='galeria'){if(!gallery11.paused)sonidoEscena11(gallery11.n,++gallery11.t)}else if(screenName==='estudio')labTick();else simulate();elapsed-=1/60}
let key=[screenName,book9.actor,book9.d,index9.page,index9.reverse,index9.device,pads9.filter(Boolean).length,pick,mode,cursor,p1,p2,place,series,difficulty,invalid].join('-')
if(screenName==='galeria'||screenName==='estudio'||screenName==='inicio'||key!==previousMenu||screenName==='duelo'||screenName==='remate')draw()
previousMenu=key
requestAnimationFrame(step)}
async function init(){
if(document.fonts)await Promise.all([document.fonts.load('700 24px Cartel'),document.fonts.load('700 32px Edicion')])
let matte=assets.matte||[];delete assets.matte;let files=Object.entries(assets),done=0
async function readArt(){
while(files.length){
let [k,url]=files.shift(),im=images[k]=new Image()
if('naturalWidth' in im&&'addEventListener' in im){
if(!url.startsWith('data:'))im.crossOrigin='anonymous'
await new Promise((ok,fail)=>{im.onload=()=>{im.onload=im.onerror=null;ok()};im.onerror=()=>fail(Error('No se pudo leer '+k));im.src=url})
}else{im.src=url;await im.decode()}
if(++done%8===0)el('load').textContent='Preparando la biblioteca… '+Math.floor(done*100/(done+files.length))+' %'
}}
await Promise.all(Array.from({length:4},readArt))
let buf=createCanvas(1536,1024),ctx=buf.getContext('2d');ctx.drawImage(images.p,0,0)
let data=ctx.getImageData(0,0,1536,1024),b=data.data
for(let j=0;j<b.length;j+=4)b[j+3]*=clamp((244-Math.min(b[j],b[j+1],b[j+2]))/38)
ctx.putImageData(data,0,0);images.p=buf
for(let j=5;j<20;j++)images["andar"+j]=images["paso"+j]
for(let id of ["caida5","caida8","golpe9","golpe16","paso13","paso12","enciclopedia",...matte]){let cv=createCanvas(1536,1024),m=cv.getContext("2d");m.drawImage(images[id],0,0);let frame=m.getImageData(0,0,1536,1024),px=frame.data;for(let k=3;k<px.length;k+=4){let l=Math.min(px[k-3],px[k-2],px[k-1]);px[k]=id==="enciclopedia"?255*clamp((px[k]-202)/50):matte.includes(id)?px[k]*clamp((201-l)/54):255*clamp((px[k]-218)/35)*clamp((255-l)/22)}m.putImageData(frame,0,0);images[id]=cv}
cleanSheets8();clean9();home=decor(places[19]);ready=true;el('load').hidden=true;draw();requestAnimationFrame(step)
// En QtWebEngine 5 sin udev, registrar el evento puede cerrar el navegador integrado.
if (typeof navigator==="undefined" || !/QtWebEngine\/5\./i.test(navigator.userAgent||"")) {
window.addEventListener("gamepadconnected",()=>{listen9=true})
window.addEventListener("gamepaddisconnected",()=>{if(listen9)poll9()})
}
window.addEventListener('keydown',e=>{
if(e.ctrlKey||e.metaKey||e.altKey||!ready)return
if(!keys.flat().includes(e.code)&&!['PageUp','PageDown','KeyZ','KeyB','KeyX','KeyI','KeyV','Period','Comma','KeyQ','KeyE','KeyY','KeyO','KeyP','Digit5','Numpad5','Digit3','Digit4','Numpad3','Numpad4','Digit1','Digit2','Numpad1','Numpad2','Escape','KeyM','KeyC','KeyT','KeyN','Space','Enter','NumpadEnter'].includes(e.code))return
e.preventDefault();if(e.repeat)return;unlock();press9('kbd'+e.code,physical9(e.code))})
window.addEventListener('keyup',e=>releaseKey9('kbd'+e.code))
window.addEventListener('focus',()=>focus9=true)
window.addEventListener('blur',()=>{focus9=false;sources9.clear();held.clear();if(screenName==='duelo')goTo('pausa')})
c.onclick=e=>{unlock();let r=c.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height
if(screenName==='estudio'&&x>=60&&x<=1220&&y>=626&&y<=654){lab.playing=false;lab.frame=Math.round(clamp((x-64)/1152)*(series8[lab.k].frames.length-1));return}for(let [a,b,w,h,fn] of buttons)if(x>=a&&x<a+w&&y>=b&&y<b+h){fn();break}c.focus()}
c.onmousemove=e=>{let r=c.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;c.style.cursor=buttons.some(([a,b,w,h])=>x>=a&&x<a+w&&y>=b&&y<b+h)?'pointer':'default'}
el('music').onclick=()=>{unlock();toggleMusic();c.focus()};el('help').onclick=()=>{unlock();if(screenName==='tecnicas'){list9();return}if(screenName==='indice'){indexToggle9();return}if(screenName==='estudio')labKey('Escape');openHelp();c.focus()};el('sound').onclick=()=>{unlock();toggleSound();c.focus()};el('sound').textContent='Silenciar [M]'
el('full').onclick=()=>{if(document.fullscreenElement)document.exitFullscreen();else c.requestFullscreen?.();c.focus()}}
init().catch(err=>{console.error(err.name,err.message,err.stack);el('load').textContent='No se pudo cargar el juego. Recargá la página para reintentar.'})
