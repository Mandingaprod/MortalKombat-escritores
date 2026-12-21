# Equilibrio de combate · 0.41

En la primera tanda, la diferencia entre el porcentaje de victorias mayor y menor bajó de 19,7 a 7,5 puntos porcentuales. Con otras semillas, reservadas para la comprobación final, bajó de 21,3 a 12,0 puntos. Las diferencias se calculan sobre los porcentajes de la tabla, redondeados a un decimal.

## Método

Cada personaje se enfrentó a los otros 19, de ambos lados, en Fácil, Normal y Difícil. Se repitieron los mismos cruces y semillas en las dos versiones. La primera tanda usó ocho repeticiones por cruce y configuración (9.120 asaltos por versión). La comprobación usó cuatro repeticiones nuevas (4.560 asaltos adicionales por versión). Cada porcentaje corresponde a 912 o 456 participaciones de ese personaje. Los empates se incluyen en el total de asaltos.

La prueba usa el controlador automático en ambos lados de Versus. Mide en conjunto los ajustes de los golpes y las decisiones de la computadora. No predice el rendimiento de personas ni la dificultad de Borges como jefe de Arcade.

| Personaje | Inicial 0.40 | Inicial 0.41 | Comprobación 0.40 | Comprobación 0.41 |
|---|---:|---:|---:|---:|
| Sarmiento | 57,0 % | 53,1 % | 61,2 % | 52,0 % |
| Pizarnik | 46,8 % | 47,1 % | 43,2 % | 43,0 % |
| Cortázar | 44,7 % | 49,9 % | 47,1 % | 46,1 % |
| Storni | 44,5 % | 47,1 % | 39,9 % | 43,4 % |
| Viñas | 47,8 % | 50,4 % | 51,3 % | 52,0 % |
| Arlt | 45,3 % | 47,8 % | 42,5 % | 49,6 % |
| Borges | 55,2 % | 54,3 % | 53,9 % | 52,9 % |
| Silvina Ocampo | 49,3 % | 49,1 % | 54,8 % | 50,4 % |
| Victoria Ocampo | 50,8 % | 47,1 % | 48,5 % | 49,1 % |
| Aira | 44,5 % | 49,7 % | 43,4 % | 44,3 % |
| Bioy Casares | 52,4 % | 51,9 % | 53,9 % | 52,2 % |
| Mujica Láinez | 48,0 % | 48,2 % | 54,6 % | 52,2 % |
| Fogwill | 40,9 % | 49,0 % | 40,1 % | 52,6 % |
| Saer | 60,6 % | 52,5 % | 56,8 % | 48,7 % |
| Mansilla | 58,3 % | 52,3 % | 57,5 % | 55,0 % |
| Puig | 52,2 % | 51,8 % | 47,6 % | 49,3 % |
| Marechal | 44,4 % | 46,8 % | 44,1 % | 46,9 % |
| Hernández | 59,6 % | 51,2 % | 58,1 % | 53,5 % |
| Piglia | 52,4 % | 48,6 % | 54,8 % | 52,2 % |
| Gallardo | 42,4 % | 49,5 % | 43,9 % | 52,9 % |

## Qué conviene seguir probando

Storni se beneficia de elegir mejor la distancia del salto. En la segunda tanda sigue entre quienes menos ganan, junto con Pizarnik. En Fácil, Piglia sigue por debajo del promedio y Bioy Casares por encima. Conviene revisar estos cruces con jugadores humanos antes de aumentar o reducir otra vez el daño.

## Reproducción

Usá el archivo `torneo.cjs` de 0.41 para ambas versiones. La referencia anterior es el commit `b0f0f90763b732a07fce8eafde2b05aa391e0af8`. En el primer argumento indicá la carpeta de las fuentes correspondientes. El último número es el índice de la primera repetición.

```sh
node torneo.cjs . 8 inicial.json 0
node torneo.cjs . 4 comprobacion.json 42
```
