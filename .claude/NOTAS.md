# Notas para continuar el trabajo con Claude Code

Última actualización: 2026-12-20. Este archivo está en un **repositorio público**: aquí no van
soluciones, enunciados de quizzes o exámenes, calificaciones ni tokens. Lo privado vive en
`IA-UNISON/profesores`.

Al empezar una sesión en otra computadora, pídele a Claude: *«Lee `.claude/NOTAS.md` y
`presentaciones/NOTACION.md` antes de empezar»*. La memoria automática de Claude no viaja entre
computadoras; lo esencial está aquí. Al final de cada sesión se agrega una entrada a
`.claude/BITACORA.md` y, si cambió el estado o un acuerdo, se actualiza este archivo.

## 0. Preparar otra computadora

Requisitos: git, `gh` con sesión iniciada (`gh auth login`), uv y Node.js ≥ 24; LaTeX para los PDF de
los quizzes. Los repos van lado a lado en la misma carpeta. La rama por omisión del sitio es
`master` (Jekyll, viejo), así que hay que pedir `desarrollo-2027`:

```bash
mkdir -p version-2027/plantillas && cd version-2027
gh repo clone IA-UNISON/IA-UNISON.github.io -- -b desarrollo-2027
gh repo clone IA-UNISON/profesores
gh repo clone IA-UNISON/lab03-busqueda plantillas/lab03-busqueda
(cd IA-UNISON.github.io && uv sync --group dev && npm install && uv run pytest -q)
(cd profesores && uv sync && uv run pytest -q)
```

Si ya estaban clonados: `git pull` en cada uno antes de empezar, y push al terminar (preguntando).
Abrir Claude Code en `version-2027/` y pedirle que lea este archivo, `presentaciones/NOTACION.md`
y la última entrada de `.claude/BITACORA.md`.

**No está en GitHub** (solo en la Mac del profesor, copiar a mano si hace falta): `reportes/`
(reporte de diseño del curso) y `repos-historicos/` (clones de los repos de la organización
IA-UNISON; se pueden volver a clonar).

## 1. Contexto

- Curso de Inteligencia Artificial, LCC-UNISON, semestre **2027-1**: **dos grupos de 30–40**, dos
  profesores (Julio Waissman, grupo 1; Samuel González, grupo 2), **el mismo material, las mismas fechas relativas y las mismas evaluaciones**.
- Semestre de 16 semanas × 5 h; se planea sobre **14** y las semanas 15–16 son colchón o tema extra.
- Aprendizaje Automático y Redes Neuronales son optativas en la LCC: este curso da 2 semanas de ML
  y 2 de redes neuronales y LLMs.
- El diseño (temario, evaluación, comparación internacional) está en el reporte
  `revision-cursos-ia.pdf` (fuera de este repo, en la carpeta de trabajo del profesor).
- El stack se copió y adaptó de `ml-unison/ml-unison.github.io` (curso de Reconocimiento de
  Patrones del mismo profesor). Si algo no está documentado aquí, ver cómo se resolvió allá.

## 2. Estado actual

- 2026-12-20: rama `desarrollo-2027` publicada en GitHub y en la vista previa. Esqueleto del sitio
  completo (Astro + tema Slidev con `MotivoGrafo` y la plantilla `s00-00-plantilla.md`).
- **Semana 4 completa**; las demás semanas no tienen material todavía.
- Lab 3 piloto terminado, con su plantilla pública en `IA-UNISON/lab03-busqueda`.
- Etiqueta `legado-2026` solo local en la Mac; es el commit `71a1f19`, donde sigue `master` en GitHub.

## 3. Qué falta / siguientes pasos

Fase 0 · Cimientos
1. ~~Commit y push de `desarrollo-2027`~~ (hecho, `6f9a6a2`). La etiqueta `legado-2026` sigue solo local.
2. ~~Vista previa~~ Hecho el 2026-11-28: repo `IA-UNISON/preview` (Pages desde `gh-pages`) y secreto
   `PREVIEW_TOKEN` (token fine-grained del profesor, solo Contents en `preview`). Cada push a
   `desarrollo-2027` publica en <https://ia-unison.github.io/preview/>.
