# Proyecto 06 · Flujo GitHub Completo

> **Nivel:** Avanzado (cierre integrador tras completar los Módulos 01–12)  
> **Prerrequisitos:** Dominar ramas, Pull Requests, `.gitignore`, Conventional Commits, SemVer, etiquetas (`git tag -a`), seguridad de secretos y lectura de CI. **No requiere conocimientos de HTML, CSS ni JavaScript.**

---

## 1. Propósito del proyecto

En este proyecto integrador combinarás dos áreas en `index.html`:
1. **Generación de kit inicial de repositorio** (`.gitignore` y `README.md` según el perfil del proyecto).
2. **Simulación de entrega profesional completa** (*GitHub Flow*, revisión de PR, verificación de CI, etiquetado SemVer y respuesta mediante *hotfix* o *rollback*).

---

## 2. Paso 1 — Práctica en el simulador de entrega

1. Abre `index.html`, genera un `.gitignore` adecuado y comprueba qué rutas quedan protegidas.
2. En el escenario de entrega, inicia una rama de funcionalidad, registra cambios, solicita revisión y verifica que el pipeline de CI pase antes de integrar en `main`.
3. Publica la versión etiquetada y practica tanto un `hotfix` como un `rollback` ante un fallo posterior.

---

## 3. Paso 2 — Comprobación en repositorio temporal

1. Crea un remoto `--bare` y un clon de trabajo en una carpeta temporal.
2. Verifica tus reglas de exclusión con `git check-ignore -v <archivo>` antes de confirmar.
3. Crea una rama `feat/entrega`, integra en `main`, etiqueta `git tag -a v1.0.0 -m "Entrega v1.0.0"` y publica con `git push --follow-tags`.

---

## 4. Criterios de verificación

- [ ] Integras `.gitignore`, Conventional Commits, revisión de PR, CI y SemVer en un flujo coherente.
- [ ] Sabes verificar exclusiones con `git check-ignore -v` y publicar etiquetas con `--follow-tags`.
- [ ] **Ampliación opcional (solo tras estudiar HTML, CSS y JavaScript):** la lógica de interfaz y estados vive en `actividad.js` y `Recursos/JS/git-workflow.js` como referencia opcional para cursos posteriores.
