const BASE = import.meta.env.BASE_URL.replace(/\/?$/, '/')

/** Ruta interna con el prefijo del sitio ("/" o "/preview/"). */
export const url = (ruta = '') => BASE + ruta.replace(/^\//, '')

/** Repositorio en GitHub. */
export const github = (repo: string) => `https://github.com/${repo}`

/** Presentación (Slidev) publicada junto al sitio. */
export const presentacion = (id: string) => url(`presentaciones/${id}/`)
