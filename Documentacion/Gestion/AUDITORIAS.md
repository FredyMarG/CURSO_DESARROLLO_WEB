# REGISTRO CENTRALIZADO DE AUDITORÍAS Y HALLAZGOS

## Auditoría 01 y 02 — Línea Base sobre `b82a582` (ChatGPT + Antigravity)
- **Commit auditado:** `b82a582 revisa`
- **Responsables:** ChatGPT (`H-001`..`H-010`) y Antigravity (`H-011`..`H-012`)

| ID | Descripción del hallazgo | Estado | Evidencia / Nota |
|---|---|---|---|
| `H-001` | Publicación directa en `main` y ausencia de rama independiente | **DOCUMENTADO (`D-001`)** | El propietario autorizó explícitamente trabajar en `main` (`"quiero trabajar en main"`). |
| `H-002` | Sistema de colaboración incompleto y ausencia de documentos de gestión | **RESUELTO** | `AGENTS.md` completo y `5` documentos en `Documentacion/Gestion/`. |
| `H-003` | Permanencia de rutas antiguas que requieren justificación | **RESUELTO** | Inventario individual de las `38` rutas antiguas en `DECISIONES.md` (`D-002`). |
| `H-004` | Comentarios incompletos en HTML, CSS y JavaScript | **PENDIENTE (Fases posteriores)** | Estándar línea por línea reforzado en `AGENTS.md` y `ESTANDARES.md`; revisión archivo por archivo en `Fundamentos`, `Intermedio` y `Avanzado`. |
| `H-005` | Progresión pedagógica pendiente de verificación individual | **PENDIENTE (Fases posteriores)** | Se auditará nivel por nivel (`Fundamentos` → `Intermedio` → `Avanzado`). |
| `H-006` | Evaluaciones pendientes de validación pedagógica y funcional | **PENDIENTE (Fases posteriores)** | `git-course.test.cjs` (`16/16`) y `browser-smoke.cjs --git` (`502/502`) pasan en lo técnico; falta revisión pedagógica individual por nivel. |
| `H-007` | Modificaciones en recursos compartidos pendientes de pruebas de regresión | **RESUELTO PARA GIT** | `progress.test.cjs` (`3/3`), `check-links.py` (`0` errores) y `browser-smoke.cjs --git` (`502/502` fuera de sandbox) aprobados. |
| `H-008` | Herramientas Python pendientes de planificación para migración a Node.js | **PENDIENTE (Planificado)** | Documentado en `DECISIONES.md` (`D-003`); prohibido migrar en esta fase. |
| `H-009` | Validación integral pendiente | **RESUELTO EN FASE INMEDIATA** | Validadores estáticos, `git-course.test.cjs` (`16/16`), `git-labs.test.cjs` (`15/15` fuera de sandbox) y `browser-smoke.cjs --git` (`502/502` fuera de sandbox) aprobados. |
| `H-010` | Inconsistencias documentales (`AGENTS.md` citado como propuesta futura) | **RESUELTO** | Corregido en `GIT y GITHUB/README.md` y enlazado en `README.md`. |
| `H-011` | Conteo de proyectos HTML/CSS y JS frente a `README.md` | **VERIFICADO** | Desglose exacto de carpetas físicas, variantes y entradas registrado en `ESTADO.md`. |
| `H-012` | Conteos del catálogo (`90` guías, `60` prácticas, `34` proyectos) vs `catalog.json` | **VERIFICADO** | `catalog.json` contiene `184` entradas exactas comprobadas con `validate-catalog.py`. |

---

## Auditoría 03 — ChatGPT sobre `6613eefd4964702ff473acfef9bfd497ffe55c85`
- **Fecha:** 2026-11-29
- **Auditor:** ChatGPT (`IA auditora`) | **Ejecutor de correcciones:** Antigravity (`IA ejecutora`)
- **Puntos revisados y resueltos:**
  1. `AGENTS.md` y `ESTANDARES.md` actualizados para exigir **comentarios línea por línea** en CSS y JavaScript.
  2. Reforzada la obligación de explicar detalladamente **HTML** (etiquetas, atributos, semántica, estructura, accesibilidad, formularios y dependencias).
  3. Completados los **estándares pedagógicos** originales sin reducir requisitos.
  4. Separados en `ESTADO.md` los resultados de la línea base (`b82a582`) y los posteriores (`6613eef` + cierre de Auditoría 03).
  5. Ejecutado `node --test scripts/git-labs.test.cjs` **fuera de sandbox**: **`15/15` aprobadas** (causa real de los 4 fallos previos confirmada como restricción de subprocesos en sandbox Windows).
  6. Ejecutado `node scripts/browser-smoke.cjs --git` **fuera de sandbox** en Chrome: **`502/502` aprobadas**.
  7. Generado inventario individual de las **`38` rutas antiguas** en `DECISIONES.md`.
  8. Aclarados los conteos físicos vs variantes vs `catalog.json` en `ESTADO.md`.
  9. Actualizado `ESTADO.md` con siguiente acción exacta, responsable, commit de referencia y limitaciones.
  10. Registrada esta **Auditoría 03** en `AUDITORIAS.md`.

---

## Auditoría 04 — Aprobación de Fase Inmediata e Inicio de Fase Fundamentos
- **Commit auditado:** `62dd7b8418bf94318ed13c7f1855521761fe3fde`
- **Fecha:** 2026-11-29
- **Auditor:** ChatGPT (`IA auditora`) | **Ejecutor:** Antigravity (`IA ejecutora`)
- **Dictamen:** **APROBADO el cierre de la Fase inmediata** de gestión y consolidación, con observaciones menores registradas (hallazgos `H-004`, `H-005`, `H-006` y `H-008` siguen abiertos para sus respectivas fases).
- **Nueva fase autorizada:** **Fase Fundamentos (`01`–`04`)** de `GIT y GITHUB`, comenzando módulo por módulo por **Módulo 01: `01. Introducción y configuración`**.

---

## Auditoría 05 — Perfeccionamiento del Módulo 01 (`85d9640`)
- **Commit auditado:** `85d9640b782b12db65f46c812bb597625af39ed5`
- **Fecha:** 2026-11-29
- **Auditor:** ChatGPT (`IA auditora`) | **Ejecutor de correcciones:** Antigravity (`IA ejecutora`)
- **Dictamen:** **NO APROBADO aún.** Se reconocen las mejoras de documentación, organización, comentarios y validaciones, pero quedan 8 hallazgos obligatorios en **Módulo 01** antes de avanzar a **Módulo 02**:

| ID | Hallazgo | Estado |
|---|---|---|
| `H-013` | Progresión pedagógica: Git es el primer curso; eliminar obligación de entender/editar HTML/CSS/JS en laboratorios y priorizar terminal Git (cualquier editor de código solo como ampliación opcional con prerrequisitos explícitos) | **RESUELTO (pendiente de auditoría)** |
| `H-014` | CSS dentro del HTML: trasladar atributos `style="..."` propios de Módulo 01 a `estilos.css` comentado línea por línea y reutilizar estilos compartidos | **RESUELTO (pendiente de auditoría)** |
| `H-015` | JavaScript: nombres descriptivos en `actividad.js`, comentarios línea por línea en expresiones de comandos, validación/saneamiento de entradas para PowerShell/Bash y diferenciación seguridad DOM vs terminal | **RESUELTO (pendiente de auditoría)** |
| `H-016` | HTML: completar explicaciones de etiquetas, atributos, clases, IDs, componentes, dependencias y fragmentos internos manteniendo accesibilidad y funcionamiento | **RESUELTO (pendiente de auditoría)** |
| `H-017` | Exactitud técnica: corregir afirmaciones imprecisas (`git diff` vs `git blame`, identidad vs firma criptográfica, remoto/conexión, gráfica de contribuciones, clones parciales/shallow, HTTPS/SSH/GCM/PAT/EOL) | **RESUELTO (pendiente de auditoría)** |
| `H-018` | Laboratorio real seguro: carpeta temporal única por práctica, comandos PowerShell y Bash, explicación paso a paso, sin tocar `--global` real y advertencia de llaves SSH previas | **RESUELTO (pendiente de auditoría)** |
| `H-019` | Evaluación: ampliar con aplicación, interpretación, diagnóstico y configuración real, pistas progresivas, criterios objetivos y soluciones explicadas aparte (sin confundir quiz con dominio) | **RESUELTO (pendiente de auditoría)** |
| `H-020` | Alcance del módulo: clasificar conceptos (Obligatorio / Introducción conceptual / Ampliación opcional / Módulo posterior) y no adelantar `worktree`, objetos internos, alias o ramas avanzadas sin prerrequisitos | **RESUELTO (pendiente de auditoría)** |

