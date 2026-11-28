---
theme: none
title: Plantilla de presentación
semana: Semana 0
layout: portada
subtitulo: Las piezas comunes de todas las presentaciones del curso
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
  Inteligencia Artificial · Plantilla · Licenciatura en Ciencias de la Computación, Universidad de Sonora.
---

# Plantilla de presentación

---

# Las preguntas de hoy

<div class="cols cols-6-4 cols-centro" style="flex:1">
<div class="grande">

1. Una lista numerada con el **tema**.
2. Las presentaciones se nombran `sNN-MM-nombre.md`.
3. La semana va en el encabezado (`semana: Semana 4`).

</div>
<div class="lema">
Esta presentación no es material del curso: muestra las plantillas y componentes disponibles.
</div>
</div>

---
layout: seccion
numero: 1
---

# Una sección

Con el motivo del curso al fondo: un grafo y el camino que encuentra la búsqueda.

---

# Cajas académicas y fórmulas

<Caja tipo="definicion" nombre="Heurística admisible">

Una heurística $h$ es admisible si $h(n) \le h^*(n)$ para todo nodo $n$, donde $h^*(n)$ es el costo óptimo real desde $n$ hasta una meta.

</Caja>

<Caja tipo="algoritmo" nombre="A*">

Expande el nodo de la frontera con menor $f(n) = g(n) + h(n)$; $g(n)$ es el costo acumulado desde $s_0$.

</Caja>

---
layout: pregunta
---

# ¿Qué pasa si $h(n) = 0$ para todo $n$?

<v-click>

A* se vuelve búsqueda de costo uniforme (Dijkstra).

</v-click>

---
layout: cita
autor: Alan Turing (1950)
---

Podemos ver solo un poco hacia adelante, pero podemos ver que hay mucho por hacer.
