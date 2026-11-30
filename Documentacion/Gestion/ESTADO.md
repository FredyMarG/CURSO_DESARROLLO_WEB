# ESTADO ACTUAL DEL REPOSITORIO

- **Commit de referencia actual:** atención de **Auditoría 15** sobre `bbe6d28beef3dbaedfb4801613453b5a94baa792` (y unificación `726f242` de módulos `10`–`13` y enlaces de `Documentacion/actividad.js`).
- **Rama activa:** `main` (autorizado explícitamente por el propietario según `D-001`).
- **Curso en foco:** `GIT y GITHUB` — **En cierre definitivo de Auditoría 15** (`H-054`–`H-056` y preparación de migración Python sin modificar scripts).
- **Responsable actual:** Antigravity (`IA ejecutora`) en la ejecución de Auditoría 15; **siguiente responsable:** ChatGPT (`IA auditora`) para auditoría definitiva y autorización de migración Python.
- **Siguiente acción exacta:** completar `H-054`–`H-056`, documentar [PLAN_MIGRACION_PYTHON.md](PLAN_MIGRACION_PYTHON.md), ejecutar validación integral y publicar en `main`.

---

## 1. Resultados Anteriores — Línea Base (`b82a582 revisa`)

| Comprobación | Comando | Resultado en `b82a582` |
|---|---|---|
| Enlaces locales | `python -B scripts/check-links.py` | `794` archivos, `2846` comprobadas, `0` errores, `2` advertencias en plantilla |
| Catálogo | `python -B scripts/validate-catalog.py` | `184` entradas (`90` doc, `60` ej., `34` proy.), `0` errores, `24` advertencias |
| Sintaxis JS/JSON | `python -B scripts/check-frontend-syntax.py` | `262` JS, `10` JSON, `0` errores |
| Pruebas Python | `python -B -m unittest discover -s scripts` | `9/9` aprobadas |
| Progreso | `node --test scripts/progress.test.cjs` | `3/3` aprobadas |
| Simulador Git | `node --test scripts/git-course.test.cjs` | `16/16` aprobadas |
| Labs Git (sandbox) | `node --test scripts/git-labs.test.cjs` | `11/15` en sandbox (`4` fallos en `push`/`submodule`/`hook`) |
| Navegador (sandbox) | `node scripts/browser-smoke.cjs --git` | Falló en sandbox (`crashpad_client_win.cc`, exit `1`) |

---

## 2. Resultados Posteriores — Verificación Tras `6613eef` y Correcciones de Auditoría 03

| Comprobación | Comando / Entorno | Resultado real obtenido |
|---|---|---|
| Enlaces locales | `python -B scripts/check-links.py` | `799` archivos, `2853` comprobadas, `0` errores, `2` advertencias en plantilla |
| Catálogo | `python -B scripts/validate-catalog.py` | `184` (`90` doc, `60` ej., `34` proy.), `0` errores, `24` advertencias |
| Sintaxis JS/JSON | `python -B scripts/check-frontend-syntax.py` | `262` JS, `10` JSON, `0` errores |
| Pruebas Python | `python -B -m unittest discover -s scripts` | `9/9` aprobadas |
| Progreso | `node --test scripts/progress.test.cjs` | `3/3` aprobadas |
| Simulador Git | `node --test scripts/git-course.test.cjs` | `16/16` aprobadas |
| Labs Git reales | `node --test scripts/git-labs.test.cjs` (**fuera de sandbox**) | **`15/15` aprobadas (`pass: 15`, `fail: 0`)** — confirma que los `4` fallos previos eran restricción de subprocesos `git-receive-pack`/`sh.exe` en la sandbox de Windows |
| Smoke navegador | `node scripts/browser-smoke.cjs --git` (**fuera de sandbox**) | **`502/502` comprobaciones superadas (`fail: 0`, `0` errores de consola, `0` recursos faltantes)** en `C:\Program Files\Google\Chrome\Application\chrome.exe` (`320`–`1440` px) |

---

