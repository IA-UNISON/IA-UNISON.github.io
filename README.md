# Inteligencia Artificial · LCC · Universidad de Sonora

Sitio y material del curso introductorio de Inteligencia Artificial de la Licenciatura en Ciencias de la Computación (Departamento de Matemáticas, Universidad de Sonora).

- Sitio publicado: <https://ia-unison.github.io>
- Vista previa de la rama de desarrollo: <https://ia-unison.github.io/preview/> (por configurar)
- El sitio Jekyll anterior queda en la etiqueta `legado-2026`.

## Estructura

| Carpeta | Contenido |
|---|---|
| `sitio/` | Sitio en [Astro](https://astro.build). Datos en `src/datos/` (`curso.ts`, `materiales.ts`, `laboratorios.ts`, `bibliografia.ts`), páginas en `src/pages/` |
| `presentaciones/` | Presentaciones en [Slidev](https://sli.dev): una `sNN-MM-nombre.md` por presentación, con el tema, las plantillas y los componentes comunes. Convenciones en [`NOTACION.md`](presentaciones/NOTACION.md); ejemplo en `s00-00-plantilla.md` |
| `ejercicios/` | Hojas de ejercicios, una por semana (`sNN.md`) |
| `autoevaluacion/banco/` | Bancos públicos de autoevaluación, uno por semana (`sNN.yml`) |
| `herramientas/` | Construcción y revisiones (fórmulas, desborde de láminas, bancos) |
| `tests/` | Pruebas de consistencia: colores, bancos válidos y **nada privado en este repo** |

Lo privado (soluciones, pruebas ocultas, quizzes presenciales, exámenes, calificaciones y scripts de operación) vive en el repositorio privado `IA-UNISON/profesores`. Los laboratorios se publican como repositorios plantilla `IA-UNISON/lab-NN-nombre`.

## Trabajo local

Requisitos: [uv](https://docs.astral.sh/uv/) y Node.js ≥ 24.

```bash
uv sync --group dev && npm install
npm run sitio                                          # sitio con recarga automática
npm run presentacion -- s00-00-plantilla.md            # una presentación con recarga automática
node herramientas/construir.mjs                        # todo junto en _construccion/
uv run pytest -q                                       # pruebas de consistencia
node herramientas/revisar_katex.mjs [s04]              # las fórmulas de las presentaciones compilan
uv run --with playwright python herramientas/revisar_desborde.py [s04]   # ninguna lámina se desborda
```

Para agregar material a una semana: crea los archivos (presentación, hoja, banco) y regístralos en `sitio/src/datos/materiales.ts`; marca la semana como `disponible: true` en `curso.ts`.

**Las fechas son siempre relativas** («semana 5»). Las fechas exactas solo se anuncian en GitHub Discussions de la organización del semestre.

## Publicación

- Cada *push* a `main` publica el sitio con `publicar.yml` (*Settings → Pages → Source* = «GitHub Actions»).
- Los cambios grandes se hacen en la rama `desarrollo-2027`, que se publica en la vista previa con `preview.yml`, y entran a `main` por *pull request* con la aprobación del otro profesor.

Contenido bajo licencia CC BY-SA 4.0; código bajo licencia MIT.