---

## Auditoría 06 — Ajustes Finales del Módulo 01 (`b3928e4`)
- **Commit auditado:** `b3928e4b64ddc7fd938d13230006ef8ae2ee0c4f`
- **Fecha:** 2026-11-29
- **Auditor:** ChatGPT (`IA auditora`) | **Ejecutor de correcciones:** Antigravity (`IA ejecutora`)
- **Dictamen:** Se reconocen las mejoras sustanciales de `H-013`–`H-020`; se solicitan ajustes finales puntuales (`H-021`–`H-027`) para la auditoría de cierre del Módulo 01:

| ID | Hallazgo | Estado |
|---|---|---|
| `H-021` | Directorio temporal único con GUID en PowerShell y verificación explícita de creación antes de `git init` | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** |
| `H-022` | No generar comandos listos si nombre/correo son inválidos; diferenciar ejemplo pedagógico de comandos personalizados válidos; separar SSH opcional | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** |
| `H-023` | Integridad de entradas: no modificar silenciosamente; validar/escapar comillas simples, dobles, tipográficas, Unicode, espacios, saltos de línea y guiones iniciales; pruebas PowerShell y Bash | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** |
| `H-024` | Exactitud técnica: remotos locales sin internet, diferencia red/internet/local, rutas de configuración (`~/.gitconfig` / `~/.config/git/config`), clones parciales, identidad y prioridad | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** |
| `H-025` | Evaluación: criterios verificables por cada una de las 4 partes, evidencia real del laboratorio, soluciones separadas y distinción lectura/práctica/quiz/dominio | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** |
| `H-026` | Registro de calidad: eliminar porcentajes arbitrarios (`100 %`) mientras haya auditoría pendiente; usar estados de `ESTANDARES.md` | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** |
| `H-027` | Coordinación: actualizar `ESTADO.md`, `AUDITORIAS.md` y `TAREAS.md` con commit, responsable, pendientes y siguiente acción exacta | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** |

---

## Auditoría 07 — Aprobación del Módulo 01 e Inicio del Módulo 02 (`cf51950`)
- **Commit auditado:** `cf51950d8b13deb161f6f292ff1035059462f623`
- **Fecha:** 2026-11-29
- **Auditor:** ChatGPT (`IA auditora`) | **Ejecutor:** Antigravity (`IA ejecutora`)
- **Dictamen:** **APROBADO el Módulo 01 (`01. Introducción y configuración`)** con observaciones pendientes para validación integral posterior (sin declarar aprobación absoluta sobre pruebas no ejecutadas independientemente por la IA auditora).
- **Observaciones pendientes del Módulo 01 (para validación integral):**
  1. Verificar el escapado de argumentos mediante ejecuciones reales en PowerShell y Bash.
  2. Completar la revisión de dependencias compartidas.
  3. Revisar la recomendación de sustituir `--global` por `--local`, especialmente para `init.defaultBranch` (que solo aplica al inicializar nuevos repositorios, no dentro de un repo ya inicializado).
  4. Verificar accesibilidad, diseño responsivo y funcionamiento *offline*.
  5. Mantener registradas las advertencias de los validadores (`2` advertencias en plantilla de `check-links.py` y `24` rutas de compatibilidad en `validate-catalog.py`).
- **Nueva fase autorizada:** **Módulo 02 — `02. Primer repositorio y commits`**, aplicando desde el inicio todos los estándares y aprendizajes de las auditorías 01–06.

---

## Auditoría 08 — Revisión Integral y Reestructuración Definitiva de `GIT y GITHUB` (`63ecc43`)
- **Commit de referencia:** `63ecc43323f4dc62bb108486a5c18653d49428ba`
- **Fecha:** 2026-11-29
- **Auditor:** ChatGPT (`IA auditora`) | **Ejecutor de auditoría integral:** Antigravity (`IA ejecutora`)
- **Prioridad absoluta:** suspender temporalmente el perfeccionamiento individual por módulo para resolver de raíz las inconsistencias estructurales, pedagógicas, documentales y funcionales del curso completo **`GIT y GITHUB`**.
- **Reapertura de aprobaciones parciales:** se reabre la aprobación parcial de **Módulo 01** (`cf51950`) y queda en revisión **Módulo 02** (`63ecc43`) en todo lo afectado por hallazgos transversales (rutas duplicadas, `Ejercicios/evaluacion-final.html`, comentarios línea por línea en `GIT y GITHUB/Recursos/`, y progresión de proyectos).
- **Hallazgos transversales principales detectados en la auditoría sin modificaciones:**
  - `H-028` (**Rutas duplicadas**): **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** — eliminadas las `39` rutas históricas + `6` stubs redundantes + `git-route.js`; migración centralizada en `git-recorrido.js`; `validate-catalog.py` en `0` errores y `0` advertencias.
  - `H-029` (**Progresión y proyectos**): **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** — separado `Proyectos/Fundamentos/01-repositorio-personal/` con su `rubrica.json` y guía terminal; movido `02-inspector-de-gitignore-y-conventional-commits/` a `Intermedio/` con guía orientada a Git; renumerados `03`–`06`; corregida `Laboratorios/documentacion/01-guia-construccion.md`.
  - `H-030` (**Estilos inline y laboratorios HTML/JS**): **EN PROGRESO** — eliminados todos los `style=` y `#labEditor` obligatorio en los módulos `01`–`09` mediante `Recursos/CSS/git-slides-extras.css`; quedan `style=` en `9` archivos (`Documentacion/index.html`, `Proyectos/index.html`, `Ejercicios/{03,09,11,12,19}` y `Proyectos/{03,06}`).
  - `H-031` (**Nomenclatura y comentarios**): **EN PROGRESO** — `cherry-pick.js`, `git-recorrido.js`, `git-diagramas.js`, `git-hud.js`, `git-portal.css` y `git-slides-extras.css` comentados línea por línea; quedan pendientes los demás archivos compartidos de `GIT y GITHUB/Recursos/{CSS,JS}` y los módulos `03`–`13`.
  - `H-032` (**Evaluaciones**): **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** — eliminada `Ejercicios/evaluacion-final.html`; `Evaluaciones/avanzado.html` registrada como ruta oficial en `catalog.json`.
- **Estado:** **MIGRACIÓN ESTRUCTURAL EJECUTADA (pendiente de auditoría independiente y de fase de pulido de módulos `03`–`13` + `Recursos/`).**

---

## Auditoría 10 — Control de Alcance y Cumplimiento (`921bbc8`)
- **Commit auditado:** `921bbc854b9f491ddea70990cd38e18a1fa62a8b`
- **Fecha:** 2026-11-29
- **Auditor:** ChatGPT (`IA auditora`) | **Ejecutor:** Antigravity (`IA ejecutora`)

---

## Auditoría 09 (Recuperada) y Auditoría 11 — Cierre de Hallazgos Acumulados (`51d8b6a`)
- **Commit auditado:** `51d8b6a6ebe48a9a01d3b4a3f77d7b2d0b405e2c`
- **Fecha:** 2026-11-29
- **Auditor:** ChatGPT (`IA auditora`) | **Ejecutor:** Antigravity (`IA ejecutora`)
- **Registro íntegro de `H-033` a `H-040` (Auditoría 09) y hallazgos de Auditoría 10–11:**

