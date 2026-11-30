---
theme: none
title: Resolver problemas buscando
semana: Semana 4
layout: portada
subtitulo: Formular un problema, el árbol de búsqueda y las estrategias que no saben dónde está la meta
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
  Inteligencia Artificial · Semana 4 · Resolver problemas buscando · Licenciatura en Ciencias de la Computación, Universidad de Sonora.
---

# Resolver problemas buscando

---

# Las preguntas de hoy

<div class="cols cols-6-4 cols-centro" style="flex:1">
<div class="grande">

1. ¿Cuándo le conviene a un agente **planear** antes de actuar?
2. ¿Cómo se **formula** un problema para que una computadora lo resuelva?
3. ¿Qué es un **árbol de búsqueda** y qué tiene que ver con el mapa?
4. ¿Cómo explorar **sin saber dónde está la meta**?
5. ¿Cómo **comparar** algoritmos de búsqueda?

</div>
<div class="lema">
Al final deberían poder explicar por qué una búsqueda encontró una ruta de <em>665 km</em> cuando había una de 625.
</div>
</div>

<!--
Sesión de unas dos horas. Puntos de corte naturales para un descanso: después de la actividad de formular (sección 2) o después de costo uniforme (sección 4).
-->

---
layout: seccion
numero: 1
---

# Agentes que planean

Pensar antes de actuar.

---
layout: pregunta
---

# Están en Hermosillo y tienen que llegar a San Luis Río Colorado. ¿Cómo deciden la ruta?

<v-click>

Nadie sale a manejar y decide en cada crucero. Primero **consultan un mapa** y prueban rutas *en la cabeza*: imaginan qué pasaría con cada secuencia de decisiones y luego la siguen.

</v-click>

<!--
Dejar que respondan. Si alguien dice «uso Google Maps», mejor: Google Maps hace exactamente lo que vamos a estudiar, buscar en un grafo de carreteras.
-->

---

# Del reflejo al plan

<div class="cols" style="gap: 56px; margin-top: 10px">
<div>

### Agente que reacciona

<div class="flujo" style="margin: 18px 0 26px">
<div class="bloque">Percibe</div>
<svg class="flecha" viewBox="0 0 46 16"><path d="M2 8h38M33 2l8 6-8 6" stroke="currentColor" stroke-width="2.5" fill="none"/></svg>
<div class="bloque">Regla</div>
<svg class="flecha" viewBox="0 0 46 16"><path d="M2 8h38M33 2l8 6-8 6" stroke="currentColor" stroke-width="2.5" fill="none"/></svg>
<div class="bloque">Actúa</div>
</div>

Decide **una acción a la vez** con lo que percibe ahora. Sirve si la regla es buena; no sabe qué pasará dos pasos después.

</div>
<div>

### Agente que planea

<div class="flujo" style="margin: 18px 0 26px">
<div class="bloque">Percibe</div>
<svg class="flecha" viewBox="0 0 46 16"><path d="M2 8h38M33 2l8 6-8 6" stroke="currentColor" stroke-width="2.5" fill="none"/></svg>
<div class="bloque bloque--clave">Busca<small>simula con un modelo</small></div>
<svg class="flecha" viewBox="0 0 46 16"><path d="M2 8h38M33 2l8 6-8 6" stroke="currentColor" stroke-width="2.5" fill="none"/></svg>
<div class="bloque">Ejecuta el plan</div>
</div>

Usa un **modelo** del mundo para probar **secuencias** de acciones antes de hacer cualquiera, y escoge una que llegue a la meta.

</div>
</div>

<div v-click class="lema" style="margin-top: 16px">

Buscar es <em>simular</em> muchas secuencias de acciones, sin moverse, hasta encontrar una que funcione.

</div>

---

# Cuándo basta con buscar

<div class="cols cols-6-4">
<div class="grande">

El agente puede planear todo de antemano y luego **ejecutar a ojos cerrados** si el entorno es:

1. **Observable**: sabe en qué estado está.
2. **Determinista**: cada acción tiene un solo resultado posible.
3. **Conocido**: sabe qué acciones hay y qué hace cada una.

</div>
<div v-click>

<Caja tipo="cuidado">

Si el camión se descompone, si el tránsito cambia o si el mapa está mal, el plan deja de servir. Con incertidumbre hacen falta otras herramientas: volver a planear, planes condicionales o aprender el modelo.

</Caja>

</div>
</div>

<!--
Russell y Norvig, cap. 3: el agente que resuelve problemas en un entorno observable, determinista y conocido puede ejecutar su plan en «lazo abierto», sin mirar sus percepciones.
-->

---

# El ejemplo de hoy: carreteras de Sonora

<div class="cols cols-centro" style="grid-template-columns: 520px 1fr; gap: 50px">
<MapaSonora :ancho="520" inicio="Hermosillo" meta="San Luis R. C." />
<div>

- **19 ciudades** y **25 tramos** de carretera.
- El número en cada tramo son los **kilómetros** (aproximados).
- Queremos ir de **Hermosillo** a **San Luis Río Colorado** (en el mapa, *San Luis R. C.*).

<div v-click class="grande" style="margin-top: 26px">

¿Cuál es la ruta más corta? ¿Cómo lo **saben**?

</div>
</div>
</div>

<!--
Dejar un minuto para que propongan rutas. Normalmente salen dos: por Caborca y Puerto Peñasco, o por Caborca y Sonoyta. Anotar ambas en el pizarrón con su suma: 665 y 625 km. La pregunta «¿cómo lo saben?» es la que importa: tuvieron que comparar todas las alternativas razonables.
-->

---
layout: seccion
numero: 2
---

# Formular un problema

Antes de buscar hay que decir con precisión qué se busca.

---

# Las piezas de un problema de búsqueda

<Caja tipo="definicion" nombre="Problema de búsqueda">

