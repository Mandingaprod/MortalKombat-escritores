# Letra muerta · Duelo de escritores

## [▶ Jugar en el navegador](https://mandingaprod.github.io/MortalKombat-escritores/)

**Versión 0.59** · Esperá a que cargue la biblioteca y pulsá **Enter** para empezar o **Q** para practicar. No hace falta instalar nada.

Juego de combate en español para teclado o mando. El título es provisional. La versión 0.59 incluye 23 escritores, 43 comandos especiales, 30 remates de autor y 20 remates de escenario. Para dos personas en el mismo equipo elegí **Dos jugadores · Local**.

## Afiche, energía y fotografía · 0.59

- **Afiche de combate.** Antes de la pelea se muestran los dos retratos, el escenario y las réplicas. La franja de color identifica el turno de cada voz. En Arcade se conserva el consejo sobre el rival. En los asaltos siguientes figura el marcador. Práctica sigue entrando directamente a la pelea.
- **Energía.** Cada barra se lee desde el retrato. El tramo rayado indica el daño reciente. Con un cuarto de vida o menos la barra se vuelve roja fuera de Práctica. La línea fina inferior indica la recarga del especial. Cada estrella encendida equivale a un asalto ganado.
- **Fotografía.** Los 20 escenarios tienen un tratamiento de color inspirado en el cine de época. El grano se calcula una vez al preparar cada fondo y permanece fijo. El marcador y los textos se dibujan después para preservar la legibilidad.

Para verificar los cruces, las voces de archivo, las barras y los asaltos, ejecutá `python3 web.py` y `node prueba59.cjs`.

## Cámara e iluminación · 0.58

La cámara sigue a los dos jugadores, se acerca hasta un 13 % a corta distancia y abre el plano durante los saltos. El fondo, la luz y los objetos laterales se desplazan a distintas velocidades. Práctica y La literatura fantástica tienen un acercamiento máximo del 7 % para dejar espacio a los avisos. La preferencia de movimiento reducido del sistema desactiva el nuevo acercamiento.

Cada escenario tiene su propia iluminación. Las sombras se proyectan desde los apoyos de cada jugador y los reflejos varían con el material del piso. En la galería de Cortázar también podés ver el reflejo de los luchadores cerca del cristal. Los nueve tipos de objeto rompible tienen texturas nuevas.

Para comparar escenarios, elegí **Práctica** y recorré los fondos con **Re Pág** o **Av Pág**, o mantené **LT** y pulsá **LB** o **RB**. Usá **6** o **LT + View** para ver el plano corto y **7** o **LT + RT** para ir al borde. Para verificar la cámara y la carga de las imágenes ejecutá `python3 web.py`, `node prueba58.cjs` y `node pruebaCarga20.cjs`.

## Escenarios interactivos · 0.57

- **Objetos rompibles.** Derribá a tu rival cerca de una punta o completá un combo de autor. Las mesas, cercos, vitrales, pizarras, cajones y estanterías quedan rotos durante el asalto. En el aula, el café y el cine el público reacciona.
- **Cambios de escenario.** Acorralá al rival y acertá un gancho (abajo + puño alto) o el último golpe de un combo de autor hacia afuera, a 310 píxeles o menos del extremo en la escala del juego. Si a ambos les queda vida y todavía hay tiempo, pasan al escenario vecino. Hay un cruce por asalto. El reloj se detiene y la transición no agrega daño. Los ataques en curso se limpian. En la práctica guiada no hay cruces.
- **Remate de escenario.** Cuando aparezca «¡Remate!», pulsá abajo tres veces y después puño alto. Soltá entre pulsaciones. Sirve a cualquier distancia. El recuadro dorado muestra los botones de quien ganó. En la configuración inicial es **S S S U** en individual, **S S S F** para J1 local, **↓ ↓ ↓ J** para J2 local y **↓ ↓ ↓ A** en Xbox. La secuencia está también en el índice **B**.
- **Práctica libre.** Cambiá de escenario con Re Pág y Av Pág o mantené **LT** y pulsá **LB** o **RB**. Pulsá **7** o mantené **LT** y pulsá **RT** para prepararte junto al borde. Mantené abajo y pulsá puño alto. Con **5** o **RT** ensayás el remate. Las teclas de combate personalizadas tienen prioridad.
- **Galería.** Pulsá **G** desde la portada para consultar la conexión y el remate de cada lugar. Los que realices como ganador fuera de Práctica quedan marcados y se pueden volver a ver con **R** o **Y** en un duelo de exhibición. No reemplazan las escenas de autor de Babel.
- **Online.** Conviene que ambos participantes carguen la versión 0.58. Para probar el motor, compilá con `python3 web.py` y ejecutá `node prueba57.cjs`.

## La literatura fantástica · 0.56

Elegí CPU o dos jugadores locales. Cada obra da un aviso antes de intervenir en el duelo. En **Realismo** las intervenciones son más espaciadas y el daño ambiental se reduce. En **Fantástico** hay una cada 11 segundos de juego y en **Absurdo** se combinan dos cada 10 segundos si hay al menos dos habilitadas. En **Acontecimientos** elegís cuáles pueden aparecer. El juego guarda el nivel y la lista en este navegador.

En *Casa tomada* buscá el centro cuando se cierren las paredes. En *Plata quemada* evitá las marcas de los billetes. En *Enero* movete para escapar del calor. Los peligros del escenario dejan como mínimo un punto de vida. Los golpes pueden cerrar el asalto.

## La biblioteca de Babel · 0.56

- **↑ ↓** cambia de sección, **← →** recorre las entradas, **Enter o A** abre un volumen, **Esc o B** vuelve. En un volumen usá **← →** para pasar de página y **↑ ↓** para elegir una voz o un remate. Pulsá **Enter o A** para reproducirlo.
- Jugá con cada autor fuera de Práctica para abrir su volumen. Ganá un duelo, completá su combo, usá sus especiales, ejecutá sus remates y terminá Arcade para reunir las seis fichas. La sección de voces distingue los registros de archivo de los parlamentos del juego.
- Hay 23 volúmenes, 15 obras fantásticas, 10 colecciones y 30 logros. El porcentaje incluye las 138 fichas de los volúmenes y las otras 55 entradas. El progreso queda en este navegador. Se reconocen victorias, participaciones y desenlaces del historial anterior. Cuando un autor tiene varios remates, el historial previo no distingue cuál se hizo.

## Desafíos literarios y novedades · 0.54

En la portada, subí dos veces desde la primera opción y confirmá **Desafíos literarios**. Elegí la obra con **↑ ↓** y la dificultad con **← →**. Ganá dos asaltos contra la computadora. Cada obra superada queda marcada en este navegador y se puede volver a jugar. Estos duelos son independientes de los desbloqueos de Arcade.

| Obra | Tu personaje | Condición |
| --- | --- | --- |
| Rayuela | Cortázar | Solo hacés daño desde el aire. |
| Operación Masacre | Walsh | Vencé a Arlt antes de que se agoten los 30 segundos. |
| El limonero real | Saer | Piglia recupera vida tras tres segundos sin recibir golpes. |
| Los sorias | Laiseca | Empezás cada asalto con media vida. |
| Kalpa Imperial | Gorodischer | Atacá desde la derecha de Cortázar. |
| La ciudad ausente | Piglia | Vencé a Walsh sin usar especiales. |

