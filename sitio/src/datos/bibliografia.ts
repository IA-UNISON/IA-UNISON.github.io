// Bibliografía del curso. Las lecturas de cada semana (materiales.ts) citan estas obras.
export interface Obra {
  clave: string
  autores: string
  anio: number
  titulo: string
  editorial: string
  url?: string
  libre?: boolean   // disponible gratis y legalmente en línea
  tipo: 'principal' | 'complementaria'
  nota?: string
}

export const bibliografia: Obra[] = [
  { clave: 'rn', tipo: 'principal', autores: 'Stuart Russell y Peter Norvig', anio: 2021, titulo: 'Artificial Intelligence: A Modern Approach, 4.ª ed.', editorial: 'Pearson', url: 'https://aima.cs.berkeley.edu', nota: 'El texto de referencia del curso y de casi todos los cursos introductorios del mundo.' },
  { clave: 'pm', tipo: 'principal', autores: 'David L. Poole y Alan K. Mackworth', anio: 2023, titulo: 'Artificial Intelligence: Foundations of Computational Agents, 3.ª ed.', editorial: 'Cambridge University Press', url: 'https://artint.info', libre: true, nota: 'Alternativa libre a Russell y Norvig, con el mismo enfoque de agentes.' },
  { clave: 'sb', tipo: 'complementaria', autores: 'Richard S. Sutton y Andrew G. Barto', anio: 2018, titulo: 'Reinforcement Learning: An Introduction, 2.ª ed.', editorial: 'MIT Press', url: 'http://incompleteideas.net/book/the-book-2nd.html', libre: true, nota: 'MDP y aprendizaje por refuerzo.' },
  { clave: 'kww', tipo: 'complementaria', autores: 'Mykel J. Kochenderfer, Tim A. Wheeler y Kyle H. Wray', anio: 2022, titulo: 'Algorithms for Decision Making', editorial: 'MIT Press', url: 'https://algorithmsbook.com', libre: true, nota: 'Razonamiento probabilístico y decisiones secuenciales.' },
  { clave: 'islp', tipo: 'complementaria', autores: 'Gareth James, Daniela Witten, Trevor Hastie, Robert Tibshirani y Jonathan Taylor', anio: 2023, titulo: 'An Introduction to Statistical Learning with Applications in Python', editorial: 'Springer', url: 'https://www.statlearning.com', libre: true, nota: 'Aprendizaje supervisado.' },
  { clave: 'udl', tipo: 'complementaria', autores: 'Simon J. D. Prince', anio: 2023, titulo: 'Understanding Deep Learning', editorial: 'MIT Press', url: 'https://udlbook.github.io/udlbook/', libre: true, nota: 'Redes neuronales y transformers.' },
  { clave: 'slp', tipo: 'complementaria', autores: 'Daniel Jurafsky y James H. Martin', anio: 2025, titulo: 'Speech and Language Processing, 3.ª ed. (borrador)', editorial: 'Edición en línea', url: 'https://web.stanford.edu/~jurafsky/slp3/', libre: true, nota: 'Modelos de lenguaje grandes.' },
  { clave: 'bhn', tipo: 'complementaria', autores: 'Solon Barocas, Moritz Hardt y Arvind Narayanan', anio: 2023, titulo: 'Fairness and Machine Learning', editorial: 'MIT Press', url: 'https://fairmlbook.org', libre: true, nota: 'Ética e impacto.' },
]
