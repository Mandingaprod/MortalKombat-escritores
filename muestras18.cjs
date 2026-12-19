// Muestreo real de cada salto sin adversario a distancia de impacto.
const fs=require('node:fs')
const parts=JSON.parse(fs.readFileSync('preparar.py','utf8').split('parts=')[1].split('\n')[0].replaceAll("'",'"'))
const js=parts.filter(k=>k!=='entrada').map(k=>fs.readFileSync(k+'.js','utf8')).join('\n')
const series=new Function('places',js+`
decor=()=>1;sound=false;mode=1
return [false,true].map(dive=>roster.map((_,i)=>{
 p1=i;p2=(i+1)%20;newDuel();intro=0;actors[0].x=490;actors[1].x=1110
 let path=[]
 for(let t=0;t<74;t++){
   if(t===7)press9('avance','KeyD')
   if(t===10){press9('salto','KeyW');releaseKey9('salto')}
   if(t===(dive?31:28)){
    if(dive)press9('abajo','KeyS')
    press9('pie','KeyG');releaseKey9('pie');releaseKey9('abajo')
   }
   if(t===39)releaseKey9('avance')
   simulate()
   const a=actors[0]
   const c=x=>Math.round(x*10)/10
   path.push([c(a.x),c(a.y),c(a.vy),a.attack?a.age:-1,a.launch,a.land,a.move,c(a.walk),a.brake12||0])
 }
 return path
}))
`)(require('./escenarios.json'))
fs.writeFileSync('saltos18.json',JSON.stringify(series))
