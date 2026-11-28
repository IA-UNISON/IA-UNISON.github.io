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

export const materiales: Record<string, Material> = {}
