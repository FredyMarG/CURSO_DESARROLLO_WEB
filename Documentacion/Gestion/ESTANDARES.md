# ESTÁNDARES APROBADOS — CURSO_DESARROLLO_WEB

La aplicación del Estándar Maestro de Calidad al curso HTML se registra en [AUDITORIAS.md](AUDITORIAS.md). El estado de conformidad de cada curso se consulta en [ESTADO.md](ESTADO.md).

## Prioridades permanentes del propietario (Auditoría 23)

- **Ruta del estudiante:** el material del curso representa los conocimientos adquiridos hasta ese nivel. Los validadores, pruebas automatizadas, flujos CI y demás infraestructura que requieran conceptos posteriores tienen carácter auxiliar. Ejecutar una herramienta preparada puede servir para practicar un concepto del módulo, con sus requisitos identificados y sin exigir su implementación.
- **Separación futura:** después de perfeccionar todos los cursos, evaluar el traslado de las herramientas auxiliares a un repositorio propio o su retirada controlada, y separar la gestión global del material educativo cuando corresponda. Conservar historial, pruebas, evidencia y herramientas necesarias para mantener la calidad. Introducir sus conceptos en el curso que corresponda y en el punto en que el estudiante ya tenga las bases.
- **Orden de trabajo:** cerrar los hallazgos de la Auditoría 23 y obtener aprobación del contenido de Git y GitHub. Después se abrirá una fase independiente de perfeccionamiento visual de ese curso. Durante la etapa actual, los ajustes visuales se limitan a funcionalidad, accesibilidad, legibilidad y coherencia.
- **Alcance del modelo visual:** establecer una identidad coherente para portal principal, inicio, niveles, presentaciones, documentación, ejercicios, laboratorios, proyectos, evaluaciones, solucionarios, progreso y navegación. Definir colores, tipografías, espaciados, botones, tarjetas, formularios, tablas y bloques de código con criterios de responsive, accesibilidad, legibilidad, rendimiento y uso offline aplicable.
- **Reutilización:** evaluar primero `RESOURCES COURSE/` y presentar una propuesta visual y técnica para aprobación antes de modificar recursos compartidos. Centralizar los componentes realmente comunes, preservar las particularidades educativas de cada curso, evitar duplicaciones y verificar sus regresiones. Los frameworks y dependencias externas requieren autorización.
- **Aprobación integral:** Git y GitHub se convierte en la referencia pedagógica, técnica, documental, organizativa, funcional y visual cuando se aprueben en conjunto su contenido, documentación, actividades, evaluaciones, interfaz y funcionamiento. Solo entonces se podrá reutilizar la plantilla en HTML y CSS, JavaScript, Node.js y futuros cursos.
- **Proyectos Git:** evaluar Git y GitHub mediante comandos, decisiones justificadas y evidencias. Cada proyecto entrega pasos para PowerShell y Git Bash, resultados, errores frecuentes, solución y criterios objetivos. Programar interfaces, diseñar un modelo o escribir pruebas queda como ampliación voluntaria tras estudiar esas materias.

## 1. Curso Piloto y Alcance
- **`GIT y GITHUB`** es el curso oficial de referencia antes de intervenir `HTML y CSS` o `JAVASCRIPT`.
- **`NODE/`** permanece estrictamente excluido de modificaciones.
- Tecnologías permitidas: **HTML5, CSS3, JavaScript Vanilla, Node.js, Git y GitHub**.

## 2. Estándares Obligatorios de Código
- **HTML:** todo HTML propio debe ser semántico (`<main>`, `<header>`, `<section>`, `<nav>`), accesible (`lang="es"`, `<meta name="viewport">`, atributos ARIA reales) y explicar detalladamente sus etiquetas, atributos, estructura, jerarquía, formularios, componentes, identificadores, clases, dependencias y enlaces relativos.
- **CSS:** todo CSS propio debe estar **comentado línea por línea** explicando qué hace cada declaración, por qué se utiliza, qué significa su valor, cómo afecta al elemento y cómo se relaciona con otras propiedades y el layout.
- **JavaScript:** cada archivo debe iniciar con su propósito, responsabilidades y dependencias, y estar **comentado línea por línea** explicando variables, constantes, funciones, parámetros, objetos, arrays, condicionales, bucles, métodos, eventos, DOM, retornos, manejo de errores, almacenamiento, flujo de ejecución y decisiones técnicas. Prohibido alterar el comportamiento solo para agregar comentarios.
- **Comentarios prohibidos:** evitar comentarios triviales que repitan literalmente el código sin explicar intención o impacto.

