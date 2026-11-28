// Construye el sitio completo en _construccion/:
//   - el sitio (Astro)                       → _construccion/
//   - cada presentación (Slidev)              → _construccion/presentaciones/<id>/
//
// Variables de entorno:
//   BASE      "/" (producción, por omisión) o "/preview/" (vista previa)
//
//   node herramientas/construir.mjs                 # todo
//   node herramientas/construir.mjs s04-01          # solo las presentaciones que coincidan (y el sitio)
import { execFileSync } from 'node:child_process'
import { readdirSync, rmSync } from 'node:fs'
import { join, resolve } from 'node:path'

const RAIZ = resolve(import.meta.dirname, '..')
const SALIDA = join(RAIZ, '_construccion')
const BASE = (process.env.BASE ?? '/').replace(/\/?$/, '/')
const filtro = process.argv.slice(2)

const correr = (cmd, args, cwd, env = {}) =>
  execFileSync(cmd, args, { cwd, stdio: 'inherit', env: { ...process.env, ...env } })

rmSync(SALIDA, { recursive: true, force: true })

console.log(`\n▸ Sitio (base ${BASE})`)
correr('npx', ['astro', 'build'], join(RAIZ, 'sitio'), { BASE, SALIDA })

const decks = readdirSync(join(RAIZ, 'presentaciones'))
  .filter(f => /^s\d\d-.*\.md$/.test(f))
  .filter(f => !filtro.length || filtro.some(t => f.includes(t)))
for (const f of decks) {
  const id = f.replace(/\.md$/, '')
  console.log(`\n▸ Presentación ${id}`)
  correr('npx', ['slidev', 'build', f, '--base', `${BASE}presentaciones/${id}/`, '--out', join(SALIDA, 'presentaciones', id)],
    join(RAIZ, 'presentaciones'))
}

console.log(`\n✓ Listo: ${SALIDA}`)
