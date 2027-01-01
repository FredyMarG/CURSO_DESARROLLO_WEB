# AGENTS.md — Normas Permanentes de Colaboración (ChatGPT & Antigravity)

## Alcance vigente de consolidación (autorización del propietario)

Por autorización explícita del propietario del 2026-12-04, desde esta revisión se trabaja exclusivamente en `main`. La rama de consolidación ya está integrada mediante avance rápido sin fuerza; queda como referencia histórica. La integración no equivale a aprobación del último CI ni autoriza el pull seguro: se deben confirmar las pruebas restantes en main. Se autoriza homologar los cinco cursos actuales; HTML y Git son las referencias. Durante la fase de consolidación iniciada el 4 de diciembre se suspendió el cierre pedagógico individual; esa suspensión es histórica. Se conserva el estándar V1.0. La etapa vigente se concilia en [DECISIONES.md](Documentacion/Gestion/DECISIONES.md) y la aceptación humana pendiente se concentra en el [acta Node](Documentacion/Gestion/ACTA_VALIDACION_HUMANA_NODE.md). Las restricciones históricas de rama y exclusión de JS/Node no aplican a esta consolidación autorizada. Consultar [plan](Documentacion/Gestion/PLAN_MIGRACION.md) y [contrato](Documentacion/Gestion/CONTRATO_PLANTILLA.md). No borrar contenido ni introducir frameworks.

## 1. Propósito del repositorio
`CURSO_DESARROLLO_WEB` (`https://github.com/FredyMarG/CURSO_DESARROLLO_WEB`) es una academia personal de aprendizaje autodidacta.
La prioridad absoluta es la comprensión técnica, la progresión pedagógica (`Fundamentos` → `Intermedio` → `Avanzado`) y la capacidad de reconstruir cada proyecto sin depender de una IA.

## 2. Curso de referencia y alcance autorizado
- **Referencias:** `GIT y GITHUB` como piloto originalmente validado por fases; HTML y Git como referencias de la plantilla compartida. La restricción de no intervenir otros cursos hasta aprobar el piloto correspondía a la fase inicial.
- **Antecedente histórico:** durante la fase HTML/CSS se autorizó la auditoría pedagógica paralela, manteniendo prerrequisitos y sin activar CSS antes de verificar su registro. En esa fase JavaScript y Node.js aún estaban excluidos de modificaciones y Node.js se utilizaba como herramienta interna de validación. Estas condiciones no describen la etapa vigente.
- **Alcance vigente:** los cinco cursos (Git y GitHub, HTML, CSS, JavaScript y Node.js) y la infraestructura compartida, exclusivamente en `main`. Conservar los cierres administrativos Git/HTML/CSS y las confirmaciones humanas previas de JavaScript; corregir regresiones o incumplimientos obligatorios demostrados sin ampliar V1.0 ni reabrir aprobaciones sin evidencia. Seguir [ESTADO.md](Documentacion/Gestion/ESTADO.md), [TAREAS.md](Documentacion/Gestion/TAREAS.md) y [DECISIONES.md](Documentacion/Gestion/DECISIONES.md). Completar la aceptación humana específica del [acta Node](Documentacion/Gestion/ACTA_VALIDACION_HUMANA_NODE.md), sin atribuir resultados no comunicados. No certificar por inventario o CI verde.
- **Núcleo y complementos:** Node.js nativo es el núcleo de su curso; los paquetes, lenguajes, frameworks y bases de datos complementarios ya autorizados se enseñan como práctica opcional tras los fundamentos correspondientes, sin convertirlos en prerrequisitos del recorrido nativo. Los validadores y flujos CI son herramientas auxiliares de infraestructura, no requisitos de dominio previo del estudiante.
- **Tecnologías de infraestructura permitidas:** HTML5, CSS3, JavaScript Vanilla, Git y GitHub; Node.js para validadores internos. No introducir frameworks ni dependencias innecesarias.

## 3. Sistema centralizado de gestión y roles entre IAs
Toda coordinación entre **ChatGPT** y **Antigravity** se registra en `Documentacion/Gestion/`:
- [ESTANDARES.md](Documentacion/Gestion/ESTANDARES.md): criterios técnicos y pedagógicos aprobados.
- [ESTADO.md](Documentacion/Gestion/ESTADO.md): estado real del repositorio, rama activa, métricas, línea base y resultados posteriores por separado.
- [DECISIONES.md](Documentacion/Gestion/DECISIONES.md): registro de decisiones técnicas, pedagógicas e inventario individual de rutas de compatibilidad.
- [AUDITORIAS.md](Documentacion/Gestion/AUDITORIAS.md): historial de auditorías independientes y seguimiento de hallazgos (`H-001`..`H-012`).
- [TAREAS.md](Documentacion/Gestion/TAREAS.md): backlog por fases (`Fase inmediata`, `Fundamentos`, `Intermedio`, `Avanzado`).

**Roles:** `IA ejecutora`, `IA auditora`, `IA pedagógica`, `IA técnica`, `IA de experiencia de usuario`. Toda intervención debe indicar el rol asumido y respaldar cada afirmación con evidencia real.

