# Balance de combate · 0.28

En los cruces entre los 20 escritores, la diferencia entre el mayor y el menor porcentaje de victorias bajó de 21,49 a 10,67 puntos porcentuales. Las cifras describen rivales automáticos. Las diferencias por dificultad son mayores que las del promedio general.

## Los 190 cruces

Cada pareja disputó seis asaltos por lado en cada dificultad, con las mismas semillas en las dos versiones. Son 6840 asaltos por versión y 684 por personaje. Los empates se incluyen en el total de asaltos jugados.

| Personaje | 0.27 | 0.28 | Fácil 0.28 | Normal 0.28 | Difícil 0.28 |
|---|---:|---:|---:|---:|---:|
| Sarmiento | 51,9 % | 48,7 % | 39,5 % | 46,9 % | 59,6 % |
| Pizarnik | 47,5 % | 44,3 % | 43,0 % | 43,9 % | 46,0 % |
| Cortázar | 44,0 % | 46,9 % | 44,7 % | 49,1 % | 46,9 % |
| Storni | 47,8 % | 49,3 % | 54,0 % | 46,9 % | 46,9 % |
| Viñas | 44,0 % | 50,0 % | 62,7 % | 44,3 % | 43,0 % |
| Arlt | 49,1 % | 48,0 % | 49,1 % | 43,9 % | 50,9 % |
| Borges | 63,7 % | 54,8 % | 52,6 % | 55,7 % | 56,1 % |
| Silvina Ocampo | 55,4 % | 50,4 % | 63,6 % | 49,1 % | 38,6 % |
| Victoria Ocampo | 48,8 % | 49,3 % | 48,2 % | 47,8 % | 51,8 % |
| Aira | 44,9 % | 49,6 % | 51,3 % | 53,5 % | 43,9 % |
| Bioy Casares | 55,3 % | 55,0 % | 64,5 % | 52,2 % | 48,2 % |
| Mujica Láinez | 45,2 % | 50,7 % | 51,8 % | 45,6 % | 54,8 % |
| Fogwill | 47,2 % | 48,5 % | 46,5 % | 51,8 % | 47,4 % |
| Saer | 57,9 % | 53,6 % | 46,9 % | 52,6 % | 61,4 % |
| Mansilla | 57,3 % | 54,4 % | 50,9 % | 55,7 % | 56,6 % |
| Puig | 47,2 % | 49,6 % | 46,9 % | 49,6 % | 52,2 % |
| Marechal | 42,2 % | 49,6 % | 50,4 % | 52,6 % | 45,6 % |
| Hernández | 49,7 % | 49,7 % | 42,5 % | 56,6 % | 50,0 % |
| Piglia | 46,8 % | 46,0 % | 39,0 % | 51,8 % | 47,4 % |
| Gallardo | 52,0 % | 49,3 % | 50,0 % | 47,4 % | 50,4 % |

## Arcade

La misma CPU de referencia de Versus Normal se enfrentó al rival de cada etapa en 342 asaltos por casilla. La tabla muestra el porcentaje de victorias del rival de Arcade en 5130 asaltos de la 0.28.

| Dificultad | Duelo 1 | Duelo 2 | Duelo 3 | Duelo 4 | Borges |
|---|---:|---:|---:|---:|---:|
| Fácil | 9,1 % | 17,8 % | 21,6 % | 32,7 % | 37,7 % |
| Normal | 28,1 % | 33,9 % | 44,4 % | 53,2 % | 59,6 % |
| Difícil | 52,0 % | 58,8 % | 67,5 % | 69,3 % | 74,6 % |

## Tres botones seguidos

Las 64 secuencias de tres ataques se ensayaron con 20 personajes, dos orientaciones, dos posiciones y tres ritmos. El recuento se corta cuando la víctima puede volver a actuar o cae al suelo. En la 0.27 hubo 20 casos de más de 35 puntos entre las 15 360 pruebas. Las secuencias I–U–I de Mujica Láinez y K–K–I de Marechal llegaron a 37. En la 0.28 el máximo fue de 34, con los combos propios de los 20 personajes disponibles. El ensayo se limita a botones comunes y a esas distancias y ritmos.

## Cómo repetir las pruebas

En la carpeta del código, creá el directorio `work` y ejecutá los comandos siguientes. Para cotejar otra versión, reemplazá el punto por la ruta a su código y cambiá el nombre de cada salida. Usá los guiones de la versión 0.28 para ambas mediciones.

```sh
node torneo.cjs . 6 work/cruces.json
node medir21.cjs . 18 work/arcade.json
node medir28.cjs . work/series.json
node prueba28.cjs
```

El archivo [balance_v028.json](balance_v028.json) conserva los resultados de las dos versiones. La respuesta de un mando físico y las preferencias de dificultad quedan para una prueba con personas.
