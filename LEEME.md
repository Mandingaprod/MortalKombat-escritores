# Fuentes de Letra muerta 0.35

Para reconstruir el HTML en la carpeta descomprimida, ejecutá `python3 preparar.py`. No requiere conexión ni bibliotecas de Python externas. Los recursos gráficos comprimidos están en arte.json, los recortes y los apoyos en atlas.json y elenco.json, los estados del visor en muestras.json. La carpeta tipografias contiene las fuentes integradas. El compilador genera Letra_muerta_v035.html.

Para repetir las pruebas instalá Node.js y @napi-rs/canvas, creá el directorio work y ejecutá `node prueba9.cjs`, `node pruebaJefe.cjs`, `node muestra.cjs` y `node test.cjs`. Para regenerar las secuencias del visor usá `node muestras.cjs` y recompilá el HTML. Los videos requieren FFmpeg. Ejecutá `sh video.sh remates Duelos_y_remates_v09.mp4` y después `sh video.sh elenco Elenco_v09.mp4`. Ambos usan los mismos archivos temporales.

La tabla finales9 en remates.js vincula cada remate con sus teclas y distancia. Tanto el juego como el índice usan esa tabla. limit9 define cuántos pasos de 1/60 s dura la oportunidad. El control del marcador y los empates está en combate.js. La selección de imágenes nuevas está en elenco.js y la referencia de Sarmiento en sarmiento.js.

Para volver a preparar los gráficos desde los PNG de Planchas_v09.zip, descomprimí el archivo junto a estas fuentes, creá work y original, copiá arte.json como original/arte.json, instalá sharp, vaciá los WebP de caché en work si cambiaste los originales y ejecutá `node catalogo.cjs`. Para un cambio de código basta con el compilador de Python.

La lista real de comandos está en tecnicas.js. El lector de mandos está en mando.js. Para probar mandos virtuales y comandos de teclado ejecutá `node pruebaMandos.cjs`. Los dibujos de los ataques y los finales revisados están en efectos9.js. El video de los cambios se genera con `sh video.sh novedades Especiales_v09.mp4`.

La voz comprimida está en voz.json. La compilación habitual utiliza estos audios sin instalar herramientas de sonido. El listado de comandos se obtiene con `node listar.cjs`.


En esta entrega, cuerpo.js reúne los agarres y el control de la computadora. taller.js contiene la práctica guiada, y rocambole.js los efectos de Arlt y Piglia. Sus planchas PNG se incluyen en este ZIP. Tras modificar esas dos planchas, usá node recorte.cjs con sharp instalado y luego python3 preparar.py. Las planchas anteriores siguen en la carpeta 0.9.

Ejecutá node combate10.cjs para probar las novedades y sh video10.sh demo Combate_v010.mp4 para reconstruir la muestra. Los guiones de video comparten archivos temporales. Corré uno por vez. Usá la carpeta work para las capturas de prueba.

La versión 0.11 incorpora estilos.js y ambiente.js. El primero define los parámetros y rasgos de cada luchador. El segundo gestiona la galería, los efectos visuales y el audio ambiental. La galería no usa el generador aleatorio de los combates.

Con el HTML ya reconstruido, ejecutá node pruebas11.cjs para comprobar los rasgos de los 20 personajes en ambas orientaciones y node paisajes.cjs para recorrer los 20 escenarios. Usá sh video11.sh demo Estilos_y_escenarios_v011.mp4 para regenerar el video. Los videos anteriores se conservan en sus respectivas carpetas. El HTML es autónomo y no necesita conexión.

## Versión 0.12

El HTML se compila directamente con Python 3. Para los ensayos, creá la carpeta work si todavía no existe. Las pruebas de controles y del torneo solo necesitan Node.js.

- ritmo.js contiene las transiciones, los dos combos, la esquiva y los ataques descendentes. combate.js resuelve impactos, cuerpo.js toma decisiones para la computadora y jefe.js regula las convocatorias de Borges.
- cine.js dibuja los planos del corto y ambiente.js controla la reproducción en el escenario. Los recursos ya están integrados en arte.json. Si modificás andes.png o tren.png, instalá sharp y ejecutá `node cine.cjs` antes de compilar.
- `node controles12.cjs` verifica 360 casos. `node torneo.cjs . 5 work/duelos.json` simula 5.700 asaltos con el código de la versión instalada. El ZIP incluye los resultados de referencia de la versión 0.12 en resultados_v012.json. Cada fila de rounds registra nivel, índices de ambos personajes, ganador (−1 si hubo empate), pasos, vidas finales e indicador de tiempo agotado. Los índices empiezan en cero y corresponden a info.
- Para generar las capturas, ejecutá `node mirar.cjs` después de compilar. El video se reconstruye con `sh video12.sh demo Cine_y_combate_v012.mp4`. Se necesitan @napi-rs/canvas y FFmpeg con H.264 y AAC.