## 2B. Resultados Históricos — Módulo 01 (`01. Introducción y configuración`, Auditoría 06)

| Comprobación | Comando / Entorno | Resultado real obtenido |
|---|---|---|
| Regeneración guía JS | `node "RESOURCES COURSE/plantilla/docs-data-generator.js" "GIT y GITHUB/Documentacion"` | `docs-data.js` generado (`13` guías `.md`) |
| Enlaces locales | `python -B scripts/check-links.py` | `800` archivos, `2859` comprobadas, `0` errores, `2` advertencias en plantilla |
| Catálogo | `python -B scripts/validate-catalog.py` | `184` (`90` doc, `60` ej., `34` proy.), `0` errores, `24` advertencias |
| Sintaxis JS/JSON | `python -B scripts/check-frontend-syntax.py` | `262` JS, `10` JSON, `0` errores |
| Pruebas Python | `python -B -m unittest discover -s scripts` | `9/9` aprobadas |
| Progreso | `node --test scripts/progress.test.cjs` | `3/3` aprobadas |
| Simulador y Módulo 01 | `node --test scripts/git-course.test.cjs` | `19/19` aprobadas |
| Labs Git reales | `node --test scripts/git-labs.test.cjs` (**fuera de sandbox**) | `15/15` aprobadas |
| Smoke navegador | `node scripts/browser-smoke.cjs --git` (**fuera de sandbox**) | `502/502` superadas |

---

## 2C. Resultados Históricos — Módulo 02 (`02. Primer repositorio y commits`, Auditoría 07)

| Comprobación | Comando / Entorno | Resultado real obtenido |
|---|---|---|
| Enlaces locales | `python -B scripts/check-links.py` | `801` archivos, `2865` comprobadas, `0` errores, `2` advertencias en plantilla |
| Catálogo | `python -B scripts/validate-catalog.py` | `184` (`90` doc, `60` ej., `34` proy.), `0` errores, `24` advertencias |
| Simulador y Módulos 01–02 | `node --test scripts/git-course.test.cjs` | `20/20` aprobadas |
| Smoke navegador | `node scripts/browser-smoke.cjs --git` (**fuera de sandbox**) | `502/502` superadas |

---

## 2D. Resultados Históricos — Migración Estructural (Auditoría 08)

| Comprobación | Comando / Entorno | Resultado real obtenido |
|---|---|---|
| Enlaces locales | `python -B scripts/check-links.py` | `755` archivos, `2784` comprobadas, `0` errores, `2` advertencias en plantilla |
| Catálogo | `python -B scripts/validate-catalog.py` | `185` (`90` doc, `60` ej., `35` proy.), `0` errores y `0` advertencias |
| Simulador, Módulos y Migración | `node --test scripts/git-course.test.cjs` | `21/21` aprobadas |
| Labs Git reales | `node --test scripts/git-labs.test.cjs` (**fuera de sandbox**) | `15/15` aprobadas |
| Smoke navegador | `node scripts/browser-smoke.cjs --git` (**fuera de sandbox**) | `503/503` superadas |

---

## 2E. Resultados Actuales — Atención Integral de Auditoría 11

| Comprobación | Comando / Entorno | Resultado real obtenido |
|---|---|---|
| Enlaces locales | `python -B scripts/check-links.py` | `760` archivos, `2801` comprobadas, **`0` errores**, `2` advertencias en plantilla |
| Catálogo | `python -B scripts/validate-catalog.py` | `185` (`90` doc, `60` ej., `35` proy.), **`0` errores y `0` advertencias** |
| Sintaxis JS/JSON | `python -B scripts/check-frontend-syntax.py` | `261` JS, `11` JSON, **`0` errores** |
| Pruebas Python | `python -B -m unittest discover -s scripts` | **`9/9` aprobadas** |
| Progreso | `node --test scripts/progress.test.cjs` | **`3/3` aprobadas** |
| Curso Git, `H-030`, `H-035`, `H-044` | `node --test scripts/git-course.test.cjs` | **`23/23` aprobadas** (`0` `style=`, `0` CDN, migración histórica y estructura verificada) |
| Labs Git reales | `node --test scripts/git-labs.test.cjs` (**fuera de sandbox**) | **`15/15` aprobadas (`pass: 15`, `fail: 0`)** |
| Regresión portal y otros cursos | `node scripts/browser-smoke.cjs` (**fuera de sandbox**) | **`16/16` comprobaciones superadas (`fail: 0`, `0` errores)** |
| Smoke navegador Git completo | `node scripts/browser-smoke.cjs --git` (**fuera de sandbox**) | **`503/503` comprobaciones superadas (`fail: 0`, `0` errores, `0` faltantes)** |
| Exclusión otros cursos | `git status --short NODE "HTML y CSS" JAVASCRIPT` | Sin cambios (`0` archivos modificados) |

