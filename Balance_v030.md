# Balance de combate · 0.30

Porcentaje de asaltos que ganó el rival de Arcade contra una CPU fija de nivel Normal. Se repitieron las mismas parejas y semillas en ambas versiones. Cada celda representa 342 asaltos y cada versión incluye 5130. Estas pruebas no miden la dificultad percibida por una persona.

| Nivel | Versión | Duelo 1 | Duelo 2 | Duelo 3 | Duelo 4 | Borges |
|---|---|---:|---:|---:|---:|---:|
| Fácil | 0.29 | 9,1 % | 17,8 % | 21,6 % | 32,7 % | 37,7 % |
| Fácil | 0.30 | 9,4 % | 17,5 % | 24,9 % | 31 % | 37,7 % |
| Normal | 0.29 | 28,1 % | 33,9 % | 44,4 % | 53,2 % | 59,6 % |
| Normal | 0.30 | 27,8 % | 34,8 % | 44,4 % | 52 % | 59,9 % |
| Difícil | 0.29 | 52 % | 58,8 % | 67,5 % | 69,3 % | 74,6 % |
| Difícil | 0.30 | 52 % | 57,9 % | 64 % | 69 % | 74,9 % |

En Fácil, el aumento entre las etapas 3 y 4 bajó de 11,1 a 6,1 puntos. En Difícil los incrementos quedaron entre 5 y 6,1 puntos. En los 6840 asaltos de Versus siguen existiendo diferencias entre personajes. Pizarnik ganó el 44,3 % y Borges el 55,3 %.

En 15 360 combinaciones de tres botones comunes, el máximo antes de que el rival pudiera responder fue de 34 puntos. Se probaron además 320 entradas simultáneas de salto y ataque, en ambos sentidos y con ambos jugadores. Los cuatro golpes de pie se iniciaron en el primer paso de simulación cuando el personaje estaba en guardia libre. El resultado no incluye la latencia del monitor o el teclado.

## Repetición de las mediciones

Con la carpeta work creada, ejecutá `node medir21.cjs . 18 work/curva30.json`, `node torneo.cjs . 6 work/torneo30.json` y `node medir28.cjs . work/series30.json`. Para medir la versión anterior, reemplazá el punto por la carpeta de sus fuentes. Los datos agregados se guardaron en balance_v030.json.
