<script setup lang="ts">
// Marco para pseudocódigo estilo Russell y Norvig. El contenido es una fórmula $$\begin{array}{l}…$$
// con palabras clave en \textbf{} y nombres de funciones en \textsc{}; aquí solo se alinea a la
// izquierda y se ajusta el tamaño.
withDefaults(defineProps<{ tam?: number }>(), { tam: 21 })
</script>

<template>
  <div class="pseudo" :style="{ fontSize: `${tam}px` }"><slot /></div>
</template>

<style scoped>
.pseudo { background: var(--fondo-alt); border-left: 3px solid var(--marino); border-radius: 0 8px 8px 0; padding: 10px 24px; }
.pseudo :deep(.katex-display) { text-align: left; margin: 0 !important; }
.pseudo :deep(.katex-display > .katex) { text-align: left; }
.pseudo :deep(.katex) { font-size: 1em !important; }
.pseudo :deep(p) { margin: 0 !important; }
</style>