## 4. Estándares obligatorios de código, documentación y pedagogía
- **HTML:** explicar detalladamente etiquetas, atributos, semántica, estructura, jerarquía, accesibilidad, formularios, componentes, identificadores, clases, dependencias y vinculación con CSS/JS. Verificar siempre enlaces relativos.
- **CSS:** todo CSS propio debe estar **comentado línea por línea** explicando qué hace, por qué se usa, qué significa su valor, cómo afecta al elemento y cómo interactúa con el layout.
- **JavaScript:** cabecera con propósito, responsabilidades y dependencias, y **comentarios línea por línea** explicando variables, constantes, funciones, parámetros, objetos, arrays, condicionales, bucles, eventos, DOM, retornos, manejo de errores, almacenamiento, flujo y decisiones técnicas. Prohibido modificar el comportamiento solo para comentar.
- **Markdown:** formato autodidacta completo (título, nivel, objetivos, prerrequisitos, definición, explicación detallada, sintaxis, ejemplos ejecutables, analogías, diagramas, casos reales, buenas prácticas, errores frecuentes, laboratorio paso a paso, ejercicios, retos, evaluación, solucionario separado, resumen, hoja de referencia y referencias oficiales).
- **Pedagogía y evaluación:** progresión estricta `Fundamentos` → `Intermedio` → `Avanzado`, sin exigir conceptos no enseñados, diferenciando contenido estudiado, comprendido, practicado, evaluado y dominado, con soluciones separadas.
- **Offline:** evitar dependencias externas obligatorias (CDN/fuentes remotas) para el contenido esencial y documentar qué requiere HTTP o conexión.

## 5. Seguridad y flujo de trabajo Git
- Nunca incluir credenciales reales, tokens o datos personales.
- No ejecutar comandos destructivos sobre el repositorio principal; las pruebas destructivas de Git se ejecutan exclusivamente en carpetas temporales desechables (`os.tmpdir()`).
- Trabajar exclusivamente en `main`, según la instrucción del propietario (`D-001`).
- No eliminar archivos ni rutas antiguas sin verificar sus dependencias y referencias (`scripts/check-links.cjs`, `scripts/validate-catalog.cjs`).

## 6. Protocolo de validación y entrega
Antes de cerrar una fase o solicitar auditoría independiente, ejecutar y registrar resultados reales por separado (sin marcar como resueltas las pruebas no ejecutadas):
- `node scripts/check-links.cjs`
- `node scripts/validate-catalog.cjs`
- `node scripts/check-frontend-syntax.cjs`
- `node --test scripts/validators.test.cjs`
- `node --test scripts/progress.test.cjs`
- `node --test scripts/git-course.test.cjs`
- `node --test scripts/git-labs.test.cjs` (fuera de sandbox si aplica)
- `node scripts/browser-smoke.cjs --git` (fuera de sandbox con navegador accesible)

## 7. Regla permanente de registro de auditorías
- Toda auditoría de ChatGPT debe registrarse íntegramente en `Documentacion/Gestion/AUDITORIAS.md` y `TAREAS.md` con identificador, descripción, evidencia, corrección, pruebas y estado, sin omitir hallazgos ni sustituir requisitos por resúmenes parciales.

## 8. Estándar permanente — Aprendizaje integral y dominio profesional (`D-018`)
- **Profundidad sin límites artificiales:** no fijar topes arbitrarios de diapositivas (`7`, `10`, `12`), ejemplos, ejercicios, laboratorios ni proyectos; la extensión la dicta la comprensión y el dominio real del tema.
- **Progresión y prerrequisitos:** no exigir conceptos no enseñados; ubicar ampliaciones en su nivel correspondiente y adaptar la interfaz al contenido (no reducir el contenido para ajustarlo a la interfaz).
- **12 criterios de dominio:** explicar con palabras propias, comprender funcionamiento interno, usar correctamente, saber cuándo usar y cuándo no, predecir resultados, diagnosticar y resolver errores, comparar alternativas, justificar decisiones, aplicar en proyecto y resolver situaciones nuevas.
- **Auditoría de cobertura obligatoria:** ningún módulo se considera completo solo por pasar pruebas técnicas; auditar mediante matriz de conceptos y competencias (`MATRIZ_PEDAGOGICA_GIT.md` §4), contrastar con fuentes oficiales y aplicar en los cinco cursos autorizados. La aplicación inicial en `GIT y GITHUB` sin modificar todavía los demás cursos fue una fase histórica.

## 9. Estándar permanente — Creación, profundización y perfeccionamiento práctico (`D-019`)
- **Rol activo de las IAs:** ChatGPT (arquitecto pedagógico, creador de diseños/solucionarios y auditor independiente) y Codex/Antigravity (ejecutores técnicos y colaboradores) no se limitan a corregir lo existente: crean nuevos ejercicios, laboratorios, proyectos, evaluaciones y retos integradores cuando falte práctica o profundidad.
- **Libertad de ampliación y pistas progresivas:** sin topes de actividades ni solucionarios; usar 4 niveles de ayuda (pista conceptual, herramienta, procedimiento y solucionario razonado completo) y aceptar soluciones alternativas técnicamente válidas.
- **Proyectos y progreso diferenciados:** cada proyecto integra modalidades **guiada**, **semiguiada** y **autónoma** (por etapas/variantes sin duplicar carpetas) y distingue visita, estudio, práctica, evaluación y dominio acreditado.
- **Aplicación inicial (fase histórica):** presentar diagnóstico y plan consolidado en `MATRIZ_PEDAGOGICA_GIT.md` (§5) para `GIT y GITHUB` antes de ampliar otros cursos y sin crear todavía `git-github-v1.0.0`.

