---
theme: none
title: Búsqueda informada, A* y heurísticas
semana: Semana 4
layout: portada
subtitulo: Saber hacia dónde queda la meta, y cómo aprovecharlo sin perder el camino más corto
fecha: 2027-1
canvasWidth: 1280
aspectRatio: 16/9
routerMode: hash
colorSchema: light
transition: fade
favicon: /marca/favicon.png
fonts:
  sans: Source Sans 3 Variable
  serif: Source Sans 3 Variable
  mono: JetBrains Mono Variable
  provider: none
highlighter: shiki
lineNumbers: false
browserExporter: true
drawings:
  persist: false
info: |
  Inteligencia Artificial · Semana 4 · Licenciatura en Ciencias de la Computación, Universidad de Sonora.
---

# Búsqueda informada: A* y heurísticas

---

# Las preguntas de hoy

<div class="cols cols-6-4 cols-centro" style="flex:1">
<div class="grande">

1. ¿Qué es una **heurística** y cómo se usa para buscar?
2. ¿Por qué la búsqueda **voraz** se equivoca?
3. ¿Cómo funciona **A\*** y por qué encuentra el camino más barato?
4. ¿Cómo se **diseña** una buena heurística?
5. ¿Qué hacemos cuando **no alcanza la memoria**?

</div>
<div class="lema">
Al final de la clase deberían poder correr A* a mano y explicar por qué no se equivoca.
</div>
</div>

---

# Recordatorio: costo uniforme en el mapa de Sonora

<p class="pequeno tenue" style="margin: -12px 0 10px">La <b>frontera</b> guarda los nodos generados que aún no se expanden. Costo uniforme saca siempre el de menor <b>g</b>, los kilómetros recorridos desde Hermosillo: avanza en círculos, hacia todos lados.</p>

<BusquedaPasos algoritmo="costo_uniforme" origen="Hermosillo" meta="San Luis R. C." inicial="final" :ancho="560" :filas="5" />

<!--
Una sola lámina de repaso: la búsqueda de costo uniforme encuentra el camino de 625 km, pero expande 18 ciudades, incluidas Álamos y Agua Prieta, que están en dirección contraria. Regresar un par de pasos con los botones para mostrar que expande por anillos de g.
-->

---
layout: pregunta
---

# ¿Y si supiéramos hacia dónde queda la meta?

<v-click>

Costo uniforme expande Álamos aunque San Luis Río Colorado está del otro lado del estado. Cualquiera que vea el mapa sabe que **ir al sur no ayuda**. ¿Cómo le pasamos ese conocimiento al algoritmo?

</v-click>

<!--
Dejar que propongan. Lo natural: «preferir las ciudades que estén más cerca de la meta». Eso es exactamente una heurística.
-->

---
layout: seccion
numero: 1
---

# Heurísticas y búsqueda voraz

Una estimación de cuánto falta.

---

# Una heurística estima cuánto falta

<div class="cols" style="grid-template-columns: 600px 1fr; gap: 36px">
<div>
<MapaSonora :ancho="600" meta="San Luis R. C." inicio="Hermosillo" heuristica :kilometros="false" />
</div>
<div>

<Caja tipo="definicion" nombre="Heurística">

Una función $h(n)$ que estima el costo del camino más barato desde el estado del nodo $n$ hasta una meta. Solo depende del estado, y $h(n) = 0$ si $n$ es meta.

</Caja>

En el mapa usamos la **distancia en línea recta** a San Luis Río Colorado (en azul, junto a cada ciudad). No hay que buscar para calcularla: basta con las coordenadas.

<div class="pequeno tenue">

$n$: un nodo del árbol de búsqueda (un estado y el camino para llegar a él).

</div>

</div>
</div>

---

# Búsqueda primero el mejor

<Caja tipo="algoritmo" nombre="Búsqueda primero el mejor">

Frontera con prioridad: siempre se expande el nodo con menor **función de evaluación** $f(n)$. Cambiar $f$ cambia el algoritmo.

</Caja>

| Algoritmo | Se expande primero el nodo con menor… | $f(n)$ |
|---|---|---|
| Costo uniforme | costo acumulado desde el inicio | $g(n)$ |
| Voraz | costo estimado hasta la meta | $h(n)$ |
| A\* | costo estimado de la solución que pasa por $n$ | $g(n) + h(n)$ |

<div class="pequeno tenue" style="margin-top: 14px">

$g(n)$: costo del camino del estado inicial $s_0$ hasta $n$; $h(n)$: la heurística, una estimación de lo que falta de $n$ a la meta.

</div>

---
layout: pregunta
---

# Desde Hermosillo, con $h$ = línea recta, ¿qué ciudad expande primero la búsqueda voraz?

<v-click>

Santa Ana ($h = 406$), la vecina más cercana a San Luis R. C. en línea recta. Bahía de Kino ($h = 486$) queda en segundo lugar. La búsqueda voraz ignora por completo los 170 km que cuesta llegar a Santa Ana.

</v-click>

---

# Búsqueda voraz, paso a paso

<BusquedaPasos algoritmo="voraz" origen="Hermosillo" meta="San Luis R. C." :ancho="580" />

<!--
Avanzar paso a paso. En Caborca se decide todo: Puerto Peñasco tiene h = 172 y Sonoyta h = 192, así que la voraz se va por Puerto Peñasco. Solo expande 4 ciudades, pero el camino cuesta 665 km.
-->

---

# ¿Qué salió mal?

<div class="cols" style="gap: 56px">
<div>

En Caborca la búsqueda voraz compara solo lo que **falta**:

| Siguiente | $g$ | $h$ | $g + h$ |
|---|---|---|---|
| Puerto Peñasco | 455 | **172** | 627 |
| Sonoyta | 425 | 192 | **617** |

Puerto Peñasco parece más cerca de la meta, pero el camino por ahí cuesta 210 km más desde la costa: total **665 km**, contra **625 km** por Sonoyta.

