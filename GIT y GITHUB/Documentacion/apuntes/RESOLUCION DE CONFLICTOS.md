# GUÍA DE ESTUDIO — Módulo 05: Resolución de Conflictos

**Curso:** CURSO_DESARROLLO_WEB  
**Bloque:** 0 · Git y GitHub Profesional  
**Modalidad:** Autodidacta y práctica  
**Objetivo:** Pierde el miedo a los conflictos de merge: aprende por qué ocurren, cómo leer los marcadores <<<<<<< ======= >>>>>>> y cómo resolverlos paso a paso.

> Esta guía acompaña al módulo interactivo `GIT y GITHUB/05. Resolucion de Conflictos/index.html`. Practica cada comando directamente en tu terminal o en los simuladores del curso.

## 1. ¿Por qué ocurre un conflicto en Git?

Git fusiona automáticamente casi todo, excepto cuando **dos ramas modifican las mismas líneas del mismo archivo** (o una borra un archivo que otra editó). En ese caso, Git se detiene y te pide que decidas como humano qué versión debe quedar.
        **Importante:** un conflicto **no rompe nada**; es una pausa controlada.

## 2. Cómo leer los marcadores de conflicto

```bash
<<<<<<< HEAD
const puerto = 3000; // Tu rama actual (main)
=======
const puerto = 8080; // Rama entrante (feat/deploy)
>>>>>>> feat/deploy
```

        
          - `<<<<<<< HEAD` a `=======`: lo que tienes en tu rama actual.

          - `=======` a `>>>>>>> rama`: lo que viene de la otra rama.

## 3. Pasos exactos para resolver un conflicto

- Ejecuta `git status` para ver qué archivos están en *both modified*.

          - Abre el archivo (en VS Code puedes pulsar *Accept Current*, *Accept Incoming*, *Accept Both* o editar manualmente).

          - **Borra por completo** los marcadores `<<<<<<<`, `=======` y `>>>>>>>`.

          - Marca como resuelto y finaliza el merge:

        
        
```bash
git add archivo.js
git commit   # Crea el merge commit final
```

## 4. Cómo abortar un merge conflictivo

Si empezaste un merge, ves demasiados conflictos y prefieres volver exactamente a como estabas antes de intentarlo:
        
```bash
git merge --abort
```

        Este comando cancela la fusión de forma segura y restaura tu rama al estado previo.

## 5. Cómo manejar conflictos en package-lock.json

Nunca resuelvas a mano miles de líneas de `package-lock.json`. Quédate con una versión y regenera:
        
```bash
git checkout --ours package-lock.json
npm install
git add package-lock.json
```

## 6. Cómo reducir conflictos en equipo

- Haz ramas pequeñas y de corta duración.

          - Sincroniza con `main` frecuentemente (`git pull`).

          - Evita formatear todo un archivo que no estás tocando.

          - Divide el código en módulos pequeños por responsabilidad.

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

- **1. ¿Qué comando cancela un merge con conflictos y te devuelve al estado anterior?**
  - Respuesta correcta: **git merge --abort** — Correcto: git merge --abort revierte la fusión en curso.
- **2. Después de editar un archivo con conflicto y borrar los marcadores, ¿qué debes ejecutar?**
  - Respuesta correcta: **git add <archivo> y git commit** — Exacto: git add marca el conflicto como resuelto y git commit cierra el merge.
- **3. ¿Qué representa el bloque entre <<<<<<< HEAD y =======?**
  - Respuesta correcta: **Los cambios de la rama actual** — Correcto: HEAD siempre representa tu rama actual.

## 10. Checklist de finalización

- [ ] Comprendí los conceptos clave de **Resolución de Conflictos**.
- [ ] Ejecuté los comandos en terminal sin errores.
- [ ] Completé el Quiz y el Laboratorio interactivo del módulo.
- [ ] Estoy listo para avanzar al siguiente módulo del bloque Git y GitHub.

## 11. Práctica interactiva recomendada
- Resuelve 3 conflictos reales paso a paso en **Ejercicio 17 — Resuelve el Conflicto Git** (`GIT y GITHUB/Ejercicios/02. Resuelve el Conflicto/index.html`).
