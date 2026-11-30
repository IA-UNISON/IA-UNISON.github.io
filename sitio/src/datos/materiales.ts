// Material publicado de cada semana. La página de la semana se arma a partir de esto.
// Una semana sin entrada aquí aparece como «En preparación».
export interface Material {
  objetivos: string[]
  /** Presentaciones de Slidev: id = nombre del archivo en presentaciones/ sin .md (sNN-MM-nombre) */
  presentaciones: { id: string; titulo: string; descripcion: string }[]
  /** Demos interactivas (página del sitio o lámina) */
  demos: { titulo: string; descripcion: string; ruta: string }[]
  /** Hoja de ejercicios: ejercicios/sNN.md (se publica como página y PDF) */
  ejercicios?: string
  /** Laboratorio: id de laboratorios.ts */
  laboratorio?: string
  /** Lecturas: clave de bibliografia.ts + capítulos o secciones */
  lecturas: { obra: string; detalle: string }[]
  /** Banco de autoevaluación: autoevaluacion/banco/<id>.yml */
  autoevaluacion?: string
}

export const materiales: Record<string, Material> = {
  '04-busqueda': {
    objetivos: [
      'Formular un problema como búsqueda: estado inicial, acciones, sucesor, costo y meta.',
      'Explicar y comparar las búsquedas a lo ancho, a lo profundo, con profundidad iterativa y de costo uniforme (completitud, optimalidad, tiempo y memoria).',
      'Aplicar A* a mano y explicar por qué es óptima con una heurística admisible.',
      'Distinguir heurísticas admisibles y consistentes, y diseñarlas a partir de problemas relajados.',
      'Programar A* y heurísticas propias, y medir su efecto en los nodos expandidos.',
    ],
    presentaciones: [
      { id: 's04-01-resolver-buscando', titulo: 'Resolver problemas buscando', descripcion: 'Formulación de problemas, árbol de búsqueda y búsquedas no informadas: a lo ancho, a lo profundo, profundidad iterativa y costo uniforme.' },
      { id: 's04-02-a-estrella', titulo: 'Búsqueda informada: A* y heurísticas', descripcion: 'Búsqueda voraz, A*, admisibilidad y consistencia, y cómo diseñar buenas heurísticas.' },
    ],
    demos: [
      { titulo: 'Búsqueda paso a paso', descripcion: 'Compara a lo ancho, a lo profundo, costo uniforme, voraz y A* en el mapa de carreteras de Sonora.', ruta: 'demos/busqueda/' },
    ],
    ejercicios: 's04',
    laboratorio: 'lab03',
    lecturas: [
      { obra: 'rn', detalle: 'Cap. 3: Resolver problemas buscando (secciones 3.1–3.6).' },
      { obra: 'pm', detalle: 'Cap. 3: Searching for Solutions (3.1–3.6), en línea y libre.' },
    ],
    autoevaluacion: 's04',
  },
}