## Versión 0.13

El nuevo especial de Cortázar usa sueter.js, Sueter.png y la entrada de tecnicas.js. Podés editar los tiempos en sueter.js. Si reemplazás la plancha original, ejecutá `node lana.cjs` con sharp instalado para actualizar arte.json. Ejecutá `python3 preparar.py` para compilar el juego.

Con `node prueba13.cjs` verificás el especial contra los 20 personajes, el bloqueo, la liberación, el golpe de cierre y Pasaje. Para regenerar el video, creá el directorio work y ejecutá `sh video13.sh demo No_se_culpe_a_nadie_v013.mp4` con FFmpeg y @napi-rs/canvas disponibles.

## Versión 0.14

visitas.js contiene las apariciones de las maestras y los hombrecitos, el dibujo del azulejo y los momentos de contacto. combate.js resuelve las guardias, los puntos y las caídas. Las secuencias están en tecnicas.js. Si modificás las planchas Maestras.png o Azulejo.png, usá `node planchas14.cjs` con sharp instalado. Compilá con `python3 preparar.py`.

Ejecutá `node prueba14.cjs` para comprobar los dos especiales y sus defensas. Las pruebas anteriores se pueden repetir con `node prueba13.cjs` y `node controles12.cjs`. Para volver a generar el video, creá el directorio work y ejecutá `sh video14.sh demo Maestras_y_azulejos_v014.mp4` con FFmpeg y @napi-rs/canvas.

## Versión 0.15

Azulejo.png reúne el esmalte intacto y cinco posturas del dibujo azul. En visitas.js, pared14 dibuja la figura sobre la pieza, ruta15 calcula el recorrido hasta el rival y regreso15 la devuelve al marco. Los golpes mantienen su tiempo original. El azulejo empieza a verse durante la preparación. Si interrumpen el ataque en esos primeros instantes, se cancela la aparición.

Para reconstruir el HTML, ejecutá `python3 preparar.py`. Si editaste la imagen, usá antes `node planchas14.cjs` con sharp instalado. Para probar los golpes usá `node prueba14.cjs`. Para el video creá la carpeta work y ejecutá `sh video15.sh demo El_hombrecito_del_azulejo_v015.mp4` con FFmpeg y @napi-rs/canvas.

## Versión 0.16

lluvia.js define las palabras, el lugar de caída, los tiempos de impacto y las letras que se dispersan. El dibujo usa la tipografía integrada en el HTML. combate.js resuelve los impactos y las guardias, cuerpo.js incorpora la respuesta de la computadora y tecnicas.js contiene la combinación.

Ejecutá `python3 preparar.py` para compilar y `node prueba16.cjs` para verificar los 720 casos. Para reconstruir el video, creá el directorio work y ejecutá `sh video16.sh demo Pizarnik_Pero_hace_tanta_soledad_v016.mp4` con FFmpeg y @napi-rs/canvas.

## Versión 0.17

El locutor usa la voz sintética masculina em_santa de Kokoro 82M v1.0, con un guion fonético en español para los veinte nombres y los cuatro avisos. El acento de cada palabra se ajusta en `locucion.py`. Los nombres visibles siguen en `menus.js`. La licencia de Flite corresponde a las versiones anteriores.

Para regenerar la locución en un entorno Python 3.12, instalá NumPy, SciPy, onnxruntime 1.32.0 y praat-parselmouth 0.4.7. Ejecutá `python3 locucion.py`. La primera ejecución requiere conexión para descargar el modelo, la voz y el vocabulario a `work/modelo`. El script controla las sumas SHA-256. Verificá los recortes de Arlt, Puig y Cruz si modificás esos textos.

`node prueba17.cjs` prueba la decodificación, la asignación de voces, la duración, el volumen y el silencio. Para escuchar el resultado tal como se reproduce en el juego, usá `ffmpeg -f f32le -ar 24000 -ac 1 -i work/Elenco.f32 Elenco.wav`. El archivo `work/Muestra.f32` contiene una selección breve.

