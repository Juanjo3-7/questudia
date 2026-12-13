# Questudia

App de estudio con gamificación (niveles, puntos y misiones diarias) para preparar exámenes de 2º de DAW. Tiene dos asignaturas, cada una con su propio progreso:

- **Diseño de Interfaces Web**
- **JavaScript · Tema 5: DOM y eventos**

**Pruébala:** https://juanjo3-7.github.io/questudia/

## Qué tiene

- **Temario** completo para leer, con buscador e índice por apartados.
- **Tests** por capítulo con corrección y explicación al momento.
- **Simulacro de examen** cronometrado con preguntas al azar de todos los capítulos.
- **Repaso de fallos**, **tarjetas** de conceptos y preguntas de **desarrollo** con autoevaluación.
- En JavaScript, **ejercicios de código**: escribes el JavaScript y lo pruebas dentro de la app, en una mini página aislada (iframe con sandbox) que muestra los errores y los `console.log`.
- El progreso se guarda en el navegador (localStorage).

## Tecnología

HTML, CSS y JavaScript sin frameworks.

- `index.html`: estructura de la página.
- `css/estilos.css`: diseño (claro y oscuro, adaptado a móvil).
- `js/temario-interfaces.js`, `js/preguntas-extra.js`, `js/temario-texto.js`: datos de Interfaces.
- `js/js5-datos.js`, `js/js5-temario.js`: datos de JavaScript tema 5.
- `js/app.js`: toda la lógica (elige la asignatura, tests, simulacro, tarjetas, ejercicios y temario).

Hecho con ayuda de IA (Claude).
