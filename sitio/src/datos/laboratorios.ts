// Laboratorios evaluados. Cada uno es un repositorio plantilla público en la organización
// IA-UNISON; cada estudiante recibe su copia privada en la organización del semestre.
// Las fechas son relativas: «abre» y «cierra» son números de semana.
export interface Laboratorio {
  id: string
  num: number
  titulo: string
  descripcion: string
  semana: string      // slug de la semana donde se presenta
  abre: number
  cierra: number
  plantilla?: string  // repositorio plantilla, p. ej. 'IA-UNISON/lab03-busqueda'
}

export const laboratorios: Laboratorio[] = [
  { id: 'lab01', num: 1, titulo: 'Agentes', descripcion: 'Un agente reactivo y uno con modelo en un entorno sencillo; primer contacto con el flujo de entrega en GitHub.', semana: '01-agentes', abre: 1, cierra: 2 },
  { id: 'lab02', num: 2, titulo: 'Aprendizaje supervisado', descripcion: 'Regresión logística con descenso de gradiente programada desde cero y comparada con un árbol de decisión.', semana: '03-aprendizaje-2', abre: 2, cierra: 4 },
  { id: 'lab03', num: 3, titulo: 'Búsqueda informada (A*)', descripcion: 'A* óptimo con heurísticas admisibles, mapas con terreno y diagonales, y un repartidor que modelas tú con dos heurísticas propias.', semana: '04-busqueda', abre: 4, cierra: 5, plantilla: 'IA-UNISON/lab03-busqueda' },
  { id: 'lab04', num: 4, titulo: 'Juegos', descripcion: 'Un agente minimax con poda α-β y función de evaluación propia. Participa en el torneo del curso.', semana: '05-juegos', abre: 5, cierra: 7 },
  { id: 'lab05', num: 5, titulo: 'CSP y búsqueda local', descripcion: 'Backtracking con AC-3 y min-conflicts o temple simulado sobre el mismo problema.', semana: '06-csp', abre: 6, cierra: 8 },
  { id: 'lab06', num: 6, titulo: 'MDP y aprendizaje por refuerzo', descripcion: 'Iteración de valor con el modelo conocido y Q-learning sin él, sobre el mismo problema.', semana: '08-refuerzo', abre: 7, cierra: 9 },
  { id: 'lab07', num: 7, titulo: 'Redes bayesianas y Bayes ingenuo', descripcion: 'Inferencia exacta y por muestreo en una red bayesiana, y un clasificador Bayes ingenuo.', semana: '10-inferencia', abre: 10, cierra: 11 },
  { id: 'lab08', num: 8, titulo: 'Un perceptrón multicapa mínimo', descripcion: 'Un grafo de cómputo con diferenciación automática y un MLP entrenado con él.', semana: '12-redes-neuronales', abre: 12, cierra: 13 },
]
