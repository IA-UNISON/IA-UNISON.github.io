<script setup lang="ts">
// Un tablero del 8-puzzle. El estado se escribe como en el laboratorio: 9 números leídos por
// renglones, con 0 para el hueco.  <Tablero8 estado="123456780" />  o  :estado="[1,2,3,...]"
// Con `posiciones` dibuja los índices 0..8 de las casillas (para el diccionario ACCIONES).
import { computed } from 'vue'

const props = withDefaults(defineProps<{ estado?: string | number[], tam?: number, posiciones?: boolean, titulo?: string }>(),
  { estado: '123456780', tam: 70, posiciones: false })
const casillas = computed(() => props.posiciones ? [0, 1, 2, 3, 4, 5, 6, 7, 8]
  : (typeof props.estado === 'string' ? props.estado.split('').map(Number) : props.estado))
</script>

<template>
  <figure class="t8">
    <div class="t8__tablero" :style="{ gridTemplateColumns: `repeat(3, ${tam}px)`, gridAutoRows: `${tam}px`, fontSize: `${tam * 0.5}px` }">
      <div v-for="(x, k) in casillas" :key="k" class="t8__casilla"
        :class="{ 't8__hueco': !posiciones && x === 0, 't8__pos': posiciones }">{{ posiciones ? x : (x || '') }}</div>
    </div>
    <figcaption v-if="titulo">{{ titulo }}</figcaption>
  </figure>
</template>

<style scoped>
.t8 { margin: 0; display: inline-flex; flex-direction: column; align-items: center; gap: 8px; }
.t8__tablero { display: grid; gap: 5px; background: var(--marino); padding: 5px; border-radius: 8px; }
.t8__casilla { background: #fff; color: var(--marino); display: flex; align-items: center; justify-content: center; font-family: var(--f-titulo); font-weight: 650; border-radius: 4px; }
.t8__hueco { background: var(--azul-claro); }
.t8__pos { color: var(--tenue); font-weight: 500; background: var(--fondo-alt); }
figcaption { font-size: 18px; color: var(--tenue); }
</style>
