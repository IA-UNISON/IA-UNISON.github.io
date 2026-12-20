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

## 2026-11-29 · Bloque de la semana 4 (Mac)

- Lab 3: `sucesor` (antes `resultado`), `Nodo.d`, `a_lo_ancho`, `a_lo_profundo`, `profundidad_iterativa`;
  8-puzzle con diccionario de acciones por posición. Plantilla republicada.
- Bloque completo de la semana 4 como modelo (ver NOTAS §3, fase 2). Presentaciones escritas con
  ayuda de dos subagentes en paralelo y revisadas (KaTeX, construcción, desborde, capturas).
- Pendiente: revisión de Samuel por PR; decidir si el quiz 2 incluye la semana 3; taller
  «Python para búsqueda» (heapq, frozenset) para la sesión 3; revisar que el lab 1 enseñe el flujo de entrega.

## 2026-12-01 · Corrección en la semana 4 (Mac)

- Las fórmulas dentro de bloques HTML no se renderizaban en `s04-01-resolver-buscando`: se
  reescribieron para que Slidev las procese, y `revisar_katex.mjs` ahora detecta ese caso
  (commit `2400e3b`).

## 2026-12-20 · Traspaso a otra computadora (Mac)

Sin material nuevo. `IA-UNISON.github.io` (`desarrollo-2027`), `profesores` (`main`) y la plantilla
`lab03-busqueda` (`main`) están en GitHub, sin cambios locales pendientes. Cómo preparar la otra
computadora: `NOTAS.md` §0.

**Dónde vamos:** fase 2. La semana 4 está completa y es el modelo; faltan las semanas 1, 2 y 3.

**Siguiente paso:** bloque de la semana 1, siguiendo `profesores/bloques/README.md` (piezas y
definición de «terminado») y con `s04-*` como ejemplo.

**Pendientes abiertos:**
- Revisión de la semana 4 por Samuel (PR).
- Decidir si el quiz 2 incluye la semana 3.
- Taller «Python para búsqueda» (heapq, frozenset) para la sesión 3.
- Revisar que el lab 1 enseñe el flujo de entrega.
- Prueba real del flujo de entregas con Samuel y cuentas de prueba, en un semestre aparte.
- Decisiones del profesor: `NOTAS.md` §6.
