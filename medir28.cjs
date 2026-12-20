// Repetible con cualquier carpeta de fuentes compatible desde la versión 0.27.
// Compara todas las ternas de los cuatro botones y el primer hueco defensivo.
const fs=require('node:fs'),base=process.argv[2]||'.'
const read=n=>fs.readFileSync(base+'/'+n,'utf8')
const parts=JSON.parse(read('preparar.py').split('parts=')[1].split('\n')[0].replaceAll("'",'"')).filter(k=>k!=='entrada')
const js=parts.map(k=>read(k+'.js')).join('\n')
const report=new Function('places',js+`
decor=()=>1;effect=tone=announce=strum=()=>{};sound=false;mode=1
const lista=[]
for(p1=0;p1<20;p1++){
 p2=(p1+1)%20
 const datos={nombre:shortName(p1),mejor:0,teclas:'',casos:0,propio:0,racha:0,sinRespuesta:0}
 for(const dir of [1,-1])for(const pared of [0,1])for(const espera of [3,9,14])for(let i=0;i<64;i++){
  const teclas=[i>>4,(i>>2)%4,i%4]
  newDuel();intro=0;const [a,b]=actors
  b.x=pared?640+514*dir:640+90*dir;a.x=b.x-180*dir;a.d=dir;b.d=-dir
  datos.casos++
  let inicio=false,racha=0,fin=0,antes=b.hp
  for(let j=0;j<96;j++){
   if(j%espera===0&&j<espera*3){
    const k=teclas[j/espera]
    press9('tecla',keys[0][[4,5,6,8][k]]);releaseKey9('tecla')
   }
   simulate()
   if(antes!==b.hp){inicio=true;racha++;antes=b.hp}
   if(inicio&&!b.stun&&!b.down&&!b.bind&&!freeze||b.down||ending)break
   fin=j
  }
  const total=100-b.hp
  if(total>datos.mejor){datos.mejor=total;datos.teclas=teclas.map(k=>'UIJK'[k]).join('')}
  if(a.firma25)datos.propio=Math.max(datos.propio,total)
  datos.racha=Math.max(datos.racha,racha)
  if(total>35)datos.sinRespuesta++
 }
 lista.push(datos)
}
return lista`)(JSON.parse(read('escenarios.json')))
console.table(report)
if(process.argv[3])fs.writeFileSync(process.argv[3],JSON.stringify(report,null,2)+'\n')