- **Entrenador de combos.** En Práctica libre, pulsá **6** o mantené **LT** y pulsá **View** en Xbox para empezar de cerca. Seguí los tres botones que aparecen arriba. La ayuda avisa si te adelantaste, llegaste tarde, estás lejos, usaste otro botón o te bloquearon. **T** cambia la respuesta del rival.
- **Escenarios interactivos.** Derribá al rival cerca de los extremos o completá un combo de autor. Los estantes de las dos bibliotecas se desploman y vuelan libros. Las mesas se rompen en el café, la imprenta, los dos salones y la casa de la calle Rodríguez Peña. Se restauran en cada asalto. No suman daño.
- **Repetición.** En duelos locales, el nocaut decisivo se repite en cámara lenta si se pudieron registrar suficientes cuadros. **Enter** o **A** salta la repetición. La ventana de remate empieza después. Se omite en Práctica, online y con movimiento reducido.
- **Trajes alternativos.** Ubicate sobre Walsh, Laiseca o Gorodischer. Antes de confirmar, alterná con **X** en el teclado, **Y** en Xbox o el botón del retrato. Son interpretaciones visuales de otras etapas de los autores, sin cambios en el combate.
- **Estadísticas.** Desde la portada, **R** o **RB** abre Récords. Pulsá **→** para ver las estadísticas, **← →** para cambiar de modalidad y **↑ ↓** para cambiar de página. El favorito es el escritor con más duelos terminados. Se cuentan victorias, derrotas y remates ejecutados desde la 0.54. El modo individual incluye Arcade y desafíos. En local se cuenta por puesto (J1 y J2), en línea solo tu lado. La práctica queda afuera. El guardado depende del almacenamiento del navegador.

Para verificar las novedades ejecutá `python3 web.py` y `node prueba54.cjs`.

## Entre amigos · 0.53

Desde la primera opción de la portada, pulsá **↑** y **Enter** o usá la cruceta y **A**. Se juega en el mismo equipo con dos mandos o el teclado compartido. Usá **← / →** para cambiar la cantidad y **↓** para pasar al botón de inicio. Los nombres son opcionales. Para escribirlos, elegí un renglón y pulsá **Enter**. **Tab** pasa al siguiente, **Enter** guarda y **Esc** cancela la edición.

- **Torneo local** sortea las llaves de 4, 8 o 16 participantes. Quien gana dos asaltos pasa a la siguiente ronda. El cuadro muestra los cruces y quién usa cada mando.
- **El ganador se queda** admite de 2 a 16 participantes en orden de inscripción. Quien gana conserva su mando. Quien pierde va al final de la fila. La tabla registra las victorias de cada participante, la racha actual y el récord.

El navegador guarda un torneo y una fila por separado al crearlos y después de cada duelo terminado. Si interrumpís un duelo, se vuelve a jugar desde el principio. Antes de reemplazar una partida se pide confirmación. El progreso de Arcade se guarda por separado.

### Selección al azar y rivalidades

La casilla **?** está abajo a la derecha en la selección de escritores. Sortea al confirmar y respeta los bloqueos. Al elegir el primer rival de Arcade excluye también a tu personaje y a los jefes.

Hay 12 cruces nuevos con diálogo de entrada y provocaciones durante el combate. Son ficciones escritas para el juego. Se muestran en pantalla y, si están habilitadas las voces y hay una voz local en español, se leen con la síntesis del navegador. Se conservan los montajes de archivo.

- Walsh y Piglia, Walsh y Borges, Arlt y Walsh, Borges y Piglia, Saer y Piglia.
- Laiseca y Aira, Gorodischer y Cortázar, Gorodischer y Laiseca.
- Viñas y Victoria Ocampo, Pizarnik y Silvina Ocampo, Mansilla y Hernández, Storni y Gallardo.

Para probar los torneos, las rachas, el guardado, el sorteo y las rivalidades, ejecutá `python3 web.py` y `node prueba53.cjs`.

## Vibración del joystick · 0.52

Conectá el joystick, pulsá un botón y abrí **Controles** con **C**. Si aparece la tabla, pulsá **J**. En **Mando 1** o **Mando 2** podés hacer lo siguiente.

- Pulsá **Probar vibración**, **V** o **RT + A** en Xbox. Se envían dos pulsos, uno corto y otro más largo.
- Elegí **Apagada**, **Suave**, **Media** o **Fuerte** con el mouse, las flechas del teclado o **RT + izquierda/derecha**. El valor inicial es **Media**. Cada puesto guarda su intensidad en el navegador.
- Para probar un golpe en el juego, entrá a la práctica guiada con **Q** y pulsá **A** en el mando.

Los golpes que recibís se sienten más fuertes que los que das. El bloqueo justo tiene dos pulsos y el combo completo tiene tres. Los especiales varían según el efecto y los remates siguen los momentos de impacto. La vibración funciona con el sonido apagado. En un duelo online cada navegador controla solo el mando local.

Si el navegador no ofrece vibración, los botones siguen funcionando. Probá el mando por USB en Chrome o Edge. Para verificar la lógica con mandos simulados, ejecutá `python3 web.py` y `node prueba52.cjs`.

## Novedades de la versión 0.51

Walsh, Laiseca y Gorodischer se eligen en la última fila. Cada uno tiene dos especiales, un combo, un remate y un final de Arcade. En **Práctica**, pulsá **Z** para consultar tus teclas. Los siguientes ejemplos usan el teclado individual predeterminado con tu personaje a la izquierda.

| Personaje | Combo | Primer especial | Segundo especial |
|---|---|---|---|
| Rodolfo Walsh | U K J | Variaciones en rojo · A S D U | ¿Quién mató a Rosendo? · S S A J |
| Alberto Laiseca | K I U | Cuentos de terror · S S D U | Los sorias · A S D I |
| Angélica Gorodischer | K U K | Kalpa Imperial · D S A U | Trafalgar · S D D I |

- Hay tres nuevos diálogos de archivo con Laiseca. Abrí **Voces de archivo** y elegí el cruce con Cortázar, Fogwill o Victoria Ocampo. Son montajes de ficción. Los créditos de las grabaciones están debajo.
- Para el resto de sus duelos, los tres personajes tienen tres parlamentos cada uno, con doblaje sintético de Sound. El anuncio de victoria de Walsh también usa Sound. Los anuncios de Laiseca y Gorodischer dependen de la voz en español del navegador. Si falta, se muestra el resultado en pantalla.
- Se ajustaron el ritmo y la ecualización de las cinco frases sintéticas de Sarmiento. En la portada, pulsá **H**, elegí un autor y usá **Enter** y **1**, **2** o **3** para escuchar sus tres frases principales.
- Las poses nuevas combinan los retratos de las fichas con los movimientos de Marechal, Mujica Láinez y Victoria Ocampo. Se ajustaron los apoyos del gancho para que el ascenso empiece más abajo.

## Novedades de la versión 0.50

- Hay 21 tomas nuevas de ficción para Arlt, Silvina Ocampo, Hernández, Mansilla y Sara Gallardo. Para escucharlas, pulsá **H**, elegí al personaje con las flechas y pulsá **Enter**. Usá **1**, **2** y **3** para probar las frases. **F2** activa o silencia las voces.

