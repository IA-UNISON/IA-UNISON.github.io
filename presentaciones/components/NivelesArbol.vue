<script setup lang="ts">
// Cuántos nodos hay en cada nivel de un árbol con factor de ramificación b, hasta la
// profundidad d, y cuántas veces genera cada nivel la búsqueda con profundidad iterativa
// (el nivel k se genera d + 1 − k veces). La barra es proporcional a b^k.
withDefaults(defineProps<{ b?: number, d?: number }>(), { b: 10, d: 5 })
const fmt = (x: number) => x.toLocaleString('es-MX')
</script>

<template>
  <table class="niveles">
    <thead><tr><th>Nivel</th><th>Nodos</th><th style="width: 46%"></th><th>Veces</th><th>Generados</th></tr></thead>
    <tbody>
      <tr v-for="k in d + 1" :key="k">
        <td>{{ k - 1 }}</td>
        <td>{{ fmt(b ** (k - 1)) }}</td>
        <td><div class="barra" :class="{ ultima: k === d + 1 }" :style="{ width: `${Math.max(100 * b ** (k - 1) / b ** d, 0.4)}%` }" /></td>
        <td>× {{ d + 2 - k }}</td>
        <td>{{ fmt((d + 2 - k) * b ** (k - 1)) }}</td>
      </tr>
      <tr class="total">
        <td>Total</td>
        <td>{{ fmt(Array.from({ length: d + 1 }, (_, k) => b ** k).reduce((s, x) => s + x, 0)) }}</td>
        <td class="tenue">← a lo ancho · profundidad iterativa →</td>
        <td></td>
        <td>{{ fmt(Array.from({ length: d + 1 }, (_, k) => (d + 1 - k) * b ** k).reduce((s, x) => s + x, 0)) }}</td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped>
.niveles { font-size: 21px !important; }
.niveles td { padding: 7px 18px 7px 0 !important; vertical-align: middle !important; font-variant-numeric: tabular-nums; }
.barra { height: 18px; background: var(--azul-claro); border-radius: 3px; }
.barra.ultima { background: var(--dorado); }
.total td { font-weight: 650; color: var(--marino); border-top: 2px solid var(--marino); }
.total .tenue { font-weight: 400; color: var(--tenue); font-size: 17px; }
</style>
