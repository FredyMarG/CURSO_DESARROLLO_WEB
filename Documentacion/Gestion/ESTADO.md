# ESTADO ACTUAL DEL REPOSITORIO

- **Rama activa:** `main` (autorizado explícitamente por el propietario durante la fase inmediata).
- **Commit de línea base auditado:** `b82a582 revisa`
- **Curso en foco:** `GIT y GITHUB` (Fase inmediata de gestión y consolidación; niveles `Fundamentos`, `Intermedio` y `Avanzado` pendientes de revisión individual posterior).

## Línea Base Verificada sobre `b82a582`

| Comprobación | Comando | Resultado en `b82a582` |
|---|---|---|
| Enlaces locales | `python -B scripts/check-links.py` | `794` archivos, `2846` comprobadas, `0` errores, `2` advertencias en plantilla |
| Catálogo | `python -B scripts/validate-catalog.py` | `184` entradas (`90` doc, `60` ejercicio, `34` proyecto), `0` errores, `24` advertencias de compatibilidad |
| Sintaxis JS/JSON | `python -B scripts/check-frontend-syntax.py` | `262` JS, `10` JSON, `0` errores |
| Pruebas Python | `python -B -m unittest discover -s scripts` | `9/9` aprobadas (`OK`) |
| Progreso | `node --test scripts/progress.test.cjs` | `3/3` aprobadas |
| Simulador Git | `node --test scripts/git-course.test.cjs` | `16/16` aprobadas |
| Labs Git reales | `node --test scripts/git-labs.test.cjs` | `11/15` en sandbox (`4` fallos en `push`/`submodule`/`hook` por restricciones del sandbox Windows) |
| Smoke navegador | `node scripts/browser-smoke.cjs --git` | Falló en sandbox (`crashpad_client_win.cc`, exit `1`) |

## Conteos Reales Verificados (`H-011` y `H-012`)
- **`RESOURCES COURSE/academy/catalog.json`:** `184` entradas (`documentación: 90`, `ejercicio: 60`, `proyecto: 34`).
- **`HTML y CSS/PROYECTOS/`:** `11` carpetas físicas (`ACCORDION MENU` contiene `DIVS` y `SUMMARY-DETAILS`, sumando `12` entradas de proyecto publicadas en su galería, más `3` proyectos integradores adicionales fuera de esa cifra si se cuentan todos los directorios).
- **`JAVASCRIPT/PROYECTOS/`:** `16` carpetas físicas de proyectos integradores.