## 2F. Resultados Actuales — Atención Integral de Auditoría 12 (`H-045`–`H-048` y Módulos `03`–`13`)

| Comprobación | Comando / Entorno | Resultado real obtenido |
|---|---|---|
| Enlaces locales | `python -B scripts/check-links.py` | `760` archivos, `2813` comprobadas, **`0` errores**, `2` advertencias en plantilla |
| Catálogo | `python -B scripts/validate-catalog.py` | `185` (`90` doc, `60` ej., `35` proy.), **`0` errores y `0` advertencias** |
| Sintaxis JS/JSON | `python -B scripts/check-frontend-syntax.py` | `261` JS, `11` JSON, **`0` errores** |
| Pruebas Python | `python -B -m unittest discover -s scripts` | **`9/9` aprobadas** |
| Progreso | `node --test scripts/progress.test.cjs` | **`3/3` aprobadas** |
| Curso Git y migración real `H-046` | `node --test scripts/git-course.test.cjs` | **`23/23` aprobadas** (`migrarProgresoGit` verificado con colisiones, inválidos, idempotencia y otros cursos) |
| Labs Git reales | `node --test scripts/git-labs.test.cjs` (**fuera de sandbox**) | **`15/15` aprobadas (`pass: 15`, `fail: 0`)** |
| Regresión portal y otros cursos | `node scripts/browser-smoke.cjs` (**fuera de sandbox**) | **`16/16` comprobaciones superadas (`fail: 0`, `0` errores, `0` faltantes)** |
| Smoke navegador Git completo | `node scripts/browser-smoke.cjs --git` (**fuera de sandbox**) | **`503/503` comprobaciones superadas (`fail: 0`, `0` errores, `0` faltantes)** |
| Exclusión otros cursos | `git status --short NODE "HTML y CSS" JAVASCRIPT` | Sin cambios (`0` archivos modificados) |

## 2G. Resultados Actuales — Control de Calidad Final de Auditoría 13 (`H-049`–`H-053`)

| Comprobación | Comando / Entorno | Resultado real obtenido |
|---|---|---|
| Enlaces locales | `python -B scripts/check-links.py` | `761` archivos, `2839` comprobadas, **`0` errores**, `2` advertencias en plantilla |
| Catálogo | `python -B scripts/validate-catalog.py` | `185` (`90` doc, `60` ej., `35` proy.), **`0` errores y `0` advertencias** |
| Sintaxis JS/JSON | `python -B scripts/check-frontend-syntax.py` | `261` JS, `11` JSON, **`0` errores** |
| Pruebas Python | `python -B -m unittest discover -s scripts` | **`9/9` aprobadas** |
| Progreso | `node --test scripts/progress.test.cjs` | **`3/3` aprobadas** |
| Curso Git e idempotencia `H-051` | `node --test scripts/git-course.test.cjs` | **`23/23` aprobadas** (`writeCalls === 0` y almacenamiento idéntico en 2.ª ejecución) |
| Labs literales (`13` mód. + `6` proy.) | PowerShell 5.1 + Git Bash (`--initial-branch=main`, `defaultBranch=master` aislado) | **`19/19` (`PS=OK \| BASH=OK`)** |
| Labs Git reales | `node --test scripts/git-labs.test.cjs` (**fuera de sandbox**) | **`15/15` aprobadas (`pass: 15`, `fail: 0`)** |
| Regresión portal y otros cursos | `node scripts/browser-smoke.cjs` (**fuera de sandbox**) | **`16/16` superadas (`fail: 0`, `0` errores, `0` faltantes)** |
| Smoke navegador Git completo | `node scripts/browser-smoke.cjs --git` (**fuera de sandbox**) | **`522/522` superadas (`fail: 0`, `0` errores, `0` faltantes; 13 módulos unificados)** |
| Validación por módulo y proyecto | [VALIDACION_MODULOS_GIT.md](VALIDACION_MODULOS_GIT.md) | `13/13` módulos y `6/6` proyectos documentados |
| Exclusión otros cursos | `git status --short NODE "HTML y CSS" JAVASCRIPT` | Sin cambios (`0` archivos modificados) |

