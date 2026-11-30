# ESTÁNDARES APROBADOS — CURSO_DESARROLLO_WEB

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