- Las voces de archivo vienen integradas en el juego. En **Voces de archivo** podés elegir entre 26 duelos o escuchar las tres intervenciones de Laiseca.
- La ficha de Laiseca permite escuchar las tomas disponibles con Enter.
- En la selección se ajustaron los encuadres de Borges, Piglia y Saer. Se alinearon las poses de sus especiales con la guardia y se redujo el halo en los saltos de Saer.
- Los golpes y bloqueos usan tomas grabadas con variaciones de timbre y posición estéreo. La reacción puede interrumpir un esfuerzo y las ráfagas dejan espacio entre voces.
- En el Arcade de diez peleas, Borges espera a tener distancia para convocar aliados y depende menos de la guardia durante el desdoblamiento. Se ajustó la dificultad de los tres últimos duelos. Al bloqueo se le da el mismo margen que a las inmovilizaciones antes de recuperar el especial. Práctica mantiene la recarga rápida. Para jugar online, ambos necesitan la misma versión.
- Para verificar la compilación, ejecutá `python3 web.py`, `node prueba48.cjs` y `node prueba49.cjs`. Para medir Arcade, ejecutá `node medir49.cjs arcade 48`. Compara 612 asaltos por duelo y dificultad con un jugador automático de nivel normal. No predice las victorias de una persona.

## Voces de archivo · 0.51

En el primer asalto de 29 cruces, las voces originales intervienen por turno. La réplica conserva su lugar aunque los jugadores cambien de lado. En los demás encuentros se mantienen las voces habituales. Funciona en Arcade, contra la computadora y en dos jugadores locales. Práctica y online conservan su funcionamiento anterior.

- **F4** alterna entre archivo y voces habituales para el próximo duelo. La preferencia se guarda en el navegador.
- **F2** activa o silencia los parlamentos. **M** controla el sonido general.
- Abrí **Voces de archivo** debajo del juego desde el menú principal para elegir una pareja. Para jugar contra Borges desde ese panel primero hay que vencerlo en Arcade.

Fogwill vs. Victoria Ocampo, Viñas vs. Fogwill, Fogwill vs. Saer, Fogwill vs. Marechal, Viñas vs. Storni, Fogwill vs. Cortázar, Mujica Láinez vs. Victoria Ocampo, Cortázar vs. Saer, Storni vs. Victoria Ocampo, Bioy Casares vs. Storni, Storni vs. Marechal, Mujica Láinez vs. Borges, Marechal vs. Cortázar, Cortázar vs. Borges.

Cortázar vs. Puig, Viñas vs. Puig, Fogwill vs. Puig, Victoria Ocampo vs. Puig, Puig vs. Borges, Puig vs. Storni, Piglia vs. Pizarnik, Aira vs. Borges, Fogwill vs. Aira, Piglia vs. Storni, Pizarnik vs. Cortázar, Fogwill vs. Pizarnik.

**Otras entrevistas y lecturas**