</div>
<div>

<Caja tipo="cuidado" nombre="Búsqueda voraz">

- **No es óptima**: olvida lo que ya gastó.
- **No siempre es completa**: sin tabla de alcanzados puede quedarse dando vueltas entre dos estados.
- En el peor caso expande tanto como una búsqueda sin información, $O(b^m)$, con $b$ el factor de ramificación y $m$ la profundidad máxima.

</Caja>

<div v-click class="lema" style="font-size: 26px">Rápida y miope: mira hacia la meta, pero no hacia atrás.</div>

</div>
</div>

---
layout: seccion
numero: 2
---

# A*

Lo que ya gasté más lo que creo que falta.

---

# La idea de A*

<Caja tipo="definicion" nombre="A* (Hart, Nilsson y Raphael, 1968)">

<div class="grande">

Búsqueda primero el mejor con $\; f(n) = g(n) + h(n)$.

</div>

</Caja>

<div class="cols" style="gap: 48px; margin-top: 8px">
<div>

- $g(n)$: costo **real** del camino de $s_0$ hasta $n$.
- $h(n)$: costo **estimado** de $n$ a la meta.
- $f(n)$: costo estimado de la **solución más barata que pasa por $n$**.

</div>
<div v-click>

Costo uniforme ($f = g$) mira solo hacia atrás; la voraz ($f = h$), solo hacia adelante. A* combina las dos.

Con $h(n) = 0$ para todo $n$, A* **es** costo uniforme.

</div>
</div>

---

# A*, como en el libro

<div class="pseudo">
<div><b>función</b> <span class="sc">A-Estrella</span>(<i>problema</i>, <i>h</i>) <b>regresa</b> un nodo solución o <i>falla</i></div>
<div class="i1"><i>nodo</i> ← <span class="sc">Nodo</span>(<i>estado</i> = <i>problema</i>.<span class="sc">Inicial</span>, <i>g</i> = 0)</div>
<div class="i1"><i>frontera</i> ← cola con prioridad ordenada por <i>f</i> = <i>g</i> + <i>h</i>, con <i>nodo</i> como único elemento</div>
<div class="i1"><i>alcanzados</i> ← tabla con la entrada <i>problema</i>.<span class="sc">Inicial</span> → <i>nodo</i></div>
<div class="i1"><b>mientras</b> <i>frontera</i> no esté vacía <b>hacer</b></div>
<div class="i2"><i>nodo</i> ← <span class="sc">Sacar</span>(<i>frontera</i>) <span class="com">▹ el de menor f</span></div>
<div class="i2"><b>si</b> <i>alcanzados</i>[<i>nodo</i>.<i>estado</i>] ≠ <i>nodo</i> <b>entonces continuar</b> <span class="com">▹ obsoleto: ya hay uno mejor</span></div>
<div class="i2"><b>si</b> <span class="sc">EsMeta</span>(<i>nodo</i>.<i>estado</i>) <b>entonces regresa</b> <i>nodo</i> <span class="com">▹ prueba de meta al sacar</span></div>
<div class="i2"><b>para cada</b> <i>hijo</i> <b>en</b> <span class="sc">Expandir</span>(<i>problema</i>, <i>nodo</i>) <b>hacer</b></div>
<div class="i3"><i>s</i> ← <i>hijo</i>.<i>estado</i></div>
<div class="i3"><b>si</b> <i>s</i> no está en <i>alcanzados</i> <b>o</b> <i>hijo</i>.<i>g</i> &lt; <i>alcanzados</i>[<i>s</i>].<i>g</i> <b>entonces</b></div>
<div class="i4"><i>alcanzados</i>[<i>s</i>] ← <i>hijo</i>; agregar <i>hijo</i> a la <i>frontera</i></div>
<div class="i1"><b>regresa</b> <i>falla</i></div>
<div class="sep"></div>
<div><b>función</b> <span class="sc">Expandir</span>(<i>problema</i>, <i>nodo</i>) <b>genera</b> nodos</div>
<div class="i1"><b>para cada</b> <i>a</i> <b>en</b> <span class="sc">Acciones</span>(<i>s</i>), con <i>s</i> = <i>nodo</i>.<i>estado</i> <b>hacer</b></div>
<div class="i2"><i>s′</i> ← <span class="sc">Sucesor</span>(<i>s</i>, <i>a</i>);  <i>g</i> ← <i>nodo</i>.<i>g</i> + <i>c</i>(<i>s</i>, <i>a</i>, <i>s′</i>)</div>
<div class="i2"><b>genera</b> <span class="sc">Nodo</span>(<i>estado</i> = <i>s′</i>, <i>padre</i> = <i>nodo</i>, <i>acción</i> = <i>a</i>, <i>g</i>, <i>d</i> = <i>nodo</i>.<i>d</i> + 1)</div>
</div>

<p class="pequeno tenue" style="margin-top: 8px"><span class="sc">Sucesor</span>(<i>s</i>, <i>a</i>): estado al que lleva la acción <i>a</i>; <i>c</i>(<i>s</i>, <i>a</i>, <i>s′</i>): costo del paso; <i>d</i>: profundidad del nodo.</p>

<style>
.pseudo { font-size: 18px; line-height: 1.36; background: var(--fondo-alt); border-left: 3px solid var(--marino); padding: 10px 22px; }
.pseudo b { color: var(--marino); font-weight: 650; }
.pseudo .sc, .sc { font-variant: small-caps; letter-spacing: .02em; }
.pseudo .i1 { padding-left: 1.6em; } .pseudo .i2 { padding-left: 3.2em; } .pseudo .i3 { padding-left: 4.8em; } .pseudo .i4 { padding-left: 6.4em; }
.pseudo .com { color: var(--tenue); font-size: 17px; margin-left: 10px; }
.pseudo .sep { height: 8px; }
</style>

