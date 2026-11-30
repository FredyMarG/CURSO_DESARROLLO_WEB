# GUÍA DE ESTUDIO — Módulo 08: Pull Requests y Colaboración

**Curso:** CURSO_DESARROLLO_WEB  
**Bloque:** 0 · Git y GitHub Profesional  
**Modalidad:** Autodidacta y práctica  
**Objetivo:** Colabora profesionalmente en GitHub: entiende Forks, Pull Requests (PR), Code Review, Issues y cómo contribuir a proyectos reales.

> Esta guía acompaña al módulo interactivo `GIT y GITHUB/Intermedio/08-pull-requests-y-colaboracion/index.html`. Practica cada comando directamente en tu terminal o en los simuladores del curso.

## Qué debes poder hacer

- **Nivel y dificultad** · Intermedio.
- **Prerrequisitos** · Ramas, remotos y cambios preparados en commits.
- **Objetivo y competencia** · Preparar un cambio revisable y comprobar que el PR compara las ramas correctas.
- **Evidencia de aprendizaje** · Antes de abrir el PR, revisa `git diff origin/main...HEAD`. La comparación parte del ancestro común y muestra lo que tu rama propone sobre esa base. En la plataforma, confirma también la rama de destino antes de solicitar revisión.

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
flowchart TD
    A[Publica la rama de trabajo] --> B[Abre un PR con evidencia]
    B --> C[Revisa el cambio publicado]
    C --> D[Comprueba checks y conversaciones]
    D --> E[Integra según las reglas]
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
- Valida el cierre de Issues (`Closes #35`) y el checklist de Code Review en **Ejercicio 12 — Rebase Interactivo y Pull Request** (`GIT y GITHUB/Ejercicios/Intermedio/12-rebase-y-preparacion-de-pull-requests/index.html`).

## Proponer, revisar e integrar

Un draft comunica que el cambio aún no está listo. El autor enlaza el issue y aporta evidencia; el revisor comenta, aprueba o solicita cambios. Resolver una conversación refleja que se atendió, y no reemplaza una aprobación exigida.

### Operaciones y diagnóstico

Compara `git diff origin/main...HEAD` antes de publicar. Merge commit conserva la historia y los padres; squash integra un commit; rebase and merge reproduce los commits sobre la base. Rulesets, protecciones y status checks pueden exigir revisiones o validaciones. CODEOWNERS identifica responsables según patrones; su obligatoriedad depende de reglas activas.

### Criterio profesional

Incluye contexto, prueba reproducible y riesgo de rollback en la plantilla del PR. Usa plantillas de issues para el criterio de aceptación. En una contribución sincroniza el fork con upstream y ten en cuenta que lectura, revisión y escritura dependen de permisos. Gestiona conflictos en la rama propuesta y vuelve a ejecutar pruebas.

### Laboratorio y comprobación

Offline: crea un branch con una corrección y guarda el diff para que otra persona actúe como revisor. Registra una solicitud de cambio, responde con otro commit y prueba el resultado. Opcional en GitHub: usa un repositorio de práctica autorizado, abre un draft, solicita revisión, resuelve conversaciones y verifica los checks antes de integrar.

### Reto

¿Qué debe revisar el autor si un check sigue pendiente tras recibir aprobación?

### Solucionario del reto

El detalle del check y la regla de la rama que lo exige; una aprobación no sustituye el resultado de CI.

### Referencias oficiales

- [Referencia principal](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests)
- [Referencia complementaria](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets)