## Versión 0.18

La patada horizontal y la picada comparten sus fases de impacto con la pose del visor. Los pivotes de la cadera, la rodilla y el talón están en `voladoras.js`. Las dos comparaciones usan la trayectoria actual y sincronizan el momento de extensión de la versión previa.

Después de modificar los tiempos de ataque, la gravedad o el salto de un personaje, ejecutá `node muestras18.cjs` para volver a registrar los 40 saltos en `saltos18.json` antes de compilar. Ejecutá `node prueba18.cjs` para probar las dos direcciones, la guardia, el alcance, los choques en el aire y el aterrizaje. Para reconstruir el video, compilá el HTML y ejecutá `sh video18.sh demo Patadas_voladoras_v018.mp4` con FFmpeg y @napi-rs/canvas disponibles.

## Versión 0.20

- El HTML portátil se genera con `python3 preparar.py`. Para la web, reconstruí los recursos con `python3 recursos.py importar` si solo tenés arte.json y usá `python3 web.py`. Serví todo dist/ por HTTP, incluida la pista de voz voz.json.
- `node prueba20.cjs` prueba las combinaciones rápidas, la guardia y la reanudación de Arcade. `node pruebaCarga20.cjs` comprueba que los recursos previstos para cada duelo incluyan las planchas utilizadas por los especiales, los remates y el visor.
- Con el HTML compilado y @napi-rs/canvas instalado, ejecutá `node pruebaJefe.cjs` para comprobar el jefe final. Para recrear el video, creá la carpeta work y ejecutá `sh video20.sh demo Combate_y_Arcade_v020.mp4` con FFmpeg disponible.

## Versión 0.21

La curva de Arcade y los consejos por rival están en `rival21.js`. El controlador aplica esos perfiles solo al segundo luchador en Arcade. Las reglas de daño, las barras de vida y el formato de las partidas guardadas se mantienen.

- `node prueba21.cjs` comprueba una partida 0.20, los perfiles, la memoria de ataques y la convocatoria, interrupción y división de Borges.
- `node medir21.cjs . 18 resultado.json` simula 5130 asaltos con semillas fijas. Para comparar otra versión, sustituí el punto por la carpeta de sus fuentes.
- `balance_v021.json` conserva las dos mediciones. Son resultados de una simulación contra un controlador fijo. Hacen falta partidas con personas para evaluar la dificultad percibida.

## Versión 0.22

`continuidad22.js` dibuja una sola pose por personaje. El giro usa una escala uniforme. El apoyo vertical se interpola en una tabla de 17 ángulos por pose, medida una vez sobre la silueta sin fondo. El juego no necesita procesar la imagen en cada cuadro. Las variables de presentación `flex22` y `enlace22` se actualizan en la simulación y no se consultan para decidir impactos.

- `node prueba22.cjs` comprueba la geometría en ambas direcciones, las caídas en los extremos y la invariancia de los personajes al dibujar.
- `node medir21.cjs . 18 resultado.json` permite cotejar el balance con la sección v021 de `balance_v021.json`.
- Para regenerar los apoyos después de cambiar las imágenes, compilá el HTML, ejecutá `node medirApoyos22.cjs` con @napi-rs/canvas y volvé a compilar. Se incluye la tabla ya calculada.
- Para grabar la comparación, compilá el HTML, creá el directorio work y ejecutá `node video22.cjs` con @napi-rs/canvas y FFmpeg. El resultado es Combate_v022.mp4.

## Versión 0.23

- `pasos23.js` articula las figuras de guardia de Sarmiento y Pizarnik a partir de los puntos medidos en cada lámina. La fase del paso se calcula después de separar a los rivales. El visor la reconstruye aunque se recorran los cuadros hacia atrás.
- `escena23.js` define el origen y el color de la luz, el material y la reflectancia de cada escenario. Las reacciones del suelo usan el reloj de simulación. En la galería, la tecla I lanza una muestra de la misma reacción.
- Ejecutá `node prueba23.cjs` para verificar los apoyos en ambas direcciones, los saltos y la galería. Con el HTML compilado, la carpeta work creada, @napi-rs/canvas y FFmpeg, ejecutá `node video23.cjs` para grabar Combate_v023.mp4.

## Versión 0.24