<!--
Es la búsqueda primero el mejor de Russell y Norvig (fig. 3.7) con f = g + h. El renglón del «obsoleto» es un detalle de implementación: como no se puede bajar la prioridad de un nodo dentro de un heap, se mete otra copia más barata y la vieja se tira cuando sale. En el laboratorio, ese nodo obsoleto no cuenta como expandido.
-->

---

# Dos detalles que importan

<div class="cols" style="gap: 56px">
<div>

### Prueba de meta al sacar

El primer camino que **genera** la meta no tiene por qué ser el más barato.

Si de $s_0$ sale una carretera de 10 km directo a la meta y otra de 1 km a $A$, que está a 1 km de la meta, probar al generar regresa la de 10 km. Al sacar, A* ya vio que $f = 2$ va antes que $f = 10$.

</div>
<div>

### La tabla de alcanzados

Guarda, para cada estado, el **mejor nodo** encontrado hasta ahora.

- Si llega un camino **más barato** a un estado ya alcanzado, se reemplaza y el estado vuelve a la frontera, aunque ya se hubiera expandido.
- El nodo viejo se queda en la frontera; cuando sale, se reconoce como obsoleto y se descarta.

</div>
</div>

<div v-click class="lema" style="font-size: 26px; margin-top: 14px">Vamos a ver que el segundo detalle es justo lo que hace falta cuando <em>h</em> es admisible pero no consistente.</div>

---

# A*, paso a paso

<BusquedaPasos algoritmo="a_estrella" origen="Hermosillo" meta="San Luis R. C." :ancho="580" />

<!--
Antes de cada clic, preguntar quién sale de la frontera. Momentos importantes:
- Después de Caborca, Bahía de Kino (593) va antes que Sonoyta (617): A* sí expande Bahía de Kino, porque con lo que sabe todavía podría haber un camino de 593 km por ahí.
- Al final, San Luis R. C. sale con f = 625 y Puerto Peñasco se queda en la frontera con f = 627: nunca se expande.
-->

---

# El orden en que A* expande

<div class="cols cols-6-4" style="gap: 48px">
<div>

| # | Sale de la frontera | $g$ | $h$ | $f$ |
|---|---|---|---|---|
| 1 | Hermosillo | 0 | 523 | 523 |
| 2 | Santa Ana | 170 | 406 | 576 |
| 3 | Caborca | 275 | 314 | 589 |
| 4 | Bahía de Kino | 107 | 486 | 593 |
| 5 | Magdalena | 189 | 414 | 603 |
| 6 | Ures | 78 | 536 | 614 |
| 7 | Sonoyta | 425 | 192 | 617 |
| — | **San Luis R. C.** (meta) | **625** | 0 | **625** |

</div>
<div>

<v-clicks>

- Los valores de $f$ que salen **nunca bajan**: 523, 576, 589, …, 625.
- Se expanden 7 ciudades; costo uniforme expande 18.
- Puerto Peñasco ($f = 627$) se queda en la frontera: A* **no necesita** mirarlo para saber que 625 es lo mejor.

</v-clicks>

</div>
</div>

---

# Los cinco algoritmos en el mismo problema

<div class="tenue" style="margin-bottom: 18px">

Hermosillo → San Luis Río Colorado, con $h$ = línea recta. Los vecinos se generan en orden alfabético.

</div>

| Algoritmo | Camino | Costo | Expandidos |
|---|---|---|---|
| A lo ancho | Santa Ana, Caborca, Puerto Peñasco | 665 km | 13 |
| A lo profundo | Santa Ana, Caborca, Sonoyta | 625 km | 14 |
| Costo uniforme | Santa Ana, Caborca, Sonoyta | 625 km | 18 |
| Voraz | Santa Ana, Caborca, Puerto Peñasco | 665 km | 4 |
| **A\*** | Santa Ana, Caborca, Sonoyta | **625 km** | **7** |

<div v-click class="nota">

A lo profundo atina al óptimo por suerte del orden de los vecinos; con otro orden no. Costo uniforme y A\* lo garantizan; A\* con menos de la mitad del trabajo.

</div>

---

# Actividad en parejas: A* a mano

<div class="cols" style="grid-template-columns: 610px 1fr; gap: 32px">
<div>
<MapaSonora :ancho="610" meta="Guaymas" inicio="Agua Prieta" heuristica />
</div>
<div>

De **Agua Prieta** a **Guaymas**, con $h$ = línea recta a Guaymas (en azul).

1. Corran A* a mano. En cada paso anoten la frontera con $g$, $h$ y $f$, y cuál sale.
2. Cuando aparezca un camino más barato a un estado que ya estaba en la frontera, anótenlo.
3. Luego corran la búsqueda **voraz**. ¿Encuentran el mismo camino?

<p class="pequeno tenue">10 minutos. Desempates: el que entró primero a la frontera.</p>

</div>
</div>

<!--
Recorrer las bancas. El paso que más se equivoca: después de Santa Ana aparece un camino a Hermosillo de 368 km, más barato que el de 378 por Ures que ya estaba en la frontera. Hay que actualizar la tabla de alcanzados.
-->

---

# Revisemos: Agua Prieta → Guaymas

<BusquedaPasos algoritmo="a_estrella" origen="Agua Prieta" meta="Guaymas" :ancho="580" :filas="5">

A\*: **503 km** expandiendo 8 ciudades. La voraz se va por Nacozari, Moctezuma y Ures: **513 km**.

</BusquedaPasos>

<!--
Detenerse en el paso de Santa Ana: Hermosillo mejora de g = 378 a g = 368. La copia vieja (378) se queda en la frontera y nunca llega a salir, porque Guaymas sale antes con f = 503.
-->

---
layout: seccion
numero: 3
---

# ¿Por qué A* encuentra el óptimo?

Admisibilidad, consistencia y los contornos de f.

