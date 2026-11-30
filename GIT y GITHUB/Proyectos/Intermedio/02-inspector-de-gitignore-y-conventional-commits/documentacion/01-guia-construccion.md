# Proyecto 02 · Inspector de `.gitignore` y Conventional Commits

> **Nivel:** Intermedio (tras completar el Módulo 09: Flujos de trabajo y versionado)  
> **Prerrequisitos:** Conocer reglas de `.gitignore`, rastreo previo (`git rm --cached`), formato *Conventional Commits* (`feat:`, `fix:`, `BREAKING CHANGE`) y *SemVer* (`MAJOR.MINOR.PATCH`). **No requiere conocimientos de HTML, CSS ni JavaScript.**

---

## 1. Propósito del proyecto

En este proyecto utilizarás la herramienta interactiva **Inspector de `.gitignore` y Conventional Commits** para predecir qué archivos ignora Git y qué incremento de versión SemVer produce cada conjunto de mensajes de commit, y después verificarás ese comportamiento en un repositorio Git real dentro de una carpeta temporal.

---

## 2. Paso 1 — Reglas de `.gitignore` y archivos ya rastreados

1. Abre la herramienta en `index.html` y escribe reglas como `*.log`, `dist/` y `!.env.example`.
2. Comprueba cómo cambia la clasificación entre **Ignorado**, **Visible** y **Rastreado** cuando marcas una ruta como ya rastreada previamente.
3. Verifica en una carpeta temporal real (PowerShell o Git Bash):
   - Crea `.gitignore` con `*.log`.
   - Crea `debug.log` (no rastreado) y `config.env` (primero confirmado y luego añadido a `.gitignore`).
   - Comprueba con `git status -s` por qué `debug.log` se ignora y `config.env` sigue rastreado hasta ejecutar `git rm --cached config.env`.

---

## 3. Paso 2 — Conventional Commits e impacto SemVer

1. En la segunda sección del inspector, introduce mensajes reales de historial como:
   - `fix: corrige lectura de puerto` → incremento **PATCH**
   - `feat: agrega exportación de reportes` → incremento **MINOR**
   - `feat!: cambia formato de configuración` → incremento **MAJOR**
2. Contrasta la versión sugerida por el inspector partiendo de `1.0.0`.
3. En tu repositorio temporal de práctica, registra dos commits siguiendo el contrato y compruébalos con `git log --oneline`.

---

## 4. Criterios de verificación

- [ ] Distingues qué archivos ignora `.gitignore` frente a archivos ya rastreados en el índice.
- [ ] Sabes retirar del índice un archivo confirmado previamente con `git rm --cached` sin borrarlo del disco.
- [ ] Calculas correctamente el incremento SemVer (`PATCH`, `MINOR`, `MAJOR`) a partir de mensajes *Conventional Commits*.
- [ ] **Ampliación opcional (solo tras estudiar HTML, CSS y JavaScript):** quien ya domine desarrollo web puede estudiar internamente `actividad.js` y `Recursos/JS/git-inspector.js` para ver cómo se implementó el evaluador de patrones.
