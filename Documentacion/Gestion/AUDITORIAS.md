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