3. Al publicar como oficial: la rama por omisión es `master` (Jekyll). Habrá que cambiar Pages a
   «GitHub Actions» y llevar el sitio nuevo a `main` (o ajustar `publicar.yml` a `master`).
4. ~~`IA-UNISON/profesores`~~ creado el 2026-11-28 (privado, solo estructura; va lado a lado con este
   repo en `version-2027/`). Organización `IA-UNISON-2027-1` creada por el profesor (2026-11-28, plan Free):
   permiso base de miembros *none*, los miembros no crean repos; equipos `profesores` (closed),
   `grupo-1` y `grupo-2` (secret, vacíos: sus miembros son solo estudiantes, los scripts los
   recorren); repo privado `avisos` con Discussions (profesores admin, grupos read). Las categorías
   son las de omisión (Announcements, Q&A, General…); renombrarlas en español solo se puede desde
   la web.
- Samuel González = `vbrz2312`. Invitado (2026-11-28) al equipo `profesores` de ambas orgs. En
  IA-UNISON el equipo `profesores` tiene *maintain* en `profesores` y en el sitio, y *write* en
  `preview`; en IA-UNISON-2027-1 es *maintainer* del equipo. Pendiente: que acepte las invitaciones.
  Pendiente también: hacerlo *owner* de IA-UNISON-2027-1 (el profesor lo hace desde la web; no
  ampliar permisos del token de `gh`: mínimo privilegio).
- Eduardo Acuña (`eduardo-acuna-unison`) sigue como owner de IA-UNISON a propósito: ha impartido
  el curso y puede volver a darlo, así que ver `profesores` es correcto.

Fase 1 · Entregas (en curso, 2026-11-28). Hecho en `profesores`:
- `herramientas/`: `plantillas.py` (generador), `calificador.py` (plugin pytest, marcador
  `puntos(n)`), `inscribir`, `repartir`, `cerrar`, `recolectar`, `sorteo`,
  `publicar_calificaciones`, `comun.py`. Todos con `--simular`/`--solo`/`--grupo` y confirmación.
  Flujo documentado en `profesores/README.md`. `uv run pytest` en `profesores`: 16 pruebas, incluida
  una calificación de punta a punta del lab 3.
- `laboratorios/lab03-busqueda/`: piloto «mezcla» (decisión del profesor): A* óptimo con
  heurísticas admisibles no consistentes (reabre estados), 8-puzzle (2 heurísticas), mapas con
  terreno y diagonales (`h_mapa`; Manhattan no es admisible), y el «repartidor» que el alumno
  modela (estado libre) con 2 heurísticas. 53 puntos públicos + 34 ocultos; `rubrica.md` (30).
  Plantilla generada localmente en `version-2027/plantillas/lab03-busqueda` y publicada.
- Calificación por lab: 70 autocalificador + 30 rúbrica, × factor de defensa. En Actions el
  alumno solo ve pasa/falla de las públicas. «Mejor 80 %» interpretado como mejores 6 de 8
  (`labs_contar` en `semestre.yml`; confirmar).
- `cerrar.py` usa la API de actividad del repo (hora del servidor, no la del commit).
- Al recolectar se arma una copia limpia: plantilla + ocultas + solo los archivos `editables`
  del alumno (pruebas, pyproject y `problema.py` siempre los originales). Ejecuta código de los
  alumnos localmente (con tiempo límite).
Falta: la prueba real con Samuel + cuentas de prueba que cree el profesor
(inscribir → repartir → push → cerrar → recolectar → sorteo → expediente), usando un semestre de
prueba aparte (`semestres/<prueba>/`) para no ensuciar 2027-1.