## 2H. Resultados Actuales — Cierre de Auditoría 15 (`H-054`–`H-056` y Preparación Python)

| Comprobación | Documento / Comando | Resultado real obtenido |
|---|---|---|
| Contraste 1-a-1 inventario | `GIT y GITHUB/` vs [INVENTARIO_GIT.md](INVENTARIO_GIT.md) | **`123/123`** físicos y registrados (`0` faltantes, `0` sobrantes, `0` CSS/HTML sin cobertura) |
| Evidencias 19 laboratorios | [EVIDENCIAS_LABS_GIT.md](EVIDENCIAS_LABS_GIT.md) | **`19/19`** (`13` módulos + `6` proyectos) en PowerShell 5.1 y Git Bash (`exit 0`) |
| Plan migración Python | [PLAN_MIGRACION_PYTHON.md](PLAN_MIGRACION_PYTHON.md) | `4` scripts analizados sin modificar `.py` |

---

## 3. Aclaración Exacta de Conteos Vigentes (`H-011`, `H-012`, `H-034`)

| Área | Carpetas físicas | Variantes / Estructura real | Entradas en `catalog.json` |
|---|---|---|---|
| `GIT y GITHUB` | `13` módulos (`Fundamentos`, `Intermedio`, `Avanzado`), `19` ejercicios, `6` proyectos (`01`–`06`), `1` centro de laboratorios, `3` evaluaciones por nivel + índice | `0` rutas de transición físicas (retiradas en `2dac90e`; compatibilidad `localStorage` en `git-recorrido.js`) | Conteo incluido dentro del total de **`185`** entradas (`90` doc, `60` ej., `35` proy.) |
| `HTML y CSS/PROYECTOS/` | `11` carpetas físicas | `ACCORDION MENU` contiene `2` variantes (`DIVS` y `SUMMARY-DETAILS`), dando **`12` proyectos/variantes publicados** en esa ruta (incluye los `3` integradores `DESIGN SYSTEM STUDIO`, `ADMIN DASHBOARD` y `MAGAZINE EDITORIAL`), más `3` componentes en módulos | Conteo validado por `validate-catalog.py` |
| `JAVASCRIPT/PROYECTOS/` | `16` carpetas físicas | `16` proyectos integradores independientes (`Algorithm Visualizer` a `Tablero Kanban`) | Conteo validado por `validate-catalog.py` |
| **Total `catalog.json`** | — | Verificado dinámicamente con `python -B scripts/validate-catalog.py` | **`185`** (`90` documentación, `60` ejercicio, `35` proyecto) |

## 4. Limitaciones Conocidas
- Dentro de la sandbox restringida de Windows, `git-labs.test.cjs` (`push`/`submodule`/`hook`) y `browser-smoke.cjs` requieren ejecutarse fuera de sandbox; fuera de sandbox ambos pasan al `100%` (`15/15`, `16/16` y `522/522`).
- Las prácticas con GitHub real en línea (creación de repositorios remotos, Pull Requests web, protección de ramas según plan, GitHub Actions en servidores de GitHub y Releases) requieren cuenta y conexión a internet; todas las prácticas *offline* del curso se verifican localmente sin conexión.
