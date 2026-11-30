# REGISTRO DE DECISIONES TÉCNICAS Y PEDAGÓGICAS

## D-001 — Trabajo directo en `main` en lugar de nueva rama (Fase inmediata)
- **Fecha:** 2026-11-29
- **Decisión:** Trabajar directamente sobre `main` durante esta fase.
- **Motivo:** Instrucción explícita del propietario (`"quiero trabajar en main"`).
- **Consecuencia:** Se mantiene coordinación estricta mediante commits pequeños y verificación antes de cada `push`.

## D-002 — Conservación de las `24` rutas antiguas de transición en `GIT y GITHUB` (`H-003`)
- **Decisión:** Conservar las `24` entradas de compatibilidad en `GIT y GITHUB/Ejercicios/*` (`19`) y `GIT y GITHUB/Proyectos/*` (`5`), más los módulos `01`..`13` que redirigen mediante `Recursos/JS/git-route.js` hacia `Fundamentos/`, `Intermedio/` y `Avanzado/`.
- **Justificación:**
  1. Preserva marcadores históricos, enlaces desde documentación externa/apuntes y claves previas de progreso en `localStorage`.
  2. Son archivos ligeros (`~16` líneas) con `<a data-git-route href="...">` que no duplican lógica ni contenido.
  3. `scripts/validate-catalog.py` las reporta como advertencias informativas (`24`), no como errores.
- **Plan futuro:** No eliminarlas hasta completar una auditoría de todas las referencias internas y decidir si se mantiene compatibilidad permanente.

## D-003 — No migrar aún herramientas Python (`H-008`)
- **Decisión:** Mantener `scripts/check-links.py`, `scripts/validate-catalog.py`, `scripts/check-frontend-syntax.py` y `scripts/test_validators.py` sin migración a Node.js durante la fase inmediata.
- **Motivo:** Restricción explícita de la fase inmediata; la futura migración a Node.js requerirá paridad verificada de salidas y regresiones.

## D-004 — Conteos dinámicos del catálogo (`H-012`)
- **Decisión:** Evitar depender de cifras manuales rígidas en los textos descriptivos usando `python -B scripts/validate-catalog.py` como fuente oficial de conteo de `catalog.json`.
