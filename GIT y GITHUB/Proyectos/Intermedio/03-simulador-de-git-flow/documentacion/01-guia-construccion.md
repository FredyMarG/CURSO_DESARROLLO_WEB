# Proyecto 03 · Simulador de Git Flow

> **Nivel:** Intermedio (tras completar el Módulo 09: Flujos de trabajo y versionado)  
> **Prerrequisitos:** Conocer ramas (`main`, `develop`, `feature/*`, `release/*`, `hotfix/*`), `merge`, `git tag -a` y versionado SemVer (`MAJOR.MINOR.PATCH`). **No requiere conocimientos de HTML, CSS ni JavaScript.**

---

## 1. Propósito del proyecto

En este proyecto compararás tres políticas de entrega (**Git Flow**, **GitHub Flow** y **Trunk-Based**) usando el simulador interactivo `index.html`, y luego reproducirás un ciclo de `feature/*`, `release/*` y `hotfix/*` en un repositorio Git real dentro de una carpeta temporal.

---

## 2. Paso 1 — Práctica en el simulador de políticas

1. Abre `index.html` y selecciona el escenario **Git Flow**.
2. Crea una rama `feature/*`, intégrala en `develop` y abre una rama `release/*` para preparar la versión.
3. Comprueba qué ocurre si intentas publicar una versión sin haber integrado los cambios requeridos: el simulador bloquea la entrega hasta cumplir las reglas.
4. Simula un `hotfix/*` sobre `main` y observa cómo se etiqueta la versión corregida sin perder el historial de `develop`.

---

## 3. Paso 2 — Reproducción en terminal Git real (carpeta temporal)

Ejecuta en una carpeta temporal nueva (PowerShell o Git Bash):
1. Crea el repo con `git init -b main` y confirma un commit inicial (`v1.0.0` con `git tag -a v1.0.0 -m "Release inicial"`).
2. Crea la rama `develop` (`git switch -c develop`), luego `feature/login`, registra un commit e intégralo en `develop`.
3. Crea `release/1.1.0`, intégrala en `main` y etiqueta `git tag -a v1.1.0 -m "Agrega login"`.
4. Verifica el grafo resultante con `git log --oneline --graph --decorate --all`.

---

## 4. Criterios de verificación

- [ ] Diferencias cuándo conviene **Git Flow**, **GitHub Flow** o **Trunk-Based**.
- [ ] Etiquetas correctamente versiones SemVer (`MAJOR.MINOR.PATCH`) tras `release/*` y `hotfix/*`.
- [ ] **Ampliación opcional (solo tras estudiar HTML, CSS y JavaScript):** quien ya domine desarrollo web puede inspeccionar `actividad.js` y `Recursos/JS/git-simulator.js` para estudiar cómo se representa el grafo en el navegador.
