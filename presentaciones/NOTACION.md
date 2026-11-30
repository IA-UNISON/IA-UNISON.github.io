# Notación y convenciones de las presentaciones

Todas las presentaciones del curso siguen estas convenciones, que en lo posible coinciden con Russell y Norvig (4.ª ed.) traducidos al español. Las macros de KaTeX están en `setup/katex.ts`, y `node herramientas/revisar_katex.mjs [filtro]` revisa que todas las fórmulas compilen.

> Borrador inicial (2026-11-28): se completa conforme se produzcan las presentaciones. Si aparece una convención nueva que haya que homogeneizar, se pregunta antes y se anota aquí.

## Búsqueda

| Símbolo | Significado | Macro |
|---|---|---|
| $s$, $s'$, $s_0$ | estado, estado sucesor, estado inicial | |
| $a$, $\textsc{Acciones}(s)$ | acción y acciones aplicables en $s$ | `\Acciones` |
| $\textsc{Sucesor}(s, a)$ | modelo de transición: el estado al que se llega (en el código, `problema.sucesor(s, a)`; nunca «resultado») | `\Sucesor` |
| $\textsc{EsMeta}(s)$ | prueba de meta (`problema.es_meta(s)`) | `\EsMeta` |
| $c(s, a, s')$ | costo de un paso | |
| $n$ | nodo del árbol de búsqueda: estado, padre, acción, $g(n)$ y profundidad $d(n)$ (en el código `Nodo.d`) | |
| $g(n)$, $h(n)$, $f(n) = g(n) + h(n)$ | costo acumulado, heurística y evaluación de A* | |
| $h^*(n)$, $C^*$ | costo óptimo real desde $n$ y costo de la solución óptima | |
| $b$, $d$, $m$ | factor de ramificación, profundidad de la solución más somera y profundidad máxima | |

Nombres de los algoritmos (en láminas y en código): búsqueda **a lo ancho** (`a_lo_ancho`), **a lo profundo** (`a_lo_profundo`), **con profundidad iterativa** (`profundidad_iterativa`), **de costo uniforme** (`costo_uniforme`), **voraz** (primero el mejor con $f = h$) y **A\*** (`a_estrella`). Nunca «en anchura» ni «en profundidad».

Ejemplo de referencia del bloque: el mapa de carreteras de Sonora (`components/sonora.ts`), con la distancia en línea recta como heurística.

## Juegos

| Símbolo | Significado |
|---|---|
| $\textsc{Jugador}(s)$, $\textsc{Terminal}(s)$, $\textsc{Utilidad}(s, p)$ | a quién le toca, prueba terminal y utilidad para el jugador $p$ |
| MAX, MIN | los dos jugadores (en versalitas) |
| $\alpha$, $\beta$ | mejores valores garantizados para MAX y MIN en la poda |
| $\textsc{Eval}(s)$ | función de evaluación de un estado no terminal |

## Satisfacción de restricciones

Variables $X_1, \dots, X_n$ con dominios $D_1, \dots, D_n$ y restricciones $C$. Una asignación es $\{X_i = v_i, \dots\}$.

## Decisiones secuenciales

| Símbolo | Significado | Macro |
|---|---|---|
| $P(s' \mid s, a)$ | modelo de transición del MDP (nunca $T$, que se confunde con el horizonte) | |
| $R(s, a, s')$ | recompensa | |
| $\gamma$ | factor de descuento | |
| $\pi$, $\pi^*$ | política y política óptima | |
| $V^\pi(s)$, $V^*(s)$, $Q^\pi(s,a)$, $Q^*(s,a)$ | funciones de valor | |
| $\alpha$ | tasa de aprendizaje en TD y Q-learning | |
| $\varepsilon$ | probabilidad de explorar en $\varepsilon$-codicioso | |

## Probabilidad y conocimiento

| Símbolo | Significado | Macro |
|---|---|---|
| $X$, $x$ | variable aleatoria (mayúscula) y valor (minúscula) | |
| $\Prob(X \mid Y)$, $\mathbf{P}(X)$ | probabilidad y distribución completa (negrita) | `\Prob` |
| $\textsc{Padres}(X_i)$ | padres de un nodo en una red bayesiana | `\Padres` |
| $\alpha$ | constante de normalización (solo en inferencia, explicado en la lámina) | |
| $\mathit{KB}$, $\mathit{KB} \models \varphi$, $\mathit{KB} \vdash \varphi$ | base de conocimiento, implicación y derivación | `\KB` |

Nota: $\alpha$ aparece en tres papeles (poda, tasa de aprendizaje, normalización). Nunca dos en la misma presentación; cuando aparece, se dice cuál es.

## Aprendizaje (semanas 2, 3 y 12)

Igual que en el curso de Reconocimiento de Patrones (ml-unison):

- Datos $\mathcal{D} = \{(\mathbf{x}^{(i)}, y^{(i)})\}_{i=1}^{M}$ (`\Dat`, `\vx`), $n$ atributos con índice $j$, matriz $\mathbf{X} \in \mathbb{R}^{M\times n}$ (`\vX`).
- Pesos $\mathbf{w}$ (`\vw`) y sesgo $b$ (nunca $w_0$), pérdida de un dato $\ell(y, \hat y)$ y pérdida promedio $L(\theta)$, tasa de aprendizaje $\eta$, regularización $\lambda$.
- Redes: capa entre corchetes, $\mathbf{z}^{[l]} = \mathbf{W}^{[l]}\mathbf{a}^{[l-1]} + \mathbf{b}^{[l]}$, $\mathbf{a}^{[l]} = g(\mathbf{z}^{[l]})$; activación genérica $g$, $\sigma$ solo es la logística.

Los vectores van en minúscula negrita, las matrices en mayúscula negrita y los escalares en letra normal.

## Reglas de redacción

- Toda función o variable que aparece en una lámina se explica en esa misma lámina.
- Cada presentación es autocontenida: no cita otras semanas («como vimos en la semana 4»). Si hace falta una idea previa, se explica en una o dos líneas. Sí puede citar el laboratorio y la hoja de ejercicios de su misma semana.
- Los pseudocódigos siguen el estilo de Russell y Norvig, en español y con nombres en versalitas. KaTeX 0.18 no tiene `\textsc`: usar las macros (`\Acciones`, `\Sucesor`, `\EsMeta`, que imitan versalitas) o el componente `Pseudocodigo.vue`. En el sitio (hojas, autoevaluación) se escribe el nombre en texto normal: Sucesor($s$, $a$).
