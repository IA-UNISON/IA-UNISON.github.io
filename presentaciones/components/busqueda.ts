// Motor de búsqueda paso a paso para láminas y demos (sin Vue: lo usan también las páginas del sitio).
//
// Sigue exactamente las convenciones del laboratorio 3 (`src/busqueda/algoritmos.py`):
//   - a_lo_ancho: frontera FIFO, prueba de meta al GENERAR, conjunto de alcanzados.
//   - a_lo_profundo: frontera LIFO, prueba de meta al SACAR, alcanzados con la menor profundidad.
//   - costo_uniforme, voraz y a_estrella: frontera con prioridad (f = g, h, g + h), prueba de meta al
//     SACAR, tabla de alcanzados con el mejor nodo por estado; se vuelve a meter un estado si se
//     encuentra un camino más barato (A* es óptima con h admisible aunque no sea consistente).
//     Los nodos obsoletos se descartan sin contarlos como expandidos.
// Empates: por f, luego por orden de inserción (como heapq con contador).
//
// `trazar` regresa la lista de pasos; cada paso es una «foto» de la búsqueda.

export type Algoritmo = 'a_lo_ancho' | 'a_lo_profundo' | 'costo_uniforme' | 'voraz' | 'a_estrella'

export const nombresAlgoritmos: Record<Algoritmo, string> = {
  a_lo_ancho: 'A lo ancho',
  a_lo_profundo: 'A lo profundo',
  costo_uniforme: 'Costo uniforme',
  voraz: 'Voraz',
  a_estrella: 'A*',
}

export interface Nodo {
  id: number
  estado: string
  padre: Nodo | null
  g: number
  d: number
  h: number
  f: number
}

export interface Paso {
  /** Qué pasó en este paso, en una línea (para mostrar debajo de la figura). */
  mensaje: string
  /** Nodo que se sacó de la frontera en este paso (null en el paso inicial). */
  actual: Nodo | null
  /** Frontera después del paso, en el orden en que se sacarían. */
  frontera: Nodo[]
  /** Estados expandidos hasta ahora, en orden. */
  expandidos: string[]
  /** Nodo meta encontrado (solo en el último paso, si hay solución). */
  meta: Nodo | null
  /** Nodos obsoletos descartados en este paso (solo A*, costo uniforme y voraz). */
  descartado?: Nodo
}

export interface Grafo {
  vecinos: (s: string) => [string, number][]
  h?: (s: string) => number
}

const punto = (s: string) => (s.endsWith('.') ? s : s + '.')

export function camino(n: Nodo | null): string[] {
  const r: string[] = []
  for (let x = n; x; x = x.padre) r.push(x.estado)
  return r.reverse()
}

