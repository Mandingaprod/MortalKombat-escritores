// Título, tonalidad, duración de semicorchea, bajo por compás, acentos,
// contorno melódico, voz y posición de las entradas de la melodía.
const obras30=[
 ['Legua y media',38,9,[0,0,-5,0,3,0,-5,0],[0,3,6,8,11,14],[0,7,3,2,0,-2,-5,0],3,[0,3,6,12]],
 ['Antenas',40,8,[0,3,2,0,5,3,-5,0],[0,3,6,10,12],[7,10,11,7,3,2,0,2],1,[1,4,7,11,14]],
 ['Niebla de octubre',43,11,[0,5,0,2,3,5,2,-5],[0,6,10],[12,9,7,2,5,7,9,14],4,[0,6,9]],
 ['La copia de los días',36,10,[0,0,1,0,0,1,7,1],[0,4,7,8,12],[0,1,7,12,0,1,7,13],2,[0,4,8,12]],
 ['Camino de las tipas',41,9,[0,7,5,0,9,5,7,0],[0,3,8,11],[4,7,9,12,11,7,5,4],3,[0,3,7,11,14]],
 ['Visitas',39,10,[0,-5,0,3,5,0,2,7],[0,6,12],[12,11,7,8,7,3,2,0],1,[0,3,6,9,12]],
 ['Espuma en la baranda',38,8,[0,5,3,7,0,5,3,2],[0,2,6,9,12,14],[7,10,12,14,12,10,5,7],4,[0,2,5,9,13]],
 ['Lección de caligrafía',37,8,[0,0,5,5,7,7,0,-5],[0,4,8,10,12],[0,4,7,12,11,7,4,2],1,[0,4,8,10,14]],
 ['Bajo el agua',35,12,[0,-2,-4,0,1,0,5,-2],[0,7,11],[12,7,1,0,-2,3,7,10],4,[2,7,13]],
 ['Mesa junto a la ventana',41,9,[0,-2,-4,-5,5,3,2,0],[0,3,6,8,12],[3,2,0,-1,0,7,10,8],3,[0,3,6,8,13]],
 ['Sirenas del puerto',36,8,[0,0,7,5,0,3,2,-5],[0,3,5,8,11,13],[0,3,5,10,7,12,10,5],2,[0,5,8,13]],
 ['El agua que vuelve',40,10,[0,3,5,0,3,-2,0,5],[0,3,6,9,12,14],[7,3,2,5,3,0,-2,3],3,[0,3,6,10,12]],
 ['La otra vereda',42,8,[0,-1,-2,-5,0,3,5,7],[0,3,6,9,11,14],[12,7,8,11,14,8,7,3],1,[0,3,7,10,14]],
 ['Fichero nocturno',38,11,[0,7,0,-5,3,0,1,0],[0,5,10,14],[0,2,3,7,8,3,2,-1],2,[0,4,10]],
 ['Los que miran',37,9,[0,5,1,0,7,0,1,-5],[0,3,8,10,13],[0,1,3,7,6,3,1,-5],4,[0,3,8,13]],
 ['Última función',39,8,[0,-5,0,7,3,5,-5,0],[0,4,6,8,12,14],[3,7,12,15,14,11,8,7],1,[0,2,6,8,10,14]],
 ['Golpes en el postigo',35,9,[0,1,0,5,6,1,0,-5],[0,2,7,10,13],[0,6,7,1,0,-5,1,6],2,[1,5,9,13]],
 ['Tipos móviles',40,7,[0,0,-2,3,0,-5,3,0],[0,2,4,6,8,11,14],[0,3,0,7,3,10,7,5],3,[0,2,4,8,10,14]],
 ['Islas de barro',43,10,[0,5,7,5,0,-3,2,0],[0,3,6,10,13],[2,7,9,12,7,4,2,-3],4,[0,3,6,11]],
 ['Punto y seguido',38,9,[0,0,5,7,0,3,5,7],[0,4,8,12],[0,3,5,7,12,7,5,2],3,[0,4,8,12]]
]
function tocar30(n,gal){
 const [,root,paso,bajos,ritmo,melodia,voz,notas]=obras30[n]
 const jefe=!gal&&mode===2&&leg===4
 if(!gal&&intro){
  if([71,149,45].includes(intro)){note(root,.08,.68,0);note(root+19,.036,.72,voz)}
  return
 }
 if(musicSteps-->0)return
 const tenso=!gal&&tension26(),j=beat%16,b=Math.floor(beat/16)%8
 musicSteps=paso-(tenso?3:1)
 const amp=gal?.94:tick<52?.41:1,base=root+bajos[b],k=ritmo.indexOf(j)
 if(k>=0){
  note(base+(k%3===2?7:0),.082*amp,.37,0)
  if(k%2)note(base+19,.028*amp,.27,3)
 }
 const idx=notas.indexOf(j)
 if(idx>=0){
  const m=melodia[(idx+b*3)%8]
  note(root+24+m,.055*amp,voz===4?.72:.46,voz)
  if(tenso||b===7)note(root+12+m,.033*amp,.31,1)
 }
 if(jefe&&j%4===0)note(root+[0,1,7,-5][j/4],.057,.47,2)
 if(j%8===0||tenso&&j%4===0)effect('drop',0,tenso?.15:.076)
 if(tenso&&(j%4===2||j===15))effect('guard',0,.067)
 if(tenso&&j%2)note(base+12,.038,.12,0)
 beat=(beat+1)%128
}
function tribuna30(grande){
 if(!sound||mode===3||(!ac&&!captureSound))return
 const clave='tribuna30'+grande,n=grande?1.48:.74
 if(!pcmCache.has(clave)){
  const arr=new Float32Array(Math.floor(hz*n))
  let sem=338,grave=0,medio=0
  const ruido=()=>2*((sem=sem*16807%2147483647)/2147483647)-1
  for(let k=0;k<arr.length;k++){
   const t=k/hz,r=ruido()
   grave+=.055*(r-grave);medio+=.2*(r-medio)
   arr[k]=(medio-grave)*win(t,.01,.17,n*.38,n)*.79
  }
  for(let i=0;i<(grande?81:29);i++){
   let k=Math.floor((.05+rand(i+17)*(n-.13))*hz)
   for(let j=0;j<970;j++)arr[k+j]+=.28*ruido()*exp(-j/141)*(.5+.5*rand(i))
  }
  pcmCache.set(clave,arr)
 }
 const sala=[1,5,6,7,9,12,15].includes(place)
 emit(pcmCache.get(clave),(sala?.29:.13)*(grande?1:.76),clave)
}
function golpe30(a,b,duro){
 if(!sound||(!ac&&!captureSound))return
 if(duro||enVuelo18(a)){
  const m=enVuelo18(a)?'talon':'piso',key='golpe30'+m
  if(!pcmCache.has(key)){
   const golpe=new Float32Array(7200)
   for(let j=0;j<golpe.length;j++){
    const t=j/hz,cola=Math.max(t-.048,0)
    golpe[j]=.74*sin(tau*(49*t+(m==='talon'?2.1:1.4)*(1-exp(-66*t))))*exp(-15*t)+.21*sin(2*pi*86*cola)*exp(-28*cola)
   }
   pcmCache.set(key,golpe)
  }
  emit(pcmCache.get(key),.31,key)
 }
 if(b.hp===0||a.combo===3||enVuelo18(a)&&a.dive12)tribuna30(b.hp===0)
}