## 3. Estándares Pedagógicos y de Documentación
- **Progresión obligatoria:** `Fundamentos` → `Intermedio` → `Avanzado`. Ningún ejercicio o proyecto debe exigir conceptos todavía no enseñados sin guía previa.
- **Separación de roles y materiales:** diferenciar claramente documentación (teoría y consulta), ejercicios (competencia acotada), laboratorios (simulación/experimentación) y proyectos (integración con guía de construcción y rúbrica). Las soluciones permanecen separadas.
- **Niveles de aprendizaje:** distinguir contenido estudiado, comprendido, practicado, evaluado y dominado (abrir una lección no equivale a dominarla).
- **Markdown:** cada guía debe incluir título, nivel, objetivos, prerrequisitos, definición, explicación detallada, sintaxis, parámetros, ejemplos ejecutables, analogías, diagramas, casos reales, buenas prácticas, errores frecuentes, laboratorio paso a paso, ejercicios, retos, evaluación, solucionario separado, resumen, hoja de referencia y referencias oficiales.
- **Offline:** mantener recursos locales cuando sea posible y diferenciar lo offline de lo que requiere HTTP local o conexión.

## 4. Estándares de Pruebas y Calidad
- Ningún cambio se declara completo sin evidencia real ejecutada y separada (línea base vs post-cambios).
- Prohibido marcar como resueltas comprobaciones no ejecutadas o utilizar porcentajes arbitrarios de cumplimiento.
- **Migración de progreso (`localStorage`):** cuando un curso reordene o consolide rutas, las claves antiguas deben migrarse automáticamente sin pérdida de datos y probarse con casos reales de colisión e invalidez.

## 5. Arquitectura Reutilizable del Curso Modelo (`HTML y CSS`, `JavaScript`, `Node.js` y futuros cursos)
- **Organización canónica por curso:** niveles `Fundamentos/`, `Intermedio/` y `Avanzado/`, `Documentacion/apuntes/`, `Ejercicios/`, `Proyectos/` (cada proyecto con `documentacion/01-guia-construccion.md` y `rubrica.json`), `Evaluaciones/`, `Laboratorios/`, `Recursos/CSS/` y `Recursos/JS/`, sin archivos sueltos ni carpetas duplicadas.
- **Catálogo y trazabilidad:** todo recurso publicado se registra en `RESOURCES COURSE/academy/catalog.json` con prerrequisitos acíclicos y se documenta en un inventario verificable (`INVENTARIO_<CURSO>.md`) que contraste 1-a-1 archivos físicos, comentarios y validaciones.
- **Sin dependencias externas obligatorias ni estilos en línea:** ningún HTML del curso conserva atributos `style=""` en línea ni depende de CDN externos para funcionar *offline*; los estilos propios viven en `Recursos/CSS/` o en el CSS del módulo.
- **Validadores de infraestructura en Node.js nativo:** las comprobaciones globales del repositorio (`scripts/check-links.cjs`, `scripts/validate-catalog.cjs`, `scripts/check-frontend-syntax.cjs`, `scripts/validators.test.cjs`, `scripts/progress.test.cjs` y `scripts/browser-smoke.cjs`) se mantienen sin dependencias npm externas y documentadas como infraestructura (sin exigir su estudio previo para cursar el módulo).
- **Evidencias multiplataforma de laboratorios y proyectos:** todo laboratorio o proyecto con comandos de terminal debe validarse en **PowerShell 5.1** y **Git Bash** con entorno temporal aislado (`$env:TEMP` / `os.tmpdir()` y configuración global aislada cuando aplique) y contrastarse contra cada criterio de su `rubrica.json`.

