// Una sola impresión por cara. La misma imagen sirve de página plana y de
// textura de la hoja que gira. Se conserva un único libro por adversario.
let imprenta35=null
function folio35(n){
 const clave=loserSheet()
 if(imprenta35?.imagen!==images[clave]||imprenta35?.clave!==clave)
  imprenta35={clave,imagen:images[clave],caras:[]}
 if(imprenta35.caras[n])return imprenta35.caras[n]
 const lienzo=createCanvas(668,756),ctx=lienzo.getContext('2d')
 ctx.save();ctx.scale(2,2)
 const base=ctx.createLinearGradient(0,0,334,378)
 base.addColorStop(0,'#f5e7bc');base.addColorStop(.59,'#fff0cb');base.addColorStop(1,'#dec397')
 ctx.fillStyle=base;ctx.fillRect(0,0,334,378)
 ctx.fillStyle='#8a532419'
 for(let j=0;j<1500;j++)ctx.fillRect(rand(j)*334,rand(1100+j)*378,1+rand(71+j),.7)
 ctx.strokeStyle='#85643b';ctx.lineWidth=.8;ctx.strokeRect(17,16,300,346)
 ctx.textAlign='center';ctx.fillStyle='#704b2a';ctx.font='bold 11px Georgia,serif'
 ctx.fillText('E L   L I B R O   D E   A R E N A',167,35)
 ctx.fillRect(41,42,252,.8)
 ctx.font='bold 17px Georgia,serif'
 ctx.fillText(String([405,19,823,7,1784,48,251,328,11,541][n]),167,351)
 if([0,3,6,9].includes(n)){
  // La figura pasa de lámina a estampa hasta disolverse en granos.
  const pose=[2,1,3,5][n/3]
  ctx.strokeRect(53,54,228,270);ctx.strokeRect(57,58,220,262)
  ctx.save();ctx.beginPath();ctx.rect(58,59,218,260);ctx.clip()
  ctx.globalCompositeOperation='multiply';ctx.filter='sepia(1) contrast(1.1)'
  ctx.drawImage(images[clave],pose%3*512+2,Math.floor(pose/3)*512+2,508,508,37,59,260,260)
  ctx.restore()
  for(let j=0;j<100+n*32;j++){
   ctx.fillStyle=j%3?'#9b65215a':'#f8dfaa'
   ctx.fillRect(68+rand(331+j)*200,79+rand(j)*221,1.6,1.5)
  }
 }else{
  ctx.fillStyle='#69472f'
  for(let k=0;k<2;k++)for(let j=0;j<31;j++){
   const x=36+k*137,y=54+j*8.9,w=j%10===9?81:123
   for(let i=0;i<7;i++){
    const seed=n*1700+j*13+i+517*k
    ctx.fillRect(x+w*i/7,y,w/7*(.49+.46*rand(seed)),1.8)
    ctx.fillRect(x+w*i/7,y-1,2+rand(seed+1)*3,3.2)
   }
  }
 }
 ctx.restore()
 return imprenta35.caras[n]=lienzo
}
function hoja35(n,p){
 const a=folio35(n),b=folio35(n+1),z=sin(pi*p)
 function perfil(u){
  const ang=p*pi-z*(.48*sin(pi*u)+.13*(1-u))
  const esc=1/(1-.145*u*sin(ang))
  return [334*u*cos(ang)*esc,(-16*sin(pi*u)+6*u)*z*esc,189*esc]
 }
 const extremo=perfil(1)[0],sombra=g.createLinearGradient(extremo-85,0,extremo+85,0)
 sombra.addColorStop(0,'#31190000');sombra.addColorStop(.54,'#311601a0');sombra.addColorStop(1,'#31190000')
 clip(-334,-189,668,378,()=>rect(extremo-85,-189,170,378,sombra,z))
 let anterior=perfil(0)
 for(let i=0;i<84;i++){
  const siguiente=perfil((i+1)/84),w=siguiente[0]-anterior[0],rev=w<0
  const izquierda=rev?siguiente:anterior,derecha=rev?anterior:siguiente
  // Las tiras siguen la perspectiva del borde superior y se solapan un subpíxel.
  const ancho=abs(w)
  if(ancho>.04){
   const y=izquierda[1]-izquierda[2],h=izquierda[2]+derecha[2]
   g.save();g.translate(izquierda[0],y)
   g.transform(1,(derecha[1]-derecha[2]-y)/ancho,0,1,0,0)
   g.drawImage(rev?b:a,(rev?83-i:i)*668/84,0,668/84,756,0,0,ancho+.65,h)
   rect(0,0,ancho+.65,h,'#562f16',z*(.23-.16*cos(i/13)))
   g.restore()
  }
  anterior=siguiente
 }
 line([extremo,anterior[1]-anterior[2],extremo,anterior[1]+anterior[2]],1.6,'#fff2d1')
}