Fase 2 · Semanas 1–4 completas antes de iniciar (en curso).
- 2026-11-29: **bloque de referencia de la semana 4 (Búsqueda)**, el modelo para los demás:
  presentaciones `s04-01-resolver-buscando` (49 láminas) y `s04-02-a-estrella` (46), demo
  `/demos/busqueda/`, hoja `ejercicios/s04.md`, autoevaluación `s04.yml` (12), `materiales.ts`.
  Ejemplo común: mapa de carreteras de Sonora (`presentaciones/components/sonora.ts`, esquema
  dibujado a mano; `busqueda.ts` genera todas las trazas con la semántica del lab 3). En
  `profesores`: quiz 2 (`quizzes/`, generador `herramientas/quizzes.py` → enunciado, clave y rúbrica en
  PDF), soluciones de la hoja y la guía de bloques (`profesores/bloques/README.md` y
  `s04-busqueda.md`: piezas, definición de «terminado», mapa lab ↔ teoría y brechas).
- KaTeX 0.18 no tiene `\textsc`: las macros `\Acciones`, `\Sucesor`, `\EsMeta`, `\Padres` imitan versalitas.
Fase 3 · el resto, con 2 semanas de ventaja.

## 4. Acuerdos de operación

- **Cada push a `main` publica para los alumnos.** Erratas: directo a `main`. Cambios grandes: rama
  `desarrollo-2027` (vista previa) y PR que aprueba el otro profesor.
- Antes de `git push`, merge o cualquier acción en GitHub (crear repos, invitar, etc.), preguntar.
  Commits en español, descriptivos.
- **Mínimo privilegio:** nunca pedir que se amplíen los permisos del token de `gh`; las acciones de
  administración las hace el profesor desde la web.
- **Nada privado en este repo** (`tests/test_sin_privado.py` y `.gitignore` lo vigilan).
- **Fechas siempre relativas** (semana N). Nunca fechas de calendario en el sitio: puede haber
  huelga. Las fechas reales se pasan como argumento a los scripts y se anuncian en Discussions.
- Material 100 % propio: no enlazar presentaciones de terceros; solo citar libros, artículos y
  documentación oficial.
- Si aparece una convención nueva que haya que homogeneizar, preguntar antes.

## 5. Decisiones tomadas (no reabrir sin que el profesor lo pida)

- Sitio en Astro + Slidev (Quarto y Jekyll/Forty descartados por el profesor).
- Presentaciones **todas propias**, en español, con el tema común.
- Laboratorios: repo Python + pytest; pruebas públicas en Actions, ocultas en el repo privado.
  Cada estudiante recibe `labNN-<usuario>` privado en la org del semestre (GitHub Classroom cerró
  el 2026-08-28). Retroalimentación en un PR «Retroalimentación».
- Quizzes presenciales: **el mismo para ambos grupos**, PDF imprimible desde un banco privado.
  La autoevaluación del sitio es un banco público aparte que nunca comparte preguntas.
- Comunicación **solo por GitHub**: Discussions en `IA-UNISON-2027-1/avisos`; calificaciones en
  `CALIFICACIONES.md` del repo privado `expediente-<usuario>`.
- Evaluación (propuesta del reporte, por confirmar con el coprofesor): labs 30 (mejor 80 %, ≥ 60
  para aprobar), quizzes 15 (mejores 3 de 4), parcial 20, final 30 (sustituye al parcial si es
  mayor), notas 5. Defensas orales por sorteo: 5 por grupo y laboratorio, factor 0.5–1.
- Ideas aceptadas: demos interactivas (A*, minimax α-β, iteración de valor, redes bayesianas,
  resolución), torneo del lab de juegos (juego común de diseño propio, sin peso en la calificación)
  y script de sorteo de defensas.

## 6. Pendientes de decidir (preguntar en su momento)

- Juego común del torneo (lab 4).
- Cuándo se publican las soluciones de las hojas de ejercicios.
- Texto final de la política de IA y pesos, con el coprofesor.
- Correo de Samuel González; horario y salón de cada grupo.
- «Mejor 80 %» de labs = mejores 6 de 8 (implementado así; confirmar).
- Semanas de apertura y cierre de cada lab (`laboratorios.ts`, propuesta mía).
- Final en la semana 14 o en el periodo oficial.
- Fechas de apertura y cierre de cada lab (`laboratorios.ts` tiene una propuesta inicial).