- El traductor de entradas de mando.js asigna U, I, J y K a cuatro ataques. El lector de tecnicas.js reconoce la secuencia de direcciones antes de interpretar la última tecla como ataque común. Los índices Z y B mantienen las mismas direcciones y usan J para las recetas que terminaban en O.
- ataques24.js usa las planchas de puño y patada del elenco para el gancho y la patada baja. combate.js define su alcance, duración y efecto.
- Ejecutá `node prueba24.cjs` para comprobar los dos lados, el modo individual, el teclado compartido y ambos mandos simulados. `node pruebaMandos.cjs` verifica también las entradas analógicas y la desconexión del dispositivo.
- Con el HTML compilado, la carpeta work creada, @napi-rs/canvas y FFmpeg, ejecutá `node video24.cjs` para grabar Combate_v024.mp4.

## Versión 0.25

- duelo25.js reúne los veinte combos, las diferencias de fuerza y alcance y las poses de transición. La memoria y las decisiones de la computadora se encuentran en rival25.js y cuerpo.js. La curva de Arcade se ajusta en rival21.js.
- Corré `node prueba25.cjs` para verificar entradas, bloqueos, memoria y series de la computadora. `node listar.cjs` incluye los botones de cada combo en work/lista.json. El video se genera con `node video25.cjs`.
- `node medir21.cjs . 18 balance_v025.json` reproduce 5.130 asaltos. Cada fila corresponde a un nivel y cada columna a un duelo, con 342 asaltos por casilla. J1 usa el controlador de Versus Normal. El porcentaje mide victorias del rival de Arcade contra esa referencia. No estima el rendimiento de personas reales.

## Versión 0.26

- En el repositorio se reconstruye el archivo de imágenes con `python3 recursos.py recuperar`. El ZIP ya incluye arte.json. En la carpeta descomprimida, ejecutá `python3 recursos.py importar` antes de generar la web o correr las pruebas de carga.
- Ejecutá `python3 web.py` para generar dist y `python3 preparar.py` para generar el HTML sin conexión.
- Con Node, `node prueba26.cjs` verifica apoyos, escenas, música y efectos. Las pruebas 18 a 25 comprueban las mecánicas. `node pruebaCarga20.cjs` comprueba las dependencias de las imágenes.
- Después de crear work y generar el HTML, `node video26.cjs` graba la demostración con @napi-rs/canvas y FFmpeg.

## Versión 0.27

- El recorrido, las variantes y el historial están en torneo27.js. arcade20.js mantiene el formato v1 y agrega campos opcionales. La partida se guarda al concluir cada asalto. Los récords se conservan por separado.
- doble27.js controla la llegada del jefe y la pinza. La comprobación final del impacto está en combate.js. La plancha enciclopedia se recorta por su canal alfa en carga20.js.
- Ejecutá `node prueba27.cjs` para simular tres recorridos y probar el ataque desde ambos lados, con y sin defensa. Las pruebas 20 a 26 y pruebaCarga20.cjs cubren las funciones previas.
- Para generar Combate_v027.mp4 compilá el HTML, instalá @napi-rs/canvas y FFmpeg, creá la carpeta work y ejecutá `node video27.cjs`. Las situaciones se preparan por separado para mostrar las respuestas del jefe.

## Versión 0.28

- visual28.js contiene la portada, la selección, los retratos de combate, el reloj, las barras y la transición. Se reutilizan las fotos de los personajes. La pantalla de inicio carga únicamente tres imágenes.
- Ejecutá `node prueba28.cjs` para probar los mandos simulados y las entradas mixtas. Balance_v028.md explica cómo comparar dos versiones. Las cifras exactas están en balance_v028.json.
- Para generar Combate_v028.mp4 usá `node video28.cjs` con el HTML compilado, @napi-rs/canvas, FFmpeg y la carpeta work.

## Versión 0.29

- `historias29.js` contiene los textos originales y la galería. El guardado de finales es independiente del recorrido y del premio de Borges.
- `detalle29.js` ajusta los apoyos, la iluminación de los especiales y las pistas en español de voz.json durante la reproducción.
- `node prueba29.cjs` prueba la selección, la persistencia y la campaña de cada autor. `node prueba27.cjs` prueba las tres dificultades y las rutas secretas.
- Para generar la muestra, compilá el HTML, creá la carpeta work y ejecutá `node video29.cjs` con @napi-rs/canvas y FFmpeg. La pelea final se prepara con un asalto a favor y el reloj abreviado.