| ID | Hallazgo | Estado | Evidencia / Corrección |
|---|---|---|---|
| `H-033` | README desactualizado: eliminar `git-route.js`, carpetas de transición, actualizar proyectos (`6`) y conteos (`185`), explicar migración real de progreso y revisar README general | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | Actualizados `GIT y GITHUB/README.md` y `README.md` |
| `H-034` | Gestión contradictoria: eliminar `2D` duplicado en `ESTADO.md`, ordenar cronológicamente, conservar históricos, actualizar conteos vigentes y alinear documentos | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | Limpiado `ESTADO.md` y alineados `AUDITORIAS.md`, `TAREAS.md`, `AGENTS.md` |
| `H-035` | Migración del progreso: verificar módulos, ejercicios, proyectos y evaluaciones, probar datos históricos `localStorage` y documentar URLs eliminadas | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `git-recorrido.js` (`LEGACY_TO_CANONICAL`) + prueba en `scripts/git-course.test.cjs` |
| `H-036` | Matriz pedagógica: contrastar `13` filas contra archivos reales (comandos, conceptos, ejercicios, proyectos, evaluaciones, solucionarios y criterios) | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | Contrastado y ampliado en `MATRIZ_PEDAGOGICA_GIT.md` |
| `H-037` | Proyectos `01`–`06`: revisar guías, interfaces, rúbricas, prerrequisitos; ningún proyecto obligatorio debe exigir programación frontend | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | Reescritas guías `01`–`06` para priorizar terminal/simulador Git y dejar desarrollo frontend como ampliación opcional |
| `H-038` | Regresión en cursos compartidos: ejecutar pruebas de recursos compartidos sin modificar HTML/CSS, JS ni Node.js | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `node scripts/browser-smoke.cjs` (`16/16`), `git status --short NODE "HTML y CSS" JAVASCRIPT` vacío |
| `H-039` | Comentarios y organización integral en `GIT y GITHUB/` + inventario definitivo único | **EN PROGRESO** | `INVENTARIO_GIT.md` (`123` archivos), `0` `style=` en todo `GIT y GITHUB/`, `git-ui-utils.css` + `evaluaciones.js` comentados línea por línea; quedan comentarios línea por línea en `Recursos/JS/` restantes y pulido de guías `03`–`13` |
| `H-040` | Prerrequisitos y versiones mínimas de Git (`git check-ignore`, `git branch -vv`, `git init --bare`, `git -C`, `switch`/`restore` >= 2.23, `init -b` >= 2.28, PowerShell vs Bash) | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | Documentado en `MATRIZ_PEDAGOGICA_GIT.md` |

| ID | Hallazgo | Estado | Evidencia / Archivos |
|---|---|---|---|
| `H-041` | Trasladar `GIT y GITHUB/estilos.css` a `Recursos/CSS/git-portal.css` y mantener limpia la raíz del curso | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `GIT y GITHUB/Recursos/CSS/git-portal.css`, `GIT y GITHUB/index.html`, prueba en `scripts/git-course.test.cjs` |
| `H-042` | Completar comentarios individuales de todas las declaraciones del nuevo CSS y revisar HTML del índice | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `GIT y GITHUB/Recursos/CSS/git-portal.css` (cada declaración comentada), `GIT y GITHUB/index.html` |
| `H-043` | Crear matriz pedagógica oficial de los 13 módulos coherente con la matriz visual del portal | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `Documentacion/Gestion/MATRIZ_PEDAGOGICA_GIT.md` |
| `H-044` | Validar diseño en `320`, `375`, `768`, `1024` y `1440` px, teclado, foco, contraste, movimiento reducido, offline y progreso | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `@media (prefers-reduced-motion: reduce)` y `:focus-visible` en `git-portal.css`, `browser-smoke.cjs --git` (`503/503`) + verificación real |

---

## Auditoría 12 — Perfeccionamiento Educativo y Técnico (`c613fc8`)
- **Commit auditado:** `c613fc8ede2fd27bf974644ef940076e05ceea2d`
- **Fecha:** 2026-11-29
- **Auditor:** ChatGPT (`IA auditora`) | **Ejecutor:** Antigravity (`IA ejecutora`)
- **Dictamen:** Fase estructural suficientemente consolidada; se abre la fase de perfeccionamiento educativo y técnico completo (`H-045`–`H-048` + módulos `03`–`13` + `H-031`/`H-039`).

| ID | Hallazgo | Estado | Evidencia / Plan |
|---|---|---|---|
| `H-045` | Profundidad de los `6` proyectos: incluir los `21` apartados completos (objetivos, prerrequisitos, duración, escenario, herramientas, entorno seguro, estructura, etapas, comandos, argumentos, PowerShell/Bash, resultados, diagramas, verificación, errores, pistas, solucionario, rúbrica, evidencias, retos, referencias) | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | Ampliación completa de `01`–`06` `01-guia-construccion.md` (autónomos y *offline*) |
| `H-046` | Pruebas reales de migración: ejecutar lógica real de migración sobre `localStorage` simulado (módulos, ejercicios, proyectos, evaluaciones, reanudación, colisiones, datos inválidos, idempotencia y otros cursos) | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `migrarProgresoGit` en `git-recorrido.js` + suite en `git-course.test.cjs` (`23/23` OK) |
| `H-047` | Comentarios línea por línea en todo CSS/JS y explicación detallada HTML en módulos, ejercicios, proyectos, documentación, laboratorios, evaluaciones y recursos + actualización real de `INVENTARIO_GIT.md` | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `INVENTARIO_GIT.md` (`123` archivos); CSS/JS de `Recursos`, `Documentacion`, `Proyectos`, `Ejercicios` y `Laboratorios` comentados; módulos `03`–`13` y guías `.md` alineados con `docs-data.js` regenerado |
| `H-048` | Exactitud técnica PowerShell 5.1: no presentar `;` como equivalente a `&&`; explicar `$LASTEXITCODE` y detención ante error en `MATRIZ_PEDAGOGICA_GIT.md` y ejemplos del curso | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | Corrección en `MATRIZ_PEDAGOGICA_GIT.md` y verificación en ejemplos del curso |

---

## Auditoría 13 — Control de Calidad Final (`9272d39`)
- **Commit auditado:** `9272d39d30d7f03705fdf97b21cc38a6e5bf874c`
- **Fecha:** 2026-11-29
- **Auditor:** ChatGPT (`IA auditora`) | **Ejecutor:** Antigravity (`IA ejecutora`)
- **Dictamen:** Se reconocen los avances en los 13 módulos, 6 proyectos, documentación, ejercicios y recursos compartidos; se abren los hallazgos finales `H-049` a `H-053` y la validación individual por módulo (`01`–`13`) y proyecto (`01`–`06`) antes de la aprobación definitiva.

| ID | Hallazgo | Estado | Evidencia / Plan |
|---|---|---|---|
| `H-049` | Comentarios incompletos: líneas sin explicación individual en `git-lesson.js`, `git-recorrido.js` y revisión integral JS/CSS/HTML usando `INVENTARIO_GIT.md` + identificación explícita de archivos generados y sus fuentes | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `git-lesson.js`, `git-recorrido.js`, `git-workflow.js`, `git-simulator.js`, `Documentacion/actividad.js`, `Proyectos/02`–`03`, `Evaluaciones/avanzado.html`, `Proyectos/04`–`05`, `docs-data.js` identificado como bundle generado desde `apuntes/*.md` |
| `H-050` | Laboratorios reproducibles: inicializar `--initial-branch=main` en repositorios `bare` del módulo 03, verificar segundo clon independiente de config global, ejecutar literalmente los laboratorios de los `13` módulos y `6` proyectos en PowerShell 5.1 y Git Bash comprobando códigos de salida | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `REMOTOS Y GITHUB.md`, `PULL REQUESTS.md`, `RESOLUCION DE CONFLICTOS.md` (`git commit --no-edit`) y ejecución literal `19/19` (`13` módulos + `6` proyectos) con `PS=OK \| BASH=OK` y config global aislada `defaultBranch=master` |
| `H-051` | Migración idempotente: definir política de conservación de claves históricas en `migrarProgresoGit`, garantizar cero escrituras y almacenamiento idéntico en la 2.ª ejecución, y validar con aserciones objetivas | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `migrarProgresoGit` elimina claves históricas migradas de `curso_web_progress` y solo escribe si hay cambios; `git-course.test.cjs` verifica `migrated === 0`, `writeCalls === 0` e igualdad exacta de almacenamiento en 2.ª ejecución |
| `H-052` | Exactitud técnica: corregir afirmaciones sobre inmutabilidad de etiquetas Git, `origin` como nombre de remoto, `main` como rama (no repositorio), `fetch`/`merge`/`pull` y alcance real de operaciones seguras | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | Corregido en `Proyectos/03/01-guia-construccion.md`, `FLUJOS Y VERSIONADO.md` y `REMOTOS Y GITHUB.md` |
| `H-053` | GitHub real: diferenciar explícitamente Git local, remotos locales *offline*, simuladores del navegador y GitHub real con internet, incorporando prácticas guiadas de GitHub real sin exigir programación web | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | Tabla de 4 entornos y secciones de práctica real con GitHub en `REMOTOS Y GITHUB.md`, `PULL REQUESTS.md`, `FLUJOS Y VERSIONADO.md`, `SEGURIDAD Y BUENAS PRACTICAS.md` y `GITHUB ACTIONS Y CI.md` |

