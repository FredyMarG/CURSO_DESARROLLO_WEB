# BACKLOG Y TAREAS POR FASES — GIT Y GITHUB

## Fase inmediata (Consolidación de gestión y documentación)
- [x] Línea base completa ejecutada sobre `b82a582`
- [x] Completar `AGENTS.md`
- [x] Crear `Documentacion/Gestion/{ESTANDARES,ESTADO,DECISIONES,AUDITORIAS,TAREAS}.md`
- [x] Registrar hallazgos `H-001` a `H-012` y justificar rutas antiguas (`D-002`)
- [x] Corregir inconsistencias en `GIT y GITHUB/README.md` y `README.md`
- [x] Re-ejecutar batería de validación tras cambios y registrar commit final de fase

## Auditoría 08 — Reestructuración Integral de `GIT y GITHUB` (PRIORIDAD ABSOLUTA)
- [x] Auditoría completa de `GIT y GITHUB` sin modificar archivos del curso (informe de 13 puntos).
- [x] Aprobación del usuario (`"si, migr todo"`) y ejecución de migración estructural (`H-028`, `H-029`, `H-032`, `cherry-pick.js`, `catalog.json` con `0` advertencias).
- [x] **Auditoría 10 + Auditoría 11 (`H-030`, `H-033`–`H-038`, `H-040`–`H-044`):** recuperados `H-033`–`H-040`, actualizados `README.md`/`GIT y GITHUB/README.md`, limpiado `ESTADO.md`, reescritas guías de proyectos `01`–`06`, eliminados todos los `style=` en `GIT y GITHUB/` (`git-ui-utils.css`), creado `INVENTARIO_GIT.md` (`123` archivos) y ejecutada regresión completa (`23/23`, `15/15`, `16/16`, `503/503`).
## Auditoría 12 — Perfeccionamiento Educativo y Técnico (RESUELTA técnicamente / PENDIENTE DE AUDITORÍA)
- [x] **`H-048`:** corregir explicación de PowerShell 5.1 (`;` vs `&&`, `$LASTEXITCODE`) en `MATRIZ_PEDAGOGICA_GIT.md` y ejemplos del curso.
- [x] **`H-046`:** implementar y probar ejecución real de migración de `localStorage` (módulos, ejercicios, proyectos, evaluaciones, reanudación, colisiones, inválidos, idempotencia y otros cursos).
- [x] **`H-045`:** ampliar los `6` proyectos (`01`–`06`) con los `21` apartados completos, autónomos y *offline*.
- [x] **`H-047` y Módulos `01`–`13`:** comentar línea por línea todo CSS/JS, explicar HTML, revisar módulos `03`–`13`, actualizar `INVENTARIO_GIT.md` y validar íntegramente.

## Auditoría 16 — Migración Controlada de Python a Node.js (RESUELTA técnicamente / PENDIENTE DE AUDITORÍA)
- [x] **Implementación paralela Node.js:** crear `check-links.cjs`, `validate-catalog.cjs`, `check-frontend-syntax.cjs` y `validators.test.cjs` comentados línea por línea, verificando paridad exacta con Python (sin eliminar `.py` ni cambiar CI aún).
- [x] **`H-057`:** ejecutar todas las etapas obligatorias de los `6` proyectos (`01`–`06`) y registrar evidencias completas en `EVIDENCIAS_LABS_GIT.md`.
- [x] **`H-058`:** enriquecer `INVENTARIO_GIT.md` con responsabilidad real, dependencias, estado de comentarios, validación, observaciones y justificación.
- [x] **`H-059`:** actualizar `ESTADO.md` en sección independiente (`2I`) conservando históricos y publicar en `main`.

## Auditoría 15 — Preparación del Cierre Definitivo (RESUELTA técnicamente / PENDIENTE DE AUDITORÍA)
- [x] **`H-054`:** corregir conteos vigentes (`185`), responsable actual, estado y siguiente acción en `ESTADO.md` conservando históricos.
- [x] **`H-055`:** registrar evidencias reproducibles individuales de los `19` laboratorios (`13` módulos + `6` proyectos) en `EVIDENCIAS_LABS_GIT.md`.
- [x] **`H-056`:** contrastar todos los archivos de `GIT y GITHUB/` contra `INVENTARIO_GIT.md` con evidencia objetiva (`123/123`).
- [x] **Preparación migración Python (sin modificar `.py`):** documentar los `4` scripts en `PLAN_MIGRACION_PYTHON.md`.