## 6. Estándar Visual Permanente — Identidad por Tecnología
- **Conservación del diseño base:** mantener fondos (`#070a13`), superficies (`rgba(16, 24, 42, 0.86)` / `#111827`), tipografía local (`Outfit` / `Outfit Git`), tarjetas, iconografía, presentaciones, simuladores, navegación y sistema de progreso.
- **Sistema centralizado (`RESOURCES COURSE/plantilla/tech-themes.css`):** separa los estilos estructurales de los colores de identidad por tecnología mediante `[data-tech="..."]` (`--tech-accent`, `--tech-accent-2`, `--tech-accent-soft`, `--tech-accent-border`, `--tech-on-accent`).
- **Paleta oficial de tecnologías activas:** `git` (naranja rojizo `#f05032` + neutros GitHub), `html` (naranja `#f97316`), `css` (azul `#38bdf8`), `js` (amarillo `#facc15` en Junior, Mid y Master) y `node` (verde `#10b981`). En `HTML y CSS`, naranja identifica contenidos HTML y azul los contenidos CSS sin separar el curso.
- **Referencias futuras (sin crear cursos ni carpetas todavía):** `ts` (`#3178c6`), `react` (`#06b6d4`), `angular` (`#dd0031`), `mongodb` (`#10b981`), `postgresql` (`#336791`) y `docker` (`#2496ed`).
- **Separación estricta de significados:** el color de la tecnología (`--tech-accent`) no se confunde nunca con niveles pedagógicos (`--level-fundamentos: #86efac`, `--level-intermedio: #93c5fd`, `--level-avanzado: #d8b4fe`) ni con estados semánticos (`--state-ok`, `--state-warn`, `--state-error`, `--state-info`). Todo indicador mantiene texto o etiqueta accesible sin depender solo del color.
- **Organización del portal:** separación visual entre *Herramientas y fundamentos* (`Git y GitHub`), *Frontend* (`HTML y CSS`, `JavaScript Junior/Mid/Master`) y *Backend* (`Node.js`), sin alterar rutas físicas ni crear carpetas vacías.
- **Implementación progresiva:** `GIT y GITHUB` actúa como curso piloto de esta interfaz; los demás cursos conservan su contenido educativo intacto hasta su fase correspondiente.

## 7. Estándar Permanente — Aprendizaje Integral y Dominio Profesional (`D-018`)
- **Objetivo:** formar autonomía sólida y criterio profesional para resolver problemas reales, por encima de memorizar comandos, aprobar cuestionarios o acumular archivos.
- **Profundidad sin topes artificiales:** prohibido limitar módulos a una cantidad fija de diapositivas (`10`, `11`, etc.), conceptos, ejemplos, ejercicios, laboratorios o proyectos; dividir temas complejos en tantas láminas como exija la claridad sin saturar cada diapositiva.
- **Presentaciones y documentación complementarias:** las presentaciones deben ser autosuficientes para aprender el tema (no delegar explicaciones esenciales solo al Markdown); la documentación profundiza y sirve de referencia consultable.
- **Ejemplos, ejercicios, laboratorios y proyectos:** todo ejemplo explica problema, instrucción, motivo, resultado, efecto de variar parámetros, errores y alternativas; los ejercicios evalúan reconocimiento, interpretación, predicción, diagnóstico, corrección, comparación y toma de decisiones; los laboratorios diferencian entorno real vs simulado; los proyectos integran retos autónomos con criterios objetivos.
- **12 criterios de dominio:** un tema solo se considera dominado cuando el estudiante puede explicarlo, comprender su funcionamiento interno, aplicarlo, decidir cuándo sí y cuándo no usarlo, predecir salidas, diagnosticar errores, resolver fallos sin solución guiada, comparar alternativas, justificar decisiones, integrarlo en un proyecto y resolver casos nuevos.
- **Auditoría de cobertura:** revisar cada módulo con matriz de conceptos/competencias contra fuentes oficiales identificando completos, parciales, ausentes, incorrectos, ejemplos/ejercicios insuficientes, prerrequisitos faltantes, competencias sin evaluación y duplicaciones. Aplicar primero en `GIT y GITHUB` antes de replicar en `HTML y CSS`, `JavaScript`, `Node.js` y futuros cursos.

