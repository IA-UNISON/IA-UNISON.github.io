# Bancos de autoevaluación (públicos)

Un banco por semana: `banco/sNN.yml`. Se muestra en la página de la semana con el campo
`autoevaluacion: 'sNN'` en `sitio/src/datos/materiales.ts`. Se califica en el navegador y no
cuenta para la calificación.

**Nunca** copies aquí preguntas del banco privado de quizzes presenciales
(`IA-UNISON/profesores/quizzes/banco/`): todo lo que está en este repositorio es público.

Formato (el mismo de ml-unison): tipos `opcion`, `multiple`, `vf` y `numerica`.

```yaml
titulo: "Semana 4 · Búsqueda"
semana: 4
preguntas:
  - id: s04-p01
    tipo: opcion
    enunciado: |
      ¿Qué propiedad de la heurística garantiza que A* en árbol encuentre la solución óptima?
    opciones:
      - texto: Que sea admisible.
        correcta: true
        retro: Nunca sobreestima el costo real al objetivo.
      - texto: Que sea consistente.
        retro: La consistencia implica admisibilidad, pero no es necesaria para la búsqueda en árbol.
    explicacion: |
      Con una heurística admisible, A* en árbol es óptimo.
  - id: s04-p02
    tipo: vf
    enunciado: Toda heurística consistente es admisible.
    respuesta: true
  - id: s04-p03
    tipo: numerica
    enunciado: ¿Cuántos nodos tiene un árbol binario completo de profundidad 3?
    respuesta: 15
    tolerancia: 0
```
