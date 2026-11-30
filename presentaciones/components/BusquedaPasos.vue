<script setup lang="ts">
// Búsqueda paso a paso en el mapa de Sonora: mapa con expandidos / frontera / actual / camino,
// la frontera como tabla (estado, g, h, f) y el mensaje del paso. El motor es busqueda.ts.
//
//   <BusquedaPasos />                                                  todo se elige en la lámina
//   <BusquedaPasos algoritmo="voraz" origen="Hermosillo" meta="San Luis R. C." />   todo fijo
//   <BusquedaPasos algoritmo="costo_uniforme" inicial="final" />       empieza en el último paso
//   <BusquedaPasos ...>nota</BusquedaPasos>                           la nota va debajo de la tabla
//
// Cada selector aparece solo si su prop no se fija. La misma demo, sin Vue, está en la página
// del sitio sitio/src/pages/demos/busqueda.astro.
import { computed, ref, watch } from 'vue'
import MapaSonora from './MapaSonora.vue'
import { camino, nombresAlgoritmos, trazar, type Algoritmo, type Paso } from './busqueda'
import { ciudades, lineaRecta, vecinos } from './sonora'

const props = withDefaults(defineProps<{
  algoritmo?: Algoritmo
  origen?: string
  meta?: string
  /** Paso con el que arranca: 'inicio', 'final' o un número. */
  inicial?: 'inicio' | 'final' | number
  /** Ancho del mapa en px del lienzo. */
  ancho?: number
  /** Renglones visibles de la frontera. */
  filas?: number
  /** Mostrar h = línea recta junto a cada ciudad. */
  heuristica?: boolean
}>(), { inicial: 'inicio', ancho: 540, filas: 7, heuristica: false })

const nombres = Object.keys(ciudades).sort((a, b) => a.localeCompare(b, 'es'))
const alg = ref<Algoritmo>(props.algoritmo ?? 'a_estrella')
const origen = ref(props.origen ?? 'Hermosillo')
const meta = ref(props.meta ?? 'San Luis R. C.')

const pasos = computed<Paso[]>(() => trazar(alg.value,
  { vecinos: s => vecinos[s], h: s => lineaRecta(s, meta.value) }, origen.value, s => s === meta.value))
const ultimo = computed(() => pasos.value.length - 1)
const arranque = () => props.inicial === 'final' ? ultimo.value
  : props.inicial === 'inicio' ? 0 : Math.min(props.inicial, ultimo.value)
const i = ref(arranque())
watch(pasos, () => { i.value = arranque() })

const P = computed(() => pasos.value[i.value])
const ruta = computed(() => camino(P.value.meta ?? P.value.actual))
const prioridad = computed(() => ['costo_uniforme', 'voraz', 'a_estrella'].includes(alg.value))
const clave = computed(() => ({ costo_uniforme: 'g', voraz: 'h', a_estrella: 'f' } as Record<string, string>)[alg.value] ?? '')
const ordenFrontera = computed(() => alg.value === 'a_lo_ancho' ? 'cola: sale primero el de arriba'
  : alg.value === 'a_lo_profundo' ? 'pila: sale primero el de arriba' : `ordenada por ${clave.value}`)
const visibles = computed(() => P.value.frontera.slice(0, props.filas))
const resto = computed(() => P.value.frontera.length - visibles.value.length)
</script>

<template>
  <div class="bp">
    <MapaSonora class="bp__mapa" :ancho="ancho" :kilometros="true" :heuristica="heuristica" :inicio="origen" :meta="meta"
      :expandidos="P.expandidos" :frontera="P.frontera.map(n => n.estado)" :actual="P.actual?.estado ?? null" :camino="ruta" />
    <div class="bp__lado">
      <div v-if="!props.algoritmo || !props.origen || !props.meta" class="bp__selectores">
        <label v-if="!props.algoritmo">Algoritmo
          <select v-model="alg"><option v-for="(t, k) in nombresAlgoritmos" :key="k" :value="k">{{ t }}</option></select>
        </label>
        <label v-if="!props.origen">Origen
          <select v-model="origen"><option v-for="c in nombres" :key="c" :value="c">{{ c }}</option></select>
        </label>
        <label v-if="!props.meta">Meta
          <select v-model="meta"><option v-for="c in nombres" :key="c" :value="c">{{ c }}</option></select>
        </label>
      </div>
      <div class="bp__botones">
        <button type="button" :disabled="i === 0" title="Inicio" @click="i = 0">⏮</button>
        <button type="button" :disabled="i === 0" title="Atrás" @click="i--">◀</button>
        <span class="bp__cuenta">Paso <b>{{ i }}</b> de {{ ultimo }}</span>
        <button type="button" :disabled="i === ultimo" title="Adelante" @click="i++">▶</button>
        <button type="button" :disabled="i === ultimo" title="Final" @click="i = ultimo">⏭</button>
        <span class="bp__alg">{{ nombresAlgoritmos[alg] }}</span>
      </div>
      <p class="bp__mensaje" :class="{ 'bp__mensaje--meta': P.meta }">{{ P.mensaje }}</p>
      <div class="bp__titulo">Frontera <span>({{ ordenFrontera }})</span></div>
      <table class="bp__tabla">
        <thead><tr><th>Estado</th><th class="var" :class="{ clave: clave === 'g' }">g</th><th class="var" :class="{ clave: clave === 'h' }">h</th><th v-if="prioridad" class="var" :class="{ clave: clave === 'f' }">f</th></tr></thead>
        <tbody>
          <tr v-for="(n, k) in visibles" :key="n.id" :class="{ primero: k === 0 }">
            <td>{{ n.estado }}</td><td>{{ n.g }}</td><td>{{ n.h }}</td><td v-if="prioridad">{{ n.f }}</td>
          </tr>
          <tr v-if="!P.frontera.length"><td colspan="4" class="vacia">vacía</td></tr>
          <tr v-if="resto > 0"><td colspan="4" class="vacia">… y {{ resto }} más</td></tr>
        </tbody>
      </table>
      <div class="bp__pie">
        <span>Expandidos: <b>{{ P.expandidos.length }}</b></span>
        <span v-if="P.meta">Costo del camino: <b>{{ P.meta.g }} km</b></span>
      </div>
      <div class="bp__leyenda">
        <span><i class="l-exp" />expandido</span><span><i class="l-fro" />frontera</span>
        <span><i class="l-act" />actual</span><span><i class="l-cam" />camino</span>
        <span><i class="l-meta" />meta</span>
      </div>
      <div v-if="$slots.default" class="bp__nota"><slot /></div>
    </div>
  </div>
