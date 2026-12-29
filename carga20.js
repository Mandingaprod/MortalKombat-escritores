// El HTML portátil conserva todos los recursos. La web carga cada conjunto antes de usarlo.
const portada20=['K','ficha1','ficha14']
const laminas20=[
 '01 01b S0 facundo Maestras','14 poeta','mov20 sueter D','mov10 movola jaula','mov11',
 'mov04 roc','mov05 mov07 mov06 enciclopedia montonero aleph finlibrary','mov07','mov08 devuelve mirada','mov15',
 'mov06','mov09 Azulejo','mov17 tunnel','mov19','fin03 jinete0 jinete1 jinete2',
 'fina16','fin18 pozo','arte17 cruz','arte18 cash piglia31','arte19 galgos'
]
function recursosActor20(i){
 if(i>=20)return ['ficha'+roster[i][4],...tipos51.map(tipo=>tipo+i)]
 let res=['ficha'+roster[i][4],'caida'+i,'golpe'+i,'paso'+i,...laminas20[i].split(' ')]
 const cara=plancha32('A'+i)
 if(cara)res.push(cara.recurso)
 if(i<5)res.push('andar'+i)
 if(i)res.push('A'+i,'B'+i)
 else res.push(...Object.keys(atlas8).map(k=>'s8_'+k))
 for(const [id] of finales9[i])res.push(finishes[id][1])
 return res
}
function recursosFondo20(n){return [places[n][1][0],...n===15?['andes','tren']:[]]}
function recursosDuelo20(i,j,n){
 return [...new Set(['utileria58',...recursosFondo20(n),...recursosFondo20(pasajes57[n][0]),...recursosActor20(i),...recursosActor20(j),
  'p','finq','finr','victim','props','voz20'])]
}
const enCurso20=new Map()
let carga20=null,clave20='',web20=false
function listo20(k){return k==='voz20'?voz9.length>0:!!images[k]}
function recortar20(k,im){
 const matte=assets.matte||[]
 if(k==='p'||['caida5','caida8','golpe9','golpe16','paso13','paso12','enciclopedia',...matte].includes(k)){
  const cv=createCanvas(1536,1024),m=cv.getContext('2d')
  m.drawImage(im,0,0)
  const frame=m.getImageData(0,0,1536,1024),px=frame.data
  // Estas planchas ya traen una máscara parcial. Conservar su silueta incluso
  // cuando el fondo sea gris o el vestuario tenga zonas blancas.
  const corte={enciclopedia:108,caida5:105,caida8:226,golpe9:184,golpe16:207,paso13:236,paso12:217}[k]
  for(let i=3;i<px.length;i+=4){
   if(corte){px[i]=255*clamp((px[i]-corte)/(251-corte));continue}
   const l=Math.min(px[i-3],px[i-2],px[i-1])
   if(k==='p')px[i]*=clamp((244-l)/38)
   else px[i]=matte.includes(k)?px[i]*clamp((201-l)/54):255*clamp((255-l)/22)
  }
  m.putImageData(frame,0,0)
  // La mano de la primera toma invade el margen libre de la segunda.
  if(k==='golpe16')m.clearRect(454,74,100,75)
  im=cv
 }
 images[k]=im
 if(k.startsWith('s8_'))cleanSheets8(k)
 else if(atlas9[k])clean9(k)
 if(plancha32(k))images[k]=montar32(k,images[k])
 if(Object.hasOwn(poses31,k))images[k]=montar31(k,images[k],images.piglia31)
 if(/^paso\d+$/.test(k)&&Number(k.slice(4))>=5)images['andar'+k.slice(4)]=images[k]
}
async function leerArte20(k){
 if(k==='voz20'){
  const r=await fetch('voz.json')
  if(!r.ok)throw Error('No se pudo cargar la voz')
  const voces=await r.json()
  if(!Array.isArray(voces)||voces.length!==24)throw Error('Voces incompletas')
  voz9.push(...voces);return
 }
 const virtual=/^(A|B|caida|golpe|paso)(20|21|22)$/.exec(k)
 if(virtual)return armar51(virtual[1],+virtual[2])
 const retrato=plancha32(k)
 if(retrato)await cargarLote20([retrato.recurso])
 if(Object.hasOwn(poses31,k))await cargarLote20(['piglia31'])
 const im=new Image(),url=assets[k]
 if(!url)throw Error('Recurso ausente '+k)
 if('naturalWidth' in im&&'addEventListener' in im){
  if(web20)im.crossOrigin='anonymous'
  await new Promise((ok,fail)=>{im.onload=()=>{im.onload=im.onerror=null;ok()};im.onerror=()=>fail(Error('No se pudo leer '+k));im.src=url})
 }else{im.src=url;await im.decode()}
 try{recortar20(k,im)}catch(e){delete images[k];throw e}
}
async function cargarLote20(lista,avance=()=>{},paralelo=6){
 const cola=[...new Set(lista)].filter(k=>!listo20(k)),total=cola.length
 let n=0
 async function hilo(){
  while(cola.length){
   const k=cola.shift()
   if(!listo20(k)){
    if(!enCurso20.has(k))enCurso20.set(k,leerArte20(k).finally(()=>enCurso20.delete(k)))
    await enCurso20.get(k)
   }
   avance(++n/total)
  }
 }
 await Promise.all(Array.from({length:Math.min(total,paralelo)},hilo))
}
function pendientes20(){
 if(screenName==='babel')return roster.map(r=>'ficha'+r[4])
 if(screenName==='proyeccion')return recursosDuelo20(p1,p2,place)
 if(screenName==='avance')return invitados43.map(a=>a[2])
 if(screenName==='seleccion'||screenName==='finales')return ['epocas54',...roster.map(r=>'ficha'+r[4])]
 if(screenName==='archivo')return [partida20.p1,partida20.secreto27||partida20.tour[partida20.leg]].map(i=>'ficha'+roster[i][4])
 if(screenName==='galeria')return recursosFondo20(gallery11.n)
 if(screenName==='estudio')return recursosDuelo20(lab.who,lab.who,13)
 if(enMapa27())return [...recursosDuelo20(p1,p2,place),...tour.map(i=>'ficha'+roster[i][4])]
 if(['duelo','pausa','remate','resultado'].includes(screenName))return recursosDuelo20(p1,p2,place)
 return []
}
function esperar20(){
 if(!web20)return false
 const clave=[screenName,p1,p2,place,gallery11.n,lab.who].join('/')
 if(clave!==clave20){
  clave20=clave;carga20=null
  const falta=pendientes20().filter(k=>!listo20(k))
  if(falta.length){
   const lote=carga20={q:0,error:false}
   buttons=[];held.clear();sources9.clear()
   cargarLote20(falta,q=>lote.q=q).then(()=>{
    if(lote!==carga20)return
    carga20=null;previousMenu='';elapsed=0;prevTime=performance.now()
   }).catch(err=>{lote.error=true;console.error(err)})
  }
 }
 if(!carga20){
  if(screenName==='galeria'&&!gallery11.bg)gallery11.bg=decor(places[gallery11.n])
  if(screenName==='estudio'&&!lab.back)lab.back=decor(places[13])
  if(['duelo','pausa','remate','resultado'].includes(screenName)&&!ground)ground=decor(places[place])
  return false
 }
 const {q,error}=carga20
 buttons=[];title(true)
 const duelo=['duelo','pausa'].includes(screenName)
 textAt(error?'No se pudo completar la carga':duelo?shortName(p1)+'   vs.   '+shortName(p2):screenName==='galeria'?places[gallery11.n][0]:'Preparando la biblioteca',640,308,48,cream,'center',true,0,1020)
 rect(370,367,540,4,'#514449');rect(370,367,540*q,4,gold)
 textAt(error?'ENTER PARA REINTENTAR':(duelo?places[place][0]+'     ·     ':'')+Math.floor(q*100)+' %',640,418,21,gold)
 textAt('ESC    /    VOLVER AL INICIO',640,617,16,blue,'center',false,2)
 if(error)btn(640,503,300,'Reintentar',true,()=>entradaCarga20('Enter'))
 return true
}
function entradaCarga20(code){
 if(code==='Escape'){carga20=null;clave20='';goTo('inicio')}
 else if(carga20?.error&&['Enter','NumpadEnter'].includes(code)){clave20='';carga20=null}
}