## 8. Estándar Permanente — Creación, Profundización y Perfeccionamiento Práctico (`D-019`)
- **Responsabilidad creativa y técnica:** las IAs participantes auditan, perfeccionan y **crean** nuevos ejercicios, laboratorios, proyectos, evaluaciones, solucionarios razonados y retos integradores hasta cubrir todas las competencias sin vacíos.
- **Ejercicios progresivos y pistas en 4 niveles:** combinar reconocimiento, predicción, escritura/corrección de comandos, diagnóstico y toma de decisiones (aceptando alternativas válidas), con ayuda escalonada: `1)` pista conceptual, `2)` herramienta/comando, `3)` procedimiento y `4)` solucionario razonado (qué resuelve, cómo funciona internamente, verificación, errores y alternativas).
- **Laboratorios reproducibles:** diferenciar explícitamente Git local real, simulación educativa y GitHub real en línea, con variantes PowerShell/Git Bash, escenarios correctos y de error, diagnóstico y recuperación en entornos aislados.
- **Proyectos en 3 modalidades sin duplicación:** incorporar variantes o etapas **guiada** (paso a paso), **semiguiada** (requisitos + pistas sin comandos completos) y **autónoma** (problema profesional + rúbrica objetiva) dentro de la estructura del proyecto.
- **Evaluaciones y retos integradores:** distinguir evaluación teórica, práctica, de diagnóstico, de proyecto y reto integrador final; no considerar que aprobar un cuestionario o visitar diapositivas equivale a dominar la tecnología.
- **Roles colaborativos:** ChatGPT aporta diseños pedagógicos, planteamientos, solucionarios y criterios antes o durante la implementación; Codex y Antigravity implementan, validan, comentan línea por línea y registran evidencias en Git.

## 9. Evidencia de aceptación del modelo (`D-020`)

- **Progresión trazable:** cada actividad enlaza conceptos previos, instrucciones verificables, ayuda graduada y criterios de dominio. Los identificadores históricos permanecen y el orden de estudio sigue el nivel. El mantenimiento incluye contraste entre catálogo, índice, navegación, materiales y rúbricas.
- **Comentarios educativos:** explicar decisiones, datos, mecanismos y consecuencias. Revisar por componente y preservar las pruebas de comportamiento. Usar comentarios detallados que aclaren el HTML semántico y las instrucciones de CSS y JavaScript.
- **Validación funcional y visual:** comprobar consola y persistencia, rutas con prefijo, `file://` donde corresponda, red externa bloqueada, teclado, foco, tecnología de asistencia y reflujo en los siete anchos de `AGENTS.md`. Registrar recursos locales, procedencia y licencia. Distinguir una inspección de estilos, una prueba funcional y una revisión visual humana.
- **Práctica verificable:** registrar consola, entorno y salida real. Cada guía de terminal debe poder reproducirse en las consolas que anuncia. Una evaluación automática y una rúbrica de Git real acreditan competencias diferentes. Las prácticas alojadas requieren el permiso correspondiente y tienen evidencia propia.


### Estándar visual del portal autorizado por el propietario

Las etiquetas identificativas de cursos, módulos, apuntes, laboratorios, ejercicios, evaluaciones y proyectos comparten la cápsula Outfit de `RESOURCES COURSE/plantilla/course-labels.css`: peso 500, .85rem, contorno de 1px del color del texto y fondo transparente. Mantener color por tecnología o nivel; no aplicar a etiquetas semánticas de formularios. El filtro Git muestra una sola cuadrícula de teoría y accesos generales, seguida de ejercicios y evaluaciones en orden curricular y de proyectos. No extender cambios estructurales a otros cursos sin aprobación. Las vistas independientes deben verificarse antes de declarar cobertura global.