- [Ricardo Piglia](https://soundcloud.com/lacasaencendida/ricardo-piglia-borges-el-arte-de-narrar) · La Casa Encendida Radio · Borges, el arte de narrar · 03:29 y 03:33
- [Alejandra Pizarnik](https://www.ivoox.com/alejandra-pizarnik-a-modo-tregua-audios-mp3_rf_86092161_1.html) · Lectura de Escrito con un nictógrafo, de Arturo Carrera. Alharaca Radio, A modo de tregua, 02:18 y 14:12–14:16
- [César Aira](https://www.arcoiris.tv/scheda/es/261/addC) · Off the Record · Fernando Villagrán · 04:29 y 04:37
- [Alberto Laiseca](https://www.ivoox.com/entrevista-al-escritor-argentino-alberto-laiseca-audios-mp3_rf_2904056_1.html) · Entrevista de Martín Riva · Personaje Cultural Radio · 18:06, 18:08 y 24:50
- [Manuel Puig](https://www.educ.ar/recursos/102069/escribir-despues-de-borges) · A fondo (TVE), Joaquín Soler Serrano. Desde el sur, Escribir después de Borges, Canal Encuentro / Educ.ar · 18:46 y 19:04–19:25

Diálogos ficticios armados con grabaciones independientes. Los fragmentos se recortaron, filtraron y nivelaron para el juego. Los tiempos de las fuentes son aproximados.

[Radio Universidad Nacional de La Plata · Archivo de la Palabra / SEDICI · CC BY 2.5 Argentina](https://creativecommons.org/licenses/by/2.5/ar/)

- [Leopoldo Marechal · Al domador Celedonio Barral](https://sedici.unlp.edu.ar/handle/10915/26420) · 05:51
- [Julio Cortázar · Tres cuentos](https://sedici.unlp.edu.ar/handle/10915/26422) · 01:52 y 02:54
- [Victoria Ocampo · Testimonio en Berisso, registro completo. En el primer pasaje lee palabras de Sarmiento](https://sedici.unlp.edu.ar/handle/10915/26305) · 01:13 y 02:32
- [Adolfo Bioy Casares · Archivo de la Palabra I, pista 4](https://sedici.unlp.edu.ar/handle/10915/25297) · 00:04
- [Manuel Mujica Láinez · Laberintos](https://sedici.unlp.edu.ar/handle/10915/28973) · 00:00 y 00:36

[Radio Universidad Nacional de La Plata · Archivo de la Palabra / SEDICI · CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)

- [Alfonsina Storni · Una charlilla apurada, SODRE](https://sedici.unlp.edu.ar/handle/10915/32940) · 04:53, 05:24 y 27:03
- [Jorge Luis Borges · Texas](https://sedici.unlp.edu.ar/handle/10915/33207) · 00:24 y 00:30

[Canal Encuentro / Educ.ar · CC BY-NC-SA](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es) Los cortes de Educ.ar conservan las condiciones de atribución, uso no comercial y compartir igual indicadas en cada ficha. Las fichas no especifican número de versión.

- [David Viñas · Biografías de la literatura](https://www.educ.ar/recursos/128170/david-vinas) · 02:52 y 02:54
- [Rodolfo Fogwill · Biografías de la literatura](https://www.educ.ar/recursos/128171/rodolfo-fogwill) · 02:55, 03:05, 15:27, 15:28 y 20:57
- [Juan José Saer · La palabra](https://www.educ.ar/recursos/101895/juan-jose-saer) · 10:09

## Combos de autor · 0.47

[Ver los efectos desde Cortázar](https://mandingaprod.github.io/MortalKombat-escritores/?v=057&combo=cortazar&rock=tinta). En el menú de especiales (**Z**), pulsá **V** o **Y** del mando. Las flechas o la cruceta cambian de autor. **Enter** o **A** repiten la muestra y **Esc** o **B** vuelven a la tabla. El visor muestra las teclas actuales de un jugador y del primer mando. Las imágenes se ven en cámara lenta y quedan en pantalla para poder examinarlas.

Para probarlos en combate, elegí **Práctica** y pulsá **6**. Soltá las direcciones y enlazá los tres botones antes de que el rival se recupere. Cada escritor tiene una ilustración y un sonido de cierre, mezclado con las muestras de Kenney del juego. El efecto dura 48 cuadros y solo se activa si se completa la serie. Respeta el ajuste de movimiento reducido del dispositivo. No añade daño, cambia la trayectoria ni interrumpe la pelea.

## Combate · 0.46

En la apertura hablan los dos rivales por turno si hay voces disponibles. El gancho conserva el brazo unido al cuerpo y se corrigió la mano extra de Marechal. Cuando gana Cortázar aparece una sola rayuela entre el personaje y el resultado, desde Tierra hasta Cielo.

El combo propio encadena tres golpes seguidos a corta distancia. Los especiales tardan entre 6 y 7,5 segundos en recargar, con un margen si el rival sigue inmovilizado. En Práctica se conservan los 1,25 segundos.

## Música · 0.46

**F3** alterna entre la banda original, **Tinta negra** (primera versión, creada con Suno) y **Al margen** (rock instrumental con muestras de guitarra, bajo y batería). También se puede pulsar el nombre de la pista en el pie. [Probar Tinta negra](https://mandingaprod.github.io/MortalKombat-escritores/?v=057&rock=tinta) o [probar Al margen](https://mandingaprod.github.io/MortalKombat-escritores/?v=057&rock=1). **G** conserva los temas de la galería y **N** silencia la música. Créditos en [Musica45.txt](Musica45.txt).

Saer conserva la cabeza y el cuello de cada toma original en guardia, desplazamientos, golpes y reacciones.

## Música · 0.44

La portada alterna piano y bandoneón sobre el motivo original, con contrabajo y guitarra criolla. El ciclo tiene 24 compases. Los escenarios conservan sus temas, con nuevas cuerdas, resonancia de sala y variaciones de acompañamiento. Para escucharlos, pulsá **G** y recorré la galería con **A** y **D**.

## Mando y Arcade · 0.43

En la portada, **P** o **R3** muestra las fichas de Rodolfo Walsh, Alberto Laiseca y Angélica Gorodischer. Las frases son originales del juego. Usá las flechas para cambiar de personaje y de frase.

Abrí Controles con **C**. **J** o **Select** alterna entre la tabla y los dos mandos. El dibujo reconoce qué botón pulsás y muestra los cambios que guardaste con **Redefinir**. **Start** vuelve al juego o al menú. En el esquema original mantené **LT / L2** para bloquear arriba o **↓** para cubrirte abajo. **Atrás + LT / L2** sirve para esquivar. En la tabla podés consultar todos los comandos.

Las cinco intervenciones de Arlt tienen audio propio. La síntesis del navegador queda como respaldo. La selección muestra los retratos revisados de Saer, Piglia y Borges.

## Del apoyo al remate · 0.42

- **Práctica**. Girá mientras caminás, saltá y observá la flexión al caer. Las rodillas siguen la posición de la cadera y el tobillo. La zancada acelera en tres cuadros. Después de un derribo, el piso frena el deslizamiento. Los cambios usan las ilustraciones del juego.
- **Especiales y remates**. La barra identifica el especial en curso. Nueve ataques con zona fija marcan el piso antes del impacto. Los 27 remates suman acentos intermedios y una línea que marca sus momentos clave. En Práctica, **5** abre el ensayo de remates.
- **Mezcla**. Cada escritor tiene su propio ajuste de ritmo, graves y presencia sobre las mismas grabaciones. El volumen de la música baja durante una intervención y se recupera al terminar. Los especiales combinan impactos, roces y cierres de libro del banco de sonido. **H** y después **Enter** abre las voces.
- **Escenarios**. Con **G**, **C** y **Enter** se ve el cine sin interfaz. El tren entra en el túnel y pasa por Las Cuevas. El cuarto plano comienza a los 13,4 segundos. El corto completo dura 19,5 segundos. Otros fondos suman reflejos, veleros, ráfagas de letras o cambios de luz.
- **Arcade**. Se graduaron los primeros cuatro rivales. En el último duelo, las marcas bajo Borges indican de qué lado se prepara el ataque o la convocatoria. Se conserva su daño y el requisito para desbloquearlo. [Resultados de las simulaciones](Arcade_v042.md).
- **Presentación**. La portada identifica a Sarmiento y Pizarnik. La selección muestra los primeros especiales y el resultado reúne marcador, frase y siguiente acción. En Arcade, después de perder aparece una pista contra ese rival.

## Voces, equilibrio y patadas · 0.41

En la galería de frases, probá los anuncios con **4** (victoria), **5** (¡A pelear!) y **6** (¡Remate!). El locutor tiene un registro más grave y se corrigió el corte entre remate y empate. Las seis voces de apoyo tienen ajustes individuales. Se reutilizaron las tomas originales.

En vuelo, invertir la dirección frena el avance antes de cambiar de rumbo. El alcance depende de la posición del pie. Un impacto en picada modera la velocidad de caída y desplaza menos al rival que una patada horizontal. Los ataques en el aire mantienen su ventana de contacto y su defensa alta.

Se revisaron las distancias de ataque, la recuperación, el tiempo de recarga y la defensa de la computadora. El Limón de Saer conserva su daño. [Ver las mediciones de los 20 personajes](Balance_v041.md).

## Duelo online · Beta 0.42

1. Entrá en [la edición web](https://mandingaprod.github.io/MortalKombat-escritores/?v=057) y pulsá **O** o elegí **Duelo online**.
2. **Crear sala** te asigna J1. Copiá el enlace con **L** o el código de 12 caracteres con **C** y compartilo en privado. La invitación vence a los 10 minutos y admite a una sola persona.
3. J2 puede abrir el enlace y confirmar con **Enter**, o ir a **Ingresar con código** y pegar la invitación con Ctrl + V. Ambos deben usar la misma versión.
4. Cada persona elige su personaje y confirma con **Enter**. Se mantiene el desbloqueo individual de Borges. Gana quien se lleva dos asaltos. Para una revancha ambos deben confirmar con **Enter**. Pueden volver a elegir.
5. En ambos equipos se usa el perfil Individual o Mando 1. **Esc** y después **Enter** abandona el combate. Si volvés a pulsar **Esc** seguís jugando. El menú de salida no pausa a tu rival.

La barra inferior muestra tu lado y el tiempo de ida y vuelta en milisegundos. Conservá la pestaña visible. Si se demoran los datos, ambos motores esperan. Si se pierde la conexión, vuelvan a crear una sala. El duelo no afecta el progreso de Arcade.

El juego se sirve desde GitHub Pages. Solo al crear o aceptar una sala se carga PeerJS 1.5.5 (MIT, ver Licencia_PeerJS.txt) y se contacta con su servicio público de señalización. Se usa WebRTC con los servidores ICE predeterminados de PeerJS. El otro equipo puede conocer tu IP. Compartí la invitación solo con alguien de confianza. No se usa cámara ni micrófono. Algunas redes restringidas pueden impedir la conexión. La edición portátil está pensada para jugar sin conexión.

El protocolo intercambia acciones por cuadro mediante un canal ordenado. Usa un margen inicial calculado a partir de la latencia, verifica el estado cada dos segundos de simulación y detiene un duelo desincronizado. La prueba 40 simula dos motores, entregas tardías, pérdida de foco, asignaciones distintas, final anticipado del combate, revancha y salida. No requiere usar un servidor.

## Redefinir controles · 0.39

Pulsá **C** y después **R**, o elegí **Controles → Redefinir**. Hay cinco perfiles. Individual se usa contra la computadora, en Arcade, en Práctica y online. Local J1 y Local J2 comparten el teclado. Cada mando tiene su propio perfil.

1. Elegí un perfil con **← →** y una acción con **↑ ↓**. También podés hacer clic en el perfil y en la acción.
2. Pulsá **Enter** y presioná la tecla nueva. Si la tecla ya está en uso, las acciones se intercambian. En los mandos podés cambiar A, B, X, Y, LT y el clic derecho de la palanca (R3). El movimiento y los menús conservan sus controles.
3. **G** guarda todo en este navegador. **Esc** cancela una captura y, al volver a pulsarla, descarta la edición. **R** restablece el perfil actual, o ambos perfiles locales si editás el teclado compartido. Confirmá con **G**.

En Práctica, si usás Espacio para combatir, **Retroceso** reinicia el ejercicio. Los atajos de menú se mantienen. Los ejemplos de esta guía usan las teclas originales. El juego refleja los cambios en Controles, Práctica, especiales y remates.

## Cómo jugar

En la portada pulsá **Q** para entrenar o **V** para ver los movimientos. Usá **A** y **D** para desplazarte, **W** para saltar, **S** para agacharte y **U**, **I**, **J** y **K** para atacar. Para la voladora pulsá **I** en el aire. Para bajar en picada, usá **K** o **S + I** cerca del punto más alto del salto.

## Locutor y parlamentos · 0.38

Desde la portada pulsá **H**, elegí una ficha con las flechas y pulsá **Enter**. Con **1**, **2** y **3** escuchás la entrada, el desafío y la victoria. Con **4** el locutor anuncia que ganó el personaje elegido. Escuchar a Borges en la galería no lo desbloquea para jugar.

Los veinte personajes tienen tres frases cada uno. Diecinueve cruces suman otras 38 réplicas. Durante la presentación los dos personajes hablan por turno. **F2** activa o desactiva los parlamentos. **M** controla todo el sonido y **N** solo la música.

### Créditos del doblaje

Son voces sintéticas de personajes de ficción. No se clonaron las voces de los escritores. Cada archivo contiene audio Opus y los tiempos de cada frase. La web los carga junto con la portada. La versión portátil los incorpora al HTML.

- `pista38_0.js` contiene 23 anuncios de Facundo, voz argentina de HeyGen Voice 1.
- `pista38_1.js` contiene 24 parlamentos de Agustina, voz argentina de HeyGen Voice 1.
- `pista38_2.js` contiene 36 parlamentos de Sarmiento, Cortázar, Viñas, Arlt, Borges y Aira. Se usó [Piper es_AR-daniela-high](https://huggingface.co/rhasspy/piper-voices/tree/main/es/es_AR/daniela/high), de larcanio, con ajustes de ritmo, altura, fonemas y formantes. Datos de [OpenSLR 61, Google y colaboradores](https://www.openslr.org/61/). El audio de esta pista se comparte bajo [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- `pista38_3.js` contiene otros 38 parlamentos y la intervención del sargento Cruz, con la voz de Facundo.
- `pista38_4.js` contiene 21 tomas generadas con Sound para el juego. Son voces de ficción, sin clonar los registros de los escritores. Reemplazan cinco parlamentos de Arlt, seis de Silvina Ocampo, cinco de Hernández, dos de Mansilla y tres de Gallardo.

Si falta una pista o el navegador no decodifica Opus, el juego usa el locutor anterior y las voces locales de español disponibles.

## Voces y golpes · 0.37

En **Práctica** pulsá **N** para silenciar la música y **6** para acercar a los dos personajes. Probá un golpe corto, una patada y un combo. El sonido del golpe se oye primero. La reacción llega una fracción de segundo después. En los combos, cada personaje hace una pausa entre exclamaciones. Los derribos tienen prioridad.

La versión 0.36 incorporó los impactos, pasos, roces y cierres de libro de [Kenney](https://kenney.nl/assets/impact-sounds) y [RPG Audio](https://kenney.nl/assets/rpg-audio). La 0.37 suma 17 tomas de esfuerzo y dolor. Se ajustaron los silencios, el volumen y el tono según el personaje. Las frases habladas y el locutor siguen usando el sistema anterior.

### Créditos de las grabaciones

Las tomas provienen de bancos de sonido con licencia [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Son interpretaciones genéricas de combate.

- Voice clips by Brandon Song · [Male Adventurer RPG](https://opengameart.org/content/voice-clip-pack-male-adventurer-rpg). Tomas 0, 2, 3, 4, 15 y 16.
- [HaelDB](https://opengameart.org/content/male-gruntyelling-sounds) · Tomas 13, 14, 17 y 18.
- [cicifyre](https://opengameart.org/content/female-rpg-voice-starter-pack) · Tomas 8 a 12.
- [AuraVoice / Nocturnal_Vanguard](https://opengameart.org/content/female-hurt-grunts-groans) · Tomas 6 y 7.

Se usaron [recortes de las grabaciones CC0](https://github.com/osdeving/borrow-fighters/blob/479c751941390ac5735c906e9a0cdfe13367fd9c/assets/audio/ATTRIBUTION.md) y [dos originales de HaelDB](https://github.com/transitive-bullshit/ai-safety-doom/tree/main/public/game/audio/sources). El archivo `gestos37.js` contiene las tomas editadas en mono a 16 kHz con compresión logarítmica de 8 bits. Se distribuye junto a `index.html` en la web y se incrusta en el archivo sin conexión. Si falta ese archivo en la web, se activa la síntesis de respaldo.

## Especiales, remates y combate · 0.35

Para probar los cambios, entrá a **Práctica** con **Q**. Con **6** acercás a los dos luchadores. **T** cambia la conducta del rival. Probá una patada voladora contra la guardia alta y después contra un rival quieto. Si bloquea, el atacante rebota. Si conecta, frena y recoge la pierna.

| Ataque en el aire | Individual | J1 local | J2 local | Mando |
|---|---|---|---|---|
| Patada voladora | I | G | K | B |
| Patada en picada | K o S + I | V o S + G | I o ↓ + K | Y o ↓ + B |
| Puño descendente | J o S + U | H o S + F | L o ↓ + J | X o ↓ + A |

Saltá con **W** (J2 y mando usan **↑**). Para la picada y el puño descendente necesitás altura. En el suelo, **S + I** sigue siendo el barrido y **S + U** el gancho.

- La guardia puede cambiar de altura al absorber un golpe sin acortar la recuperación. Al bloquear un golpe común, se descartan los siguientes golpes de la serie que ya estuvieran en espera.
- El motor reconoce el combo propio si los tres botones se pulsan en orden antes de que empiece el siguiente cuadro. Con un solo botón se ejecuta únicamente el golpe correspondiente.
- Los 37 especiales dejan rastros del material que golpea al rival. En **El Aleph**, las seis apariciones llegan a distintas alturas. En **El limonero real**, el fruto rebota contra la guardia o estalla y deja gotas al caer el rival.
- Los 27 remates tienen un acento visual sincronizado con el desenlace. En **El libro de arena**, las hojas mantienen la ilustración y el número mientras giran. Los textos se leen desde ambos lados.
- En Práctica, **5** abre la ventana de cuatro segundos para ensayar el remate. Las teclas y la distancia aparecen en pantalla. Si pasa el tiempo, el rival cae.

## Música de los veinte escenarios · 0.34

Desde la portada, pulsá **G** y recorré los escenarios con **A** y **D**. Para escuchar los dos temas de la maqueta, buscá **14 · La biblioteca** y **18 · La imprenta**. Con **C** saltás al cine de barrio. **N** apaga o enciende la música y **M** controla todo el sonido.

Pulsá **T** para alternar entre **Inicio**, **Tensión**, **Límite** y **Auto**. En Auto, el arreglo cambia cada ocho compases. En las peleas, el juego sigue la vida del luchador más herido.

- **Inicio** presenta el motivo principal. En Práctica se mantiene este nivel.
- **Tensión** suma una segunda voz y percusión cuando quedan 55 puntos de vida o menos. A partir del segundo asalto se arranca en este nivel.
- **Límite** entra con 25 puntos de vida o menos. Se aceleran el pulso y el acompañamiento sin interrumpir la melodía.

En el duelo final de Arcade, una guitarra eléctrica repite una figura grave sobre la música del escenario. La música deja espacio a las voces y los impactos. Los instrumentos se sintetizan en el juego, también sin conexión.

## Impactos y rivales · 0.33

- En **Práctica** probá **U** al rostro, **J** al cuerpo, **K** a la pierna e **I** para la patada alta. En el suelo, **S + U** hace el gancho y **S + I** el barrido. Prestá atención al punto de contacto, al apoyo de los pies y al tiempo que tarda el rival en enderezarse.
- En un duelo contra la computadora, Arlt busca acortar distancia. Piglia puede esperar una patada para bloquear y responder. Aira alterna saltos cortos, esquivas y entradas bajas. Fogwill puede quedarse quieto para provocarte. Si te anticipás, podés interrumpirlo.
- Cada escritor tiene preferencias de distancia, defensa y respuesta. La CPU observa ataques visibles y puede equivocarse. Su memoria de movimientos se reinicia al comenzar cada asalto. La partida guardada, los controles, el daño y las reglas para desbloquear a Borges se conservan.

## Retratos y movimientos · 0.32

Arlt, Fogwill, Saer, Marechal, Puig, Storni, Silvina Ocampo, Victoria Ocampo y Mujica Láinez tienen nuevos retratos y gestos de guardia, esfuerzo y reacción al golpe. Algunas posturas con la cara tapada, los giros en el suelo y las caídas conservan la toma original.

En **Práctica** elegí a Arlt contra Fogwill. Mirando a la derecha, avanzá con **D** y pulsá **I** para la patada. Para la voladora, saltá con **D + W** y pulsá **I** en el aire. Probá **S + I** en el suelo para ver el barrido y cómo se levanta el rival.

Los veinte personajes tienen ajustes de movimiento. Se mantienen los controles, el daño, las ventanas de impacto, las partidas guardadas y el desbloqueo de Borges al ganar Arcade.

## Ricardo Piglia · 0.31

- En la selección, Piglia ocupa la cuarta casilla de la última fila. Desde Sarmiento, pulsá ↑ y luego ← dos veces. Al confirmar, elegí a Arlt para ver el diálogo entre los dos.
- La presentación y la victoria recuperan el cuaderno. Piglia lo abre, lee y vuelve a levantar la mirada. En la pelea queda con las manos libres. La ficha y las seis expresiones se aplican a las ilustraciones existentes del personaje.
- En Práctica, mirando hacia la derecha, pulsá **S S D I** para *Plata quemada*. Cada billete coincide con un movimiento del brazo. El tercero derriba. Para *La ciudad ausente*, usá **A S A J**. Si Piglia mira hacia la izquierda, intercambiá **A** y **D**.
- El cambio es visual. El alcance, los tiempos, el daño y la partida guardada se conservan. Borges sigue bloqueado hasta ganar Arcade.

## Combate, personajes y música · 0.30

- Para saltar hacia la derecha presioná **D + W**. Usá **I** para la patada voladora y **K** para la picada. Podés pulsar el salto y el ataque en el mismo instante. Para acertar desde más lejos, esperá a estar cerca del punto más alto. Los ataques aéreos pendientes se descartan al tocar el piso.
- Pulsá **V** para comparar las animaciones. Buscá las muestras 02, 03, 11, 12 y 13. Usá **S** para bajar la velocidad, **Espacio** para pausar y la coma o el punto para ir cuadro por cuadro.
- Los 20 personajes tienen distintas posturas de guardia, gestos de desafío y tiempos de caída si nadie ejecuta el remate. Se ajustó el encuadre de los retratos existentes. Probá también los gajos de El limonero real y las órbitas de El Aleph.
- En la portada, **G** abre los escenarios con su música. Cambiá de escenario con **A** y **D**. Con **N** podés escuchar solamente el ambiente. **M** silencia todo el juego.
- **H** abre la galería. Elegí al personaje y pulsá **Enter** para mostrar sus frases. Probá con **1**, **2** y **3** o haciendo clic en el texto. **F2** activa o desactiva los parlamentos.
- El juego incorpora los anuncios y parlamentos en español argentino. Las voces locales sirven de respaldo.
- El progreso de Arcade y los finales se conservan en el mismo navegador y la misma dirección. Borges sigue bloqueado en todos los modos hasta que ganes Arcade.

[Resultados de las pruebas y comparación con la versión 0.29](Balance_v030.md)

## Finales y diálogos · 0.29

**Hernández, Sarmiento y Borges** son los jefes de los duelos 8, 9 y 10. Al vencer a cada uno en Arcade lo habilitás para todos los modos, incluida Práctica. Los tres quedan reservados para el final al elegir al primer rival de Arcade. Si ya tenías a Borges, lo conservás. Las rutas guardadas de cinco duelos siguen hasta su final original.

Al terminar Arcade aparece una historia del personaje con el que ganaste. Pulsá **Enter** o **A** en el mando para pasar al resultado. Hay 23 finales. Para leer el de Borges, una vez habilitado, completá Arcade con él y enfrentá a su doble.

Desde la portada, abrí **Finales** con **H**, **L3** o un clic. Usá las flechas, la cruceta o los números para elegir una ficha. El rombo marca los finales obtenidos. Alterná entre el final y las frases con **Enter** o **A**. Volvé con **Esc** o **B**.

El progreso se guarda por navegador y dirección del juego. Las versiones anteriores guardaban el autor del mejor puntaje por dificultad. Cuando el récord acredita la victoria, la galería recupera ese final. Si el navegador impide guardar, los premios nuevos duran hasta que cierres o recargues la pestaña.

Las historias y los diálogos son ficciones del juego. La entrada de Arlt retoma la frase de la planilla del proyecto. Cada personaje tiene una entrada, una provocación y una frase de victoria. Hay 19 diálogos de apertura para parejas concretas. Probá con las hermanas Ocampo, Sarmiento y Hernández o Arlt y Piglia. En combate, cuando un golpe deja al rival con la mitad de la vida o menos, la provocación aparece al pie del escenario una vez por asalto y por personaje.

Se ajustaron los encuadres de los retratos, el apoyo al lanzar y recuperar varios especiales, la iluminación y los restos que deja el impacto. Se conserva la voz en español, con menos eco y un ajuste de intensidad por apellido. El daño y el alcance se mantienen.

## Nueva presentación y equilibrio · 0.28

Sarmiento y Pizarnik abren la portada. Con **↑ ↓** elegís el modo. En **Contra la computadora** y **Arcade**, usá **← →** para elegir la dificultad. La selección muestra un retrato ampliado del escritor, su habilidad y sus valores de avance, retroceso y salto. En Arcade, el rombo dorado de una ficha señala una variante desbloqueada.

### Cómo leer el combate

Cada rombo iluminado junto al nombre indica un asalto ganado. Con dos ganás el duelo. La barra de vida tiene diez divisiones y cambia de color al llegar a 25 puntos. La línea delgada muestra cuánto falta para recuperar el especial. El reloj se pone rojo en los últimos diez segundos. Las transiciones breves se omiten con la preferencia de movimiento reducido del sistema.

### Qué cambia al jugar

- Las series de tres golpes comunes de pie sin oportunidad de respuesta tienen un límite de 34 puntos. El límite deja afuera los ataques aéreos y los especiales.
- En combate, el especial de Saer se recupera en 5,35 segundos. Viñas, Aira y Marechal tardan unos 4 segundos. La recarga de los demás es de 4,5 segundos, antes de aplicar bonificaciones. En Práctica se mantiene la recarga rápida.
- En los duelos comunes, Borges tarda más en volver a convocar a sus aliados. El primer ataque del montonero se demora y su facón quita 8 puntos. Cuando Borges es el jefe de Arcade conserva su ataque de 11 puntos y la pinza de hasta 19.
- La cruceta tiene prioridad sobre la palanca. Las pequeñas oscilaciones del eje ya no deberían repetir direcciones. Podés mantener un botón desde el teclado y el mando a la vez sin generar dos ataques. En la portada **LT** abre los remates y **RB** los récords.

[Consultar las pruebas por personaje y dificultad](Balance_v028.md)

## Arcade y los tres jefes · 0.43

Elegí tu personaje y tu primer rival. En la pantalla de la ruta se ven los diez duelos, con el siguiente rival marcado en celeste. Confirmá con **Enter** o **A** del mando. Con **Esc** o **B** volvés a la portada. Cada duelo se juega al mejor de tres asaltos. La revancha entre asaltos sigue siendo automática.

### Dos desafíos secretos

| Condición | Duelo opcional | Premio si ganás |
|---|---|---|
| Ganá 2 a 0 el segundo duelo | Silvina Ocampo | **La fotógrafa** prolonga la inmovilización de Instantánea de 1,2 a 1,6 segundos. |
| Ganá 2 a 0 el cuarto duelo | Adolfo Bioy Casares | **El inventor** reduce en 0,75 segundos la recarga de La máquina de Morel por cada impacto sin bloqueo de la proyección. |

Usá **← →** para aceptar o seguir la ruta y confirmá con **Enter** o **A**. Podés perder el desafío o saltearlo sin retroceder. El juego guarda también los asaltos de un desafío en curso. Al volver a elegir personaje en Arcade, buscá el rombo dorado. **Espacio** o **X** del mando eligen la variante y **Enter** o **A** eligen al personaje habitual. Las variantes mantienen los comandos de la versión original.

En la portada, **R** o **RB** abre los récords por dificultad. Cada duelo principal ganado suma 1000 puntos y la vida que conservaste en el último asalto. El 2 a 0 suma 250 más. Un desafío ganado vale 500. Perder un duelo principal resta hasta 200 puntos. El récord se registra al derrotar a Borges. Podés retomar las partidas anteriores. Los puntos se cuentan desde la actualización. Cada navegador y dirección web conserva sus propios datos.

### Cómo pelear contra Borges

- Cuando se anuncie la convocatoria, conectá un golpe antes de que se llene la barra. Si aparece Silvina, salí del marco antes del flash. Si aparece Bioy, mirá la línea dorada del piso para anticipar dónde golpeará tu proyección.
- Con 35 puntos de vida o menos, Borges se desdobla. El enciclopédico se cubre arriba con el bastón mientras el montonero busca tu espalda. Una barrida puede abrir la defensa. Los dos comparten la vida.
- Cuando veas **LIBRO + FACÓN**, mantené **O** o **LT**, saltá o golpeá al más cercano antes de que se cierre la pinza. La defensa cubre los dos lados. Si te alcanzan ambos, recibís un solo impacto de 19 puntos de base. Si te alcanza uno, son 11.
- Al ganar el quinto duelo, desbloqueás a Borges. El premio se aplica también a Práctica.

## Movimiento y sonido · 0.26

Para comparar la marcha pulsá **V** en la portada, esperá la carga y elegí **02** con **→**. Probá con Piglia o Cortázar. Las flechas verticales cambian de personaje. A la izquierda se ve la versión 0.25 y a la derecha la 0.26. **S** reduce la velocidad. **Espacio** pausa y la coma y el punto permiten revisar los cuadros de a uno.

| Muestra | Qué mirar |
|---|---|
| 02 | La distancia que recorre cada pie mientras el otro sostiene el peso. |
| 06 | El cambio de apoyo antes de extender la pierna en el barrido. |
| 09 y 10 | El torso retrocede al recibir un golpe alto y se pliega al recibirlo en el abdomen. |
| 11 | Las piernas ceden, el cuerpo rebota y el rival se incorpora. |
| 12 y 13 | La rodilla se recoge al final de la voladora o la picada. |

La guardia combina la inclinación del torso con un ritmo de respiración propio. Los 18 escritores que caminaban alternando poses completas ahora apoyan cada pie según el recorrido real. Sarmiento y Pizarnik conservan su marcha articulada. Los cuadros se calculan a partir de las láminas existentes. Las teclas, el daño, los tiempos de contacto y el guardado de Arcade se mantienen.

La presentación de cada asalto reúne a los rivales y el escenario. En Arcade, leé la pista sobre el oponente. Al ganar el duelo aparece un emblema animado propio de cada personaje. La celebración permite elegir la revancha de inmediato.

Cada escenario tiene su propia música. En Práctica, la música mantiene su ritmo. **N** alterna la música y **M** silencia todo el juego. Para distinguir las pisadas y los aterrizajes sobre madera, papel y agua, probá apagar solo la música.

En *El libro de arena* las hojas se curvan, proyectan una sombra y suenan al girar. En *El limonero real* el primer impacto deja una onda amarilla a ras del piso. Los especiales tienen un destello de color y los remates llevan acentos sincronizados con sus momentos de impacto.

## Combos y rivales · 0.25

Elegí **Práctica** en la portada y seleccioná a los dos escritores. Pulsá **6** para empezar a corta distancia. Soltá las direcciones y marcá los tres golpes seguidos, uno por vez. Cada botón se ilumina al acertar. Si fallás, pulsá **6** y probá de nuevo. Con **Z** o **LB** consultás la combinación de cada personaje junto a sus especiales.

Con Sarmiento probá **U, J, I**. El primer puño entra arriba, el segundo va al cuerpo y la patada final aleja al rival. Pizarnik alterna **U, K, U** y lo levanta con el último puño. Con Silvina Ocampo, **J, U, K** termina quitándole el apoyo. Las series comunes **U, I, J** y **J, J, S + I** siguen disponibles.

En **Contra la computadora** y **Arcade**, usá las flechas horizontales de la portada para elegir Fácil, Normal o Difícil. En Arcade, cada duelo sube la dificultad. El rival puede recordar hasta seis acciones recientes durante el asalto. Si insistís con una patada baja, puede agacharse antes de tu siguiente ataque. Probá un agarre para sorprenderlo. Si saltás seguido, puede esperarte con un gancho. La memoria se borra al comenzar otro asalto.

La velocidad de desplazamiento conserva los valores de cada ficha. El alcance de los ataques de pie y la fuerza del gancho, la patada baja y la barrida dependen del escritor. Las diferencias rigen para ambos lados. En el visor **V**, las muestras **12** y **13** comparan el vuelo y la recogida de la pierna en las dos últimas versiones.

[Ver los 20 combos y sus controles](Guia_v035.md#las-veinte-combinaciones)

## Cuatro botones de ataque · 0.24

Con la mano derecha, usá **U** e **I** para el puño y la patada altos. Una fila más abajo, **J** y **K** atacan al cuerpo y a la pierna. **O** bloquea de pie y **P** agarra o permite escapar de una toma.

- **S + U** da un gancho ascendente. A corta distancia levanta al rival. Si falla, quedás expuesto hasta recuperar la guardia.
- **K** da una patada baja rápida. **S + I** barre las piernas y derriba. En el aire, **J** da el puño descendente y **K** la patada en picada.
- **Adelante + J** da un cruzado. También sale al encadenar dos puños bajos o al cerrar la serie **U, I, J**.
- En modo individual, las combinaciones de especiales y remates que terminaban en **O** ahora terminan en **J**. Consultá las listas con **Z** y **B**.
- En el visor **V**, las muestras **14** y **15** comparan puños y patadas a la misma escala. Pulsá **S** para verlos más despacio.

## Movimiento y escenarios · 0.23

Desde la portada pulsá **V**. Elegí **02 · Paso y retroceso** o **03 · Salto**. Con las flechas verticales alternás entre los personajes. En la muestra 03 de Sarmiento y Pizarnik se compara la 0.22 con la 0.23. Pulsá **S** para bajar la velocidad o **Espacio** para pausar. La coma y el punto permiten revisar el apoyo de cada pie cuadro por cuadro.

En esta prueba, los dos personajes flexionan las piernas al tomar impulso y amortiguan la caída al tocar el piso. Durante la marcha, una pierna sostiene el peso mientras la otra se adelanta. Desde la 0.25, los otros 18 también flexionan las piernas al despegar y al aterrizar.

Con **G** abrís la galería de los 20 escenarios. Elegí uno con las flechas y pulsá **I** para simular un impacto. **Enter** oculta los títulos. Probá el cuarto inundado, la biblioteca y el jardín de San Isidro. En combate, el fondo sigue a los jugadores, los golpes iluminan la escena y la intensidad de la reacción del suelo depende de cómo caen. Se conservan el daño, las distancias y los tiempos de recuperación.

## Del golpe a la guardia · 0.22

Desde la portada pulsá **V**. Elegí **11 · Caída y recuperación** con las flechas horizontales. La comparación de la caída ahora muestra las versiones 0.25 y 0.26. Fijate en el momento en que el personaje se apoya en una mano, recoge las piernas y vuelve a ponerse de pie. Para comparar los mismos cuadros con otro personaje usá **↑** o **↓**.

Con **S** pasás a media velocidad y con otra pulsación, a un cuarto. Pulsá **Espacio** para pausar. La coma retrocede un cuadro y el punto avanza uno. Con **R** volvés al inicio de la secuencia.

También podés comparar el directo (**01**), la patada frontal (**04**), el puño bajo (**05**), el barrido (**06**), la guardia (**07**), la combinación de puños (**08**) y las reacciones al golpe (**09 y 10**). Los ajustes usan las láminas existentes. Las ventanas para acertar, cubrirte y encadenar golpes se mantienen.

## Los cinco duelos de Arcade · 0.21

Antes del primer asalto aparece una pista sobre el rival. Podés volver a leerla en pausa con **Esc**. Desde la 0.25, la computadora puede reconocer repeticiones desde el primer duelo. Alterná alturas y dejá que el rival falle para contraatacar.

**Borges** se fija en tus ataques recientes para elegir a quién convocar. Bioy puede repetirlos y Silvina puede inmovilizarte con el flash. Cuando veas el nombre del aliado, tenés hasta que se llene la barra para acertarle un golpe a Borges. Si lo bloquea, la convocatoria sigue.

A distancia, cubrite de *El Aleph*. Con 35 puntos de vida o menos, el Borges enciclopédico puede arrojarte libros mientras el montonero busca tu espalda. Cuando aparezca **FACÓN**, saltá o cubrite. Los dos Borges comparten una sola barra de vida.

## Continuar una partida de Arcade

Elegí **Arcade → Continuar partida**. El juego guarda el personaje, los rivales, la dificultad, el escenario y el marcador al terminar cada asalto. Si cerrás en medio de uno, volvés al inicio de ese asalto. Usá el mismo navegador, perfil y enlace. Empezar otro Arcade reemplaza la partida cuando comienza el primer duelo.

## Desarrollo

Desde la raíz del repositorio, con Python 3 y Node.js disponibles, ejecutá estos comandos.

```sh
python3 web.py
node controles12.cjs
node prueba13.cjs
node prueba14.cjs
node prueba16.cjs
node prueba17.cjs
node prueba18.cjs
node prueba19.cjs
node prueba20.cjs
node pruebaCarga20.cjs
node prueba21.cjs
node prueba22.cjs
node prueba23.cjs
node prueba24.cjs
node prueba25.cjs
node prueba26.cjs
node prueba37.cjs
node prueba38.cjs
node prueba39.cjs
node prueba40.cjs
node prueba41.cjs
node prueba42.cjs
node prueba42.cjs arcade 108
node prueba48.cjs
```

El sitio estático se genera en `dist/`. Se sirve por HTTP con esa carpeta como raíz. La rama `gh-pages` contiene la distribución pública. La compilación web no requiere claves ni consultas a Drive.

Para generar la versión de un solo archivo que funciona sin conexión, ejecutá `python3 recursos.py recuperar` y después `python3 preparar.py`. El archivo de salida es `Letra_muerta_v049.html`. Consultá `Guia_v035.md` para los controles y `LEEME.md` para los guiones de prueba y video.

## Cómo actualizar

- Los archivos JavaScript en la raíz contienen el motor. La lista ordenada de módulos en `preparar.py` se comparte entre las dos compilaciones.
- Las imágenes están en `recursos/`. Si cambiás una plancha, primero reconstruí `arte.json` con `python3 recursos.py recuperar`, ejecutá el conversor correspondiente y luego `python3 recursos.py importar` para guardar los cambios. Revisá las diferencias del índice antes de confirmar la nueva versión.
- Para contrastar controles y movimientos con la planilla del proyecto, creá una carpeta `work` y usá `node listar.cjs`. El listado queda en `work/lista.json`. Actualizá la planilla y el enlace al video si cambia una animación.
- Las pruebas se ejecutan antes de guardar y publicar. La sincronización con el alojamiento privado es un paso separado. Los videos y los paquetes de descarga se conservan en Drive.
