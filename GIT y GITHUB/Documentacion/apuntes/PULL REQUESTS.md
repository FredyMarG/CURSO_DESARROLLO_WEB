# GUÍA DE ESTUDIO — Módulo 08: Pull Requests y Colaboración

**Curso:** CURSO_DESARROLLO_WEB  
**Bloque:** 0 · Git y GitHub Profesional  
**Modalidad:** Autodidacta y práctica  
**Objetivo:** Colabora profesionalmente en GitHub: entiende Forks, Pull Requests (PR), Code Review, Issues y cómo contribuir a proyectos reales.

> Esta guía acompaña al módulo interactivo `GIT y GITHUB/08. Pull Requests y Colaboracion/index.html`. Practica cada comando directamente en tu terminal o en los simuladores del curso.

## 1. ¿Qué es un Pull Request (PR)?

Un **Pull Request** (en GitHub) es una solicitud para revisar y fusionar los commits de tu rama (ej. `feat/login`) hacia una rama destino (ej. `main`). Antes de fusionar, el equipo puede comentar líneas, sugerir cambios y ejecutar pruebas automáticas.

## 2. Ciclo de vida de un PR en equipo

- Creas rama desde `main` actualizada: `git switch -c feat/buscador`.

          - Haces commits claros y ejecutas pruebas locales.

          - Subes tu rama: `git push -u origin feat/buscador`.

          - Abres el PR en GitHub describiendo qué cambia y cómo probarlo.

          - Si piden cambios, haces nuevos commits en la **misma rama** y `git push` (el PR se actualiza solo).

          - Tras aprobación, haces Merge (Merge / Squash / Rebase) y borras la rama.

## 3. Fork + Upstream para proyectos externos

Cuando no tienes permiso de escritura en un repositorio de terceros:
        
```bash
# 1. Haces Fork en GitHub (copia en tu cuenta)
# 2. Clonas TU fork:
git clone https://github.com/tu-usuario/proyecto.git
# 3. Registras el repo original como 'upstream':
git remote add upstream https://github.com/autor/proyecto.git
# 4. Mantienes tu fork al día:
git fetch upstream && git merge upstream/main
```

## 4. Issues y palabras clave de cierre

En la descripción de tu PR puedes enlazar el Issue correspondiente para que GitHub lo cierre automáticamente al hacer merge:
        
```bash
Closes #42
Fixes #18
Resolves #7
```

## 5. Buenas prácticas en Code Review

- Haz PRs pequeños (más rápidos y fáciles de revisar sin errores).

          - Comenta el código, nunca ataques a la persona.

          - Explica el "por qué" cuando sugieras una alternativa.

          - Protege `main` en Settings → Branches para exigir al menos 1 revisión.

## 6. Qué debe incluir la descripción de tu PR

- **Resumen:** qué problema resuelve o qué funcionalidad agrega.

          - **Cómo probarlo:** pasos exactos o comando de tests.

          - **Capturas:** si hay cambios visuales en HTML/CSS.

          - **Issue relacionado:** `Closes #...`.

## 7. Diagrama de flujo del módulo

```mermaid
flowchart LR
    A[Editar en Working Tree] --> B[git add al Staging Area]
    B --> C[git commit al Repositorio]
    C --> D[git push hacia GitHub]
    D --> E[Pull Request y Merge en main]
```

## 8. Práctica guiada paso a paso

1. Abre la terminal integrada de VS Code dentro de una carpeta de práctica.
2. Ejecuta `git status` antes y después de cada comando para observar cómo cambia el estado.
3. Prueba los ejemplos de este módulo en una rama temporal antes de aplicarlos a tu repositorio principal.
4. Verifica los resultados en el **Simulador Interactivo** y en el **Quiz** del módulo.

## 9. Autoevaluación rápida

- **1. ¿Qué ocurre si haces un nuevo commit y push en tu rama mientras tienes un Pull Request abierto?**
  - Respuesta correcta: **El PR abierto se actualiza automáticamente con el nuevo commit** — Correcto: el PR sigue tu rama hasta que se cierre o fusione.
- **2. ¿Para qué sirve un Fork en GitHub?**
  - Respuesta correcta: **Para copiar un repositorio ajeno a tu propia cuenta y poder proponer cambios vía PR** — Exacto: es la base de la colaboración Open Source.
- **3. ¿Qué palabra clave en un PR cierra automáticamente el issue #25 al fusionarse?**
  - Respuesta correcta: **Closes #25** — Correcto: Closes #25 (o Fixes #25) enlaza y cierra el issue.

## 10. Checklist de finalización

- [ ] Comprendí los conceptos clave de **Pull Requests y Colaboración**.
- [ ] Ejecuté los comandos en terminal sin errores.
- [ ] Completé el Quiz y el Laboratorio interactivo del módulo.
- [ ] Estoy listo para avanzar al siguiente módulo del bloque Git y GitHub.

## 11. Práctica interactiva recomendada
- Valida el cierre de Issues (`Closes #35`) y el checklist de Code Review en **Ejercicio 19 — Rebase Interactivo y Pull Request** (`GIT y GITHUB/Ejercicios/04. Rebase y Pull Request/index.html`).