## Auditoría 13 — Control de Calidad Final (RESUELTA técnicamente / PENDIENTE DE AUDITORÍA)
- [x] **`H-049`:** revisar comentarios línea por línea en `git-lesson.js`, `git-recorrido.js` y todo JS/CSS/HTML con `INVENTARIO_GIT.md`, identificando generados y fuentes.
- [x] **`H-050`:** corregir `--initial-branch=main` en remoto `bare` del módulo 03 y ejecutar literalmente todos los laboratorios (`13` módulos y `6` proyectos) en PowerShell 5.1 y Git Bash verificando códigos de salida.
- [x] **`H-051`:** definir política de claves históricas en `migrarProgresoGit`, garantizar 0 escrituras en 2.ª ejecución y añadir aserciones objetivas.
- [x] **`H-052`:** corregir exactitud técnica (tags, `origin`, `main` rama, `fetch`/`merge`/`pull`, alcance de operaciones seguras) en presentaciones, guías, simuladores, ejercicios, proyectos y evaluaciones.
- [x] **`H-053`:** diferenciar los 4 entornos (Git local, remotos locales *offline*, simuladores, GitHub real) e incluir prácticas guiadas de GitHub real sin exigir programación web.
- [x] **Validación final por módulo (`01`–`13`) y por proyecto (`01`–`06`):** registrada en `VALIDACION_MODULOS_GIT.md`, actualizado `ESTADO.md` y publicado en `main`.

## Fase Fundamentos (`01`–`04`) — EN VALIDACIÓN INTEGRAL (Auditoría 13)
- [ ] **Módulo 01 (`01. Introducción y configuración`):** **REABIERTO parcialmente en Auditoría 08** en lo transversal (dependencias compartidas `Recursos/`, rutas históricas, evaluación unificada y observaciones de Auditoría 07).
- [ ] **Módulo 02 (`02. Primer repositorio y commits`):** **EN REVISIÓN** (`63ecc43`; pendiente de alineación con estructura definitiva tras Auditoría 08).
- [ ] **Módulo 03 (`03. Repositorios remotos y GitHub`):** pendiente.
- [ ] **Módulo 04 (`04. Ramas y merge`):** pendiente.
- [ ] **Evaluación y proyecto de nivel Fundamentos:** pendiente.

## Fases posteriores (No iniciar hasta aprobar Fase Fundamentos)
1. **Fase Intermedio (`05`–`09`):** revisión completa de conflictos, stash/reset, rebase, PRs, flujos y evaluación.
2. **Fase Avanzado (`10`–`13`):** revisión completa de Git avanzado, seguridad, Actions, funcionamiento interno y evaluación integradora.
- [x] **Auditoría 16 (`23282c3`) — `MIG-PY-PAR`, `H-057`, `H-058`, `H-059`:** `scripts/check-links.cjs`, `scripts/validate-catalog.cjs`, `scripts/check-frontend-syntax.cjs` y `scripts/validators.test.cjs` implementados con paridad exacta Python vs Node.js + evidencias completas de los `6` proyectos (`EVIDENCIAS_LABS_GIT.md` §3B) + inventario real (`INVENTARIO_GIT.md`) + `ESTADO.md` (`2I`) (**RESUELTO técnico / PENDIENTE DE AUDITORÍA**).
- [x] **Auditoría 17 (`e11c4ec`) — `H-060`, `H-061`, `H-062`, `H-063` y `PREP-RET-PY`:** endurecidos `inventory()` y `decodeHtmlEntities()`, añadidos `3` tests de borde (`15/15`), completados comentarios de infraestructura en los `4` `.cjs`, registradas evidencias PowerShell 5.1 contra rúbrica (`EVIDENCIAS_LABS_GIT.md` §3C), conciliados conteos (`2896`) y documentada preparación de retirada de Python en `PLAN_MIGRACION_PYTHON.md` §8 sin eliminar `.py` (**RESUELTO técnico / PENDIENTE DE AUDITORÍA**).
- [x] **Auditoría 18 (`7bcafe1`) — `H-064`, `H-065`, `H-066` y `ESTANDARES-MOD`:** blindado `inventory()` frente a symlinks externos, alias de directorio y raíces inaccesibles; ampliado `decodeHtmlEntities()` (`&#X`, sin `;`, diferencias documentadas en `PLAN_MIGRACION_PYTHON.md` §9); activada CI dual temporal en `.github/workflows/checks.yml` y consolidado `ESTANDARES.md` §5 sin retirar `.py` ni etiquetar `git-github-v1.0.0` (**RESUELTO técnico / PENDIENTE DE AUDITORÍA**).
- [x] **Auditoría 19, H-008 y H-066:** autorización de retirada con CI dual verde. Eliminados los cuatro scripts Python, migradas las referencias activas y el laboratorio del pipeline, y superadas las comprobaciones locales. [Resultados y evidencia individual](AUDITORIAS.md).
- [x] **Auditoría 19:** repetir los tres validadores y las 59 pruebas en una copia limpia con Python fuera del PATH.
- [x] **Auditoría 19:** verificar GitHub Actions en Windows y Linux para la rama de migración. [Ejecución 27 sobre 2d56be6](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/46351176930).
- [ ] **Auditoría educativa definitiva:** revisar los 13 módulos y los seis proyectos con las evidencias de la Auditoría 19. La etiqueta queda pendiente de aprobación educativa.