---

## Auditoría 15 — Preparación del Cierre Definitivo (`bbe6d28`)
- **Commit auditado:** `bbe6d28beef3dbaedfb4801613453b5a94baa792` (y unificación posterior `726f242` de módulos `10`–`13` y enlaces de `Documentacion/actividad.js`)
- **Fecha:** 2026-11-29
- **Auditor:** ChatGPT (`IA auditora`) | **Ejecutor:** Antigravity (`IA ejecutora`)
- **Dictamen:** Se reconocen las correcciones `H-049`–`H-053`; se solicita cerrar coherencia documental, evidencias reproducibles individuales, verificación final 1-a-1 de `INVENTARIO_GIT.md` y análisis de preparación para migrar los scripts Python (sin modificarlos aún).

| ID | Hallazgo | Estado | Evidencia / Plan |
|---|---|---|---|
| `H-054` | Coherencia documental: corregir conteos vigentes de `ESTADO.md` (`185`: `90` doc, `60` ej., `35` proy.), responsable actual, estado y siguiente acción conservando resultados históricos | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | Actualización de cabecera, sección `3` (`185`) y sección `4` (`522/522`) de `ESTADO.md` conservando `1`–`2G` |
| `H-055` | Evidencias reproducibles: registrar evidencias individuales de los `19` laboratorios (`13` módulos + `6` proyectos) con comandos, terminal, versión de Git, configuración, códigos de salida, resultados y limitaciones | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `Documentacion/Gestion/EVIDENCIAS_LABS_GIT.md` (`19/19` con `git --version`, PS 5.1, Git Bash y config global aislada) |
| `H-056` | Verificación final del inventario: contrastar todos los archivos de `GIT y GITHUB` contra `INVENTARIO_GIT.md` con evidencia objetiva (CSS/JS/HTML, sin duplicados/sueltos, accesibilidad, offline) | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | Contraste 1-a-1: `123/123` físicos/inventario, `0` faltantes, `0` sobrantes, `0` CSS/HTML sin cobertura |
| `PREP-PY` | Preparación de la migración de Python: analizar los `4` scripts en `scripts/` sin modificarlos (responsabilidad, dependencias, referencias, alternativa Node.js, pruebas, plan y riesgos) | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `Documentacion/Gestion/PLAN_MIGRACION_PYTHON.md` (sin modificar los `.py`) |

---

## Auditoría 16 — Migración Controlada de Python a Node.js (`23282c3`)
- **Commit auditado:** `23282c365c16934b2bf163f5e67fdce88854f7f8`
- **Fecha:** 2026-11-29
- **Auditor:** ChatGPT (`IA auditora`) | **Ejecutor:** Antigravity (`IA ejecutora`)
- **Dictamen:** Se autoriza la implementación paralela de los validadores en Node.js (`check-links.cjs`, `validate-catalog.cjs`, `check-frontend-syntax.cjs`, `validators.test.cjs`) sin eliminar ni retirar todavía los scripts Python ni modificar otros cursos.

| ID | Hallazgo / Objetivo | Estado | Evidencia / Plan |
|---|---|---|---|
| `MIG-PY-PAR` | Implementación paralela y paridad Python vs Node.js: crear `check-links.cjs`, `validate-catalog.cjs`, `check-frontend-syntax.cjs` y `validators.test.cjs` con módulos nativos, comentarios línea por línea y pruebas ampliadas | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `scripts/*.cjs` implementados con paridad exacta (`767` archivos, `2882` refs — conciliado tras los enlaces añadidos en `EVIDENCIAS_LABS_GIT.md` §3B, `185` catálogo, `265` JS, `11` JSON, `0` errores) + `12/12` en `validators.test.cjs` + tabla en `PLAN_MIGRACION_PYTHON.md` |
| `H-057` | Evidencias completas de proyectos: ejecutar todas las etapas obligatorias de los `6` proyectos (`01`–`06`) diferenciando preparación e integración completa | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `EVIDENCIAS_LABS_GIT.md` §3B (`6/6` proyectos con todas las etapas `exit 0` en PS 5.1 y Git Bash) |
| `H-058` | Inventario con evidencias reales: reemplazar descripciones genéricas en `INVENTARIO_GIT.md` por responsabilidad, dependencias, estado de comentarios, validación, observaciones y justificación | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `INVENTARIO_GIT.md` (`123/123` filas con evidencia real extraída por archivo) |
| `H-059` | Conservación histórica: no alterar resultados históricos en `ESTADO.md` y registrar cada nueva ejecución en sección independiente (`2I`) | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `ESTADO.md` actualizado con sección `2I` conservando `1`–`2H` intactos |

---

## Auditoría 17 — Validación Final de los Validadores Node.js (`e11c4ec`)
- **Commit auditado:** `e11c4ec3ed70db6f54f7a31b77193eb781867d9b`
- **Fecha:** 2026-11-29
- **Auditor:** ChatGPT (`IA auditora`) | **Ejecutor:** Antigravity (`IA ejecutora`)
- **Dictamen:** Se reconocen los 4 validadores Node.js y la paridad previa; se requiere endurecer `inventory()`, `decodeHtmlEntities()`, comentarios educativos línea por línea, evidencias de rúbrica en PowerShell 5.1, conciliación de conteos y preparación de la retirada de Python sin eliminar `.py` ni CI todavía.

| ID | Hallazgo / Objetivo | Estado | Evidencia / Plan |
|---|---|---|---|
| `H-060` | Recorrido seguro de directorios en `inventory()` (`check-links.cjs`): enlaces simbólicos, ciclos, junctions de Windows, directorios visitados, rutas externas y errores de acceso | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `inventory()` con `realRoot`, `visitedDirs`, `lstatSync`/`statSync`/`realpathSync`, `isInsideRoot()` y `try/catch`; `2` pruebas nuevas en `validators.test.cjs` |
| `H-061` | Robustez del analizador HTML (`decodeHtmlEntities()` y `check()`): entidades numéricas inválidas, Unicode fuera de rango, sustitutos UTF-16, entidades nombradas y tolerancia ante HTML mal formado | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `decodeHtmlEntities()` devuelve `U+FFFD` sin `RangeError` (paridad con Python `html.unescape`), soporta `NAMED_HTML_ENTITIES` y `check()` aísla fallos por archivo; prueba límite en `validators.test.cjs` |
| `H-062` | Documentación educativa línea por línea en los 4 `.cjs` documentando conceptos avanzados de Node.js como infraestructura y no como requisito de Git/GitHub | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | Cabeceras y comentarios línea por línea completados en `check-links.cjs`, `validate-catalog.cjs`, `check-frontend-syntax.cjs` y `validators.test.cjs` |
| `H-063` | Evidencias finales de PowerShell 5.1 de los `6` proyectos verificadas contra cada criterio de `rubrica.json` con resultados reales de operaciones Git | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `EVIDENCIAS_LABS_GIT.md` §3C con salidas reales de `git status`, `git check-ignore`, `git log`, `git tag`, `git show --stat`, `git reflog` y `git ls-remote` en PowerShell 5.1 |
| `PREP-RET-PY` | Preparación de la retirada de Python (CI, `README.md`, `AGENTS.md`, pruebas y módulo 12) y conciliación de conteos (`2896`), conservando `.py` hasta autorización | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | Inventario de cambios preparado en `PLAN_MIGRACION_PYTHON.md` §8; `AUDITORIAS.md` y `ESTADO.md` (`2J`, `2896` refs) conciliados; `scripts/*.py` y CI intactos |

---

## Auditoría 18 — Cierre Controlado de la Migración (`7bcafe1`)
- **Commit auditado:** `7bcafe17492fbace629df60581f34ed7e13e566a`
- **Fecha:** 2026-11-29
- **Auditor:** ChatGPT (`IA auditora`) | **Ejecutor:** Antigravity (`IA ejecutora`)
- **Dictamen:** Se reconocen los avances y evidencias de los seis proyectos. Antes de retirar Python definitivamente, se endurece `inventory()`, se amplía la validación de entidades HTML, se configura CI dual temporal en GitHub Actions y se consolidan los estándares del curso modelo en `ESTANDARES.md` sin crear todavía la etiqueta `git-github-v1.0.0`.

