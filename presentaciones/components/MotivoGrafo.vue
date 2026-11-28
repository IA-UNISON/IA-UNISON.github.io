<script setup lang="ts">
// Motivo decorativo del curso: grafo de estados, nodos expandidos por la búsqueda y el
// camino más corto en dorado. El algoritmo vive en motivoGrafo.ts (lo comparte el sitio).
import { motivoGrafo } from './motivoGrafo'

const props = withDefaults(defineProps<{ ancho?: number, alto?: number, n?: number, semilla?: number }>(),
  { ancho: 534, alto: 720, n: 70, semilla: 7 })
const W = props.ancho, H = props.alto
const { nodos, aristas } = motivoGrafo(W, H, props.n, props.semilla)
</script>

<template>
  <svg :viewBox="`0 0 ${W} ${H}`" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" aria-hidden="true">
    <line v-for="(e, i) in aristas.filter(e => !e.enCamino)" :key="'a' + i"
          :x1="nodos[e.a].x" :y1="nodos[e.a].y" :x2="nodos[e.b].x" :y2="nodos[e.b].y"
          stroke="#8DA3C9" stroke-width="1.4" opacity="0.35" />
    <line v-for="(e, i) in aristas.filter(e => e.enCamino)" :key="'c' + i"
          :x1="nodos[e.a].x" :y1="nodos[e.a].y" :x2="nodos[e.b].x" :y2="nodos[e.b].y"
          stroke="#E1B73D" stroke-width="3" stroke-linecap="round" />
    <circle v-for="(p, i) in nodos" :key="i" :cx="p.x" :cy="p.y" :r="p.enCamino ? p.r + 2 : p.r"
            :fill="p.enCamino ? '#E1B73D' : (p.explorado ? '#496EA5' : 'none')"
            :stroke="p.enCamino ? 'none' : '#8DA3C9'" stroke-width="1.8"
            :opacity="p.enCamino ? 1 : 0.8" />
  </svg>
</template>
