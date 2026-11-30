// Genera sitio/public/figuras/mapa-sonora.svg (mapa estático para hojas de ejercicios e impresión)
// a partir de presentaciones/components/sonora.ts.   node herramientas/mapa_sonora_svg.mts
import { writeFileSync } from 'node:fs'
import { carreteras, ciudades, esquema, posicion } from '../presentaciones/components/sonora.ts'

const ancho = 760, M = 44, IZQ = 130, DER = 120, escala = ancho - IZQ - DER
const xy = (c: string) => { const p = posicion(c); return { x: IZQ + p.x * escala, y: M + p.y * escala } }
const alto = Math.max(...Object.keys(ciudades).map(c => xy(c).y)) + M + 4
const esc = (s: string) => s.replace(/&/g, '&amp;')
let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${ancho} ${Math.round(alto)}" font-family="Source Sans 3, Helvetica, Arial, sans-serif">\n`
svg += `<rect width="100%" height="100%" fill="#fff"/>\n`
for (const [a, b] of carreteras) { const p = xy(a), q = xy(b); svg += `<line x1="${p.x.toFixed(1)}" y1="${p.y.toFixed(1)}" x2="${q.x.toFixed(1)}" y2="${q.y.toFixed(1)}" stroke="#B9C3D9" stroke-width="3"/>\n` }
for (const [a, b, d] of carreteras) { const p = xy(a), q = xy(b); svg += `<text x="${((p.x + q.x) / 2).toFixed(1)}" y="${((p.y + q.y) / 2 - 4).toFixed(1)}" font-size="14" text-anchor="middle" fill="#5E6678" stroke="#fff" stroke-width="4" paint-order="stroke">${d}</text>\n` }
for (const c of Object.keys(ciudades)) {
  const p = xy(c), lado = esquema[c].lado
  const [tx, ty, an] = lado === 'izq' ? [p.x - 11, p.y + 5, 'end'] : lado === 'der' ? [p.x + 11, p.y + 5, 'start']
    : lado === 'arriba' ? [p.x, p.y - 13, 'middle'] : [p.x, p.y + 24, 'middle']
  svg += `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="6.5" fill="#fff" stroke="#24398A" stroke-width="2.5"/>\n`
  svg += `<text x="${(tx as number).toFixed(1)}" y="${(ty as number).toFixed(1)}" font-size="16" text-anchor="${an}" fill="#1A2133" stroke="#fff" stroke-width="4" paint-order="stroke">${esc(c)}</text>\n`
}
svg += '</svg>\n'
writeFileSync(new URL('../sitio/public/figuras/mapa-sonora.svg', import.meta.url), svg)
console.log('sitio/public/figuras/mapa-sonora.svg')