| ID | Hallazgo / Objetivo | Estado | Evidencia / Plan |
|---|---|---|---|
| `H-064` | Seguridad y fiabilidad del inventario: impedir lectura de archivos externos por symlink, evitar que alias de directorio oculten rutas reales, diferenciar raíz vacía de inexistente/inaccesible y no devolver éxito con errores de acceso | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `inventory()` prioriza entradas reales sobre enlaces, bloquea symlinks de archivo externos, expone `rootAccessible` y `accessErrors` propagados a `errors`; pruebas negativas en `validators.test.cjs` |
| `H-065` | Entidades HTML: `&#X...;` con `X` mayúscula, numéricas y heredadas sin `;`, contraste con `HTMLParser`/`html.unescape` de Python y documentación de diferencias aceptadas | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `decodeHtmlEntities()` soporta `&#X...`, numéricas/heredadas sin `;` y protección `?a=1&amp=2`; diferencias documentadas en `PLAN_MIGRACION_PYTHON.md` §9 |
| `H-066` | Compatibilidad multiplataforma y CI dual temporal en `.github/workflows/checks.yml` ejecutando Python y Node.js antes de retirar `.py` | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | Ejecución real `#25` (`e70801b`, run `46349674633`): job `frontend` en `ubuntu-latest` **falló** en `node --test scripts/validators.test.cjs` (los `3` validadores Python, los `3` Node.js y `unittest` pasaron; `progress.test.cjs` se omitió). Causa identificada: el hook `t.after` que restauraba permisos del directorio `0o000` se ejecutaba después del `rmSync` del fixture (orden de registro). Corregido con `try/finally`; añadida matriz `ubuntu-latest` + `windows-latest`. Ejecución real `#26` (`bbee0c3`, run `46349997882`): **`success`** en `checks`, `frontend (ubuntu-latest)` y `frontend (windows-latest)`, con los `8` pasos de validadores (`4` Python + `4` Node.js) y `progress.test.cjs` en `success` en ambos sistemas. **Limitación:** los logs completos exigen permisos de administrador en la API, por lo que la CI solo aporta la conclusión por paso, no los conteos detallados; los conteos comparados proceden de la ejecución local |
| `ESTANDARES-MOD` | Consolidación de estándares reutilizables del curso modelo en `ESTANDARES.md` sin modificar contenido de otros cursos ni crear la etiqueta `git-github-v1.0.0` | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `ESTANDARES.md` §5 consolidado para `HTML y CSS`, `JavaScript`, `Node.js` y futuros cursos; `.py` conservados hasta autorización |

## Auditoría 19 — Retirada definitiva de Python

- **Rol:** ChatGPT como IA ejecutora. El propietario aprobó técnicamente H-066 y autorizó la retirada sobre el commit bbee0c3269ccf5f4914243142bdcd99c90b2b817. La API de GitHub confirmó `success` para `checks`, `frontend (ubuntu-latest)` y `frontend (windows-latest)` en la [CI dual previa](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/46349997882).
- **H-008 / H-066:** retirados los cuatro validadores y pruebas de Python inventariados en el [plan histórico](PLAN_MIGRACION_PYTHON.md). CI emplea Node.js 22 en Linux y Windows. Actualizadas las guías, el módulo 12, el apunte y su copia interactiva, el centro de laboratorios y los ejercicios. La prueba del pipeline ejecuta el validador con el mismo binario de Node.js que ejecuta la suite.
- **Correcciones detectadas al validar:** cuatro vínculos del plan histórico apuntaban a archivos retirados. Se enlazaron al commit auditado y se repitió el verificador. Chrome falló al iniciar su proceso GPU dentro del sandbox y completó la misma prueba fuera de él.

| Comprobación posterior | Resultado local en Windows |
|---|---|
| Enlaces | 0 errores y 2 advertencias de rutas de ejemplo en la plantilla compartida. |
| Catálogo | 90 guías, 60 ejercicios y 35 proyectos, con 0 errores y 0 advertencias. |
| Sintaxis frontend | 265 JavaScript y 11 JSON, con 0 errores. |
| Suites Node.js | 15/15 validadores, 3/3 progreso, 23/23 curso Git, 15/15 laboratorios y 3/3 Gestor de Tareas. |
| Navegador con la opción Git | 522 comprobaciones superadas, 0 fallidas, 0 errores de navegador y 0 recursos locales faltantes. Incluye regresión del portal, filtros, navegación HTML/CSS, visor y progreso. |
| Regresión de los demás cursos | Validaciones compartidas de enlaces, catálogo y sintaxis, flujo del portal y suite del Gestor de Tareas. La cobertura funcional se limita a los recorridos existentes. |
| Copia limpia con Python fuera del PATH | Copia temporal de los archivos versionados, sin instalar dependencias, con Node.js 25.6.0 y Git 2.52.0. `where.exe` confirmó que `python.exe`, `python3.exe` y `py.exe` no estaban en el PATH limitado. Pasaron los tres validadores y 59/59 pruebas. La comprobación aísla el PATH de los procesos en Windows. |
| GitHub Actions posterior | [Ejecución 27](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/46351176930) sobre `2d56be6`. Los siete pasos de validación frontend con Node.js 22 pasaron en `ubuntu-latest` y `windows-latest`. También pasó el trabajo del Gestor de Tareas. |

### Evidencia individual de módulos

El recorrido de navegador verificó para cada fila la lectura y el código del apunte, siete láminas de teoría, una respuesta evaluada y su reinicio, los vínculos con la práctica y la ausencia de desbordamiento a 320, 375, 768, 1024 y 1440 px.

| Módulo | Evidencia |
|---|---|
| [01 Introducción y configuración](../../GIT%20y%20GITHUB/Fundamentos/01-introduccion-y-configuracion/index.html) | Recorrido y apunte aprobados. |
| [02 Primer repositorio y commits](../../GIT%20y%20GITHUB/Fundamentos/02-primer-repositorio-y-commits/index.html) | Recorrido y apunte aprobados. |
| [03 Repositorios remotos y GitHub](../../GIT%20y%20GITHUB/Fundamentos/03-repositorios-remotos-y-github/index.html) | Recorrido y apunte aprobados. |
| [04 Ramas y merge](../../GIT%20y%20GITHUB/Fundamentos/04-ramas-y-merge/index.html) | Recorrido y apunte aprobados. |
| [05 Resolución de conflictos](../../GIT%20y%20GITHUB/Intermedio/05-resolucion-de-conflictos/index.html) | Recorrido y apunte aprobados. |
| [06 Deshacer cambios y stash](../../GIT%20y%20GITHUB/Intermedio/06-deshacer-cambios-y-stash/index.html) | Recorrido y apunte aprobados. |
| [07 Rebase e historial limpio](../../GIT%20y%20GITHUB/Intermedio/07-rebase-e-historial-limpio/index.html) | Recorrido y apunte aprobados. |
| [08 Pull requests y colaboración](../../GIT%20y%20GITHUB/Intermedio/08-pull-requests-y-colaboracion/index.html) | Recorrido y apunte aprobados. |
| [09 Flujos de trabajo y versionado](../../GIT%20y%20GITHUB/Intermedio/09-flujos-de-trabajo-y-versionado/index.html) | Recorrido y apunte aprobados. |
| [10 Git avanzado](../../GIT%20y%20GITHUB/Avanzado/10-git-avanzado/index.html) | Recorrido y apunte aprobados. |
| [11 Seguridad y buenas prácticas](../../GIT%20y%20GITHUB/Avanzado/11-seguridad-y-buenas-practicas/index.html) | Recorrido y apunte aprobados. |
| [12 GitHub Actions y CI](../../GIT%20y%20GITHUB/Avanzado/12-github-actions-y-ci/index.html) | Recorrido y apunte aprobados. El ejercicio 17 de diagnóstico también pasó los controles y el solucionario, y el laboratorio real reprodujo las salidas 1 y 0 del validador Node.js. |
| [13 Funcionamiento interno](../../GIT%20y%20GITHUB/Avanzado/13-funcionamiento-interno/index.html) | Recorrido y apunte aprobados. |