---
layout: pregunta
---

# ¿Qué tiene que cumplir $h$ para que A* encuentre el camino más barato?

<v-click>

Imaginen que $h$ exagera: que dice que de Sonoyta faltan 900 km cuando en realidad faltan 200. ¿Qué haría A* con Sonoyta?

</v-click>

<!--
Si h exagera, A* deja Sonoyta al fondo de la frontera y saca antes la meta por Puerto Peñasco con 665. El problema no es subestimar, es sobrestimar.
-->

---

# Heurística admisible

<Caja tipo="definicion" nombre="Heurística admisible">

$h$ es **admisible** si nunca sobrestima: $\; h(n) \le h^*(n)$ para todo nodo $n$,

donde $h^*(n)$ es el costo del camino más barato del estado de $n$ a una meta.

</Caja>

<div class="cols" style="gap: 48px">
<div>

**La línea recta es admisible** en el mapa: ninguna carretera es más corta que la línea recta entre sus extremos, así que ningún camino lo es.

</div>
<div v-click>

**Admisible no es lo mismo que buena.** $h(n) = 0$ es admisible y no ayuda nada. Queremos $h$ admisible y lo **más grande posible**: lo más cerca de $h^*$.

</div>
</div>

---

# Heurística consistente

<div class="cols cols-6-4 cols-centro" style="gap: 40px">
<div>

<Caja tipo="definicion" nombre="Heurística consistente">

$h$ es **consistente** si para todo nodo $n$, toda acción $a$ y el sucesor $n'$ que produce,

$$
h(n) \;\le\; c(n, a, n') + h(n'),
$$