export function trazar(alg: Algoritmo, grafo: Grafo, inicio: string, esMeta: (s: string) => boolean,
  maxPasos = 500): Paso[] {
  const h = grafo.h ?? (() => 0)
  let cuenta = 0
  const nuevo = (estado: string, padre: Nodo | null, c: number): Nodo => {
    const g = (padre?.g ?? 0) + c, hv = h(estado)
    const f = alg === 'costo_uniforme' ? g : alg === 'voraz' ? hv : alg === 'a_estrella' ? g + hv : 0
    return { id: cuenta++, estado, padre, g, d: (padre?.d ?? -1) + 1, h: hv, f }
  }
  const raiz = nuevo(inicio, null, 0)
  const pasos: Paso[] = []
  const expandidos: string[] = []
  const foto = (mensaje: string, actual: Nodo | null, frontera: Nodo[], meta: Nodo | null = null, descartado?: Nodo) =>
    pasos.push({ mensaje, actual, frontera: [...frontera], expandidos: [...expandidos], meta, descartado })

  if (alg === 'a_lo_ancho') {
    const frontera = [raiz], alcanzados = new Set([inicio])
    if (esMeta(inicio)) { foto(`${inicio} ya es meta.`, null, [], raiz); return pasos }
    foto(`La frontera empieza con ${inicio}.`, null, frontera)
    while (frontera.length && pasos.length < maxPasos) {
      const n = frontera.shift()!
      expandidos.push(n.estado)
      const nuevos: string[] = []
      for (const [t, c] of grafo.vecinos(n.estado)) {
        if (alcanzados.has(t)) continue
        const hijo = nuevo(t, n, c)
        if (esMeta(t)) {
          foto(`Expande ${n.estado}: genera ${t}, que es meta (la prueba se hace al generar).`, n, frontera, hijo)
          return pasos
        }
        alcanzados.add(t); frontera.push(hijo); nuevos.push(t)
      }
      foto(`Expande ${n.estado}` + (nuevos.length ? `: agrega ${punto(nuevos.join(', ') + ' al final de la cola')}` : ': no hay estados nuevos.'), n, frontera)
    }
    foto('La frontera se vació: no hay solución.', null, [])
    return pasos
  }

  if (alg === 'a_lo_profundo') {
    const frontera = [raiz], alcanzados = new Map([[inicio, 0]])
    foto(`La pila empieza con ${inicio}.`, null, [...frontera].reverse())
    while (frontera.length && pasos.length < maxPasos) {
      const n = frontera.pop()!
      if (esMeta(n.estado)) { foto(`Saca ${n.estado}: es meta.`, n, [...frontera].reverse(), n); return pasos }
      expandidos.push(n.estado)
      const nuevos: string[] = []
      for (const [t, c] of grafo.vecinos(n.estado)) {
        const d = n.d + 1
        if (alcanzados.has(t) && alcanzados.get(t)! <= d) continue
        alcanzados.set(t, d); frontera.push(nuevo(t, n, c)); nuevos.push(t)
      }
      foto(`Expande ${n.estado}` + (nuevos.length ? `: apila ${nuevos.join(', ')}; el último que entra es el primero que sale.` : ': no hay estados nuevos.'), n, [...frontera].reverse())
    }
    foto('La pila se vació: no hay solución.', null, [])
    return pasos
  }

  // costo uniforme, voraz y A*: frontera con prioridad
  const ordenar = (fr: Nodo[]) => fr.sort((a, b) => a.f - b.f || a.id - b.id)
  const frontera = [raiz]
  const alcanzados = new Map<string, Nodo>([[inicio, raiz]])
  const clave = alg === 'costo_uniforme' ? 'g' : alg === 'voraz' ? 'h' : 'f = g + h'
  foto(`La frontera empieza con ${inicio} (${clave} = ${raiz.f}).`, null, frontera)
  while (frontera.length && pasos.length < maxPasos) {
    ordenar(frontera)
    const n = frontera.shift()!
    if (alcanzados.get(n.estado) !== n) {
      foto(`Saca ${n.estado} con g = ${n.g}, pero ya hay un camino más barato a ${n.estado}: se descarta.`, n, ordenar(frontera), null, n)
      continue
    }
    if (esMeta(n.estado)) {
      foto(`Saca ${n.estado} (${clave} = ${n.f}): es meta. Costo: ${n.g}.`, n, ordenar(frontera), n)
      return pasos
    }
    expandidos.push(n.estado)
    const cambios: string[] = []
    for (const [t, c] of grafo.vecinos(n.estado)) {
      const hijo = nuevo(t, n, c)
      const previo = alcanzados.get(t)
      if (!previo || hijo.g < previo.g) {
        alcanzados.set(t, hijo); frontera.push(hijo)
        cambios.push(previo ? `${t} (mejora: g ${previo.g} → ${hijo.g})` : t)
      }
    }
    foto(`Expande ${n.estado} (${clave} = ${n.f})` + (cambios.length ? `: agrega ${punto(cambios.join(', '))}` : ': no agrega nada.'), n, ordenar(frontera))
  }
  foto('La frontera se vació: no hay solución.', null, [])
  return pasos
}
