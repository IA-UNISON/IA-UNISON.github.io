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
- Commit `6f9a6a2` y push de `desarrollo-2027` (aprobado por el profesor). Agregado Samuel González
  como profesor del grupo 2.
- Creado `IA-UNISON/preview`; el profesor guardó `PREVIEW_TOKEN`. Vista previa publicada y verificada.
- Ojo: el repo del sitio es un fork de `unam-pln/unam-pln.github.io`.
- Creado `IA-UNISON/profesores` (privado) con la estructura inicial. Acceso: juliowaissman y
  eduardo-acuna-unison (dueños de la org); falta dar acceso a Samuel González.
- Organización `IA-UNISON-2027-1` (creada por el profesor): permisos base en *none*, equipos
  `profesores`, `grupo-1`, `grupo-2` y repo `avisos` con Discussions y README del foro.
- 2026-11-28 · Equipo `profesores` creado en IA-UNISON (maintain en `profesores` y sitio, write en
  `preview`); Samuel González (`vbrz2312`) invitado a ese equipo y al de IA-UNISON-2027-1.
- 2026-11-28 · Error de Claude: pidió ejecutar `gh auth refresh -s admin:org` para cambiar un rol,
  lo que da a `gh` control total de todas las organizaciones del profesor. Se rechazó. Regla:
  **mínimo privilegio**; para acciones puntuales de administración (roles de owner, etc.) se hacen
  desde la web, y nunca se piden permisos amplios al token. Samuel pasa a owner de IA-UNISON-2027-1
  desde la web (lo hace el profesor).
- 2026-11-28 · Fase 1: en `profesores` se crean el generador de plantillas, el plugin del
  autocalificador, los scripts de operación y el lab 3 (A*) piloto con pruebas públicas y ocultas.
  Decisiones del profesor: lab 3 «mezcla» (8-puzzle, mapas con terreno, repartidor), 70 pruebas /
  30 rúbrica, en Actions solo pasa/falla, prueba real con Samuel + cuentas que cree el profesor.
