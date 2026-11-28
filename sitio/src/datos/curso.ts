// Datos generales del curso. Todo lo que cambia cada semestre está aquí.
// Las fechas son SIEMPRE relativas (semana 1…14): el calendario real puede moverse
// (huelgas, suspensiones) y las fechas concretas se anuncian en GitHub Discussions.
export const curso = {
  nombre: 'Inteligencia Artificial',
  programa: 'Licenciatura en Ciencias de la Computación',
  departamento: 'Departamento de Matemáticas',
  universidad: 'Universidad de Sonora',
  semestre: '2027-1',
  // Dos grupos, mismo material, mismas fechas relativas y mismas evaluaciones
  grupos: [
    { nombre: 'Grupo 1', profesor: 'Julio Waissman', correo: 'julio.waissman@unison.mx', horario: 'Por definir', lugar: 'Por definir' },
    { nombre: 'Grupo 2', profesor: 'Samuel González', correo: '', horario: 'Por definir', lugar: 'Por definir' },
  ],
  autores: ['Julio Waissman', 'Samuel González'],
  correo: 'julio.waissman@unison.mx',
  repo: 'IA-UNISON/IA-UNISON.github.io',
  org: 'IA-UNISON',
  orgSemestre: 'IA-UNISON-2027-1',
  semanasPlaneadas: 14,
  semanasTotales: 16,
}

export interface Semana {
  num: number
  slug: string
  titulo: string
  resumen: string
  temas: string[]
  /** Actividades evaluadas que caen en esta semana (fechas relativas). */
  actividades: string[]
  opcional?: boolean
  disponible: boolean
}

export const semanas: Semana[] = [
  {
    num: 1, slug: '01-agentes', titulo: 'Introducción y agentes inteligentes',
    resumen: 'Qué es la IA, de dónde viene y cómo se formula un problema como un agente que actúa en un entorno.',
    temas: ['Historia y test de Turing', 'Agentes racionales', 'PEAS', 'Tipos de entorno', 'Python, numpy y GitHub'],
    actividades: ['Lab 1 · Agentes'], disponible: false,
  },
  {
    num: 2, slug: '02-aprendizaje-1', titulo: 'Aprendizaje supervisado I',
    resumen: 'Aprender una función a partir de ejemplos: modelos lineales y descenso de gradiente.',
    temas: ['Regresión lineal', 'Regresión logística', 'Descenso de gradiente'],
    actividades: [], disponible: false,
  },
  {
    num: 3, slug: '03-aprendizaje-2', titulo: 'Aprendizaje supervisado II',
    resumen: 'Por qué un modelo generaliza, cómo evitar el sobreajuste y modelos no lineales basados en árboles.',
    temas: ['Generalización', 'Regularización', 'Árboles de decisión', 'Ensambles'],
    actividades: ['Lab 2 · Aprendizaje', 'Quiz 1'], disponible: false,
  },
  {
    num: 4, slug: '04-busqueda', titulo: 'Búsqueda',
    resumen: 'Resolver problemas como búsqueda en un espacio de estados, con y sin información del objetivo.',
    temas: ['Formulación de problemas', 'Búsqueda no informada', 'A*', 'Heurísticas admisibles y consistentes'],
    actividades: ['Lab 3 · A*'], disponible: false,
  },
  {
    num: 5, slug: '05-juegos', titulo: 'Juegos y búsqueda con adversario',
    resumen: 'Decidir cuando otro agente juega en contra: minimax, poda y azar.',
    temas: ['Minimax', 'Poda α-β', 'Expectimax', 'Introducción a MCTS'],
    actividades: ['Lab 4 · Juegos (con torneo)', 'Quiz 2'], disponible: false,
  },
  {
    num: 6, slug: '06-csp', titulo: 'Satisfacción de restricciones y búsqueda local',
    resumen: 'Problemas definidos por restricciones y métodos que mejoran una solución completa.',
    temas: ['Backtracking', 'AC-3', 'Heurísticas de orden', 'Min-conflicts', 'Temple simulado', 'Algoritmos genéticos'],
    actividades: ['Lab 5 · CSP y búsqueda local'], disponible: false,
  },
  {
    num: 7, slug: '07-mdp', titulo: 'Procesos de decisión de Markov',
    resumen: 'Decidir en secuencia cuando las acciones tienen resultados inciertos.',
    temas: ['Modelado', 'Ecuación de Bellman', 'Iteración de valor', 'Iteración de política'],
    actividades: ['Examen parcial (semanas 1–6)'], disponible: false,
  },
  {
    num: 8, slug: '08-refuerzo', titulo: 'Aprendizaje por refuerzo',
    resumen: 'Aprender a decidir por ensayo y error, sin conocer el modelo del entorno.',
    temas: ['Monte Carlo', 'Diferencias temporales', 'Q-learning', 'Exploración y explotación'],
    actividades: ['Lab 6 · MDP y aprendizaje por refuerzo'], disponible: false,
  },
  {
    num: 9, slug: '09-probabilidad', titulo: 'Probabilidad y redes bayesianas',
    resumen: 'Representar la incertidumbre de forma compacta con independencias condicionales.',
    temas: ['Probabilidad condicional', 'Regla de Bayes', 'Redes bayesianas', 'Independencia condicional'],
    actividades: ['Quiz 3'], disponible: false,
  },
  {
    num: 10, slug: '10-inferencia', titulo: 'Inferencia probabilística',
    resumen: 'Responder preguntas a partir de una red bayesiana, de forma exacta o aproximada.',
    temas: ['Eliminación de variables', 'Muestreo', 'Bayes ingenuo'],
    actividades: ['Lab 7 · Redes bayesianas y Bayes ingenuo'], disponible: false,
  },
  {
    num: 11, slug: '11-logica', titulo: 'Lógica y conocimiento',
    resumen: 'Representar conocimiento con fórmulas y razonar con él de forma automática.',
    temas: ['Lógica proposicional', 'Inferencia y resolución', 'SAT', 'Relación con CSP'],
    actividades: ['Quiz 4'], disponible: false,
  },
  {
    num: 12, slug: '12-redes-neuronales', titulo: 'Redes neuronales',
    resumen: 'Del perceptrón al perceptrón multicapa, y cómo se entrenan con grafos de cómputo.',
    temas: ['Perceptrón', 'MLP', 'Retropropagación', 'Grafos de cómputo'],
    actividades: ['Lab 8 · Un MLP mínimo'], disponible: false,
  },
  {
    num: 13, slug: '13-llms', titulo: 'Modelos de lenguaje, agentes e impacto',
    resumen: 'Los LLMs vistos con las herramientas del curso, los agentes construidos con ellos y sus riesgos.',
    temas: ['Transformers', 'LLMs: búsqueda, RL y probabilidad', 'Agentes con LLM', 'Seguridad y ética'],
    actividades: [], disponible: false,
  },
  {
    num: 14, slug: '14-integracion', titulo: 'Integración y examen final',
    resumen: 'Repaso del curso completo y examen final.',
    temas: ['Repaso', 'Examen final'],
    actividades: ['Examen final'], disponible: false,
  },
  {
    num: 15, slug: '15-extra', titulo: 'Tema extra (opcional)',
    resumen: 'Si el calendario lo permite: un tema adicional, sin evaluación propia.',
    temas: ['HMM y filtro de partículas', 'MCTS y AlphaZero', 'Agentes con LLM y herramientas', 'Algoritmos genéticos', 'Planificación clásica'],
    actividades: [], opcional: true, disponible: false,
  },
]

export const dosDigitos = (n: number) => String(n).padStart(2, '0')