### Evidencia individual de proyectos

Cada ficha pasó la navegación en navegador. Los casos de la última columna se observaron en ese recorrido o, para el 01, en la suite de Git real.

| Proyecto | Evidencia |
|---|---|
| [01 Repositorio personal](../../GIT%20y%20GITHUB/Proyectos/Fundamentos/01-repositorio-personal/index.html) | Laboratorio real de portafolio: integra dos commits y mantiene el borrador fuera del remoto. |
| [02 Inspector de .gitignore y Conventional Commits](../../GIT%20y%20GITHUB/Proyectos/Intermedio/02-inspector-de-gitignore-y-conventional-commits/index.html) | Reglas de exclusión, rastreo previo, incremento MAJOR y notas. |
| [03 Simulador de Git Flow](../../GIT%20y%20GITHUB/Proyectos/Intermedio/03-simulador-de-git-flow/index.html) | Bloquea publicación sin integración y verifica release, hotfix y trunk. |
| [04 GitHub Team Collaboration Studio](../../GIT%20y%20GITHUB/Proyectos/Intermedio/04-github-team-collaboration-studio/index.html) | Bloquea merge sin aprobación, integra tras revisión y CI, y conserva el PR al recargar. |
| [05 Git Rescue Center](../../GIT%20y%20GITHUB/Proyectos/Avanzado/05-git-rescue-center/index.html) | Exige confirmación, rechaza push divergente, conserva el trabajo remoto y recupera un rebase. |
| [06 Flujo GitHub Completo](../../GIT%20y%20GITHUB/Proyectos/Avanzado/06-flujo-github-completo/index.html) | Bloquea merge sin aprobación, publica la versión verificada e inicia hotfix conservando la versión. |

**Estado educativo:** pendiente de la aprobación definitiva. La evidencia anterior acredita el comportamiento observado en las pruebas y servirá para revisar la progresión, las explicaciones, los proyectos, los ejercicios, los solucionarios, las evaluaciones y el alcance offline según ESTANDARES.md.

## Auditoría 22 — Diagnóstico educativo definitivo

**Base:** `063ea1d90214e3f67caff466f957801f4150e271`, rama `main`. **IA ejecutora:** Codex. **IA auditora:** ChatGPT. **Estado:** diagnóstico entregado para auditoría independiente y aprobación del plan. El propietario aportó la aprobación de la migración de Python tras tres CI exitosas. En esta línea base, `git ls-files '*.py'` no devuelve rutas.

Se recuperaron las reglas de AGENTS y README y el historial de los diez archivos de esta carpeta. Las decisiones D-001 a D-005 fijan el flujo de trabajo, la compatibilidad y los validadores vigentes. El [inventario](INVENTARIO_GIT.md) registra el contraste individual de los 123 archivos y conserva los resultados históricos. La [matriz pedagógica](MATRIZ_PEDAGOGICA_GIT.md) orientó el orden, y la [validación por módulo](VALIDACION_MODULOS_GIT.md) y las [evidencias de terminal](EVIDENCIAS_LABS_GIT.md) se usaron para comparar los literales, resultados y rúbricas. En particular, el resultado histórico de P01 usó un bare inicializado explícitamente en `main`. El bloque PowerShell publicado omite esa opción.

### Evidencia de la línea base

| Comprobación | Resultado y alcance |
|---|---|
| Inventario físico | 47 HTML, 19 CSS, 29 JS incluido el paquete generado, 21 Markdown y 7 JSON. Coincidencia 1 a 1 con las 123 filas. Los 48 CSS/JS tienen al menos una entrada HTML directa. Ningún archivo completo resultó idéntico a otro comparando el contenido con finales de línea normalizados. La coincidencia a nivel de fragmentos se documenta en H-080. |
| Fuentes y presentación | Contraste de las 13 presentaciones y guías en orden curricular, 19 fichas con sus implementaciones y seis proyectos con sus guías y rúbricas. Los 13 apuntes coinciden íntegramente con sus entradas en el visor al normalizar finales de línea. La copia generada cumple una función para la lectura sin red. |
| Validadores locales | Enlaces, 2.916 referencias comprobadas, 0 errores y 2 advertencias de ejemplo de la plantilla compartida. Catálogo, 90 guías, 60 ejercicios y 35 proyectos, 0 errores y 0 advertencias. Sintaxis, 265 JavaScript y 11 JSON, 0 errores. |
| Pruebas Node.js y Git real | 15/15 validadores, 3/3 progreso, 23/23 curso, 15/15 laboratorios. Node.js 25.6.0, Git 2.52.0.windows.1. Los 15 laboratorios se ejecutaron fuera del sandbox en repositorios temporales. Las reproducciones adicionales de H-067 a H-070 usan repositorios temporales y configuración aislada cuando corresponde. |
| Chrome por HTTP local con red externa bloqueada | 522 comprobaciones aprobadas, 0 fallidas, 0 errores de navegador y 0 recursos locales faltantes. Incluye cinco anchos de 320 a 1440 px, persistencia y rutas de módulos, ejercicios, proyectos y evaluaciones. |
| Chrome por `file://` con red externa bloqueada | Apertura individual de 47/47 HTML con título y carga completada, sin excepciones JavaScript capturadas. Se observó el render de las fichas generadas y se probó la selección de apunte con Enter. Los títulos desactualizados y la pérdida de foco quedaron registrados. |
| Límites de la evidencia | El recorrido de navegador prueba las interacciones seleccionadas. La apertura de archivos por `file://` acredita carga inicial. Quedan pendientes los recorridos completos con lector de pantalla, la repetición literal de todos los proyectos y laboratorios en ambas terminales, y las prácticas que requieren una cuenta propia de GitHub. Para la cobertura de comentarios, código muerto y rendimiento se registran ejemplos y métricas observables. Una certificación de toda ruta de ejecución y de la intención de cada línea requiere una revisión adicional durante las correcciones. |

Tras registrar el diagnóstico, se repitieron los tres validadores. Enlaces comprobó 2.925 referencias con 0 errores y las dos advertencias de plantilla. Catálogo y sintaxis conservaron los resultados de la línea base. El diff afecta únicamente a cuatro documentos de gestión.

### Hallazgos, corrección propuesta y verificación

Todos los hallazgos quedan **abiertos y pendientes de aprobación**. P1 corresponde a resultados erróneos, flujos bloqueados o condiciones de aprobación inválidas. P2 corresponde a barreras de uso, trazabilidad y calidad del material. P3 corresponde a mantenimiento con menor impacto inmediato.

