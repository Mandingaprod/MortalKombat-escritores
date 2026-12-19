# Letra muerta · Duelo de escritores

## [▶ Jugar en el navegador](https://rawcdn.githack.com/Mandingaprod/MortalKombat-escritores/a58031ece97612617a17785f2e7e5094e1ba96c1/index.html)

**Versión 0.19** · Si GitHack muestra un aviso, elegí **Open the page**. Esperá a que cargue la biblioteca y pulsá **Enter** para empezar o **Q** para practicar. No hace falta instalar nada.

Juego de combate en español para teclado o mando. El título es provisional. La versión 0.19 incluye 20 escritores, 37 comandos especiales, 27 remates y 20 escenarios. Los modos de dos jugadores comparten una computadora.

## Cómo jugar

En la portada pulsá **Q** para entrenar o **V** para ver los movimientos. Usá **A** y **D** para desplazarte, **W** para saltar, **S** para agacharte y **U**, **I** y **O** para atacar. Para la voladora pulsá **I** en el aire. Para bajar en picada, usá **S + I** cerca del punto más alto del salto.

En el visor (**V**), buscá los movimientos **09 a 11** para comparar las reacciones y caídas con las de la versión anterior.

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
```

El sitio estático se genera en `dist/`. Se sirve por HTTP con esa carpeta como raíz. La rama `gh-pages` contiene la distribución pública. La compilación web no requiere claves ni consultas a Drive.

Para generar la versión de un solo archivo que funciona sin conexión, ejecutá `python3 recursos.py recuperar` y después `python3 preparar.py`. El archivo de salida es `Letra_muerta_v019.html`. Consultá `Guia_v019.md` para los controles y `LEEME.md` para los guiones de prueba y video.

## Cómo actualizar

- Los archivos JavaScript en la raíz contienen el motor. La lista ordenada de módulos en `preparar.py` se comparte entre las dos compilaciones.
- Las imágenes están en `recursos/`. Si cambiás una plancha, primero reconstruí `arte.json` con `python3 recursos.py recuperar`, ejecutá el conversor correspondiente y luego `python3 recursos.py importar` para guardar los cambios. Revisá las diferencias del índice antes de confirmar la nueva versión.
- Para contrastar controles y movimientos con la planilla del proyecto, creá una carpeta `work` y usá `node listar.cjs`. El listado queda en `work/lista.json`. Actualizá la planilla y el enlace al video si cambia una animación.
- Las pruebas se ejecutan antes de guardar y publicar. La sincronización con el alojamiento privado es un paso separado. Los videos y los paquetes de descarga se conservan en Drive.
