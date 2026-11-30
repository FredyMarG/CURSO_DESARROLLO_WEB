# REGISTRO CENTRALIZADO DE AUDITORÍAS Y HALLAZGOS

## Auditoría 01 — Línea Base sobre `b82a582` (ChatGPT + Antigravity)
- **Commit auditado:** `b82a582 revisa`
- **Responsables:** ChatGPT (`H-001`..`H-010`) y Antigravity (`H-011`..`H-012`)

| ID | Descripción del hallazgo | Estado | Evidencia / Nota |
|---|---|---|---|
| `H-001` | Publicación directa en `main` y ausencia de rama independiente | **DOCUMENTADO (Decisión `D-001`)** | El propietario autorizó explícitamente trabajar en `main` (`"quiero trabajar en main"`). |
| `H-002` | Sistema de colaboración incompleto y ausencia de documentos de gestión | **RESUELTO EN FASE** | Creados `AGENTS.md` completo y los 5 documentos en `Documentacion/Gestion/`. |
| `H-003` | Permanencia de rutas antiguas que requieren justificación | **RESUELTO EN FASE** | Documentada justificación de las `24` rutas de compatibilidad en `DECISIONES.md` (`D-002`). |
| `H-004` | Comentarios incompletos en HTML, CSS y JavaScript | **PENDIENTE (Fases posteriores)** | Se revisará archivo por archivo dentro de `Fundamentos`, `Intermedio` y `Avanzado` en sus fases. |
| `H-005` | Progresión pedagógica pendiente de verificación individual | **PENDIENTE (Fases posteriores)** | Se auditará nivel por nivel (`Fundamentos` → `Intermedio` → `Avanzado`). |
| `H-006` | Evaluaciones pendientes de validación pedagógica y funcional | **PENDIENTE (Fases posteriores)** | `git-course.test.cjs` pasa `16/16`; falta validación pedagógica individual por nivel. |
| `H-007` | Modificaciones en recursos compartidos pendientes de pruebas de regresión | **PARCIAL** | `progress.test.cjs` (`3/3`) y `check-links.py` (`0` errores) pasan; `browser-smoke.cjs` bloqueado en sandbox. |
| `H-008` | Herramientas Python pendientes de planificación para migración a Node.js | **PENDIENTE (Planificado)** | Documentado en `DECISIONES.md` (`D-003`); prohibido migrar en esta fase. |
| `H-009` | Validación integral pendiente | **PARCIAL** | Validadores estáticos y simulador pasan; `git-labs.test.cjs` (`4` fallos en sandbox) y `browser-smoke.cjs` requieren ejecución fuera de sandbox. |
| `H-010` | Inconsistencias documentales (`AGENTS.md` citado como propuesta futura) | **RESUELTO EN FASE** | Corregido en `GIT y GITHUB/README.md` y enlazado en `README.md`. |
| `H-011` | Conteo de proyectos HTML/CSS y JS frente a `README.md` | **VERIFICADO** | `HTML y CSS/PROYECTOS/` tiene `11` carpetas (`12` variantes con `ACCORDION MENU` + `3` integradores); `JAVASCRIPT/PROYECTOS/` tiene `16` carpetas. |
| `H-012` | Conteos del catálogo (`90` guías, `60` prácticas, `34` proyectos) vs `catalog.json` | **VERIFICADO** | `catalog.json` contiene exactamente `184` entradas (`90` documentación, `60` ejercicio, `34` proyecto) comprobado con `validate-catalog.py`. |