| ID | Tipo, gravedad y prioridad | Evidencia verificable | Corrección propuesta y criterio de cierre |
|---|---|---|---|
| H-067 | Técnico/pedagógico · Alta · P1 | M03 `Fundamentos/03-repositorios-remotos-y-github/index.html` L131–150 y L235–240 presenta pull como fetch + merge y lo exige como primer paso tras rechazo. En un bare temporal y dos copias divergentes sin política de pull, `git pull origin main` salió 128 con «Need to specify how to reconcile divergent branches». `git pull --no-rebase origin main` salió 0. La guía de remotos y E05 sí distinguen referencias y estrategias. | Enseñar primero fetch, inspección e integración explícita según política. Alinear tabla, demostración, quiz, Markdown y ejercicios. Reproducir fast-forward y divergencia con configuración aislada y contrastar ambas puntas. [git-pull](https://git-scm.com/docs/git-pull) |
| H-068 | Técnico · Alta · P1 | P01, guía L25 y L109–125. Con `init.defaultBranch=master` en configuración temporal, `git init --bare remoto.git` + push de `main` permitió clonar con salida 0, pero advirtió que HEAD remoto apuntaba a una referencia inexistente. `git log --oneline` en el clon salió 128. El log explícito de `origin/main` mostró ambos commits. Bash y la evidencia histórica fijan la rama inicial. | Fijar `--initial-branch=main` también en el bloque PowerShell. Ejecutar literalmente las dos variantes con defaultBranch divergente. Verificar rama activa, dos commits y ausencia de `notas.tmp`. [git-init](https://git-scm.com/docs/git-init) |
| H-069 | Documentación/técnico · Media · P2 | P02, guía L57–92. El bloque real solo escribe `.env` y `*.log`; el resultado atribuye el rastreo de `.env.example` a `!.env.example`, ausente del bloque. Con el literal, `git check-ignore -v --no-index .env.example` salió 1 sin coincidencia y `git ls-files -- .env.example` la mostró por haberse añadido. El caso de rastreo previo y los tres incrementos tampoco tienen secuencia terminal completa. | Mostrar por separado ausencia de coincidencia, negación y ruta ya rastreada. Usar rutas coherentes en los puntos de verificación. Repetir escenario normal y diagnóstico en ambas terminales con salidas esperadas y tres mensajes SemVer evaluables. |
| H-070 | Técnico/evaluativo · Alta · P1 | E19 `actividad.js` L37–40 valida con regex `/i`. El evaluador devuelve `true` para `git CAT-FILE -p HEAD`; Git real devuelve 1. Con `git cat-file -p HEAD` ambos aceptan. Varias expresiones comparan también rutas y argumentos sin distinguir caja. | Hacer que las variantes documentadas respeten comandos y argumentos de Git. Probar respuestas válidas, mayúsculas inválidas y argumentos sobrantes sin ejecutar entradas del alumno. |
| H-071 | Pedagógico/organizativo · Alta · P1 | M01 recomienda E03 en L62 y lo repite como relacionado. E03 exige M04 y una misión de ramas. M04 recomienda E07 en L54, mientras E07 declara M04–05. E12 L22 declara una ampliación de Avanzado dentro de Intermedio. La matriz histórica atribuye M11 al P02 intermedio y su guía declara M02 y M09. | Conciliar presentaciones, fichas, matriz y catálogo. Marcar las ampliaciones posteriores, ofrecer una práctica inmediata por módulo y enseñar la mínima base de un argumento en el nivel en que se evalúa. Verificar cada ruta desde Fundamentos sin saltos implícitos. |
| H-072 | Técnico/pedagógico · Alta · P1 | E12 L28–38 muestra `git rebase -i HEAD~4` junto a un grafo donde `main` avanzó y promete reproducir sobre `main`. El argumento `HEAD~4` identifica la base anterior. L45 exige marcar `npm test` y no identifica proyecto o script de prueba. El M07 sí separa rebase de base y edición de una serie. | Alinear comando, grafo, resultado y retroalimentación. Explicar cuándo se edita una serie y cuándo se traslada. Presentar los checks como evidencia simulada con un contexto de prueba explícito. Contrastar el padre resultante con Git real. [git-rebase](https://git-scm.com/docs/git-rebase) |
| H-073 | Pedagógico/evaluativo · Alta · P1 | Las guías P02–P06 anuncian que el estudiante puede practicar Git sin HTML/CSS/JS, pero los JSON puntúan arquitectura del modelo, interfaz y desarrollo de pruebas. P03 invita a «Construye el simulador por etapas». P01 tiene cuatro criterios propios, los demás usan un esquema de ocho criterios y 100 puntos. Las rúbricas HTML/Markdown y JSON no exponen siempre el mismo umbral o evidencia. | Definir aprobación por resultados observables de Git, errores resueltos y justificación. Separar la implementación web como ampliación y aclarar evidencia, mínimo y fallos críticos. Contrastar cada JSON con su guía y hacer accesible la rúbrica desde la ficha. |
| H-074 | Documentación/pedagógico · Media · P2 | M12 enseña Node.js 22 en CI. El prerrequisito de la guía L5 y el laboratorio L111–134 omiten comprobar Node local, la raíz y la versión. Su reto declara permisos acotados en el workflow real, pero `.github/workflows/checks.yml` no declara `permissions`. El centro sí sugiere provocar un enlace roto y sirve de puente al diagnóstico. | Explicitar Node como herramienta de ejecución ya preparada y distinguir política de ejemplo, permiso realmente declarado y configuración de GitHub. Enseñar un caso de fallo/éxito con salida 1/0 en copia aislada, sin pedir programar validadores. |
| H-075 | Documentación/portabilidad · Alta · P1 | Las guías P02–P06 presentan preparación PowerShell y Bash, pero las etapas posteriores con `printf`, `&&` o `|| true` están únicamente en bloques Bash. P05 usa `HEAD@{1}` sin comillas en el bloque Bash, mientras M06 explica cómo pasarlo en PowerShell. M08 muestra `fetch ... && merge` sin indicar terminal. | Añadir variantes literales cuando cambia la sintaxis y rotular fragmentos exclusivos. Repetir etapas completas en PowerShell 5.1 y Git Bash y guardar comandos, estado final y evidencias por rúbrica en el registro existente. |
| H-076 | Pedagógico/evaluativo · Media · P2 | Las 13 fichas declarativas generan pista, solución y variante. E09 ofrece botones de resultado rápido y verificación sin solución razonada separada. E12 incluye `Closes #35` en el placeholder y carece de una solución separada de ambas fases. E15 adelanta la salida del cherry-pick en la pista y carece de una solución razonada para bisect. El centro tiene 12 prácticas, pero su guía solo describe un flujo general y no enlaza cada evidencia con la rúbrica. Evaluación avanzada genera siete preguntas. | Alinear pista, solución, evidencia, criterio y resultado por actividad. Mostrar razones y alternativas válidas tras un intento, y vincular aprobación digital, práctica real y dominio a salidas concretas. Probar intentos vacíos, incompletos, incorrectos y equivalentes. |
| H-077 | Técnico/experiencia · Media · P2 | Chrome `file://`: al pulsar Enter en el segundo `.doc-item`, el apunte cambia y el foco pasa de BUTTON a BODY. `Documentacion/actividad.js` reconstruye la lista. En E12 L30–33 los cuatro selectores tienen span adyacente sin etiqueta asociada. Ocho HTML no declaran `main`: E03/E09/E11/E12, P02/P03/P06 y galería de proyectos. | Conservar o dirigir el foco de forma predecible. Dar nombre accesible a cada selector y estructura semántica a las vistas. Repetir teclado, foco, orden y avisos dinámicos con tecnología de asistencia, además de la prueba responsive actual. |
| H-078 | Organizativo/documentación · Baja · P3 | Los títulos de P03/P04/P05/P06 muestran 02/03/04/05. P04 y P05 también conservan números antiguos en el h1. Los encabezados CSS de P02/P03/P06 aún nombran carpetas antiguas. Galería y rutas canónicas ya muestran 01–06. | Conciliar title, h1, CSS y matriz con el inventario. Preservar identificadores históricos de progreso y verificar título visible y navegación por los seis proyectos. |
| H-079 | Técnico/documentación · Media · P2 | 35 inicios de comentario en 552 líneas físicas de `git-exercises.js`, y 51 en 514 de `git-simulator.js`. Son recuentos descriptivos. En ambos hay grupos ejecutables sin explicación de cada decisión. En `Documentacion/estilos.css` L36–38, los comentarios describen fondo, color y fuente sin explicar sus valores ni interacción. E09 declara `mustContain` tres veces, pero la corrección consulta `answers` y `optBoth`. E19 inserta dos atributos `style` en el HTML generado. Hay dos atributos `class` en cada botón principal de E12. | Revisar la intención por línea en HTML/CSS/JS, trasladar los estilos generados a clases y retirar datos muertos tras verificar consumidores. Corregir atributos duplicados. Validar HTML fuente y DOM generado, y repetir las regresiones sin alterar operaciones al comentar. |
| H-080 | Organizativo/técnico · Baja · P3 | El material fuente del M03 repite fragmentos de la vista previa y de su preset entre L262 y L289. M04, M07 y M08 muestran el mismo patrón de ejemplo embebido. La copia de 13 guías en `docs-data.js` es un derivado necesario, con paridad comprobada. Se encontró un consumidor HTML directo por cada CSS/JS y ningún duplicado de archivo completo. | Comprobar qué fragmentos pueden compartir una fuente sin afectar edición inicial, reinicio ni aislamiento. Conservar el bundle generado y comprobar su paridad al regenerar. Evitar declarar código muerto solo por ausencia de coincidencias textuales. |

### Plan consolidado para aprobación de ChatGPT

1. **Restaurar exactitud y progresión.** Atender H-067, H-068, H-070, H-071, H-072 y H-075. Corregir el diagnóstico de pull, el estado del clon, el falso positivo del evaluador, las condiciones de entrada y los bloques literales. Repetir ambos shells en copias temporales y conservar estado, códigos de salida y grafo.
2. **Alinear práctica, evaluación y dominio.** Atender H-069, H-073, H-074 y H-076. Contrastar teoría, comandos, salida esperada, soluciones y rúbricas. Separar objetivos de Git de la implementación de sus herramientas. Vincular las tres evaluaciones con evidencias de terminal y documentar la frontera de CI real.
3. **Cerrar experiencia y calidad de código.** Atender H-077 a H-080. Revisar explicación por línea, marcas semánticas, foco, nomenclatura y fragmentos duplicados. Conservar el funcionamiento sin red y el estado local. Repetir el protocolo de AGENTS, las pruebas de teclado, la revisión con lector de pantalla y las reproducciones nuevas.
4. **Solicitar aprobación educativa.** Contrastar los resultados después de cada corrección con esta línea base, actualizar los mismos inventarios y entregar a ChatGPT la evidencia por módulo, ficha y proyecto. La aprobación de la retirada de Python queda registrada como decisión técnica. El uso del curso como modelo definitivo y su etiqueta quedan sujetos a la aprobación educativa.

## Auditoría 23 — Correcciones educativas y validación del curso piloto

**Base de corrección:** `2eca07868c5c5d80fbbfce16b5868bdc2fe57bea`. **IA ejecutora:** Codex. **IA auditora:** ChatGPT. El propietario comunicó la aprobación del diagnóstico y autorizó H-067 a H-080. Las correcciones quedan presentadas para nueva auditoría.

| ID | Corrección aplicada | Evidencia posterior |
|---|---|---|
| H-067 | Separa descarga, inspección e integración explícita. Alinea guía y quiz de M03 con el escenario de rechazo. | En navegador se comprueba que el push sigue rechazado tras fetch y se acepta después de merge. Con Git real, ambas puntas conservan un commit exclusivo y `--ff-only` falla sin mover HEAD. |
| H-068 | Inicializa el bare en `main` también en PowerShell. | Las dos variantes literales crean un segundo clon en `main` con los mismos dos commits y sin el borrador, aun con `init.defaultBranch=master` aislado. |
| H-069 | P02 separa negación, coincidencia y rastreo previo, y da tres casos SemVer. | Las dos variantes muestran `!.env.example` en `check-ignore --no-index`. El log deja el índice y permanece en disco. Los mensajes permiten clasificar PATCH, MINOR y MAJOR desde una base común. |
| H-070 | E19 compara los subcomandos y argumentos respetando las mayúsculas. | Chrome rechaza `CAT-FILE` y argumentos extra, y acepta `git cat-file -p HEAD` y la restauración acotada del índice. |
| H-071 | Reordena vínculos, requisitos de E03/E07/E12 y P02 y los armoniza con las guías, matriz y catálogo. | M01 ofrece configuración, M02 ofrece staging y M04 incluye la terminal con ramas. E07 se indica desde M05 y E12 tras M08. El catálogo sigue acíclico y conserva los identificadores históricos. |
| H-072 | E12 usa `git rebase -i main`, distingue la base anterior y exige revisar el plan vigente. | Git real comprueba el nuevo padre en `main`. Chrome verifica la serie acertada y rechaza un PR basado en un plan que cambió después de su comprobación. |
| H-073 | Seis rúbricas específicas para Git con aprobación y fallo crítico definidos. La implementación web queda como ampliación voluntaria. | Las seis fichas enlazan su rúbrica. Las etapas en Git real se ejecutaron dos veces por proyecto, una por terminal, con resultados por criterio registrados. Las decisiones de PR y CI en navegador corresponden al escenario simulado. |
| H-074 | M12 explica Node.js 22 como herramienta de ejecución, la raíz y el laboratorio aislado. El trabajo frontend declara `contents: read`. | Bloques de la guía ejecutados en ambas terminales. El laboratorio de regresión devuelve 1 para el enlace inexistente y 0 tras crearlo, sin cambios en el repositorio principal. |
| H-075 | P01–P06 ofrecen pasos explícitos para ambas terminales o bloques Git comunes rotulados. M08 separa fetch e integración sin operador específico de Bash. | 12 ejecuciones literales aprobadas en copias con configuración temporal aislada. Consulta [EVIDENCIAS_LABS_GIT.md](EVIDENCIAS_LABS_GIT.md). |
| H-076 | Añade y separa soluciones de E09, E12 y E15. Vincula salidas de laboratorio y rúbrica con dominio por nivel. | En navegador se verificaron las fichas, los escenarios interactivos, los solucionarios y los casos de respuestas inválidas. En E09 una línea concatenada se rechaza y las dos variables en líneas separadas se aceptan. |
| H-077 | Conserva el foco del visor tras reconstruir su lista, añade estado activo, etiquetas asociadas y regiones principales. | Chrome abrió 47 HTML con título y `main` mediante `file://`. Una pulsación real de Enter cambió de apunte y conservó el foco en el botón activo. El recorrido HTTP comprobó cinco anchos entre 320 y 1440 px. |
| H-078 | Alinea títulos, encabezados y números de los proyectos con la galería y el catálogo. | Navegación y comprobación individual de títulos, encabezados y vínculos de rúbrica de P01 a P06. |
| H-079 | Amplía explicaciones de HTML y anotaciones de declaraciones CSS y JavaScript. Retira datos muertos del E09, atributos duplicados del E12 y estilos en línea del contenido generado en E19. | Revisión individual de 47 HTML, 19 CSS y 28 JS escritos. Para la pasada de comentarios se compararon las declaraciones CSS normalizadas y los árboles de sintaxis JS. El derivado de apuntes se regeneró con su procedimiento normal. La profundidad pedagógica de cada explicación queda para la revisión independiente. |
| H-080 | Usa el texto del editor como fuente del preset inicial para evitar mantener dos copias. Mantiene independiente el paquete de lectura offline. | Se probaron los nueve presets deduplicados y su restauración desde el editor. El inventario comprobó igualdad entre las 13 fuentes Markdown y el derivado tras normalizar finales de línea. |

Se ejecutaron los bloques locales de los **13 módulos en ambas terminales**. En orden curricular, se comprobó identidad local (01), staging y diferencia pendiente (02), avance y divergencia (03), padres y grafo (04), fusión resuelta (05), respaldo y reflog (06), grafo rebasado (07), inspección de dos clones (08), etiquetas anotadas (09), bisect y worktree (10), exclusión ficticia (11), códigos de validación (12) y árbol de objetos (13). El recorrido Chrome verifica la presentación, la práctica y el quiz de cada módulo y navega las 19 fichas y los seis proyectos. La evidencia individual está en [INVENTARIO_GIT.md](INVENTARIO_GIT.md).

### Resultados de la validación posterior

| Comprobación | Resultado |
|---|---|
| Enlaces | 0 errores y dos advertencias por destinos de ejemplo de la plantilla compartida. |
| Catálogo | 90 guías, 60 ejercicios y 35 proyectos. 0 errores y 0 advertencias. |
| Sintaxis frontend | 265 JavaScript y 11 JSON. 0 errores. |
| Suites Node.js y Git real | 15/15 validadores, 3/3 progreso, 23/23 curso, 15/15 laboratorios y 3/3 Gestor de Tareas. |
| Chrome por HTTP local, red externa bloqueada | 544 comprobaciones superadas, 0 fallidas, 0 errores de navegador y 0 recursos locales faltantes. |
| Chrome con apertura local | 47/47 HTML por `file://` con título y región principal, sin excepciones ni errores de consola capturados. |
| PowerShell 5.1 y Git Bash | 26 bloques de módulos con salida final 0. Las 12 variantes de proyectos pasaron las comprobaciones de estado de Git y las evidencias descritas. |

**Alcance de verificación:** las operaciones de GitHub con cuenta propia, las pruebas con lector de pantalla y la aprobación educativa independiente quedan pendientes. Los casos reproducidos en terminal usaron remotos locales y configuración de práctica. La revisión de teclado, estructura y foco acredita las comprobaciones descritas para Chrome.

**Decisión de estrategia:** D-006 conserva la separación futura de herramientas avanzadas y gestión. D-008 establece que la fase visual de Git y GitHub empieza tras la aprobación educativa del curso. Antes de tocar recursos visuales compartidos se presentará una propuesta visual y técnica. La réplica en otros cursos queda sujeta a la aprobación integral del modelo.
