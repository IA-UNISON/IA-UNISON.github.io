// Mapa de carreteras de Sonora: el ejemplo que corre por todo el bloque de búsqueda (semana 4),
// en presentaciones, demo, hoja de ejercicios y autoevaluación. Es nuestro «mapa de Rumania».
//
// - Coordenadas: latitud y longitud aproximadas de cada ciudad.
// - Carreteras: kilómetros aproximados por carretera (redondeados). Se escogieron de modo que
//   cada tramo mida al menos la distancia en línea recta entre sus extremos; por eso la línea
//   recta es una heurística admisible y consistente.
// - lineaRecta(a, b): distancia en línea recta (gran círculo), truncada a km enteros.
//
// No cambiar los números sin volver a revisar los ejemplos resueltos de las láminas y de la hoja
// de ejercicios (Hermosillo → San Luis R. C.: voraz 665 km, A* y costo uniforme 625 km).

export const ciudades: Record<string, { lat: number; lon: number }> = {
  'Hermosillo': { lat: 29.072, lon: -110.956 },
  'Bahía de Kino': { lat: 28.822, lon: -111.941 },
  'Guaymas': { lat: 27.919, lon: -110.899 },
  'Cd. Obregón': { lat: 27.486, lon: -109.941 },
  'Navojoa': { lat: 27.072, lon: -109.444 },
  'Álamos': { lat: 27.027, lon: -108.940 },
  'Ures': { lat: 29.427, lon: -110.390 },
  'Moctezuma': { lat: 29.798, lon: -109.677 },
  'Sahuaripa': { lat: 29.052, lon: -109.233 },
  'Santa Ana': { lat: 30.541, lon: -111.120 },
  'Magdalena': { lat: 30.629, lon: -110.963 },
  'Nogales': { lat: 31.308, lon: -110.942 },
  'Cananea': { lat: 30.987, lon: -110.289 },
  'Agua Prieta': { lat: 31.327, lon: -109.549 },
  'Nacozari': { lat: 30.375, lon: -109.690 },
  'Caborca': { lat: 30.716, lon: -112.159 },
  'Puerto Peñasco': { lat: 31.317, lon: -113.537 },
  'Sonoyta': { lat: 31.862, lon: -112.850 },
  'San Luis R. C.': { lat: 32.456, lon: -114.772 },
}

export const carreteras: [string, string, number][] = [
  ['Hermosillo', 'Bahía de Kino', 107], ['Hermosillo', 'Guaymas', 135], ['Guaymas', 'Cd. Obregón', 125],
  ['Cd. Obregón', 'Navojoa', 70], ['Navojoa', 'Álamos', 53], ['Hermosillo', 'Ures', 78],
  ['Ures', 'Moctezuma', 100], ['Moctezuma', 'Sahuaripa', 110], ['Hermosillo', 'Sahuaripa', 195],
  ['Hermosillo', 'Santa Ana', 170], ['Santa Ana', 'Magdalena', 19], ['Magdalena', 'Nogales', 88],
  ['Magdalena', 'Cananea', 95], ['Cananea', 'Agua Prieta', 84], ['Cananea', 'Nacozari', 110],
  ['Agua Prieta', 'Nacozari', 125], ['Nacozari', 'Moctezuma', 75], ['Santa Ana', 'Caborca', 105],
  ['Caborca', 'Sonoyta', 150], ['Caborca', 'Puerto Peñasco', 180], ['Sonoyta', 'Puerto Peñasco', 100],
  ['Sonoyta', 'San Luis R. C.', 200], ['Puerto Peñasco', 'San Luis R. C.', 210], ['Nogales', 'Cananea', 115],
  ['Sahuaripa', 'Cd. Obregón', 215],
]

/** Vecinos de cada ciudad con el costo del tramo, en orden alfabético (desempates reproducibles). */
export const vecinos: Record<string, [string, number][]> = (() => {
  const g: Record<string, [string, number][]> = {}
  for (const c of Object.keys(ciudades)) g[c] = []
  for (const [a, b, d] of carreteras) { g[a].push([b, d]); g[b].push([a, d]) }
  for (const c in g) g[c].sort((x, y) => x[0].localeCompare(y[0], 'es'))
  return g
})()

/** Distancia en línea recta en km (truncada), la heurística del mapa. */
export function lineaRecta(a: string, b: string): number {
  const p = Math.PI / 180, A = ciudades[a], B = ciudades[b]
  const x = Math.sin((B.lat - A.lat) * p / 2) ** 2
    + Math.cos(A.lat * p) * Math.cos(B.lat * p) * Math.sin((B.lon - A.lon) * p / 2) ** 2
  return Math.floor(2 * 6371 * Math.asin(Math.sqrt(x)))
}

// Posición para DIBUJAR (esquema ajustado a mano para que se lea, no a escala) y lado de la etiqueta.
// x en [0, 1] de oeste a este, y en [0, 1.1] de norte a sur.
export const esquema: Record<string, { x: number; y: number; lado: 'der' | 'izq' | 'arriba' | 'abajo' }> = {
  'San Luis R. C.': { x: 0.03, y: 0.06, lado: 'arriba' },
  'Sonoyta': { x: 0.30, y: 0.12, lado: 'arriba' },
  'Puerto Peñasco': { x: 0.12, y: 0.30, lado: 'izq' },
  'Caborca': { x: 0.32, y: 0.40, lado: 'abajo' },
  'Santa Ana': { x: 0.50, y: 0.43, lado: 'der' },
  'Magdalena': { x: 0.58, y: 0.31, lado: 'der' },
  'Nogales': { x: 0.56, y: 0.10, lado: 'arriba' },
  'Cananea': { x: 0.74, y: 0.22, lado: 'arriba' },
  'Agua Prieta': { x: 0.95, y: 0.08, lado: 'arriba' },
  'Nacozari': { x: 0.95, y: 0.38, lado: 'der' },
  'Moctezuma': { x: 0.88, y: 0.56, lado: 'der' },
  'Ures': { x: 0.68, y: 0.58, lado: 'abajo' },
  'Hermosillo': { x: 0.50, y: 0.70, lado: 'izq' },
  'Sahuaripa': { x: 0.94, y: 0.76, lado: 'der' },
  'Bahía de Kino': { x: 0.14, y: 0.84, lado: 'izq' },
  'Guaymas': { x: 0.52, y: 0.92, lado: 'izq' },
  'Cd. Obregón': { x: 0.76, y: 0.98, lado: 'der' },
  'Navojoa': { x: 0.80, y: 1.10, lado: 'abajo' },
  'Álamos': { x: 0.98, y: 1.06, lado: 'der' },
}

/** Posición para dibujar: x en [0, 1], y en [0, 1.1] (el norte arriba). Es un esquema, no a escala. */
export function posicion(c: string): { x: number; y: number } {
  return { x: esquema[c].x, y: esquema[c].y }
}
