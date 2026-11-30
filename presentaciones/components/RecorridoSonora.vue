<script setup lang="ts">
// Una búsqueda NO informada sobre el mapa de Sonora, paso a paso, con botones (sin heurística:
// para la primera presentación del bloque; BusquedaPasos.vue es la versión completa con h y f).
//
//   <RecorridoSonora alg="a_lo_ancho" />                         Hermosillo → San Luis R. C.
//   <RecorridoSonora alg="a_lo_profundo" meta="Magdalena" :inicial="3" />
//
// Usa el motor de busqueda.ts (mismas convenciones que el laboratorio 3) y dibuja con MapaSonora:
// azul = expandido, dorado claro = en la frontera, dorado = el nodo que se acaba de sacar,
// y en dorado grueso el camino hasta ese nodo (o hasta la meta, al final).
import { computed, ref } from 'vue'
import { vecinos } from './sonora'
import { camino, nombresAlgoritmos, trazar, type Algoritmo } from './busqueda'

const props = withDefaults(defineProps<{
  alg: 'a_lo_ancho' | 'a_lo_profundo' | 'costo_uniforme'
  inicio?: string
  meta?: string
  ancho?: number
  inicial?: number
}>(), { inicio: 'Hermosillo', meta: 'San Luis R. C.', ancho: 540, inicial: 0 })

const pasos = trazar(props.alg as Algoritmo, { vecinos: s => vecinos[s] }, props.inicio, s => s === props.meta)
const ultimo = pasos.length - 1
const i = ref(Math.min(props.inicial, ultimo))
const P = computed(() => pasos[i.value])
const ruta = computed(() => camino(P.value.meta ?? P.value.actual))
const conG = props.alg === 'costo_uniforme'
const tipoFrontera = props.alg === 'a_lo_ancho' ? 'cola FIFO: sale primero el de la izquierda'
  : props.alg === 'a_lo_profundo' ? 'pila LIFO: sale primero el de la izquierda'
  : 'ordenada por g, los km acumulados'
const mover = (k: number) => { i.value = Math.max(0, Math.min(ultimo, k)) }
</script>

<template>
  <div class="rs">
    <MapaSonora :ancho="ancho" :inicio="inicio" :meta="meta" :expandidos="P.expandidos"
      :frontera="P.frontera.map(n => n.estado)" :actual="P.actual?.estado ?? null" :camino="ruta" />
    <div class="rs__lado">
      <div class="rs__titulo">{{ nombresAlgoritmos[alg as Algoritmo] }} · {{ inicio }} → {{ meta }}</div>
      <div class="rs__botones">
        <button type="button" :disabled="i === 0" title="Al inicio" @click.stop="mover(0)">⏮</button>
        <button type="button" :disabled="i === 0" title="Paso anterior" @click.stop="mover(i - 1)">◀</button>
        <span class="rs__cuenta">paso <b>{{ i }}</b> de {{ ultimo }}</span>
        <button type="button" :disabled="i === ultimo" title="Paso siguiente" @click.stop="mover(i + 1)">▶</button>
        <button type="button" :disabled="i === ultimo" title="Al final" @click.stop="mover(ultimo)">⏭</button>
      </div>
      <p class="rs__mensaje" :class="{ 'rs__mensaje--meta': P.meta }">{{ P.mensaje }}</p>
      <div class="rs__etiqueta">Frontera <span>({{ tipoFrontera }})</span></div>
      <div class="rs__frontera">
        <span v-for="(n, k) in P.frontera" :key="n.id" class="rs__ficha" :class="{ primero: k === 0 }">{{ n.estado }}<small v-if="conG"> {{ n.g }}</small></span>
        <span v-if="!P.frontera.length" class="rs__vacia">vacía</span>
      </div>
      <div class="rs__datos">
        <span>Expandidos: <b>{{ P.expandidos.length }}</b></span>
        <span v-if="P.meta">Costo: <b>{{ P.meta.g }} km</b> en {{ P.meta.d }} tramos</span>
      </div>
      <p v-if="P.meta" class="rs__ruta">{{ camino(P.meta).join(' → ') }}</p>
      <div class="rs__leyenda">
        <span><i class="l-exp" />expandido</span><span><i class="l-fro" />frontera</span>
        <span><i class="l-act" />actual</span><span><i class="l-cam" />camino</span><span><i class="l-meta" />meta</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.rs { display: flex; gap: 30px; align-items: flex-start; }
.rs > svg { flex: none; }
.rs__lado { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 11px; font-size: 20px; line-height: 1.3; }
.rs__titulo { font: 650 15px var(--f-titulo); letter-spacing: .08em; text-transform: uppercase; color: var(--dorado-osc); }
.rs__botones { display: flex; align-items: center; gap: 6px; }
.rs__botones button { font-size: 16px; width: 42px; height: 36px; border: 1.5px solid var(--azul); border-radius: 8px; background: #fff; color: var(--azul); cursor: pointer; }
.rs__botones button:hover:not(:disabled) { background: var(--tinte-azul); }
.rs__botones button:disabled { opacity: .35; cursor: default; }
.rs__cuenta { min-width: 120px; text-align: center; color: var(--tenue); font-size: 18px; }
.rs__cuenta b { color: var(--azul); }
.rs__mensaje { min-height: 78px; margin: 0 !important; background: var(--fondo-alt); border-left: 3px solid var(--azul-claro); padding: 6px 12px; font-size: 19px; }
.rs__mensaje--meta { border-left-color: var(--verde); background: #F1F8EE; }
.rs__etiqueta { font: 650 14px var(--f-titulo); letter-spacing: .08em; text-transform: uppercase; color: var(--marino); }
.rs__etiqueta span { font-weight: 500; text-transform: none; letter-spacing: 0; color: var(--tenue); font-size: 15px; }
.rs__frontera { display: flex; flex-wrap: wrap; gap: 6px; min-height: 34px; }
.rs__ficha { background: var(--tinte-dorado); border: 1.5px solid var(--dorado); border-radius: 6px; padding: 1px 8px; font-size: 17px; }
.rs__ficha.primero { border-color: var(--dorado-osc); border-width: 2.5px; font-weight: 650; }
.rs__ficha small { margin-left: 5px; color: var(--dorado-osc); font-weight: 650; font-size: 15px; }
.rs__vacia { color: var(--suave); font-size: 17px; font-style: italic; }
.rs__datos { display: flex; gap: 22px; font-size: 18px; color: var(--tenue); }
.rs__datos b { color: var(--marino); }
.rs__ruta { font-size: 17px; color: var(--tenue); margin: 0 !important; }
.rs__leyenda { display: flex; gap: 14px; flex-wrap: wrap; font-size: 15px; color: var(--tenue); }
.rs__leyenda i { display: inline-block; width: 13px; height: 13px; border-radius: 50%; margin-right: 5px; vertical-align: -1px; border: 2px solid; }
.l-exp { background: var(--azul-claro); border-color: var(--azul) !important; }
.l-fro { background: var(--tinte-dorado); border-color: var(--dorado-osc) !important; }
.l-act { background: var(--dorado); border-color: var(--dorado-osc) !important; }
.l-cam { background: var(--dorado); border-radius: 2px !important; height: 6px !important; width: 18px !important; vertical-align: 3px !important; border: 0 !important; }
.l-meta { background: #fff; border-color: var(--rojo) !important; }
</style>