## 10. Evidencia del piloto y mantenimiento

- **Verificación reproducible:** enlazar la actividad, el prerrequisito y el resultado observado. En guías de terminal, probar las instrucciones literales por consola admitida y registrar evidencias de cada criterio. Documentar las alternativas válidas en las soluciones.
- **Interfaz funcional:** conservar rutas, identidad tecnológica y claves de progreso. Verificar teclado, foco, lector de pantalla cuando esté disponible y adaptación a 320, 375, 390, 768, 1024, 1366 y 1920 píxeles. Comprobar recursos locales con la red externa bloqueada y las vistas que admiten `file://`.
- **Ámbito de prácticas:** diferenciar simulaciones, Git real local y GitHub alojado. Usar cuentas y repositorios autorizados para operaciones en GitHub y registrar por separado las comprobaciones que requieran permisos.
- **Gestión futura:** mantener los recursos de soporte separados conceptualmente del itinerario educativo. Evaluar `CURSO_DESARROLLO_WEB_GESTION` cuando todos los cursos estén perfeccionados y aprobados.

## 11. Regla permanente de reutilización para futuras IA (`RESOURCES COURSE/`)
- Antes de crear un componente CSS, JavaScript, fuente, icono o plantilla nueva, comprobar si ya existe en `RESOURCES COURSE/` (`css/`, `js/`, `config/`, `templates/`, `assets/`) y reutilizarlo.
- Si hace falta una mejora general, actualizar el componente compartido en `RESOURCES COURSE/` y validar sus consumidores (`GIT y GITHUB`, `HTML`, `CSS`, `JAVASCRIPT`, `NODE` y portal); solo mantener dentro de cada curso los simuladores, datos y contenidos pedagógicos particulares.
- Centralizar estilos generales en `RESOURCES COURSE/css/academy.css`. Usar `data-tech` para la identidad cromática y `data-academy-view` para el ámbito visual. Reservar CSS independiente para el contenido educativo que lo requiera.
- Consultar el [inventario y contrato vigente del portal](Documentacion/Gestion/INFRAESTRUCTURA_UNIVERSAL.md) antes de trasladar recursos o incorporar consumidores.

## 12. Terminal oficial de aprendizaje
- Git Bash es la única terminal de enseñanza para todos los cursos actuales y futuros, por decisión del propietario (2026-12-03). Migrar progresivamente guías, presentaciones, ejercicios, laboratorios, proyectos y evaluaciones a Bash. No duplicar instrucciones para PowerShell. Mantener compatibilidad técnica de validadores y CI en Windows; preservar pruebas históricas y no confundirlas con contenido pedagógico. No modificar otros componentes aprobados.

## 13. Continuidad curricular universal
- Todos los cursos y proyectos deben conectar módulos → ejercicios y evaluaciones → laboratorios → exhibición de proyectos → primer módulo del siguiente curso publicado. Los proyectos conservan su orden interno y acceso a guía, solución y rúbrica. El último proyecto continúa al siguiente curso cuando exista. No crear rutas ficticias ni marcar dominio por visitar páginas. Usar el registro y el motor compartidos; verificar cada frontera y los destinos offline antes de aprobar un curso.


## 14. Orden curricular obligatorio de todos los recursos

Antes de crear, ampliar o publicar cualquier tema, módulo, ejercicio, laboratorio, proyecto o evaluación, identificar nivel (Fundamentos, Intermedio, Avanzado), competencias y prerrequisitos reales. Ubicarlo en la carpeta y etapa correctas; ordenar primero por nivel y después por dependencia pedagógica, nunca por fecha de creación. Mantener rutas e identificadores históricos para no romper enlaces ni progreso; si hace falta, usar studyOrder para ordenar dentro del nivel. Revisar portal, buscador, índices, exhibición, secuencias anterior/siguiente, guías, catálogo, inventario y evaluaciones. No exigir conceptos de módulos posteriores; diferenciar ampliaciones opcionales. Toda incorporación debe superar las comprobaciones de orden curricular y navegación antes de considerarse terminada. Aplica a Git, HTML, CSS, JavaScript, Node.js y futuros cursos, bajo el Estándar Maestro V1.0.

- La numeración visible de cada categoría debe ser consecutiva, sin saltos ni duplicados; las ampliaciones alfanuméricas deben seguir a su número base. Las rutas, claves de progreso e identificadores internos históricos se preservan. Toda evaluación cierra su nivel en el portal y en la secuencia de ejercicios. Auditar índices, registro y navegación antes de ampliar cualquier curso.