## Versión 0.30

- Ejecutá `node prueba30.cjs` para verificar entradas simultáneas de ambos jugadores, el menú de frases con un sintetizador simulado, las partituras y los sonidos de combate. `node prueba17.cjs` comprueba las grabaciones integradas.
- `node musica30.cjs` genera los 20 MP3 y Musica_v030.zip con FFmpeg y Python. `node video30.cjs` requiere el HTML compilado, la carpeta work, FFmpeg y @napi-rs/canvas.
- movimiento30.js contiene las poses y efectos. voces30.js gestiona la síntesis local y partitura30.js define la música del combate y el visor de escenarios.

## Versión 0.31

En el repositorio, ejecutá `python3 recursos.py recuperar` antes de `python3 preparar.py`. La distribución sin conexión incluye arte.json. Desde el ZIP podés recuperar los WebP con `python3 recursos.py importar`. Para generar el sitio ejecutá `python3 web.py`.

`piglia31.js` define los anclajes de las seis expresiones en 48 poses y conserva las manos en primer plano. La web carga la lámina de expresiones junto al resto de los gráficos de Piglia. La composición se hace antes del duelo. `node prueba31.cjs` comprueba la carga web y las dos orientaciones de Plata quemada. Para reproducir la muestra, creá la carpeta work y ejecutá `node video31.cjs` con el HTML sin conexión compilado, @napi-rs/canvas y FFmpeg.

## Versión 0.32

Las tres láminas de expresiones se cargan según los personajes visibles. Cada ficha y cada plancha de combate se compone una sola vez al cargar. Los ajustes por autor y postura están en `retratos32.js`. Los cambios de apoyo y la transición al salto están en `movimiento32.js`, con las articulaciones de la patada aérea en `voladoras.js`.

Después de compilar con `python3 web.py`, ejecutá `node prueba32.cjs` para comprobar las caras y las patadas en ambas direcciones. El ensayo se divide en grupos de cuatro para acotar la memoria. Para recrear la muestra de cinco duelos, generá el HTML portátil, creá la carpeta `work` y ejecutá `node video32.cjs` con FFmpeg disponible.

## Versión 0.33

`contacto33.js` usa las puntas de las poses, medidas en píxeles de arena. `ataques24.js` articula la patada alta sobre la cadera y mantiene el apoyo de la otra pierna. En poses con ropa larga se solapan las máscaras de la tela. `rival33.js` distingue entre iniciativa y respuesta. La latencia, la oportunidad y el alcance se evalúan en el reloj del combate.

Con Node, ejecutá `node prueba33.cjs` para verificar contactos y decisiones. `node medir21.cjs . 12` hace 3420 simulaciones repartidas entre las tres dificultades y las cinco etapas. Compara cada CPU con un rival de referencia en Normal. Las tasas no representan probabilidades de victoria de una persona.

`node video33.cjs` recrea seis impactos a media velocidad y cuatro respuestas de la CPU con semillas fijas. Requiere el HTML portátil, la carpeta work, @napi-rs/canvas y FFmpeg. `node musica33.cjs` genera una maqueta estéreo independiente con FFmpeg.

## Versión 0.34

El catálogo y los motivos están en partitura30.js. Los arreglos, los niveles de tensión y los timbres de las veinte piezas están en partitura34.js. El motor comparte la síntesis con el disco y conserva las últimas 192 muestras de instrumentos. El HTML no descarga los MP3.

Ejecutá `node prueba34.cjs` para recorrer los veinte temas completos y comprobar las transiciones, la mezcla de voces y golpes y la pausa. Con Node, FFmpeg y Python 3, `node musica34.cjs` genera los MP3 estéreo, la muestra y el ZIP en work. El disco agrega un acorde de cierre y reverberación. En vivo la música vuelve a empezar sin ese final.

## Versión 0.35

Ejecutá `node prueba35.cjs` para comprobar los 37 comandos especiales, los materiales del impacto, los 27 remates, las series de tres botones y el rebote contra la guardia. Las pruebas incluyen ambos lados y ambos jugadores.

Después de generar el HTML portátil, `node galeria35.cjs` guarda 64 capturas en work/capturas35 y las reúne en work/Capturas_v035.zip. Requiere @napi-rs/canvas y Python 3. Los fondos, las posiciones iniciales y el proyectil que devuelve Victoria se preparan para la prueba.
