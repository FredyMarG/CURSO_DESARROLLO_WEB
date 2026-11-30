# Proyecto 04 · GitHub Team Collaboration Studio

> **Nivel:** Intermedio (tras completar el Módulo 08: Pull requests y colaboración)  
> **Prerrequisitos:** Comprender ramas de trabajo, Pull Requests, revisión por pares, checks de CI y protección de `main`. **No requiere conocimientos de HTML, CSS ni JavaScript.**

---

## 1. Propósito del proyecto

En este proyecto coordinarás un flujo completo de colaboración entre **Autor**, **Revisor** y **Líder** mediante Pull Requests en el tablero interactivo (`index.html`), y practicarás la sincronización entre dos clones locales y un remoto `--bare` en terminal.

---

## 2. Paso 1 — Flujo de Pull Request por roles en el simulador

1. Abre `index.html` y crea un *issue* de trabajo.
2. Como **Autor**, crea la rama de la tarea (`feat/issue-N`) y registra un cambio.
3. Intenta integrar sin aprobación ni checks de CI: verifica que la regla de protección bloquea el `merge`.
4. Como **Revisor** y **CI**, aprueba la revisión y ejecuta las comprobaciones antes de que el **Líder** integre en `main`.

---

## 3. Paso 2 — Verificación en terminal con dos clones y remoto `--bare`

1. En una carpeta temporal única (`$env:TEMP` o `/tmp`), crea un remoto local con `git init --bare remoto.git`.
2. Clónalo en `clon-autor` y `clon-revisor` usando `git clone`.
3. En `clon-autor`, crea una rama `feat/ajuste`, confirma un cambio y publícalo con `git push -u origin feat/ajuste`.
4. En `clon-revisor`, descarga con `git fetch origin`, revisa los cambios (`git diff main..origin/feat/ajuste`), intégralos en `main` y publica.

---

## 4. Criterios de verificación

- [ ] Comprendes por qué un Pull Request requiere revisión y checks antes de integrarse en `main`.
- [ ] Sabes inspeccionar cambios remotos con `git fetch` + `git diff` antes de hacer `merge`.
- [ ] **Ampliación opcional (solo tras estudiar HTML, CSS y JavaScript):** la implementación interna del tablero vive en `Recursos/JS/git-workflow.js` como lectura opcional para cursos posteriores.
