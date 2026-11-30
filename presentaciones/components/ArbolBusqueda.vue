<script setup lang="ts">
// Los primeros niveles del árbol de búsqueda desde Hermosillo (mapa de Sonora). Se expanden
// Hermosillo, Santa Ana y Ures; los hijos salen en el mismo orden (alfabético) que en busqueda.ts.
// Con `repetidos`, los nodos cuyo estado ya está más arriba en su propio camino se marcan en rojo.
import { vecinos } from './sonora'

withDefaults(defineProps<{ repetidos?: boolean }>(), { repetidos: false })

type N = { id: string; estado: string; x: number; y: number; padre?: string; km?: number; rep?: boolean }
const km = (a: string, b: string) => vecinos[a].find(([t]) => t === b)![1]
const Y = [36, 150, 270, 372]
const nodos: N[] = [{ id: 'r', estado: 'Hermosillo', x: 560, y: Y[0] }]
const nivel1: [string, number][] = [['Bahía de Kino', 80], ['Guaymas', 260], ['Sahuaripa', 430], ['Santa Ana', 640], ['Ures', 930]]
for (const [c, x] of nivel1) nodos.push({ id: c, estado: c, x, y: Y[1], padre: 'r', km: km('Hermosillo', c) })
const hijos: [string, string, number][] = [
  ['Santa Ana', 'Caborca', 500], ['Santa Ana', 'Hermosillo', 640], ['Santa Ana', 'Magdalena', 780],
  ['Ures', 'Hermosillo', 910], ['Ures', 'Moctezuma', 1045],
]
for (const [p, c, x] of hijos) nodos.push({ id: p + c, estado: c, x, y: Y[2], padre: p, km: km(p, c), rep: c === 'Hermosillo' })
const pos = (id: string) => nodos.find(n => n.id === id)!
const anchoTexto = (s: string) => s.length * 9 + 22
</script>

<template>
  <svg class="arbol" viewBox="0 0 1130 400" role="img" aria-label="Árbol de búsqueda desde Hermosillo">
    <g v-for="n in nodos.filter(n => n.padre)" :key="'e' + n.id">
      <line :x1="pos(n.padre!).x" :y1="pos(n.padre!).y + 17" :x2="n.x" :y2="n.y - 17" class="arista" :class="{ rep: repetidos && n.rep }" />
      <text :x="0.3 * pos(n.padre!).x + 0.7 * n.x + 8" :y="0.3 * pos(n.padre!).y + 0.7 * n.y + 2" class="km">{{ n.km }}</text>
    </g>
    <g v-for="n in nodos" :key="n.id" :class="{ rep: repetidos && n.rep }">
      <rect :x="n.x - anchoTexto(n.estado) / 2" :y="n.y - 17" :width="anchoTexto(n.estado)" height="34" rx="8" class="caja" />
      <text :x="n.x" :y="n.y + 6" text-anchor="middle" class="nombre">{{ n.estado }}</text>
    </g>
    <g v-for="x in [640, 910]" :key="'p' + x" :class="{ rep: repetidos }">
      <line :x1="x" :y1="Y[2] + 17" :x2="x" :y2="Y[3] - 14" class="arista punteada" />
      <text :x="x" :y="Y[3] + 6" text-anchor="middle" class="sigue">otra vez todo el árbol…</text>
    </g>
  </svg>
</template>

<style scoped>
.arbol { width: 100%; height: auto; display: block; font-family: var(--f-texto); }
.arista { stroke: var(--azul-claro); stroke-width: 2.5; }
.punteada { stroke-dasharray: 5 5; }
.km { font-size: 15px; fill: var(--suave); }
.caja { fill: #fff; stroke: var(--azul-medio); stroke-width: 2; }
.nombre { font-size: 17px; fill: var(--tinta); }
.sigue { font-size: 16px; fill: var(--suave); font-style: italic; }
.rep .caja { fill: var(--tinte-rojo); stroke: var(--rojo); stroke-width: 2.5; }
.rep .nombre, .rep .sigue { fill: #B23028; font-weight: 600; }
.arista.rep, .rep .arista { stroke: var(--rojo); }
</style>