y $h(n) = 0$ en las metas. $c(n, a, n')$ es el costo de ese paso.

</Caja>

Es la **desigualdad del triángulo**: la estimación desde $n$ no puede ser mayor que dar un paso y estimar desde ahí.

</div>
<div>
<svg viewBox="0 0 400 300" width="400" height="300" class="fig">
  <line x1="60" y1="240" x2="210" y2="60" class="arista" />
  <line x1="210" y1="60" x2="350" y2="240" class="arista punteada" />
  <line x1="60" y1="240" x2="350" y2="240" class="arista punteada" />
  <circle cx="60" cy="240" r="20" /><text x="60" y="247" text-anchor="middle" class="nodo">n</text>
  <circle cx="210" cy="60" r="20" /><text x="210" y="67" text-anchor="middle" class="nodo">n′</text>
  <circle cx="350" cy="240" r="20" class="meta" /><text x="350" y="247" text-anchor="middle" class="nodo">M</text>
  <text x="110" y="140" text-anchor="end" class="et">c(n, a, n′)</text>
  <text x="292" y="140" class="et">h(n′)</text>
  <text x="205" y="275" text-anchor="middle" class="et">h(n)</text>
</svg>
<p class="pequeno tenue centrado">M: la meta. Línea continua: costo real; punteadas: estimaciones.</p>
</div>
</div>

<style>
.fig circle { fill: #fff; stroke: var(--azul); stroke-width: 3; }
.fig circle.meta { stroke: var(--rojo); }
.fig .arista { stroke: var(--marino); stroke-width: 3; }
.fig .punteada { stroke: var(--azul-claro); stroke-dasharray: 8 6; }
.fig .nodo { font: italic 600 22px var(--f-texto); fill: var(--marino); }
.fig .et { font: italic 22px var(--f-texto); fill: var(--azul-medio); }
</style>

---

# Consistente implica admisible

<Caja tipo="proposicion">

Si $h$ es consistente, entonces es admisible.

</Caja>

<div class="cols" style="gap: 48px">
<div>

**Idea de la prueba.** Por inducción sobre el número $k$ de pasos del camino más barato de $n$ a una meta.

- $k = 0$: $n$ es meta y $h(n) = 0 = h^*(n)$.
- Si el camino óptimo empieza con el paso $n \to n'$, por consistencia y por hipótesis de inducción en $n'$:

$$
h(n) \le c(n, a, n') + h(n') \le c(n, a, n') + h^*(n') = h^*(n).
$$

</div>
<div v-click>

**Al revés no.** Hay heurísticas admisibles que no son consistentes; ahorita veremos una.

En la práctica, casi todas las admisibles que se obtienen de forma natural también son consistentes, como la línea recta.

</div>
</div>

---

# Con $h$ consistente, $f$ nunca baja

<div class="cols cols-6-4" style="gap: 48px">
<div>

Si $n'$ es sucesor de $n$:

$$
\begin{aligned}
f(n') &= g(n') + h(n') = g(n) + c(n, a, n') + h(n') \\
      &\ge g(n) + h(n) = f(n).
\end{aligned}
$$

<v-clicks>

- A lo largo de cualquier camino, $f$ **no decrece**.
- Por eso A* saca los nodos en orden de $f$ creciente: 523, 576, 589, … en Sonora.
- Y la **primera vez** que saca un estado, lo saca con su $g$ mínimo: nunca hace falta volver a expandirlo.

</v-clicks>

</div>
<div>

<Caja tipo="idea">

$f(n)$ es una cota inferior del costo de cualquier solución que pase por $n$. Con $h$ consistente, esa cota solo puede subir conforme avanzamos.

</Caja>

</div>
</div>

---

# A* es óptima

<Caja tipo="teorema">

Si $h$ es admisible, A* (con prueba de meta al sacar y que vuelve a meter un estado cuando encuentra un camino más barato) regresa una solución de costo óptimo $C^*$.

</Caja>

**Esbozo de la prueba.** Supongamos que A* saca una meta con costo $C > C^*$.

<v-clicks>

- En ese momento hay en la frontera un nodo $n$ del camino óptimo, alcanzado con su costo óptimo $g^*(n)$: el primer nodo de ese camino que aún no se expande con su mejor costo.
- Como $h$ es admisible: $\; f(n) = g^*(n) + h(n) \le g^*(n) + h^*(n) = C^* < C$.
- Entonces $n$ tenía menor $f$ que la meta y A* lo habría sacado antes. Contradicción.

</v-clicks>

<div class="pequeno tenue" style="margin-top: 10px">

$C^*$: costo de la solución óptima; $g^*(n)$: costo del camino más barato de $s_0$ a $n$.

</div>

<!--
El punto fino es «alcanzado con su costo óptimo»: eso se cumple porque cuando aparece un camino más barato, el estado regresa a la frontera. Si el algoritmo nunca reabre estados, el argumento se rompe; lo vemos en el ejemplo de la lámina siguiente.
-->

---

# Contornos: costo uniforme contra A*

<div class="cols cols-6-4 cols-centro" style="gap: 40px">
<div>
<svg viewBox="0 0 640 360" width="640" height="360" class="contornos">
  <g transform="translate(160,180)">
    <circle r="50" /><circle r="95" /><circle r="140" />
  </g>
  <g transform="translate(330,180)" class="elipse">
    <ellipse rx="185" ry="55" /><ellipse rx="215" ry="105" />
  </g>
  <circle cx="160" cy="180" r="9" class="ini" /><text x="160" y="212" text-anchor="middle">s₀</text>
  <circle cx="480" cy="180" r="9" class="meta" /><text x="480" y="212" text-anchor="middle">meta</text>
  <text x="20" y="30" class="cu">costo uniforme: g ≤ 100, 200, 300</text>
  <text x="620" y="350" text-anchor="end" class="as">A*: f ≤ C*, f ≤ C* + 100</text>
</svg>
</div>
<div>

Costo uniforme expande en **anillos de $g$** alrededor del inicio, hacia todos lados.

A* expande dentro de **contornos de $f$**, estirados hacia la meta. Mientras mejor es $h$, más angosto el contorno.

<div v-click>

A* expande **todos** los nodos con $f(n) < C^*$, quizá algunos con $f(n) = C^*$, y **ninguno** con $f(n) > C^*$.

</div>
</div>
</div>

<style>
.contornos circle, .contornos ellipse { fill: none; stroke: var(--azul-claro); stroke-width: 2.5; }
.contornos .elipse ellipse { stroke: var(--dorado-osc); stroke-dasharray: 8 6; }
.contornos .ini { fill: var(--azul); stroke: none; }
.contornos .meta { fill: #fff; stroke: var(--rojo); stroke-width: 3.5; }
.contornos text { font: 20px var(--f-texto); fill: var(--tinta); }
.contornos .cu { fill: var(--azul-medio); font-weight: 600; }
.contornos .as { fill: var(--dorado-osc); font-weight: 600; }
</style>

---

# A* es óptimamente eficiente

<div class="cols cols-6-4" style="gap: 48px">
<div class="grande">

Entre los algoritmos que extienden caminos desde el inicio, usan la misma heurística consistente y garantizan el óptimo, **ninguno** expande menos nodos que A\* (salvo por cómo desempata entre nodos con $f = C^*$).

<div v-click class="pequeno" style="margin-top: 18px">

Razón: un algoritmo que se salte un nodo con $f(n) < C^*$ no puede saber si por ahí hay una solución mejor.

</div>
</div>
<div>

<Caja tipo="ejemplo" nombre="Sonora">

Puerto Peñasco ($f = 627$), Nogales ($f = 660$) y todo lo que está al sur de Guaymas quedan fuera del contorno $f \le 625$. A\* los **poda** sin mirarlos.

</Caja>

</div>
</div>

---
layout: pregunta
---

# ¿Y si $h$ es admisible, pero no consistente?

<v-click>

El esbozo de la prueba sigue valiendo… siempre y cuando A* vuelva a meter a la frontera un estado ya expandido cuando aparece un camino más barato. Veamos qué pasa si no lo hace.

</v-click>

---

# Un ejemplo pequeño

<div class="cols cols-6-4 cols-centro" style="gap: 40px">
<div>
<svg viewBox="0 0 700 330" width="680" height="320" class="ej">
  <line x1="70" y1="165" x2="250" y2="60" /><line x1="70" y1="165" x2="250" y2="270" />
  <line x1="250" y1="60" x2="430" y2="165" /><line x1="250" y1="270" x2="430" y2="165" />
  <line x1="430" y1="165" x2="620" y2="165" />
  <text x="150" y="98" class="c">1</text><text x="150" y="250" class="c">1</text>
  <text x="350" y="98" class="c">1</text><text x="350" y="250" class="c">2</text>
  <text x="525" y="155" class="c">3</text>
  <circle cx="70" cy="165" r="24" /><text x="70" y="173" class="n">S</text>
  <circle cx="250" cy="60" r="24" class="malo" /><text x="250" y="68" class="n">A</text>
  <circle cx="250" cy="270" r="24" /><text x="250" y="278" class="n">B</text>
  <circle cx="430" cy="165" r="24" /><text x="430" y="173" class="n">C</text>
  <circle cx="620" cy="165" r="24" class="meta" /><text x="620" y="173" class="n">M</text>
  <text x="70" y="218" class="h">h = 1</text>
  <text x="250" y="22" class="h">h = 4</text>
  <text x="250" y="320" class="h">h = 0</text>
  <text x="430" y="218" class="h">h = 1</text>
  <text x="620" y="218" class="h">h = 0</text>
</svg>
</div>
<div>

Carreteras de doble sentido con su costo; $h$ junto a cada estado. Inicio $S$, meta $M$.

| | S | A | B | C | M |
|---|---|---|---|---|---|
| $h$ | 1 | 4 | 0 | 1 | 0 |
| $h^*$ | 5 | 4 | 5 | 3 | 0 |

<div v-click>

**Admisible:** $h \le h^*$ en todos.
**No consistente** en $A$: $\; h(A) = 4 > c(A, C) + h(C) = 1 + 1$.

</div>
</div>
</div>

<style>
.ej line { stroke: var(--marino); stroke-width: 3; }
.ej circle { fill: #fff; stroke: var(--azul); stroke-width: 3; }
.ej circle.meta { stroke: var(--rojo); }
.ej circle.malo { fill: var(--tinte-rojo); }
.ej .n { font: 600 24px var(--f-texto); fill: var(--marino); text-anchor: middle; }
.ej .c { font: 600 22px var(--f-texto); fill: var(--tenue); text-anchor: middle; }
.ej .h { font: 600 21px var(--f-texto); fill: var(--azul-medio); text-anchor: middle; }
</style>

<!--
El camino óptimo es S, A, C, M con costo 5. La heurística de A es exacta (h = h* = 4), pero la de C es muy pesimista... al revés: muy optimista (1 contra 3). La diferencia entre las dos rompe la desigualdad del triángulo.
-->

---

# A* con y sin volver a abrir estados

<div class="cols" style="gap: 40px">
<div>

### A* que vuelve a abrir (el del libro)

| Sale | $g$ | $f$ | Qué pasa |
|---|---|---|---|
| S | 0 | 1 | agrega A (f = 5), B (f = 1) |
| B | 1 | 1 | agrega C con g = 3 |
| C | 3 | 4 | agrega M con g = 6 |
| A | 1 | 5 | **C mejora: g 3 → 2** |
| C | 2 | 3 | **M mejora: g 6 → 5** |
| M | 5 | 5 | meta, costo **5** ✓ |

</div>
<div>

### A* que nunca reabre

Igual hasta que sale $A$: encuentra $C$ con $g = 2$, pero $C$ **ya se expandió** y lo ignora.

Entonces sale $M$ con $g = 6$: regresa $S, B, C, M$, de costo **6**. ✗

<div v-click>

<Caja tipo="cuidado" nombre="Para el laboratorio">

Fíjense en que $f$ **bajó** de 5 a 3 al pasar de $A$ a $C$: la señal de que $h$ no es consistente. La documentación de `a_estrella` pide que sea óptima con cualquier $h$ admisible.

</Caja>

</div>
</div>
</div>

<!--
Esto lo pueden reproducir con la demo del sitio pensando en el grafo pequeño. La versión que no reabre es la que usa un conjunto de «cerrados» (expandidos) y nunca los vuelve a tocar: es correcta con h consistente, pero no con h solo admisible. El A* del libro (y el del laboratorio) guarda el mejor g de cada estado y reinserta.
-->

---
layout: seccion
numero: 4
---

# Diseñar heurísticas

¿De dónde salen las buenas estimaciones?

---
layout: pregunta
---

# ¿Por qué la línea recta nunca sobrestima la distancia por carretera?

<v-click>

Porque es la distancia que recorreríamos si pudiéramos ir **por donde queramos**, sin carreteras. Quitarle reglas a un problema solo puede hacer más baratas las soluciones.

</v-click>

---

# Problemas relajados

<Caja tipo="definicion" nombre="Problema relajado">

Un problema con **menos restricciones** sobre las acciones que el original.

</Caja>

<Caja tipo="proposicion">

El costo óptimo de un problema relajado es una heurística admisible para el original. Además, es consistente.

</Caja>

<div class="cols" style="gap: 48px">
<div>

**Por qué admisible.** Toda solución del original también es solución del relajado; el óptimo del relajado no puede costar más.

</div>
<div>

**Por qué consistente.** Es el costo exacto de un problema, así que cumple la desigualdad del triángulo.

</div>
</div>

<div v-click class="lema" style="font-size: 26px; margin-top: 6px">Receta: escribir las reglas, quitar una, y ver si el problema que queda se resuelve fácil.</div>

---

# El 8-puzzle

<div class="cols cols-4-6 cols-centro" style="gap: 56px">
<div class="tableros">
<div>
<div class="tab"><span>1</span><span>8</span><span>2</span><span>4</span><span class="hueco"></span><span>3</span><span>7</span><span>6</span><span>5</span></div>
<p>estado</p>
</div>
<div>
<div class="tab"><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span class="hueco"></span></div>
<p>meta</p>
</div>
</div>
<div>

**Regla:** una pieza se puede mover de la casilla $X$ a la $Y$ si $X$ y $Y$ son **vecinas** y $Y$ está **vacía**. Cada movimiento cuesta 1.

<v-clicks>

- Quitamos las dos condiciones: cada pieza fuera de lugar llega en un movimiento. Sale $h_1$: **piezas fuera de lugar**. Aquí $h_1 = 5$ (las piezas 8, 2, 3, 6 y 5).
- Quitamos solo «$Y$ está vacía»: cada pieza camina sola a su lugar. Sale $h_2$: **distancia Manhattan** (renglones más columnas). Aquí $h_2 = 2 + 1 + 1 + 2 + 2 = 8$.
- La solución óptima de este estado tiene **8** movimientos.

</v-clicks>

</div>
</div>

<style>
.tableros { display: flex; gap: 34px; justify-content: center; }
.tableros p { text-align: center; color: var(--tenue); font-size: 20px; margin: 8px 0 0 !important; }
.tab { display: grid; grid-template-columns: repeat(3, 62px); grid-template-rows: repeat(3, 62px); gap: 5px; }
.tab span { display: grid; place-items: center; background: var(--tinte-azul); border: 2px solid var(--azul-claro); border-radius: 8px; font: 700 28px var(--f-titulo); color: var(--marino); }
.tab span.hueco { background: var(--fondo-alt); border-style: dashed; }
</style>

---

# Actividad en parejas: calculen $h_1$ y $h_2$

<div class="cols cols-4-6 cols-centro" style="gap: 56px">
<div class="tableros">
<div>
<div class="tab"><span>7</span><span>1</span><span>2</span><span>8</span><span>5</span><span>3</span><span class="hueco"></span><span>4</span><span>6</span></div>
<p>estado</p>
</div>
<div>
<div class="tab"><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span class="hueco"></span></div>
<p>meta</p>
</div>
</div>
<div>

1. Calculen $h_1$ (piezas fuera de lugar) y $h_2$ (Manhattan). El hueco no cuenta.
2. ¿Puede $h_1$ ser mayor que $h_2$ en algún estado? ¿Por qué?
3. La solución óptima tiene 12 movimientos. ¿Qué tan lejos queda cada una?

<p class="pequeno tenue">5 minutos.</p>

<div v-click class="lema" style="font-size: 26px">

$h_1 = 7$, $\;h_2 = 2+1+1+2+0+1+2+1 = 10$, $\;h^* = 12$.

</div>

</div>
</div>

<style>
.tableros { display: flex; gap: 34px; justify-content: center; }
.tableros p { text-align: center; color: var(--tenue); font-size: 20px; margin: 8px 0 0 !important; }
.tab { display: grid; grid-template-columns: repeat(3, 62px); grid-template-rows: repeat(3, 62px); gap: 5px; }
.tab span { display: grid; place-items: center; background: var(--tinte-azul); border: 2px solid var(--azul-claro); border-radius: 8px; font: 700 28px var(--f-titulo); color: var(--marino); }
.tab span.hueco { background: var(--fondo-alt); border-style: dashed; }
</style>

<!--
Orden de la suma de h2: piezas 7, 1, 2, 8, 5, 3, 4, 6 en el orden en que aparecen leyendo por renglones. Pregunta 2: no, cada pieza fuera de lugar está al menos a distancia Manhattan 1 de su lugar. Eso es la dominancia de la lámina siguiente.
-->

---

# Dominancia

<Caja tipo="definicion" nombre="Dominancia">

$h_2$ **domina** a $h_1$ si $h_2(n) \ge h_1(n)$ para todo $n$, y las dos son admisibles.

</Caja>

<div class="cols" style="gap: 48px">
<div>

En el 8-puzzle, Manhattan domina a fuera de lugar: cada pieza fuera de lugar está a distancia **al menos 1** de su casilla.

</div>
<div v-click>

**Consecuencia.** Con $h$ consistente, A* expande todo nodo con $f(n) < C^*$, es decir, con $h(n) < C^* - g(n)$. Si $h_2$ es mayor, esa condición la cumplen **menos** nodos: A* con $h_2$ nunca expande más (salvo empates).

</div>
</div>

<div v-click class="lema" style="font-size: 28px; margin-top: 10px">Entre heurísticas admisibles, conviene la <em>más grande</em>.</div>

---

# ¿Cuánto ayuda? El factor de ramificación efectivo

<div class="cols cols-4-6" style="gap: 40px">
<div>

<Caja tipo="definicion" nombre="Factor de ramificación efectivo">

Si A* expande $N$ nodos en un problema con solución a profundidad $d$, $b^*$ es el factor de ramificación que tendría un árbol uniforme de profundidad $d$ con $N + 1$ nodos:

$$
N + 1 = 1 + b^* + (b^*)^2 + \cdots + (b^*)^d.
$$

</Caja>

<p class="pequeno tenue">Mientras más cerca de 1, mejor la heurística.</p>

</div>
<div>

<table class="b-ef">
<thead><tr><th>d</th><th>Costo unif.</th><th>Fuera de lugar</th><th>Manhattan</th></tr></thead>
<tbody>
<tr><td>4</td><td>24 · 1.86</td><td>4 · 1.01</td><td>4 · 1.00</td></tr>
<tr><td>8</td><td>221 · 1.77</td><td>17 · 1.15</td><td>11 · 1.06</td></tr>
<tr><td>12</td><td>1,564 · 1.71</td><td>95 · 1.29</td><td>32 · 1.13</td></tr>
<tr><td>16</td><td>9,907 · 1.68</td><td>584 · 1.37</td><td>123 · 1.20</td></tr>
<tr><td>20</td><td>47,267 · 1.63</td><td>3,473 · 1.41</td><td>478 · 1.25</td></tr>
<tr><td>24</td><td>130,276 · 1.57</td><td>18,372 · 1.43</td><td>1,730 · 1.27</td></tr>
</tbody>
</table>

<div class="pequeno tenue">

Cada celda: nodos expandidos $N$ · $b^*$, promedio de 100 estados del 8-puzzle por cada profundidad $d$ de la solución óptima.

</div>

</div>
</div>

<style>
.b-ef { font-size: 20px !important; }
.b-ef td { padding: 7px 14px 7px 0 !important; }
</style>

<!--
Los números son de una implementación propia de A* (prueba de meta al sacar), con 100 estados al azar de cada profundidad. El 8-puzzle tiene solo 181,440 estados alcanzables; por eso el b* de costo uniforme baja con d: se le acaba el espacio. Con d = 24, Manhattan expande 75 veces menos nodos que costo uniforme.
-->

---

# Combinar heurísticas y lo que cuesta calcularlas

<div class="cols" style="gap: 48px">
<div>

### El máximo

Si $h_1, \dots, h_k$ son admisibles y ninguna domina a las otras,

$$
h(n) = \max\{h_1(n), \dots, h_k(n)\}
$$

es admisible y domina a cada una. Si todas son consistentes, también lo es.

</div>
<div>

### Calcular $h$ también cuesta

<v-clicks>

- $h = h^*$ expandiría solo el camino… pero calcularla cuesta tanto como resolver el problema.
- Lo que importa es el **tiempo total**: nodos expandidos × costo por nodo. Con $d = 24$, Manhattan cuesta más por nodo que fuera de lugar y aun así gana: 6 ms contra 40 ms por estado (costo uniforme: 189 ms).
- Una $h$ más informada **no siempre compensa**: hay que medir.

</v-clicks>

</div>
</div>

---

# Las heurísticas del laboratorio

<div class="cols cols-6-4" style="gap: 48px">
<div>

En el laboratorio van a diseñar heurísticas para problemas que **no** vimos en clase:

- **Mapas con terreno y diagonales.** Ojo: con movimientos en diagonal, Manhattan *sobrestima*. ¿Qué regla pueden relajar para que el problema se resuelva con una fórmula?
- **El repartidor.** Ustedes deciden qué es un estado, y diseñan dos heurísticas, la segunda más informada.

</div>
<div>

<Caja tipo="pregunta">

Para cada heurística, pregúntense:

1. ¿Qué problema relajado resuelve?
2. ¿Por qué nunca sobrestima?
3. ¿Cuánto cuesta calcularla?

</Caja>

</div>
</div>

<!--
No dar las heurísticas del laboratorio. Si preguntan, regresar a la receta: escribir las reglas, quitar una, y ver qué problema fácil queda.
-->

---
layout: seccion
numero: 5
---

# Memoria y variantes

Cuando A* es demasiado lento o se queda sin memoria.

---

# A* ponderado

<div class="cols" style="gap: 48px">
<div>

$$
f(n) = g(n) + w\, h(n), \qquad w > 1.
$$

Le da más peso a la heurística: se parece más a la voraz, expande menos y **deja de garantizar el óptimo**. Con $h$ admisible se puede probar que el costo no pasa de $w$ veces el óptimo.

<Caja tipo="ejemplo" nombre="Sonora">

Hermosillo → San Luis R. C. con $w = 1.5$: el mismo camino que la voraz, 665 km, expandiendo 4 ciudades.

</Caja>

</div>
<div v-click>

| $w$ | Nodos expandidos | Costo promedio |
|---|---|---|
| 1 (A\*) | 1,840 | 24.0 |
| 1.5 | 668 | 24.5 |
| 2 | 560 | 25.7 |
| 3 | 467 | 28.8 |

<div class="pequeno tenue">

8-puzzle con Manhattan: promedio de 100 estados cuya solución óptima tiene 24 movimientos.

</div>

<div class="pequeno">

Se usa cuando una solución **buena y rápida** vale más que la óptima: videojuegos, robots, planeación en tiempo real.

</div>

</div>
</div>

---

# El problema de A* es la memoria

<div class="cols" style="gap: 48px">
<div>

A* guarda **todos** los nodos generados, en la frontera y en la tabla de alcanzados. En problemas grandes se acaba la memoria mucho antes que el tiempo.

<Caja tipo="algoritmo" nombre="IDA* (A* con profundidad iterativa)">

Búsqueda a lo profundo que corta cuando $f(n)$ pasa un límite. Empieza con el límite $f(s_0)$ y en cada vuelta lo sube al menor $f$ que se pasó del límite anterior.

</Caja>

</div>
<div>

- Usa memoria proporcional a la profundidad de la solución, como a lo profundo.
- Con $h$ admisible sigue siendo óptima.
- Repite trabajo entre vueltas; funciona bien cuando los costos son enteros y pocos valores de $f$ distintos, como en el 8-puzzle.

<p class="pequeno tenue">Hay otras variantes con memoria limitada (RBFS, SMA*); están en Russell y Norvig, sección 3.6.</p>

</div>
</div>

---

# Un poco de historia

<div class="cols cols-6-4 cols-centro" style="gap: 48px">
<div class="grande">

A\* se publicó en 1968 en el Stanford Research Institute (Hart, Nilsson y Raphael), para que **Shakey**, uno de los primeros robots móviles, planeara cómo moverse entre cuartos.

Más de medio siglo después sigue dentro de los navegadores de rutas, los videojuegos y los planificadores de robots.

</div>
<div class="lema">
Un algoritmo de 1968 que sigue siendo la respuesta por omisión para encontrar caminos.
</div>
</div>

---

# Guía del laboratorio 3

| Parte | Qué programan | Qué de hoy usan |
|---|---|---|
| 1 · `a_estrella` | A* en grafos | Pseudocódigo, prueba de meta al sacar, tabla de alcanzados, reabrir estados (ejemplo $S, A, B, C, M$) |
| 2 · 8-puzzle | `h_fuera_de_lugar`, `h_manhattan` | Problemas relajados y dominancia |
| 3 · Mapas | `h_mapa` | Admisibilidad y problemas relajados: ¿qué regla se quita? |
| 4 · Repartidor | El estado y dos heurísticas | Formular un problema, admisibilidad, dominancia |
| 5 · Análisis | README | Nodos expandidos, $b^*$, costo de calcular $h$ |

<div class="nota">

`h(problema, estado)` recibe el problema, así que la heurística puede usar la meta y lo que precalculen. Cuenten como expandido solo el nodo que sacan **y** al que le generan hijos.

</div>

---

# Para llevarse

<div class="cols cols-6-4" style="flex:1">
<div class="grande">

1. Una **heurística** $h(n)$ estima el costo que falta; la búsqueda primero el mejor la usa para ordenar la frontera.
2. La **voraz** ($f = h$) es rápida y miope: no es óptima.
3. **A\*** ($f = g + h$) es óptima si $h$ es **admisible**, probando la meta al sacar y reabriendo estados cuando hay un camino más barato.
4. Las heurísticas admisibles salen de **problemas relajados**; entre ellas, conviene la más grande.

</div>
<div>

### Para la próxima clase

<div class="pequeno">

**Demo:** <a href="../../demos/busqueda/">Búsqueda paso a paso</a> en el sitio del curso: prueben los cinco algoritmos con otros orígenes y metas.

**Lectura:** Russell y Norvig (4.ª ed.), secciones 3.5 y 3.6.

**Hoja de ejercicios** de la semana: A* a mano, admisibilidad y consistencia.

</div>
</div>
</div>