- **Estado inicial** $s_0$: dónde empieza el agente.
- **Acciones** $\Acciones(s)$: las acciones que se pueden hacer en el estado $s$.
- **Modelo de transición** $\Sucesor(s, a)$: el estado al que se llega al hacer la acción $a$ en $s$.
- **Costo de un paso** $c(s, a, s')$: lo que cuesta pasar de $s$ a $s' = \Sucesor(s, a)$ con la acción $a$.
- **Prueba de meta** $\EsMeta(s)$: verdadero si $s$ es un estado meta.

</Caja>

<div v-click class="cols" style="gap: 48px">
<div>

Una **solución** es una secuencia de acciones que lleva de $s_0$ a un estado meta.

</div>
<div>

Su **costo** es la suma de los costos de sus pasos. Una solución **óptima** es una de costo mínimo.

</div>
</div>

---

# El mapa como problema

<div class="cols cols-centro" style="grid-template-columns: 500px 1fr; gap: 44px">
<MapaSonora :ancho="500" :kilometros="false" inicio="Hermosillo" meta="San Luis R. C." />
<div>

- Un estado es **la ciudad donde estoy**; $s_0 = \text{Hermosillo}$.
- $\Acciones(\text{Hermosillo}) = \{$ir a Bahía de Kino, ir a Guaymas, ir a Sahuaripa, ir a Santa Ana, ir a Ures$\}$.
- $\Sucesor(\text{Hermosillo}, \text{ir a Ures}) = \text{Ures}$.
- $c(\text{Hermosillo}, \text{ir a Ures}, \text{Ures}) = 78$ km.
- $\EsMeta(s)$ es verdadero solo si $s$ es San Luis R. C.

</div>
</div>

<div v-click class="nota">

La solución Hermosillo → Santa Ana → Caborca → Sonoyta → San Luis R. C. cuesta $170 + 105 + 150 + 200 = 625$ km.

</div>

---

# Del pizarrón al código del laboratorio

<div class="cols codigo-chico" style="grid-template-columns: 11fr 9fr; gap: 36px">

```python
class Problema(ABC):
    estado_inicial: Estado

    def acciones(self, s):
        """ACCIONES(s)"""

    def sucesor(self, s, a):
        """SUCESOR(s, a)"""

    def costo(self, s, a, s2):
        """c(s, a, s'). Por omisión, 1."""
        return 1

    def es_meta(self, s):
        """ES-META(s)"""
```

<div>

| Lámina | Código |
|---|---|
| $s_0$ | `estado_inicial` |
| $\Acciones(s)$ | `acciones(s)` |
| $\Sucesor(s, a)$ | `sucesor(s, a)` |
| $c(s, a, s')$ | `costo(s, a, s2)` |
| $\EsMeta(s)$ | `es_meta(s)` |

<p class="pequeno tenue" style="margin-top: 16px">Archivo <code>src/busqueda/problema.py</code> del laboratorio 3 (resumido). Los estados deben ser inmutables y <em>hashables</em> (tuplas, cadenas, números) porque la búsqueda los guarda en diccionarios.</p>

</div>
</div>

<!--
Insistir: cada problema nuevo es una subclase de Problema con esos cuatro métodos y el estado inicial. Los algoritmos no saben nada del problema concreto; solo llaman a estos métodos.
-->

---

# El espacio de estados es un grafo

<div class="cols cols-6-4">
<div class="grande">

- Cada **estado** es un vértice.
- Cada **acción** es una arista dirigida de $s$ a $\Sucesor(s, a)$, con peso $c(s, a, s')$.
- Resolver el problema es encontrar un **camino** en ese grafo desde $s_0$ hasta un estado meta.

</div>
<div v-click>

<Caja tipo="idea">

En el mapa el grafo cabe en una lámina. Casi nunca es así: el grafo está **implícito** y lo vamos generando, pedazo a pedazo, con $\Acciones$ y $\Sucesor$.

</Caja>

</div>
</div>

---

# El 8-puzzle

<div class="cols cols-centro" style="grid-template-columns: 5fr 7fr; gap: 50px">
<div style="display: flex; gap: 34px; justify-content: center">
<Tablero8 estado="724506831" titulo="Un estado inicial" />
<Tablero8 estado="123456780" titulo="La meta" />
</div>
<div>

- **Estado**: tupla de 9 números leída por renglones; el 0 es el hueco. La meta es `(1, 2, 3, 4, 5, 6, 7, 8, 0)`.
- **Acciones**: mover el **hueco** arriba, abajo, izquierda o derecha (si no se sale del tablero).
- **Sucesor**: intercambia el hueco con la pieza vecina.
- **Costo**: 1 por movimiento.

</div>
</div>

<div v-click class="nota">

Mover el hueco a la izquierda es lo mismo que deslizar hacia la derecha la pieza que estaba a su izquierda. Con el hueco son 4 acciones; con las piezas serían hasta 32.

</div>

<!--
El cambio de punto de vista (mover el hueco en lugar de las piezas) es una buena decisión de formulación: reduce las acciones a cuatro.
-->

---
layout: pregunta
---

# ¿Cuántos estados tiene el 8-puzzle?

<v-click>

Hay $9! = 362\,880$ formas de acomodar las nueve fichas, pero solo **la mitad**, $181\,440$, se alcanza desde un estado dado: cada movimiento conserva la paridad de la permutación.

</v-click>

<v-click>

Haciendo la búsqueda completa desde la meta: los estados más lejanos están a **31 movimientos**, y solo hay dos.

</v-click>

<!--
El argumento de paridad: si se ignora el hueco, un movimiento horizontal no cambia el orden de las piezas y uno vertical salta una pieza sobre otras dos, lo que cambia el número de inversiones en un número par. No hace falta demostrarlo en clase; basta con que sepan que la mitad de los acomodos no tienen solución.
Los 31 movimientos los calculamos con una búsqueda a lo ancho sobre los 181 440 estados.
-->

---

# Precalcular lo que no cambia

<div class="cols" style="grid-template-columns: 3fr 7fr; gap: 40px">
<div style="display: flex; flex-direction: column; align-items: center; gap: 18px">
<Tablero8 posiciones :tam="62" titulo="Posiciones del tablero" />
</div>
<div class="codigo-chico">

```python
ACCIONES = {
    0: {"abajo": 3, "derecha": 1},
    1: {"abajo": 3, "izquierda": -1, "derecha": 1},
    4: {"arriba": -3, "abajo": 3, "izquierda": -1, "derecha": 1},
    ...
}
def acciones(self, s):
    return ACCIONES[s.index(0)].keys()

def sucesor(self, s, a):
    i = s.index(0)
    j = i + ACCIONES[i][a]       # nueva posición del hueco
    t = list(s); t[i], t[j] = t[j], t[i]
    return tuple(t)
```

</div>
</div>

<div class="pequeno" style="margin-top: 14px">

Las acciones legales dependen **solo** de la posición del hueco, así que se escriben una vez en un diccionario (`ocho_puzzle.py` del laboratorio). Así $\Acciones(s)$ y $\Sucesor(s, a)$ son una consulta, y se llaman millones de veces.

</div>

<!--
Pregunta rápida: ¿cuántas acciones hay en promedio? Esquinas 2, bordes 3, centro 4: (4·2 + 4·3 + 4)/9 = 24/9 ≈ 2.67. Ese número reaparece más adelante como el factor de ramificación b.
-->

---

# Un problema del mundo real: viajar en autobús

<div class="cols" style="gap: 48px">
<div>

Ir de Hermosillo a Álamos **lo antes posible**, con las corridas de las líneas de autobuses.

- **Estado**: (ciudad, hora a la que estoy ahí).
- **Acciones**: tomar una corrida que sale de esa ciudad **después** de esa hora.
- **Sucesor**: (ciudad destino, hora de llegada).
- **Costo**: tiempo transcurrido (o dinero, si lo que importa es el precio).
- **Meta**: estar en Álamos, a cualquier hora.

</div>
<div v-click>

<Caja tipo="cuidado">

Aquí la ciudad **no basta** como estado: llegar a Navojoa a las 9:00 no es lo mismo que llegar a las 23:00, porque cambian las corridas que quedan.

</Caja>

<Caja tipo="pregunta">

¿Qué cambia en el estado si además hay que cuidar el dinero que queda en la cartera?

</Caja>

</div>
</div>

<!--
Respuesta a la pregunta: el dinero restante entra al estado (o, si solo se quiere gastar poco, va en el costo). Lo importante: el estado debe tener todo lo necesario para saber qué acciones hay y qué pasará después, y nada más.
-->

---

# Abstraer: quedarse con lo que importa

<div class="cols cols-6-4">
<div>

En el mapa, el estado es solo «la ciudad». Dejamos fuera:

- la gasolina, el clima, el radio, los compañeros de viaje;
- *por dónde* va el carro dentro de cada tramo;
- los semáforos, las casetas y los topes.

<div v-click>

Una abstracción es **válida** si cualquier solución abstracta se puede convertir en una solución real, y **útil** si cada acción abstracta es más fácil que el problema original.

</div>
</div>
<div v-click>

<div class="lema">

El estado debe tener <em>todo</em> lo necesario para decidir qué sigue, y <em>nada</em> más.

</div>

<p class="pequeno tenue" style="margin-top: 22px">Cada dato de más multiplica el número de estados.</p>

</div>
</div>

---

# Actividad: formulen un problema

<div class="cols cols-6-4">
<div>

Tienen una jarra de **4 litros** y una de **3 litros**, sin marcas, y una llave de agua. Quieren dejar **exactamente 2 litros en la jarra de 4**.

Pueden llenar una jarra, vaciarla o pasar agua de una a otra hasta que una se vacíe o la otra se llene.

</div>
<div>

<Caja tipo="pregunta" etiqueta="En parejas · 5 minutos">

1. ¿Qué es un estado? ¿Cuál es $s_0$?
2. Escriban $\Acciones(s)$ y $\Sucesor(s, a)$.
3. ¿Costo? ¿$\EsMeta(s)$?
4. ¿Cuántos estados hay?

</Caja>

</div>
</div>

<!--
Recorrer el salón. Errores típicos: meter en el estado la historia de lo que se hizo («ya llené la de 3») o el litro objetivo, que no cambia. Pedir a una pareja que escriba su formulación en el pizarrón antes de pasar a la siguiente lámina.
-->

---

# Una formulación posible

<div class="cols" style="gap: 48px">
<div>

- **Estado**: $(x, y)$, litros en la jarra de 4 y en la de 3; $s_0 = (0, 0)$.
- **Acciones**: llenar 4, llenar 3, vaciar 4, vaciar 3, verter 4→3, verter 3→4 (las que cambian algo).
- **Sucesor** de verter 4→3: se pasan $t = \min(x,\, 3 - y)$ litros y se llega a $(x - t,\, y + t)$.
- **Costo** 1 por acción; $\EsMeta(x, y)$ si $x = 2$.

</div>
<div v-click>

Hay $5 \times 4 = 20$ pares posibles, pero solo **14 se alcanzan** desde $(0, 0)$.

Una solución de **6 acciones**:

<p class="pequeno">

$(0,0) \to (0,3) \to (3,0) \to (3,3) \to (4,2) \to (0,2) \to (2,0)$

</p>

<p class="pequeno tenue">Llenar 3, verter 3→4, llenar 3, verter 3→4, vaciar 4, verter 3→4.</p>

</div>
</div>

<!--
Los 14 estados alcanzables: nunca se tienen las dos jarras a medias a la vez (después de cada acción una jarra queda llena o vacía). Por eso (1,1) o (2,2) no aparecen. Si alguna pareja escribió las seis acciones sin quitar las que no cambian nada, también es correcto: solo agrega aristas que regresan al mismo estado.
-->

---
layout: seccion
numero: 3
---

# El árbol de búsqueda

Cómo explora un algoritmo un grafo que no conoce completo.

---

# Árbol de búsqueda ≠ espacio de estados

<ArbolBusqueda repetidos />

<div class="cols" style="gap: 48px; margin-top: 4px">
<div class="pequeno">

Cada **nodo** del árbol representa un **camino** desde Hermosillo. La raíz es $s_0$ y los hijos de un nodo son sus sucesores.

</div>
<div class="pequeno">

El mapa tiene 19 estados, pero el árbol es **infinito**: Hermosillo → Ures → Hermosillo → Ures → … El mismo estado aparece en muchos nodos.

</div>
</div>

---

# Qué guarda un nodo

<div class="cols" style="grid-template-columns: 1fr 1fr; gap: 40px">
<div>

Un nodo $n$ es un estado **más cómo se llegó a él**:

- `estado`: el estado $s$;
- `padre`: el nodo del que se generó;
- `accion`: la acción que se aplicó al padre;
- `g`: el costo $g(n)$ del camino desde la raíz;
- `d`: la profundidad $d(n)$, número de acciones desde la raíz.

<p class="pequeno tenue">Siguiendo los padres hasta la raíz se recupera el plan completo.</p>

</div>
<div class="codigo-chico">

```python
@dataclass(eq=False)
class Nodo:
    estado: Estado
    padre: Nodo | None = None
    accion: Accion = None
    g: float = 0.0
    d: int = 0

def expandir(problema, nodo):
    s = nodo.estado
    for a in problema.acciones(s):
        s2 = problema.sucesor(s, a)
        yield Nodo(s2, nodo, a,
                   nodo.g + problema.costo(s, a, s2),
                   nodo.d + 1)
```

</div>
</div>

<!--
EXPANDIR es la única función que toca el problema. Notar que g del hijo es g del padre más el costo del paso, y que la profundidad crece de uno en uno.
-->

---

# Expandir y la frontera

<div class="cols cols-centro" style="grid-template-columns: 470px 1fr; gap: 44px">
<MapaSonora :ancho="470" :kilometros="false" inicio="Hermosillo" meta="San Luis R. C." :expandidos="['Hermosillo']" :frontera="['Bahía de Kino', 'Guaymas', 'Sahuaripa', 'Santa Ana', 'Ures']" />
<div>

**Expandir** un nodo es generar todos sus hijos.

La **frontera** es el conjunto de nodos generados que todavía no se expanden. Separa la parte del grafo ya explorada (azul) de la que falta (blanco).

<div v-click class="grande" style="margin-top: 14px">

Toda la búsqueda es repetir:

1. sacar un nodo de la frontera,
2. ¿es meta? terminar,
3. expandirlo y meter sus hijos.

</div>
</div>
</div>

<div v-click class="nota">

La única decisión es **cuál nodo de la frontera se saca primero**. Ahí se distinguen todos los algoritmos de hoy.

</div>

---

# Caminos redundantes

<div class="cols cols-centro" style="grid-template-columns: 470px 1fr; gap: 44px">
<MapaSonora :ancho="470" :kilometros="false" inicio="Hermosillo" meta="Magdalena" :camino="['Hermosillo', 'Ures', 'Moctezuma', 'Nacozari', 'Cananea', 'Magdalena']" />
<div>

A Magdalena se llega por Santa Ana (**189 km**) o por Ures, Moctezuma, Nacozari y Cananea (**458 km**, en dorado). Los dos nodos tienen el mismo estado.

<v-click>

Si ya llegamos a Magdalena por 189 km, el nodo de 458 km **no puede ser parte de una solución óptima**: lo que falta de Magdalena a la meta es lo mismo en los dos.

</v-click>

<v-click>

Un **ciclo** (Hermosillo → Ures → Hermosillo) es el caso extremo de camino redundante.

</v-click>
</div>
</div>

<!--
En el 8-puzzle los caminos redundantes son la regla: mover el hueco a la izquierda y luego a la derecha regresa al mismo estado. En una cuadrícula, a la misma celda se llega por muchísimos caminos del mismo largo.
-->

---

# La tabla de alcanzados

<div class="cols" style="gap: 48px">
<div>

<Caja tipo="definicion" nombre="Búsqueda en grafo">

Se guarda una tabla `alcanzados` con los estados a los que ya se llegó (y, si hace falta, con el mejor nodo de cada uno). Un hijo cuyo estado ya está en la tabla **no se vuelve a meter** a la frontera, salvo que llegue por un camino mejor.

</Caja>

</div>
<div>

<Caja tipo="definicion" nombre="Búsqueda en árbol">

No se guarda nada: el árbol se recorre con todas sus repeticiones. A lo más se revisa que el hijo no repita un estado de **su propio camino** (evitar ciclos).

</Caja>

</div>
</div>

<div v-click class="lema" style="margin-top: 8px">

La tabla de alcanzados cambia <em>tiempo</em> por <em>memoria</em>: no repite trabajo, pero guarda cada estado visto.

</div>

<!--
Las versiones del laboratorio son búsquedas en grafo: todas usan un conjunto o un diccionario `alcanzados`. Por eso los estados tienen que ser hashables.
-->

---
layout: seccion
numero: 4
---

# Buscar sin pistas

Estrategias no informadas: no saben nada de dónde queda la meta.

---

# Una receta, tres fronteras

<table style="margin-top: 6px">
<thead><tr><th>Frontera</th><th>Sale primero</th><th>Algoritmo</th><th>En Python</th></tr></thead>
<tbody>
<tr><td>Cola FIFO</td><td>el nodo <b>más antiguo</b></td><td>búsqueda a lo ancho</td><td><code>deque</code> + <code>popleft()</code></td></tr>
<tr><td>Pila LIFO</td><td>el nodo <b>más nuevo</b></td><td>búsqueda a lo profundo</td><td><code>list</code> + <code>pop()</code></td></tr>
<tr><td>Cola de prioridad</td><td>el de <b>menor</b> $g(n)$</td><td>búsqueda de costo uniforme</td><td><code>heapq</code></td></tr>
</tbody>
</table>

<div v-click class="lema" style="margin-top: 36px">

Cambiar la estructura de datos de la frontera es cambiar de <em>algoritmo</em>.

</div>

<p v-click class="pequeno tenue" style="margin-top: 18px">Son <b>no informadas</b>: solo usan el problema ($\Acciones$, $\Sucesor$, costos y $\EsMeta$). Ninguna sabe si un estado está «cerca» o «lejos» de la meta.</p>

---

# Búsqueda a lo ancho

<Pseudocodigo>

$$
\begin{array}{l}
\textbf{función } \textrm{A-L{\footnotesize O}-A{\footnotesize NCHO}}(\mathit{problema}) \textbf{ regresa } \text{un nodo meta o } \mathit{falla} \\
\quad \mathit{nodo} \gets \textrm{N{\footnotesize ODO}}(\mathit{problema}.\mathit{estado\_inicial}) \\
\quad \textbf{si } \EsMeta(\mathit{nodo}.\mathit{estado}) \textbf{ entonces regresa } \mathit{nodo} \\
\quad \mathit{frontera} \gets \text{cola FIFO con } \mathit{nodo} \\
\quad \mathit{alcanzados} \gets \{\mathit{nodo}.\mathit{estado}\} \\
\quad \textbf{mientras } \mathit{frontera} \text{ no esté vacía } \textbf{hacer} \\
\qquad \mathit{nodo} \gets \textrm{S{\footnotesize ACAR}-P{\footnotesize RIMERO}}(\mathit{frontera}) \\
\qquad \textbf{para cada } \mathit{hijo} \textbf{ en } \textrm{E{\footnotesize XPANDIR}}(\mathit{problema}, \mathit{nodo}) \textbf{ hacer} \\
\qquad\quad \textbf{si } \mathit{hijo}.\mathit{estado} \notin \mathit{alcanzados} \textbf{ entonces} \\
\qquad\qquad \textbf{si } \EsMeta(\mathit{hijo}.\mathit{estado}) \textbf{ entonces regresa } \mathit{hijo} \\
\qquad\qquad \text{agregar } \mathit{hijo}.\mathit{estado} \text{ a } \mathit{alcanzados} \\
\qquad\qquad \text{agregar } \mathit{hijo} \text{ al final de } \mathit{frontera} \\
\quad \textbf{regresa } \mathit{falla}
\end{array}
$$

</Pseudocodigo>

<div class="pequeno" style="margin-top: 14px">

Es, línea por línea, `a_lo_ancho` de `algoritmos.py`. La **prueba de meta se hace al generar** el hijo: con costos iguales, el primer estado meta que aparece ya está en el nivel más somero, y así nos ahorramos expandir el nivel siguiente completo.

</div>

---

# A lo ancho en Sonora

<RecorridoSonora alg="a_lo_ancho" />

<!--
Avanzar paso a paso preguntando antes de cada clic: ¿quién sale ahora de la cola? Hacer notar que la frontera crece como una «mancha» alrededor de Hermosillo: primero todo lo que está a un tramo, luego a dos, etc.
En el paso 13 se genera San Luis R. C. desde Puerto Peñasco y se termina: 665 km, 13 nodos expandidos.
-->

---
layout: pregunta
---

# A lo ancho encontró una ruta de 665 km con 4 tramos. ¿Es la mejor?

<v-click>

Es la mejor **en número de tramos**: no hay ruta de 3. Pero por Sonoyta también hay 4 tramos y son **625 km**. A lo ancho no ve kilómetros: entre las rutas de 4 tramos se quedó con la primera que generó (Puerto Peñasco va antes que Sonoyta en el orden alfabético).

</v-click>

<v-click>

A lo ancho es óptima solo si **todos los pasos cuestan lo mismo**.

</v-click>

<!--
Esta es la respuesta a la pregunta de la segunda lámina. Si el orden de los vecinos fuera otro, a lo ancho podría haber encontrado la de 625 por suerte; no lo garantiza.
-->

---

# Costo uniforme: primero lo más barato

<div class="cols cols-6-4">
<div>

Frontera ordenada por $g(n)$, el costo del camino desde la raíz hasta $n$. Siempre se expande el nodo **más barato** de la frontera.

<v-click>

La **prueba de meta se hace al sacar**, no al generar. Aquí, desde S se genera G con costo 5, pero hay un camino de costo 2 por A que todavía no se descubre.

</v-click>

<v-click>

Es el algoritmo de **Dijkstra** (1959), con dos cambios: se detiene al sacar la meta y genera el grafo sobre la marcha, en lugar de recibirlo completo.

</v-click>
</div>
<div v-click="1" style="display: flex; justify-content: center">
<svg viewBox="0 0 360 200" width="360" role="img" aria-label="Grafo con tres nodos S, A y G">
  <line x1="50" y1="150" x2="180" y2="40" stroke="#8DA3C9" stroke-width="3" />
  <line x1="180" y1="40" x2="310" y2="150" stroke="#8DA3C9" stroke-width="3" />
  <line x1="50" y1="150" x2="310" y2="150" stroke="#8DA3C9" stroke-width="3" />
  <text x="100" y="86" style="font-size: 22px" fill="#5E6678">1</text>
  <text x="252" y="86" style="font-size: 22px" fill="#5E6678">1</text>
  <text x="180" y="178" style="font-size: 22px" fill="#5E6678" text-anchor="middle">5</text>
  <circle cx="50" cy="150" r="22" fill="#fff" stroke="#24398A" stroke-width="2.5" />
  <circle cx="180" cy="40" r="22" fill="#fff" stroke="#24398A" stroke-width="2.5" />
  <circle cx="310" cy="150" r="22" fill="#fff" stroke="#D5433C" stroke-width="3" />
  <text x="50" y="158" style="font-size: 22px" text-anchor="middle" fill="#1A2133">S</text>
  <text x="180" y="48" style="font-size: 22px" text-anchor="middle" fill="#1A2133">A</text>
  <text x="310" y="158" style="font-size: 22px" text-anchor="middle" fill="#1A2133">G</text>
</svg>
</div>
</div>

<!--
El ejemplo: al expandir S se generan A (g = 1) y G (g = 5). Si probáramos la meta al generar, regresaríamos el camino de costo 5. Con la prueba al sacar: sale A (1), se genera G con g = 2, que mejora al de 5; luego sale G con g = 2. Correcto.
-->

---

# Búsqueda de costo uniforme

<Pseudocodigo :tam="20">

$$
\begin{array}{l}
\textbf{función } \textrm{C{\footnotesize OSTO}-U{\footnotesize NIFORME}}(\mathit{problema}) \textbf{ regresa } \text{un nodo meta o } \mathit{falla} \\
\quad \mathit{nodo} \gets \textrm{N{\footnotesize ODO}}(\mathit{problema}.\mathit{estado\_inicial}) \\
\quad \mathit{frontera} \gets \text{cola de prioridad ordenada por } g \text{, con } \mathit{nodo} \\
\quad \mathit{alcanzados} \gets \text{tabla con la entrada } \mathit{nodo}.\mathit{estado} \mapsto \mathit{nodo} \\
\quad \textbf{mientras } \mathit{frontera} \text{ no esté vacía } \textbf{hacer} \\
\qquad \mathit{nodo} \gets \textrm{S{\footnotesize ACAR}-M{\footnotesize ENOR}}(\mathit{frontera}) \\
\qquad \textbf{si } \EsMeta(\mathit{nodo}.\mathit{estado}) \textbf{ entonces regresa } \mathit{nodo} \\
\qquad \textbf{para cada } \mathit{hijo} \textbf{ en } \textrm{E{\footnotesize XPANDIR}}(\mathit{problema}, \mathit{nodo}) \textbf{ hacer} \\
\qquad\quad s \gets \mathit{hijo}.\mathit{estado} \\
\qquad\quad \textbf{si } s \notin \mathit{alcanzados} \textbf{ o } \mathit{hijo}.g < \mathit{alcanzados}[s].g \textbf{ entonces} \\
\qquad\qquad \mathit{alcanzados}[s] \gets \mathit{hijo} \\
\qquad\qquad \text{meter } \mathit{hijo} \text{ a } \mathit{frontera} \\
\quad \textbf{regresa } \mathit{falla}
\end{array}
$$

</Pseudocodigo>

<div class="pequeno" style="margin-top: 14px">

La misma receta que a lo ancho, con dos cambios: la frontera ordenada por $g$ y la prueba de meta al sacar. La tabla guarda el **mejor** nodo de cada estado: si se encuentra un camino más barato a un estado, se vuelve a meter.

</div>

<!--
En Python: heapq con tuplas (g, contador, nodo); el contador desempata y evita comparar nodos. Si al sacar un nodo ya hay uno mejor para su estado en `alcanzados`, el nodo es obsoleto y se descarta sin expandirlo (la demo de la siguiente lámina lo muestra con Agua Prieta).
-->

---

# Costo uniforme en Sonora

<RecorridoSonora alg="costo_uniforme" />

<!--
Cosas que señalar al avanzar:
- Paso 2: sale Ures (78) antes que Santa Ana (170), aunque Ures está «del otro lado».
- Paso 13: a Agua Prieta se llega más barato por Cananea (368) que por Nacozari (378); queda un nodo obsoleto en la frontera, que en el paso 16 se descarta.
- Paso 18: al expandir Sonoyta se genera San Luis R. C. con g = 625, pero NO se termina: todavía hay en la frontera un nodo más barato (Puerto Peñasco, 455).
- Paso 20: sale San Luis R. C. con g = 625. Óptimo. 18 nodos expandidos, contra 13 de a lo ancho.
Preguntar: ¿por qué expandió Álamos, Navojoa y Agua Prieta, que quedan en la dirección contraria? Solo mira lo ya gastado (Álamos está a 383 km de Hermosillo, menos que 625). Se retoma en la lámina de cierre.
-->

---

# Búsqueda a lo profundo

<div class="cols" style="grid-template-columns: 9fr 11fr; gap: 40px">
<div>

La frontera es una **pila**: se expande siempre el nodo **más profundo**. Se va «de frente» por un camino hasta que no puede seguir y entonces regresa al último punto con alternativas.

<v-click>

Diferencias con `a_lo_ancho` en el código del laboratorio:

- `frontera.pop()` en lugar de `popleft()`;
- la prueba de meta se hace **al sacar**;
- `alcanzados` guarda la **menor profundidad** con la que se ha visto cada estado.

</v-click>
</div>
<div class="codigo-chico" v-click>

```python
frontera = [raiz]
alcanzados = {raiz.estado: 0}
while frontera:
    nodo = frontera.pop()            # el más nuevo
    if problema.es_meta(nodo.estado):
        return Resultado(nodo, expandidos)
    if limite is not None and nodo.d >= limite:
        continue                     # no se expande
    expandidos += 1
    for hijo in expandir(problema, nodo):
        if (hijo.estado not in alcanzados
                or hijo.d < alcanzados[hijo.estado]):
            alcanzados[hijo.estado] = hijo.d
            frontera.append(hijo)
```

</div>
</div>

<!--
El código es `a_lo_profundo` del laboratorio, sin las estadísticas. El parámetro `limite` lo usamos en unas láminas.
-->

---

# A lo profundo en Sonora: de Hermosillo a Magdalena

<RecorridoSonora alg="a_lo_profundo" meta="Magdalena" />

<!--
Hacia San Luis R. C., a lo profundo tiene suerte: encuentra la de 625 km con 14 expansiones. Por eso aquí usamos Magdalena: se va por Ures, Moctezuma, Nacozari y Cananea y regresa una ruta de 458 km, cuando por Santa Ana son 189. Encontró una solución; no la mejor, ni la de menos tramos.
-->

---

# Cuando a lo profundo sale caro

<div class="cols cols-centro" style="grid-template-columns: 3fr 7fr; gap: 50px">
<Tablero8 estado="012356478" titulo="Resuelto en 12 movimientos" />
<div>

<table>
<thead><tr><th>Algoritmo</th><th>Movimientos de la solución</th><th>Nodos expandidos</th></tr></thead>
<tbody>
<tr><td>A lo ancho</td><td>12</td><td>988</td></tr>
<tr><td>Profundidad iterativa</td><td>12</td><td>2,203</td></tr>
<tr><td>A lo profundo</td><td><b style="color: var(--rojo)">39,048</b></td><td>42,141</td></tr>
</tbody>
</table>

<p class="pequeno tenue" style="margin-top: 14px">Las tres funciones del laboratorio sobre este estado inicial. En otro que se resuelve en 16 movimientos, a lo profundo regresa una solución de 64,094 movimientos después de expandir casi 5 millones de nodos.</p>

</div>
</div>

<!--
A lo profundo con tabla de alcanzados es completa en un espacio finito: encontró una solución, pero recorrió buena parte de los 181 440 estados para hacerlo y el plan es absurdo. La profundidad iterativa la vemos en un momento.
-->

---

# ¿Entonces para qué sirve a lo profundo?

<div class="cols cols-6-4">
<div class="grande">

Por la **memoria**. Si no se guarda la tabla de alcanzados, solo hay que tener en memoria el camino actual y los hermanos pendientes de cada nodo del camino:

$$
O(b\,m) \text{ nodos}
$$

<p class="pequeno">$b$: factor de ramificación (número máximo de hijos de un nodo); $m$: profundidad máxima del árbol.</p>

</div>
<div v-click>

<Caja tipo="cuidado">

La versión del laboratorio guarda `alcanzados` para no repetir estados, así que pierde esta ventaja. La que solo revisa ciclos en **su propio camino** sí usa $O(bm)$ memoria, a cambio de repetir trabajo.

</Caja>

</div>
</div>

---

# Profundidad limitada

<div class="cols cols-6-4">
<div>

A lo profundo, pero **sin expandir** los nodos con profundidad $d(n) \ge \ell$, donde $\ell$ es un límite que se elige.

- Ya no se pierde en caminos infinitos.
- Si $\ell$ es menor que la profundidad de la solución más somera, **no la encuentra**.
- A veces se conoce un buen límite: en el mapa, ninguna ruta sin ciclos tiene más de 18 tramos (hay 19 ciudades).

</div>
<div v-click>

<Caja tipo="idea">

Si la búsqueda con límite $\ell$ falla, hay que distinguir dos casos: **no hay solución**, o **se cortó** algún nodo por el límite y tal vez la hay más abajo. En el laboratorio, `estadisticas["cortado"]` dice cuál fue.

</Caja>

</div>
</div>

---

# Profundidad iterativa

<div class="cols" style="grid-template-columns: 11fr 9fr; gap: 40px">
<div class="codigo-chico">

```python
def profundidad_iterativa(problema, limite_max=100):
    expandidos = 0
    for limite in range(limite_max + 1):
        r = a_lo_profundo(problema, limite=limite)
        expandidos += r.expandidos
        if r.nodo is not None or not r.estadisticas["cortado"]:
            return Resultado(r.nodo, expandidos)
```

<p class="pequeno" style="margin-top: 14px">Profundidad limitada con $\ell = 0, 1, 2, \dots$ hasta encontrar la meta. Encuentra la solución más somera, como a lo ancho, con la memoria de a lo profundo.</p>

</div>
<div v-click>

### Hermosillo → San Luis R. C.

<table>
<thead><tr><th>Límite $\ell$</th><th>Expandidos</th><th>Resultado</th></tr></thead>
<tbody>
<tr><td>0</td><td>0</td><td>se cortó</td></tr>
<tr><td>1</td><td>1</td><td>se cortó</td></tr>
<tr><td>2</td><td>6</td><td>se cortó</td></tr>
<tr><td>3</td><td>10</td><td>se cortó</td></tr>
<tr><td>4</td><td>10</td><td>625 km</td></tr>
</tbody>
</table>

<p class="pequeno tenue">27 expansiones en total.</p>

</div>
</div>

<!--
Con límite 4 encuentra la de 625 km por el orden en que la pila saca a los vecinos (Sonoyta sale antes que Puerto Peñasco). Como a lo ancho, garantiza el mínimo número de tramos, no de kilómetros.
-->

---

# ¿Repetir el trabajo no es un desperdicio?

<div class="cols" style="grid-template-columns: 6fr 4fr; gap: 44px">
<div>

<NivelesArbol :b="10" :d="5" />

</div>
<div class="pequeno">

Profundidad iterativa repite los niveles de arriba en cada iteración, pero **casi todos los nodos están en el último nivel**. Con factor de ramificación $b = 10$ y la solución a profundidad $d = 5$: el nivel $k$ tiene $b^k$ nodos y profundidad iterativa lo genera $d + 1 - k$ veces.

<v-click>

$$
\frac{123\,456}{111\,111} \approx 1.11
$$

Solo **11 %** más trabajo. En general el sobrecosto es de un factor $\frac{b}{b-1}$, que se nota más si $b$ es pequeño: en el 8-puzzle ($b \approx 2.7$) expandió 2,203 nodos contra 988.

</v-click>
</div>
</div>

<!--
Contar en el pizarrón: el último nivel tiene 100 000 nodos; todos los anteriores juntos, 11 111. Repetir lo de arriba cuesta poco porque lo de arriba es poco.
-->

---
layout: seccion
numero: 5
---

# Comparar algoritmos

Cuatro preguntas para cualquier algoritmo de búsqueda.

---

# Cuatro criterios

<div class="cols" style="gap: 48px">
<div class="grande">

1. **Completitud**: si hay solución, ¿la encuentra?
2. **Optimalidad**: ¿encuentra la de menor costo?
3. **Tiempo**: ¿cuántos nodos genera?
4. **Memoria**: ¿cuántos nodos guarda a la vez?

</div>
<div>

### Se miden con

- $b$: factor de ramificación (máximo de hijos de un nodo);
- $d$: profundidad de la solución **más somera**;
- $m$: profundidad máxima de un nodo (puede ser $\infty$);
- $C^*$: costo de la solución óptima;
- $\epsilon$: el menor costo de un paso ($\epsilon > 0$).

</div>
</div>

<!--
En el mapa: b = 5 (Hermosillo, Cananea y otras tienen 3 o 5 vecinos; el máximo es 5), d = 4 hacia San Luis R. C., C* = 625 y ε = 19 (Santa Ana–Magdalena). Conviene decirlo para aterrizar los símbolos.
-->

---

# La explosión exponencial

<p class="tenue" style="margin-bottom: 14px">A lo ancho con $b = 10$, un millón de nodos por segundo y 1 KB por nodo. Nodos hasta la profundidad $d$: $1 + b + b^2 + \dots + b^d$.</p>

<table class="compacta">
<thead><tr><th>Profundidad $d$</th><th>Nodos</th><th>Tiempo</th><th>Memoria</th></tr></thead>
<tbody>
<tr><td>4</td><td>11,111</td><td>11 milisegundos</td><td>11 MB</td></tr>
<tr><td>6</td><td>$1.1 \times 10^{6}$</td><td>1.1 segundos</td><td>1.1 GB</td></tr>
<tr><td>8</td><td>$1.1 \times 10^{8}$</td><td>2 minutos</td><td>111 GB</td></tr>
<tr><td>10</td><td>$1.1 \times 10^{10}$</td><td>3 horas</td><td>11 TB</td></tr>
<tr><td>12</td><td>$1.1 \times 10^{12}$</td><td>13 días</td><td>1.1 PB</td></tr>
<tr><td>14</td><td>$1.1 \times 10^{14}$</td><td>3.5 años</td><td>111 PB</td></tr>
<tr><td>16</td><td>$1.1 \times 10^{16}$</td><td>350 años</td><td>11 EB</td></tr>
</tbody>
</table>

<style>
table.compacta td { padding-top: 7px !important; padding-bottom: 7px !important; font-variant-numeric: tabular-nums; }
</style>

<!--
Los dos mensajes de Russell y Norvig: la memoria se acaba mucho antes que la paciencia (a profundidad 10 el tiempo es tolerable y la memoria no), y ningún problema exponencial se resuelve con fuerza bruta salvo los más pequeños.
-->

---
layout: pregunta
---

# Si compran una computadora con el doble de memoria, ¿cuánto más profundo pueden buscar a lo ancho?

<v-click>

Ni siquiera un nivel: con $b = 10$, cada nivel necesita **diez veces** más memoria que el anterior. Duplicar el hardware no compensa un crecimiento exponencial.

</v-click>

---

# Tabla comparativa

<table class="compacta" style="font-size: 21px">
<thead><tr><th>Algoritmo</th><th>¿Completo?</th><th>¿Óptimo?</th><th>Tiempo</th><th>Memoria</th></tr></thead>
<tbody>
<tr><td>A lo ancho</td><td>Sí ¹</td><td>Sí ³</td><td>$O(b^{d})$</td><td>$O(b^{d})$</td></tr>
<tr><td>Costo uniforme</td><td>Sí ¹ ²</td><td>Sí</td><td>$O(b^{1+\lfloor C^*/\epsilon \rfloor})$</td><td>$O(b^{1+\lfloor C^*/\epsilon \rfloor})$</td></tr>
<tr><td>A lo profundo</td><td>No ⁴</td><td>No</td><td>$O(b^{m})$</td><td>$O(b\,m)$</td></tr>
<tr><td>Profundidad limitada</td><td>No</td><td>No</td><td>$O(b^{\ell})$</td><td>$O(b\,\ell)$</td></tr>
<tr><td>Profundidad iterativa</td><td>Sí ¹</td><td>Sí ³</td><td>$O(b^{d})$</td><td>$O(b\,d)$</td></tr>
</tbody>
</table>

<p class="pequeno tenue" style="margin-top: 16px">¹ Si $b$ es finito. ² Si todo paso cuesta al menos $\epsilon > 0$. ³ Si todos los pasos cuestan lo mismo. ⁴ En un espacio finito, sí lo es si se evitan los ciclos. $\ell$: límite de profundidad. La memoria de a lo profundo y sus variantes es la de la versión que no guarda alcanzados.</p>

<!--
Russell y Norvig, 4.ª ed., figura 3.15. El exponente de costo uniforme: en el peor caso, cada paso cuesta ε y la solución óptima está a C*/ε pasos. Si todos los costos son iguales, queda b^(d+1): un nivel más que a lo ancho, por hacer la prueba de meta al sacar.
-->

---

# ¿Cuál uso?

<div class="grande" style="margin-top: 6px">

- Todos los pasos cuestan lo mismo y el espacio es grande: **profundidad iterativa** (si cabe en memoria, a lo ancho es más sencilla).
- Los pasos cuestan distinto: **costo uniforme**.
- Muchas soluciones, todas a la misma profundidad conocida, y poca memoria: **a lo profundo** (o profundidad limitada).

</div>

<div v-click class="lema" style="margin-top: 26px">

Ninguna de las tres sabe <em>hacia dónde</em> queda la meta. Todas exploran a ciegas.

</div>

---

# Lo que no supimos usar

<div class="cols cols-centro" style="grid-template-columns: 470px 1fr; gap: 44px">
<MapaSonora :ancho="470" :kilometros="false" inicio="Hermosillo" meta="San Luis R. C." :expandidos="['Hermosillo', 'Ures', 'Bahía de Kino', 'Guaymas', 'Santa Ana', 'Moctezuma', 'Magdalena', 'Sahuaripa', 'Nacozari', 'Cd. Obregón', 'Caborca', 'Nogales', 'Cananea', 'Navojoa', 'Agua Prieta', 'Álamos', 'Sonoyta', 'Puerto Peñasco']" :camino="['Hermosillo', 'Santa Ana', 'Caborca', 'Sonoyta', 'San Luis R. C.']" />
<div>

En azul, los **18 nodos** que expandió costo uniforme para encontrar la ruta de 625 km. Visitó **todo el mapa**, incluido el sur, que queda en la dirección contraria.

<div v-click class="grande" style="margin-top: 22px">

Cualquier persona que vea el mapa sabe que San Luis R. C. queda al **noroeste**. Esa información no está en $\Acciones$, $\Sucesor$, $c$ ni $\EsMeta$.

</div>
</div>
</div>

---
layout: pregunta
etiqueta: Para la próxima presentación
---

# ¿Y si el agente pudiera estimar qué tan lejos está la meta desde cada estado?

<v-click>

¿Qué nodo de la frontera convendría expandir primero? ¿Qué pasa si la estimación se equivoca?

</v-click>

---

# Para llevarse

<div class="cols" style="grid-template-columns: 13fr 7fr; gap: 40px; flex: 1">
<div class="pequeno">

1. Buscar es **simular secuencias de acciones** con un modelo; sirve en entornos observables, deterministas y conocidos.
2. Un problema es $s_0$, $\Acciones$, $\Sucesor$, $c$ y $\EsMeta$; **escoger el estado** es la decisión más importante.
3. El árbol de búsqueda no es el grafo: la tabla de **alcanzados** evita repetir estados.
4. Los algoritmos se distinguen por la **frontera**: cola, pila o prioridad por $g$.
5. A lo ancho y profundidad iterativa minimizan **pasos**; costo uniforme minimiza **costo**.
6. El crecimiento es **exponencial**: la memoria se acaba antes que el tiempo.

</div>
<div>

### Esta semana

<div class="pequeno">

**Laboratorio 3:** lean `problema.py` y las tres búsquedas ya hechas en `algoritmos.py`. Pruébenlas en el 8-puzzle y cuenten nodos expandidos.

**Hoja de ejercicios:** formulación de problemas y corridas a mano en el mapa de Sonora.

**Lectura:** Russell y Norvig, *Inteligencia artificial: un enfoque moderno*, 4.ª ed., cap. 3 (secciones 3.1 a 3.4).

</div>
</div>
</div>
