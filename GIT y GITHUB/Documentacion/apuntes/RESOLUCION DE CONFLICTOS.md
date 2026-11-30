# GUÍA DE ESTUDIO — Módulo 05: Resolución de Conflictos

**Curso:** CURSO_DESARROLLO_WEB  
**Bloque:** 0 · Git y GitHub Profesional  
**Modalidad:** Autodidacta y práctica  
**Objetivo:** Pierde el miedo a los conflictos de merge: aprende por qué ocurren, cómo leer los marcadores <<<<<<< ======= >>>>>>> y cómo resolverlos paso a paso.

> Esta guía acompaña al módulo interactivo `GIT y GITHUB/Intermedio/05-resolucion-de-conflictos/index.html`. Practica cada comando directamente en tu terminal o en los simuladores del curso.

## Qué debes poder hacer

- **Nivel y dificultad** · Intermedio.
- **Prerrequisitos** · Ramas, ancestro común y merge.
- **Objetivo y competencia** · Distinguir un conflicto sin resolver de una resolución preparada y verificable.
- **Evidencia de aprendizaje** · Antes de editar, `git diff --name-only --diff-filter=U` enumera rutas sin resolver. Después de preparar la resolución, verifica que la lista quede vacía y examina el resultado con `git diff --cached` antes de confirmar.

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

Este caso es opcional para cuando trabajes con npm. Resuelve primero el manifiesto `package.json`, donde el equipo expresa qué dependencias necesita. Si ambos lados editaron el archivo de bloqueo, usa el de uno de ellos como punto de partida y regenera con la versión de npm que usa el equipo. En el ejemplo de un merge se parte del archivo de la rama actual:
        
```bash
git checkout --ours package-lock.json
npm install
git add package-lock.json
```

Revisa `git diff --cached -- package-lock.json` y ejecuta las comprobaciones del proyecto. Confirma especialmente los cambios inesperados en versiones o registros. En el laboratorio de texto de este módulo los comandos de npm son opcionales.

## 6. Cómo reducir conflictos en equipo

- Haz ramas pequeñas y de corta duración.

          - Sincroniza con `main` frecuentemente (`git pull`).

          - Evita formatear todo un archivo que no estás tocando.

          - Divide el código en módulos pequeños por responsabilidad.

## 7. Diagrama de flujo del módulo

```mermaid
flowchart TD
    A[Merge en pausa] --> B[Inspecciona base y ambos lados]
    B --> C[Edita una resolución]
    C --> D[Prepara la ruta en el índice]
    D --> E[Verifica las rutas pendientes y confirma]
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
- Resuelve 3 conflictos reales paso a paso en **Ejercicio 09 — Resuelve el Conflicto Git** (`GIT y GITHUB/Ejercicios/Intermedio/09-resolucion-de-conflictos/index.html`).

## El índice durante una integración

`git ls-files -u` muestra las versiones del índice en etapas 1 (base), 2 (ours) y 3 (theirs). En add/add falta base; en modify/delete falta la versión de la parte que borró. `git show :2:ruta` e `:3:ruta` inspeccionan las versiones presentes.

### Operaciones y diagnóstico

Durante merge, ours es tu rama actual. Durante rebase, ours corresponde al historial ya reconstruido sobre la nueva base, y theirs al commit que se reproduce. El editor de combinación de VS Code y `git mergetool` ayudan a editar, pero la intención del cambio se valida con pruebas.

### Criterio profesional

Prepara una resolución conservada con `git add -- ruta` o registra la eliminación con `git rm -- ruta` en la práctica. Continúa con el comando del flujo abierto: `git merge --continue`, `git rebase --continue` o `git cherry-pick --continue`. Si eliges abandonar, usa el `--abort` de ese flujo y confirma el estado. Comienza con un árbol limpio.

### Laboratorio y comprobación

Crea tres pares de ramas en repositorios de práctica. En el primero cambia la misma línea de un archivo confirmado; en el segundo añade la misma ruta con contenido distinto en ambas ramas; en el tercero borra la ruta en una rama y edítala en otra. Integra por separado, inspecciona las etapas y elige un resultado justificable. `git ls-files -u` debe quedar vacío antes de continuar.

### Reto

¿Basta con quitar los marcadores visibles?

### Solucionario del reto

Hay que preparar la resolución y comprobar el comportamiento resultante. Un archivo sin marcadores puede seguir sin resolver en el índice.

Git permite preparar un archivo que todavía contiene marcadores. La práctica introduce una comprobación adicional para que distingas el texto del archivo del estado del índice. Con Git real, revisa `git diff --cached --check` y el diff de la resolución antes de confirmar.

### Referencias oficiales

- [Referencia principal](https://git-scm.com/docs/git-merge)
- [Referencia complementaria](https://git-scm.com/docs/git-ls-files)
