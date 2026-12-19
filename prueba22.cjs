// Comprueba la geometría y los estados de simulación sin un navegador.
const fs=require('node:fs'),assert=require('node:assert/strict')
const parts=JSON.parse(fs.readFileSync('preparar.py','utf8').split('parts=')[1].split('\n')[0].replaceAll("'",'"')).filter(k=>k!=='entrada')
const js=parts.map(k=>fs.readFileSync(k+'.js','utf8')).join('\n')
new Function('places','assert','atlas8','atlas9','series8','saltos18',js+`
decor=()=>1;effect=tone=announce=strum=glow=()=>{};sound=false;mode=1
images=new Proxy({},{get:(_,k)=>k})
let xx,yy,kk,ang,imagen,pruebas=0,caidas=0
const g={save(){},restore(){},translate(x,y){xx=x;yy=y},scale(x,y){kk=y},rotate(theta){ang=theta},
 drawImage(key,sx,sy,w,h,x,y){
  assert([xx,yy,kk,ang,w,h,x,y].every(Number.isFinite),JSON.stringify({key,xx,yy,kk,ang,w,h,x,y}))
  assert(kk>0&&abs(ang)<=.16)
  const sheet=key.startsWith('s8_')?atlas8[key.slice(3)]:atlas9[key]
  const i=sheet.cells.findIndex(c=>c[0]===sx&&c[1]===sy)
  imagen={key,i,centro:xx-kk*h*sin(ang)*dir/2,ancho:kk*(w*cos(ang)+h*abs(sin(ang))),pie:yy+kk*apoyo22(key,i,ang)}
 }}
let dir=1
function ver(a){
 imagen=null
 const antes=JSON.stringify(a)
 assert(continuidad22(a))
 assert.equal(antes,JSON.stringify(a))
 assert(imagen.pie<=641-a.y+.01)
 if(a.down){
  assert(imagen.centro-imagen.ancho/2>=0)
  assert(imagen.centro+imagen.ancho/2<=1280)
 }
 pruebas++
 return imagen
}
for(let j=0;j<20;j++)for(dir of [-1,1]){
 for(const x of [126,640,1154])for(const m of ['sweep','kick'])for(const h of [0,110,190]){
  p1=(j+1)%20;p2=j;newDuel();intro=0
  const [rival,a]=actors;a.x=x;a.y=h;a.d=dir
  if(h)a.vy=8
  if(!h&&m==='kick')continue
  connect(rival,a,m,-dir,attacks[m].z)
  let contacto=0
  while(a.down){
   const pose=ver(a)
   if(a.hit19.suelo!==null){if(!contacto)assert(abs(pose.pie-641)<.01);contacto++}
   update(a,rival)
  }
  assert(contacto>3);assert.equal(a.hit19,null);caidas++
 }
 const a=fighter(j,0);a.d=dir;a.x=640
 for(let m of ['kick','cross','jab']){
  a.attack=m
  for(a.age=1;a.age<=finAtaque(a,m);a.age++)ver(a)
 }
 a.attack=''
 for(let m of ['body','jab','kick','cross']){
  a.hurt=m==='body'?'body':'head';a.stun=attacks[m].stun;recibir19(a,m,-dir)
  for(;a.stun;a.stun--)ver(a)
 }
 a.hit19=null;a.guard='low'
 for(let n=1;n<=5;n++){a.flex22=flexion22(a,a.flex22);assert.equal(a.flex22,n);ver(a)}
 a.guard=''
 for(let n=4;n>=0;n--){a.flex22=flexion22(a,a.flex22);assert.equal(a.flex22,n);if(n)ver(a)}
 // Una derrota y el fin de la ventana de remate dejan al personaje en el piso.
 a.hp=0;a.down=23
 const ultimo=ver(a)
 assert.equal(ultimo.i,j?4:5)
}
console.log(pruebas,'poses,',caidas,'derribos. Apoyos, límites e invariancia del estado OK.')
`)(require('./escenarios.json'),assert,require('./atlas.json'),require('./elenco.json'),require('./muestras.json'),require('./saltos18.json'))
