<script setup lang="ts">
// Mapa de carreteras de Sonora (datos en sonora.ts). Sirve para dibujar el problema y para mostrar
// el estado de una búsqueda: estados expandidos, frontera, nodo actual y camino.
//
//   <MapaSonora />                                          solo el mapa con kilómetros
//   <MapaSonora meta="San Luis R. C." heuristica />          con h = línea recta a la meta
//   <MapaSonora :camino="['Hermosillo', 'Santa Ana']" :expandidos="[...]" :frontera="[...]" actual="Santa Ana" />
import { computed } from 'vue'
import { carreteras, ciudades, esquema, lineaRecta, posicion } from './sonora'

const props = withDefaults(defineProps<{
  ancho?: number
  kilometros?: boolean
  inicio?: string
  meta?: string
  heuristica?: boolean
  expandidos?: string[]
  frontera?: string[]
  actual?: string | null
  camino?: string[]
}>(), { ancho: 620, kilometros: true, expandidos: () => [], frontera: () => [], camino: () => [] })

const M = 30
const IZQ = 120, DER = 110   // espacio para las etiquetas a los lados
const escala = computed(() => props.ancho - IZQ - DER)
const xy = (c: string) => { const p = posicion(c); return { x: IZQ + p.x * escala.value, y: M + 14 + p.y * escala.value } }
const alto = computed(() => Math.max(...Object.keys(ciudades).map(c => xy(c).y)) + M + 30)
const enCamino = (a: string, b: string) => {
  const i = props.camino.indexOf(a), j = props.camino.indexOf(b)
  return i >= 0 && j >= 0 && Math.abs(i - j) === 1
}
const clase = (c: string) => ({
  actual: c === props.actual,
  expandido: props.expandidos.includes(c),
  frontera: props.frontera.includes(c),
  meta: c === props.meta,
  inicio: c === props.inicio,
})
// Posición de la etiqueta según el lado indicado en sonora.ts
const etq = (c: string) => {
  const { x, y } = xy(c), lado = esquema[c].lado
  if (lado === 'izq') return { x: x - 11, y: y + 5, anchor: 'end' }
  if (lado === 'der') return { x: x + 11, y: y + 5, anchor: 'start' }
  if (lado === 'arriba') return { x, y: y - 13, anchor: 'middle' }
  return { x, y: y + 24, anchor: 'middle' }
}
</script>

<template>
  <svg class="mapa-sonora" :viewBox="`0 0 ${ancho} ${alto}`" :width="ancho" :height="alto" role="img" aria-label="Mapa de carreteras de Sonora">
    <g v-for="[a, b, d] in carreteras" :key="a + b">
      <line :x1="xy(a).x" :y1="xy(a).y" :x2="xy(b).x" :y2="xy(b).y" :class="{ tramo: true, 'tramo--camino': enCamino(a, b) }" />
      <text v-if="kilometros" class="km" :x="(xy(a).x + xy(b).x) / 2" :y="(xy(a).y + xy(b).y) / 2 - 4" text-anchor="middle">{{ d }}</text>
    </g>
    <g v-for="c in Object.keys(ciudades)" :key="c" class="ciudad" :class="clase(c)">
      <circle :cx="xy(c).x" :cy="xy(c).y" r="7" />
      <text :x="etq(c).x" :y="esquema[c].lado === 'arriba' && heuristica && meta ? etq(c).y - 16 : etq(c).y" :text-anchor="etq(c).anchor" class="nombre">{{ c }}</text>
      <text v-if="heuristica && meta" :x="etq(c).x" :y="esquema[c].lado === 'arriba' ? etq(c).y : esquema[c].lado === 'abajo' ? etq(c).y + 17 : etq(c).y - 16" :text-anchor="etq(c).anchor" class="hval">h = {{ lineaRecta(c, meta) }}</text>
    </g>
  </svg>
</template>

<style scoped>
.mapa-sonora { display: block; max-width: 100%; height: auto; font-family: var(--f-texto); }
.tramo { stroke: var(--linea, #E2E5EC); stroke-width: 3; }
.tramo--camino { stroke: var(--dorado, #E1B73D); stroke-width: 7; }
.km { font-size: 13px; fill: var(--suave, #8A91A0); paint-order: stroke; stroke: #fff; stroke-width: 4px; }
.ciudad circle { fill: #fff; stroke: var(--azul-claro, #8DA3C9); stroke-width: 2.5; }
.nombre { font-size: 15px; fill: var(--tinta, #1A2133); paint-order: stroke; stroke: #fff; stroke-width: 4px; }
.hval { font-size: 13px; fill: var(--azul-medio, #496EA5); font-weight: 600; paint-order: stroke; stroke: #fff; stroke-width: 4px; }
.frontera circle { fill: var(--tinte-dorado, #FBF6E6); stroke: var(--dorado-osc, #A87C12); stroke-width: 3; }
.expandido circle { fill: var(--azul-claro, #8DA3C9); stroke: var(--azul, #24398A); }
.actual circle { fill: var(--dorado, #E1B73D); stroke: var(--dorado-osc, #A87C12); r: 10; }
.inicio .nombre, .meta .nombre { font-weight: 700; }
.meta circle { stroke: var(--rojo, #D5433C); stroke-width: 3.5; }
</style>
