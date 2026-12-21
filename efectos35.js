// Los motivos siguen el orden de los comandos en tecnicas.js. Los ataques
// diferidos llevan el material del objeto aunque el dueño haya vuelto a atacar.
const motivos35=[
 ['sombra','tiza'],['papel','letras'],['portal','lana'],['agua','jaula'],
 ['hilo'],['cobre','acero'],['espejo','cosmos','pelicula','flash'],['flash'],
 ['rayo','papel','flecha'],['papel','letras'],['pelicula'],['madera','loza'],
 ['cristal','tierra'],['limon'],['reloj','tierra'],['hilo'],['piedra'],
 ['cuerda','acero'],['ondas','fuego'],['polvo','calor']
]
function material35(a,k,z,dmg){
 const tipo={regla14:'tiza',libro14:'tiza',verso16:'letras',soledad16:'letras',lana:'lana',roc:'acero',
  cosmos:'cosmos',cosmosEnd:'cosmos',morel:'pelicula',flash:'flash',glare:'rayo',
  pie14:'loza',caida14:'loza',lemon:'limon',cash:'fuego',cashEnd:'fuego',cruz:'acero',
  hound:a.who===14?'tierra':'polvo',houndsEnd:a.who===14?'tierra':'polvo',
  rose:'cobre',arrow:'flecha',pack:'papel',book:'papel',bird:'jaula',tunnel:'tierra',door:'madera'}
 if(tipo[k])return tipo[k]
 if(a.who===19&&z===40)return 'calor'
 if(a.who===6&&a.split)return dmg===15?'papel':'acero'
 return motivos35[a.who][a.arrow?2:a.alt?1:0]||motivos35[a.who][0]
}
const paleta35={
 sombra:'#bc8cff',tiza:'#e1fff3',papel:'#fde7b5',letras:'#f7afc7',portal:'#ffbf5d',lana:'#72c5f7',
 agua:'#8cddff',jaula:'#ffc476',hilo:'#eaedff',cobre:'#ff9956',acero:'#badcff',espejo:'#a1eaff',
 cosmos:'#b3a1ff',pelicula:'#ffe4a6',flash:'#f9fcff',rayo:'#ff7365',flecha:'#6ae3eb',madera:'#dca05b',
 loza:'#6aa5ff',cristal:'#cfeafa',tierra:'#ecb994',limon:'#ffdf32',reloj:'#ebc376',polvo:'#d3bf9a',
 piedra:'#c7b6a8',cuerda:'#ffc75c',ondas:'#72e6dc',fuego:'#ff8632',calor:'#ffb336',humo:'#e0dacf'
}
function restos35(tipo,x,y,t,d,k=1){
 if(reduce28||t<0||t>=18)return
 const c=paleta35[tipo],q=t/18,u=1-(1-q)**3,op=1-S(q,.33,1)
 const suelo=y>526,radio=12+u*91
 g.save();g.translate(x,y);g.scale(d*k,k);g.globalAlpha*=op
 if(['portal','cosmos','reloj','ondas','agua','pelicula'].includes(tipo)){
  for(let i=0;i<3;i++){
   const a=i*tau/3+q*2
   g.beginPath();g.ellipse(0,0,radio*.84,radio*(tipo==='agua'?.32:1.13),-.22,a,a+1.48)
   g.strokeStyle=c;g.lineWidth=(1-q)*3+.5;g.stroke()
  }
  if(tipo==='reloj')for(let i=0;i<12;i++){
   const a=i*pi/6
   line([cos(a)*radio,sin(a)*radio,cos(a)*(radio+7),sin(a)*(radio+7)],2,c)
  }
 }
 if(tipo==='flash'||tipo==='rayo'||tipo==='acero'){
  const l=116*(1-q)
  line([-l,10,l,-10],2.4,c)
  glow(0,0,1.3*l,16,c,.8)
 }
 if(tipo==='cuerda'||tipo==='hilo'||tipo==='lana'){
  for(let j=-1;j<=1;j++){
   g.beginPath();g.moveTo(-73,8*j)
   g.bezierCurveTo(-42,72*sin(13*q+j),51,-85*sin(11*q-j),84+u*41,14*j)
   g.strokeStyle=j?c:cream;g.lineWidth=tipo==='lana'?4:1.8;g.stroke()
  }
 }
 const humo=['polvo','tierra','sombra','humo','tiza','calor'].includes(tipo)
 for(let i=0;i<(humo?12:9);i++){
  const h=rand(37+i*11),b=rand(153+i*5),a=i*2.4+.4*h
  const dx=(.33+cos(a))*(9+u*(44+92*h)),dy=(suelo?-abs(sin(a)):sin(a))*(13+u*(65+62*b))-(humo?63:32)*q+(!humo?43*q*q:0)
  if(y+k*dy>648)continue
  g.save();g.translate(dx,dy);g.rotate(a+(i%2?1:-1)*q*(2+b*4))
  if(humo){
   glow(0,0,7+u*34,5+u*22,c,.28*(1-q));oval(0,0,1+3*b,1+h,c,.85)
  }else if(tipo==='letras'||tipo==='cosmos'){
   g.scale(d,1)
   label((tipo==='cosmos'?'א✦∞☉✧✶☾אב':'SOLEDAD!?')[i],0,0,13+10*b,i%2?cream:c,'serif')
  }else if(['papel','pelicula','fuego','madera'].includes(tipo)){
   if(tipo==='fuego')glow(0,-4,11,27,c,.95)
   const w=4+4*h
   forma28([-w,-7,w,-9,w*.72,7,-w,5],tipo==='fuego'?'#84885e':c,'#583921',.7)
   for(let j=0;j<3;j++)line([-w*.6,-4+j*3,w*.5,-5+j*3],.9,'#342822',.69)
   if(tipo==='fuego')line([-w,4,w,7],3,'#ffdb74')
  }else if(['loza','piedra','espejo','cristal','cobre'].includes(tipo)){
   forma28([-4,-10,6,-5,3,6+6*b,-5,4],c,cream,1)
   forma28([-4,-10,-1,2,3,6+6*b,-5,4],tipo==='loza'?'#11489a':'#45293288')
  }else if(tipo==='limon'||tipo==='agua'){
   oval(0,0,2+2*h,3+6*b,c);oval(-1,-2,1,2,cream)
  }else{
   line([-6,0,5+b*12,0],1.1+h*2,c);oval(3,0,2,1.2,cream)
  }
  g.restore()
 }
 g.restore()
}
function huella35(s){
 const {x,y,dir:d,t}=s
 if(s.type==='guard'){
  if(s.precise&&!reduce28){
   const r=20+56*S(t,0,11)
   for(let j of [-1,1])line([x-12*d,y+j*r,x+7*d,y+j*r*.65,x+12*d,y+j*r*.4],3,blue,1-t/12)
  }
  return
 }
 if(s.material35){
  const fin=['cosmosEnd','cashEnd','houndsEnd','caida14','libro14','soledad16'].includes(s.tipo35)
  restos35(s.material35,x,y,t,d,fin?1.27:s.type==='heavy'?1:.74)
  if(fin||s.material35==='limon')estallido26(s)
 }else if(!reduce28&&(s.aire35||s.firma||s.serie35>1)){
  const largo=(s.firma?133:84)*S(t+3,0,8)
  for(let i=-1;i<=1;i++)line([x+d*12,y+i*8,x+d*largo,y+i*(17+t*2)+t*.4],i?1.6:3.4,i?gold:cream,1-t/11)
 }
}
// Último acento de cada remate en coordenadas locales (antes del espejo).
const finales35=[
 ['papel',858,419],['sombra',704,327],['agua',875,414],['cristal',866,415],['tierra',803,564],
 ['madera',433,631],['cobre',791,290],['cosmos',640,420],['hilo',854,579],['papel',847,596],
 ['papel',810,565],['papel',447,304],['flash',706,353],['letras',831,569],['pelicula',846,340],
 ['piedra',888,497],['letras',427,212],['fuego',578,430],['agua',870,590],['papel',916,389],
 ['hilo',878,385],['piedra',827,597],['pelicula',836,375],['cuerda',876,530],['papel',805,442],
 ['humo',892,304],['acero',644,438]
]
function cierre35(n,t){
 if(reduce28)return
 const [tipo,x,y]=finales35[n],golpes=finishes[n][3]
 const fin=golpes.at(-1),edad=t-fin
 // Mantener fuera del fundido la cabecera, las instrucciones y los textos de los libros.
 if(edad< -7||edad>=24)return
 const peso=win(edad,-7,-.5,1,17),color=paleta35[tipo]
 if(peso){
  const luz=g.createRadialGradient(x,y,86,x,y,744)
  luz.addColorStop(0,'#08091900');luz.addColorStop(1,'#060515')
  rect(0,100,1280,568,luz,.48*peso)
  glow(x,y,176,101,color,peso*.19)
 }
 if(edad>0){
  const escala=S(edad,0,17)
  if(n===18||n===2)oval(x,y,39+179*escala,8+34*escala,color,1-escala,2)
  if(n===11)sand(x,y,edad*1.5,58)
  else restos35(tipo,x,y,edad*.85,1,1.05)
 }
}

