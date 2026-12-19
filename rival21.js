// 0, 1 y 2 son los perfiles originales de Versus. Cada fila recorre cinco duelos.
const curva21=[
 [.12,.30,.47,.61,.87],
 [.53,.72,.88,1.06,1.38],
 [.98,1.16,1.34,1.55,1.81]
]
function rival21(a){return mode===2&&a.side===1}
function jefe21(a){return rival21(a)&&a.who===6}
function valor21(a,f,n,d){
 const k=rival21(a)?curva21[difficulty][leg]:difficulty
 if(k===0)return f
 if(k===1)return n
 if(k===2)return d
 return k<1?f+(n-f)*k:n+(d-n)*(k-1)
}
// Memoria de un solo asalto. Solo cuentan los ataques que ya se ven.
function observar21(a,b){
 if(!rival21(a)||leg<2||!b.attack||b.age<4||a.turno21===b.turn)return
 a.turno21=b.turn
 a.repite21=a.visto21===b.attack&&tick-a.instante21<122
 a.visto21=b.attack;a.instante21=tick
}
function lectura21(a,b,dx,u){
 if(!rival21(a)||leg<2||a.y||b.y||dx>274||b.down||b.stun||b.bind)return false
 const prob=valor21(a,.12,.36,.65)*(leg===2?.65:1)
 if(u>=prob)return false
 if(a.repite21&&b.turn===a.turno21&&b.attack&&b.age<=attacks[b.attack].last&&
    b.attack!=='grab'&&b.attack!=='power'){
  ai.guard=attacks[b.attack].level
  ai.next=tick+attacks[b.attack].last-b.age+2
  return true
 }
 if(leg>=3&&(b.low===5||b.cover8>=10)&&b.guard){
  if(dx<=180)queueInput(a,'grab')
  else if(b.guard==='high')queueInput(a,'sweep')
  else{ai.move=a.d;ai.next=tick+5}
  return true
 }
 return false
}
function aliado21(a,b){
 // Solo sirve lo que seguirá en la película cuando aparezca Bioy.
 const desde=Math.max(0,recordings[b.side].length+a.wait12+19-180)
 let ultimo=-20,golpes=0
 for(let i=desde;i<recordings[b.side].length;i++){
  const {m,t}=recordings[b.side][i]
  if(m&&t===attacks[m].first&&i-ultimo>=20){ultimo=i;golpes++}
 }
 const elegido=golpes>=2?10:7
 return a.friend===elegido&&a.anterior21===elegido?(elegido===7?10:7):elegido
}
function cortar21(a,b){
 if(!jefe21(b)||!b.call12)return
 b.call12=0;b.friendCD=155
 note10(a,'INVOCACIÓN INTERRUMPIDA',65)
}
function ocupado21(a){
 return extras.some(e=>e.side===a.side&&(e.kind==='friend'||e.kind==='aleph'))||
  missiles.some(p=>p.side===a.side&&p.kind==='book')
}
function pausaJefe21(a,b){
 return a.down||a.bind||a.stun||a.launch||a.y||b.down||b.bind||clinch||
  (a.hp<=35&&(!a.split||a.split.clock<48||a.split.wind))||ocupado21(a)
}

const consejos21=[
 'Cuando aparezcan las maestras, usá la guardia alta.',
 'Salí del círculo violeta o bloqueá la lluvia con guardia alta.',
 'Si desaparece, preparate para un golpe por la espalda.',
 'Saltá la ola antes de que te alcance.',
 'Mantené la distancia para evitar que te inmovilice.',
 'Bloqueá la rosa de cobre y avanzá mientras recarga.',
 'Golpealo durante la convocatoria para detenerla.',
 'Si levanta la cámara, alejate del flash.',
 'Cuando se saque los anteojos, cubrite de la mirada.',
 'Si desaparece entre las páginas, prepará la guardia.',
 'Su proyección repite tus golpes. Cambiá de posición.',
 'Usá la guardia baja contra los hombrecitos del azulejo.',
 'Saltá cuando veas que el suelo se mueve hacia vos.',
 'Saltá el limón y evitá pisar la cáscara.',
 'Si detiene el reloj, salí del alcance del bastón.',
 'Saltá la telaraña antes de que te atrape.',
 'Saltá en cuanto aparezca la trampilla bajo tus pies.',
 'Esperá a que termine el rasgueo antes de atacar.',
 'Si invoca tu último golpe, alejate de la grabadora.',
 'Mantené la guardia hasta que pase el último galgo.'
]
function entrada21(){
 rect(296,231,688,191,'#090d16',.94)
 border(303,238,674,177,'#ba915d')
 for(let j=0;j<5;j++){
  const x=640+(j-2)*38
  if(j<4)line([x+9,262,x+29,262],1,gold,.6)
  diamond(x,262,j===leg?6:4,j===leg?blue:j<leg?gold:'#8c8175')
  if(j>leg)diamond(x,262,2.5,ink)
 }
 textAt((leg===4?'JEFE FINAL':'DUELO '+(leg+1)+' DE 5')+'    ·    '+levels[difficulty].toUpperCase(),640,297,17,gold,'center',false,2)
 textAt(shortName(p2).toUpperCase(),640,351,49,cream,'center',true,1,619)
 textAt(consejos21[p2],640,392,20,blue,'center',false,0,626)
}
function alerta21(a){
 const m=a.split
 if(a.call12)return ['CONVOCA A '+(a.next12===7?'SILVINA':'BIOY')+'   ·   ATACÁ',1-a.call12/a.wait12]
 if(m&&m.wind&&m.wind<23)return ['FACÓN   ·   SALTÁ O CUBRITE',m.wind/23]
 if(m&&m.clock<28)return ['DOS BORGES   ·   MIRÁ AMBOS LADOS',m.clock/28]
 if(a.attack==='power'&&a.age<17&&(a.alt||m))return [(a.alt?'EL ALEPH':'LIBRO')+'   ·   CUBRITE',a.age/17]
 if(extras.some(e=>e.side===a.side&&e.kind==='aleph'&&e.open===undefined))return ['EL ALEPH   ·   CUBRITE',1]
 if(missiles.some(e=>e.side===a.side&&e.kind==='book'))return ['LIBRO   ·   CUBRITE',1]
}
function aviso21(a){
 const aviso=alerta21(a)
 if(!aviso)return
 rect(418,131,444,42,'#0d0f18',.94)
 textAt(aviso[0],640,158,17,cream,'center',false,1.2,416)
 rect(418,170,444*aviso[1],3,gold)
}