</template>

<style scoped>
.bp { display: flex; gap: 28px; align-items: flex-start; font-size: 19px; line-height: 1.3; }
.bp__mapa { flex: none; }
.bp__lado { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 10px; }
.bp__selectores { display: flex; gap: 14px; flex-wrap: wrap; }
.bp__selectores label { display: flex; flex-direction: column; font: 600 13px var(--f-titulo); letter-spacing: .06em; text-transform: uppercase; color: var(--tenue); gap: 3px; }
.bp__selectores select { font: 18px var(--f-texto); padding: 3px 6px; border: 1px solid var(--linea); border-radius: 6px; color: var(--tinta); background: #fff; text-transform: none; letter-spacing: 0; }
.bp__botones { display: flex; gap: 6px; align-items: center; }
.bp__botones button { width: 42px; height: 36px; border-radius: 8px; border: 1.5px solid var(--azul); background: #fff; color: var(--azul); font-size: 16px; cursor: pointer; }
.bp__botones button:hover:not(:disabled) { background: var(--tinte-azul); }
.bp__botones button:disabled { opacity: .35; cursor: default; }
.bp__cuenta { font-size: 18px; color: var(--tenue); min-width: 120px; text-align: center; }
.bp__cuenta b { color: var(--azul); }
.bp__alg { margin-left: auto; font: 650 15px var(--f-titulo); letter-spacing: .06em; text-transform: uppercase; color: var(--dorado-osc); background: var(--tinte-dorado); padding: 4px 10px; border-radius: 14px; }
.bp__mensaje { margin: 0 !important; min-height: 50px; font-size: 19px; background: var(--fondo-alt); border-left: 3px solid var(--azul-claro); padding: 6px 12px; }
.bp__mensaje--meta { border-left-color: var(--verde); background: #F1F8EE; }
.bp__titulo { font: 650 14px var(--f-titulo); letter-spacing: .08em; text-transform: uppercase; color: var(--marino); }
.bp__titulo span { font-weight: 500; text-transform: none; letter-spacing: 0; color: var(--tenue); font-size: 15px; }
.bp__tabla { font-size: 18px !important; }
.bp__tabla th { font-size: 13px !important; padding: 0 10px 5px 0 !important; }
.bp__tabla th.var { text-transform: none !important; font: italic 600 17px var(--f-texto) !important; letter-spacing: 0 !important; }
.bp__tabla th.clave { color: var(--azul); }
.bp__tabla td { padding: 3px 10px 3px 0 !important; font-weight: 400 !important; color: var(--tinta) !important; }
.bp__tabla tr.primero td { background: var(--tinte-dorado); font-weight: 650 !important; }
.bp__tabla td.vacia { color: var(--suave) !important; font-style: italic; }
.bp__pie { display: flex; gap: 22px; font-size: 18px; color: var(--tenue); }
.bp__pie b { color: var(--marino); }
.bp__nota { font-size: 19px; color: var(--tenue); border-top: 1px solid var(--linea); padding-top: 8px; }
.bp__nota :deep(p) { margin: 0 !important; }
.bp__leyenda { display: flex; gap: 14px; flex-wrap: wrap; font-size: 15px; color: var(--tenue); }
.bp__leyenda i { display: inline-block; width: 13px; height: 13px; border-radius: 50%; margin-right: 5px; vertical-align: -1px; border: 2px solid; }
.l-exp { background: var(--azul-claro); border-color: var(--azul) !important; }
.l-fro { background: var(--tinte-dorado); border-color: var(--dorado-osc) !important; }
.l-act { background: var(--dorado); border-color: var(--dorado-osc) !important; }
.l-cam { background: var(--dorado); border-radius: 2px !important; height: 6px !important; width: 18px !important; vertical-align: 3px !important; border: 0 !important; }
.l-meta { background: #fff; border-color: var(--rojo) !important; }
</style>
