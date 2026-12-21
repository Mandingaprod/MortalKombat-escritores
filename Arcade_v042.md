# Dificultad de Arcade · 0.42

En la tercera tanda, de comprobación, Borges fue el rival más difícil en los tres niveles. La prueba mide asaltos individuales con un controlador automático. No mide la probabilidad de que una persona termine un Arcade ni el efecto de los avisos visuales.

## Porcentaje de asaltos ganados por el primer jugador

| Versión y tanda | Nivel | 1 | 2 | 3 | 4 | Borges |
|---|---|---:|---:|---:|---:|---:|
| 0.41 · inicial | Fácil | 92,1 % | 88,9 % | 74,6 % | 71,3 % | 69,6 % |
| 0.41 · inicial | Normal | 72,2 % | 66,4 % | 59,1 % | 48,5 % | 43,9 % |
| 0.41 · inicial | Difícil | 43,6 % | 43,9 % | 37,7 % | 22,8 % | 28,4 % |
| 0.42 · inicial | Fácil | 91,2 % | 87,1 % | 80,4 % | 77,2 % | 70,8 % |
| 0.42 · inicial | Normal | 80,7 % | 72,8 % | 58,5 % | 47,1 % | 42,1 % |
| 0.42 · inicial | Difícil | 56,1 % | 46,5 % | 42,4 % | 33,3 % | 26,6 % |
| 0.41 · segunda | Fácil | 93,6 % | 86,0 % | 74,9 % | 71,9 % | 69,0 % |
| 0.41 · segunda | Normal | 77,5 % | 69,3 % | 62,6 % | 46,2 % | 41,5 % |
| 0.41 · segunda | Difícil | 49,7 % | 39,5 % | 38,3 % | 30,1 % | 26,9 % |
| 0.42 · segunda | Fácil | 90,9 % | 86,5 % | 81,3 % | 79,5 % | 69,3 % |
| 0.42 · segunda | Normal | 81,9 % | 70,2 % | 60,8 % | 49,7 % | 45,3 % |
| 0.42 · segunda | Difícil | 60,8 % | 45,6 % | 34,5 % | 33,0 % | 26,9 % |
| 0.42 · comprobación | Fácil | 91,2 % | 85,1 % | 84,5 % | 77,2 % | 70,5 % |
| 0.42 · comprobación | Normal | 83,0 % | 70,5 % | 59,4 % | 49,7 % | 43,0 % |
| 0.42 · comprobación | Difícil | 57,3 % | 44,7 % | 44,4 % | 34,5 % | 24,3 % |

## Cómo se midió

Para cada nivel y puesto se jugaron 342 asaltos. Los 19 personajes iniciales se enfrentaron a cada uno de los otros 18 rivales comunes en cada puesto y a Borges con 18 semillas por personaje. El jugador automático mantuvo el perfil Normal. El segundo usó el controlador de Arcade que corresponde a ese puesto. Se omitieron las presentaciones y los duelos secretos. Se mantuvo el orden de los lados. La dificultad del combate también depende de la pareja de personajes.

Cada tanda incluye 5.130 asaltos. Las dos primeras se usaron para ajustar la progresión. La tercera se hizo con semillas distintas. El daño de Borges y sus convocatorias se mantuvieron. En Difícil, los puestos 2 y 3 quedaron casi empatados en la comprobación. Conviene probarlos con jugadores humanos.

Con la web compilada, ejecutá `node prueba42.cjs arcade 0`, después con 54 y con 108. Se puede pasar como cuarto argumento del comando la ruta del HTML web de la 0.41. Cada fila corresponde a un nivel. Para cada rival se informa el porcentaje de victorias de J1, la diferencia media de vida, los segundos simulados por asalto y cuántas veces se desdobló el rival.
