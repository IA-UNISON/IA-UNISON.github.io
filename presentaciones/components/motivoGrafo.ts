// Motivo gráfico del curso: un grafo de estados y el camino más corto que encuentra una
// búsqueda (Dijkstra / A* con h = 0). Lo usan las presentaciones (MotivoGrafo.vue) y el
// sitio (sitio/src/components/MotivoGrafo.astro), así la figura es idéntica en ambos.
// Con la misma semilla siempre sale el mismo dibujo.

export interface Nodo { x: number; y: number; r: number; explorado: boolean; enCamino: boolean }
export interface Arista { a: number; b: number; enCamino: boolean }
export interface Motivo { nodos: Nodo[]; aristas: Arista[]; camino: number[] }

function mulberry32(a: number) {
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function motivoGrafo(W: number, H: number, n = 70, semilla = 7, vecinos = 3): Motivo {
  const rnd = mulberry32(semilla)
  const margen = 18
  // Puntos con una distancia mínima entre sí (muestreo por rechazo)
  const dmin = Math.sqrt((W * H) / n) * 0.55
  const pts: { x: number; y: number }[] = []
  for (let intentos = 0; pts.length < n && intentos < n * 200; intentos++) {
    const p = { x: margen + rnd() * (W - 2 * margen), y: margen + rnd() * (H - 2 * margen) }
    if (pts.every(q => Math.hypot(p.x - q.x, p.y - q.y) >= dmin)) pts.push(p)
  }
  const d = (i: number, j: number) => Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y)

  // Aristas: cada nodo con sus k vecinos más cercanos (grafo no dirigido)
  const ady: Map<number, Set<number>> = new Map(pts.map((_, i) => [i, new Set<number>()]))
  pts.forEach((_, i) => {
    pts.map((_, j) => j).filter(j => j !== i).sort((a, b) => d(i, a) - d(i, b)).slice(0, vecinos)
      .forEach(j => { ady.get(i)!.add(j); ady.get(j)!.add(i) })
  })

  // Inicio: el nodo más a la izquierda cerca del centro; meta: el más a la derecha
  const costoInicio = (i: number) => pts[i].x + Math.abs(pts[i].y - H * 0.6)
  const costoMeta = (i: number) => (W - pts[i].x) + Math.abs(pts[i].y - H * 0.35)
  const inicio = pts.map((_, i) => i).sort((a, b) => costoInicio(a) - costoInicio(b))[0]
  const meta = pts.map((_, i) => i).sort((a, b) => costoMeta(a) - costoMeta(b))[0]

  // Dijkstra (A* con heurística nula); se guardan los nodos expandidos para dibujarlos
  const g = new Map<number, number>([[inicio, 0]])
  const padre = new Map<number, number>()
  const cerrados = new Set<number>()
  while (!cerrados.has(meta)) {
    let mejor = -1
    for (const [i, gi] of g) if (!cerrados.has(i) && (mejor < 0 || gi < g.get(mejor)!)) mejor = i
    if (mejor < 0) break // grafo desconectado: no hay camino
    cerrados.add(mejor)
    for (const j of ady.get(mejor)!) {
      const nuevo = g.get(mejor)! + d(mejor, j)
      if (!g.has(j) || nuevo < g.get(j)!) { g.set(j, nuevo); padre.set(j, mejor) }
    }
  }
  const camino: number[] = []
  if (cerrados.has(meta)) for (let i: number | undefined = meta; i !== undefined; i = padre.get(i)) camino.unshift(i)
  const enCamino = new Set(camino)
  const parCamino = new Set(camino.slice(1).map((b, k) => `${Math.min(camino[k], b)}-${Math.max(camino[k], b)}`))

  const aristas: Arista[] = []
  for (const [a, vs] of ady) for (const b of vs) if (a < b) aristas.push({ a, b, enCamino: parCamino.has(`${a}-${b}`) })
  const nodos = pts.map((p, i) => ({ ...p, r: 3 + rnd() * 2.5, explorado: cerrados.has(i), enCamino: enCamino.has(i) }))
  return { nodos, aristas, camino }
}
