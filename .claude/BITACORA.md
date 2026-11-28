# Bitácora de sesiones

## 2026-11-28 · Mac (`~/Documents/Cursos/IA/version-2027/IA-UNISON.github.io`)

- Plan de infraestructura aprobado por el profesor (decisiones en `NOTAS.md` §5).
- Etiqueta local `legado-2026` en el último commit del sitio Jekyll.
- Rama `desarrollo-2027`: se quitó el sitio Jekyll y se montó el esqueleto copiado de ml-unison
  (Astro + Slidev), adaptado al curso de IA: datos de 14 + 1 semanas, laboratorios con semanas
  relativas, bibliografía, evaluación, política de IA, «Cómo entregar», hojas de ejercicios
  (página imprimible), autoevaluación, motivo gráfico nuevo (`motivoGrafo.ts`, compartido por el
  sitio y las presentaciones), notación de IA y macros de KaTeX.
- Verificado: `uv run pytest -q` (9 pasan, 2 omitidas por no haber bancos aún),
  `revisar_katex` sin errores, `construir.mjs` sin errores, capturas revisadas.
- Pendiente: revisión del profesor, commit y push (nada se ha subido a GitHub).
