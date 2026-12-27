function draw(){
buttons=[]
if(red40){dibujar40();return}
if(screenName==='fantastica'||screenName==='lista55')return menu55()
if(screenName==='babel')return dibujarBabel56()
if(screenName==='proyeccion')return proyectar56()
if(screenName==='desafios')return lista54()
if(screenName==='cifras')return cifras54()
if(pagina53()){pantalla53();return}
if(leyendo29())pagina29();else if(screenName==='records')palmares27();else if(screenName==='archivo')menuArcade20();else if(screenName==='galeria')galleryDraw11();else if(screenName==='tecnicas')techDraw9()
else if(screenName==='indice')indexDraw9()
else if(screenName==='avance')avance43()
else if(screenName==='estudio')labDraw()
else if(screenName==='inicio')title()
else if(screenName==='seleccion')selection()
else if(screenName==='controles')help()
else fight()
transicion28()}
let prevTime=0,previousMenu=''
function step(time){
if(listen9&&(pads9.some(Boolean)||screenTicks%10===0))poll9()
if(esperar20()){prevTime=time;elapsed=0;requestAnimationFrame(step);return}
let delta=Math.min(.1,Math.max(0,(time-prevTime)/1000));prevTime=time;elapsed+=delta
while(elapsed>=1/60){screenTicks++;clockMusic();pasarFicha56();
if(screenName==='resultado'&&screenTicks===140&&winIndex>=0&&mode!==3&&!leyendo29()&&!hablando30)decir30(actors[winIndex].who,historias29[actors[winIndex].who][4])
if(screenName==='galeria'){if(!gallery11.paused)sonidoEscena11(gallery11.n,++gallery11.t)}else if(screenName==='estudio')labTick();else if(red40)paso40();else simulate();elapsed-=1/60}
if(esperar20()){elapsed=0;requestAnimationFrame(step);return}
let key=[sound,activarVoces30,pistas38.size,frases29,epilogo29,screenName,book9.actor,book9.d,book9.visor,index9.page,index9.reverse,index9.device,pads9.filter(Boolean).length,pick,mode,cursor,p1,p2,place,series,difficulty,invalid].join('-')
if(screenName==='proyeccion'||red40||editor39||screenName==='tecnicas'&&book9.visor||leyendo29()&&screenTicks<60||screenName==='resultado'&&screenTicks<127||screenName==='galeria'||screenName==='estudio'||screenName==='inicio'||pasar28||key!==previousMenu||screenName==='duelo'||screenName==='remate')draw()
previousMenu=key
requestAnimationFrame(step)}
async function init(){
iniciarArchivo48()
etiqueta45()
el('rock45').onclick=()=>{unlock();cambiar45();c.focus()}
cargarVoces30()
sistema30()?.addEventListener?.('voiceschanged',cargarVoces30)
const botonVoz=document.getElementById('voces')
if(botonVoz)botonVoz.onclick=()=>{unlock();cambiarVoces30();c.focus()}
partida20=leer20()
web20=!assets.K.startsWith('data:')
const lista=web20?portada20:[...Object.keys(assets).filter(k=>k!=="matte"),...[20,21,22].flatMap(recursosActor20)]
const tipografia=document.fonts?Promise.all([document.fonts.load('700 24px Cartel'),document.fonts.load('700 32px Edicion')]).catch(()=>{}):null
await Promise.all([tipografia,cargarLote20(lista,q=>el('load').textContent='Preparando la biblioteca… '+Math.floor(q*100)+' %',4)])
home=decor(places[19]);ready=true;enlace40();enlace47();el('load').hidden=true;draw();requestAnimationFrame(step)
if(web20){
 // Retratos a baja concurrencia para que entrar en práctica tenga prioridad.
 cargarLote20(['voz20',...roster.map(r=>'ficha'+r[4])],()=>{},2).catch(()=>{})
}
// En QtWebEngine 5 sin udev, registrar el evento puede cerrar el navegador integrado.
if (typeof navigator==="undefined" || !/QtWebEngine\/5\./i.test(navigator.userAgent||"")) {
listen9=typeof navigator!=='undefined'&&typeof navigator.getGamepads==='function'
window.addEventListener("gamepadconnected" ,()=>{listen9=true;poll9()})
window.addEventListener("gamepaddisconnected",()=>{if(listen9)poll9()})
}
window.addEventListener('keydown',e=>{
if(e.ctrlKey||e.metaKey||e.altKey||!ready)return
if(editar53>=0){e.preventDefault();nombreTecla53(e);return}
if(e.code==='F4'){e.preventDefault();if(!e.repeat&&!editor39)cambiarArchivo48();return}
if(e.target?.closest?.('#fuentes48')&&['Space','Enter','NumpadEnter'].includes(e.code))return
if(e.code==='F3'){e.preventDefault();if(!e.repeat){unlock();cambiar45()}return}
if(red40){if(e.code==='Tab'||/^F(?!2$)\d+$/.test(e.code))return;e.preventDefault();if(!e.repeat){unlock();boton40('kbd'+e.code,e.code,-1)}return}
if(editor39){e.preventDefault();if(!e.repeat)manejar39(e.code);return}
const juega=screenName==='duelo'&&!enMapa27()
const asignada=juega&&((mode===1?mapa39.slice(1,3):[mapa39[0]]).some(m=>m.includes(e.code))||mode===3&&e.code==='Backspace'&&mapa39[0].includes('Space'))
if(!asignada&&!keys.flat().includes(e.code)&&!['F2','PageUp','PageDown','KeyZ','KeyB','KeyX','KeyI','KeyV','Period','Comma','KeyQ','KeyE','KeyY','KeyO','KeyP','Digit7','Numpad7','Digit6','Numpad6','Digit5','Numpad5','Digit3','Digit4','Numpad3','Numpad4','Digit1','Digit2','Numpad1','Numpad2','Escape','KeyM','KeyC','KeyT','KeyN','Space','Enter','NumpadEnter'].includes(e.code))return
e.preventDefault();if(e.repeat)return;unlock();press9('kbd'+e.code,physical9(e.code))})
window.addEventListener('keyup',e=>releaseKey9('kbd'+e.code))
window.addEventListener('focus',()=>focus9=true)
document.addEventListener('visibilitychange',()=>{if(document.hidden)silencio52()})
window.addEventListener('pagehide',()=>{silencio52();if(red40)salir40()})
window.addEventListener('paste',e=>{if(red40?.fase==='codigo'){e.preventDefault();pegar40(e.clipboardData.getData('text'))}})
window.addEventListener('blur',()=>{silencio52();frenar45();callar30();focus9=false;if(red40){liberar40();return}sources9.clear();held.clear();if(screenName==='duelo'&&!enMapa27())goTo('pausa')})
c.onclick=e=>{unlock();let r=c.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height
if(!carga20&&screenName==='estudio'&&x>=60&&x<=1220&&y>=626&&y<=654){lab.playing=false;lab.frame=Math.round(clamp((x-64)/1152)*(series8[lab.k].frames.length-1));return}for(let [a,b,w,h,fn] of buttons)if(x>=a&&x<a+w&&y>=b&&y<b+h){fn();break}c.focus()}
c.onmousemove=e=>{let r=c.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;c.style.cursor=buttons.some(([a,b,w,h])=>x>=a&&x<a+w&&y>=b&&y<b+h)?'pointer':'default'}
el('music').onclick=()=>{unlock();toggleMusic();c.focus()};el('help').onclick=()=>{if(red40||carga20||pagina53())return;unlock();if(screenName==='tecnicas'){list9();return}if(screenName==='indice'){indexToggle9();return}if(screenName==='estudio')labKey('Escape');openHelp();c.focus()};el('sound').onclick=()=>{unlock();toggleSound();c.focus()};el('sound').textContent='Silenciar [M]'
el('full').onclick=()=>{if(document.fullscreenElement)document.exitFullscreen();else c.requestFullscreen?.();c.focus()}}
init().catch(err=>{console.error(err.name,err.message,err.stack);el('load').textContent='No se pudo cargar el juego. Recargá la página para reintentar.'})