// El ancho es la condición de impacto de cada efecto. La tinta se cierra al entrar en su cuadro activo.
const zonas42={
 fruit:[91,'limon',24],tunnel:[115,'tierra',28],door:[151,'madera',17],trap:[136,'piedra',18],
 lluvia:[103,'letras',30,48,66,84],aula:[108,'tiza',24,44],loza:[89,'loza',36,48,60],
 enero:[126,'calor',23],grabador:[249,'ondas',21]
}
function blancos42(){
 for(const e of extras){
  if(e.t<0||e.used)continue
  const zona=zonas42[e.kind]
  if(!zona)continue
  const [radio,material,...tiempos]=zona,idx=tiempos.findIndex(n=>n>=e.t)
  if(idx<0)continue
  const x=e.target??e.x,y=638,c=paleta35[material]
  const t=tiempos[idx],u=reduce28?1:S(e.t,idx?tiempos[idx-1]:0,t)
  const a=reduce28?.65:.38+.55*u
  glow(x,y,radio+12,16,c,.32*a)
  for(const lado of [-1,1]){
   const punta=x+lado*radio
   line([punta,y-7,punta,y,punta-lado*radio,y],4,ink,a)
   line([punta,y-7,punta,y,punta-lado*radio*u,y],2.3,c,a)
  }
  diamond(x,y,4,c)
 }
}
// Acentos intermedios. Cada lista está sincronizada con la acción del remate.
const focos42=[
 [[866,348],[844,482]],[[762,331],[668,320]],[[878,604],[877,390],[865,386]],
 [[895,310],[877,437]],[[890,604],[861,561],[830,576]],[[985,407],[853,407],[721,407]],
 [[790,298],[800,341]],[[656,380],[640,414]],[[864,591],[861,505]],
 [[817,317],[832,436],[858,549]],[[756,255],[872,349],[891,590],[830,520]],
 [[441,292]],[[919,323],[699,338]],[[862,421],[847,468]],
 [[890,399],[881,419],[835,444],[821,394]],[[885,462],[887,509],[888,554]],
 [[424,230],[431,222]],[[609,465]],[[871,489],[870,569]],[[885,313],[904,468]],
 [[874,349],[881,398]],[[846,559],[648,330],[644,419],[646,477],[650,507]],[[852,384],[840,369]],
 [[904,420],[900,460],[901,505],[887,536],[876,570]],[[868,379],[851,406],[817,433]],
 [[852,394],[890,351]],[[699,396],[658,391],[627,416],[700,437],[631,415]]
]
function secuencia42(n,t){
 if(reduce28)return
 const [material]=finales35[n],c=paleta35[material]
 const marcas=finishes[n][3]
 for(let i=0;i<marcas.length-1;i++){
  const edad=t-marcas[i]
  if(edad< -5||edad>=12)continue
  const [x,y]=focos42[n][i],k=win(edad,-5,-.2,1,11)
  if(n===5){
   line([x-162,623,x-162,158,x+162,158,x+162,623],3,'#ffd994',k*.72)
   glow(x,628,175,14,'#ffbc67',.65*k)
  }else if(n===12||n===14||n===22){
   for(const d of [-1,1])for(const l of [-1,1]){
    const a=x+d*(186-30*k),b=y+l*155
    line([a-d*41,b,a,b,a,b-37*l],2.5,c,.86*k)
   }
  }else if(n===7||n===11||n===16){
   // El polvo fluye hacia el punto de fuga.
   for(let j=0;j<18;j++){
    const u=1-clamp((edad+5+rand(j)*2)/17),b=j*2.4+u
    line([x+254*u*cos(b),y+143*u*sin(b),x+272*u*cos(b),y+153*u*sin(b)],2,c,k)
   }
  }else{
   glow(x,y,131,92,c,k*.32)
   if(edad>=0)restos35(material,x,y,edad*1.5,1,.44)
  }
 }
}
