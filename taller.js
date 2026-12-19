// Entrenamiento guiado con el mismo lector de entradas que usa el duelo.
function start10(){
 mode=3;p1=0;p2=17;pick=0;drill=0;lesson=0
 newDuel();reset10()
}
function reset10(){
 begin(true)
 let dist=[190,228,165,229][lesson]
 actors[0].x=640-dist/2;actors[1].x=640+dist/2
}
function pass10(){
 if(completed||lesson<0)return
 completed=64;tone(586,.18,.09,'sine',878)
}
function coach10(a,b){
 if(completed)return {}
 if(lesson===3&&tick%108===48&&!a.stun&&!a.down)queueInput(a,'kick')
 let dx=abs(a.x-b.x)
 if(dx>[221,269,181,260][lesson]&&!a.stun&&!a.down)return {move:a.d}
 return lesson===1||lesson===2?{guard:'high'}:{}
}
function guide10(){
 const pad=using9[0],stage=['Combinación','Barrida','Agarre','Bloqueo justo'][lesson]
 let pulse=tick%108
 let input=[pad?'A   ·   A   ·   B':'U   ·   U   ·   I',pad?'↓  +  B':'S  +  I',pad?'Pulsá la palanca derecha':'P',pad?'LT':'O'][lesson]
 let hint=['Dos puños y una patada. Marcá el golpe siguiente cuando conecte el anterior.',
 'La guardia alta deja libres las piernas. Mantené abajo y pateá.',
 'A corta distancia podés agarrar al rival aunque se cubra de pie.',
 'Soltá la guardia entre patadas y cubrite justo cuando se llene la barra.'][lesson]
 rect(309,114,662,102,'#0b0e18',.95)
 rect(309,114,662,2,gold)
 textAt('PRÁCTICA     /     '+(lesson+1)+' DE 4      ·      '+stage.toUpperCase(),640,139,15,cream,'center',false,1.6)
 textAt(completed?'¡Bien hecho!':input,640,172,27,completed?blue:gold,'center',false,1)
 textAt(completed?(lesson===3?'Completaste los cuatro ejercicios. Pasás a la práctica libre.':'Enseguida empieza el próximo ejercicio.'):hint,640,201,17,cream,'center',false,0,620)
 if(lesson===3&&!completed){
  rect(370,215,540,6,'#424651')
  rect(370,215,540*r(pulse,20,57),6,pulse>=57&&pulse<=60?blue:gold,pulse>60?.1:1)
 }
}
