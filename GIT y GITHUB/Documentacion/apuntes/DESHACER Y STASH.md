# GUÍA DE ESTUDIO — Módulo 06: Deshacer Cambios y Stash

**Curso:** CURSO_DESARROLLO_WEB  
**Bloque:** 0 · Git y GitHub Profesional  
**Modalidad:** Autodidacta y práctica  
**Objetivo:** Aprende a guardar trabajo a medias con git stash y a deshacer errores de forma segura con restore, reset (--soft, --mixed, --hard) y revert.

> Esta guía acompaña al módulo interactivo `GIT y GITHUB/Intermedio/06-deshacer-cambios-y-stash/index.html`. Practica cada comando directamente en tu terminal o en los simuladores del curso.

## Qué debes poder hacer

- **Nivel y dificultad** · Intermedio · alta.
- **Prerrequisitos** · Distinguir el árbol de trabajo, el índice y `HEAD`.
- **Objetivo y competencia** · Elegir un mecanismo de recuperación según dónde esté el cambio y si el historial se comparte.
- **Evidencia de aprendizaje** · Ante un archivo editado que preparaste por error, ejecuta `git restore --staged -- archivo` en el laboratorio. La diferencia preparada desaparece y la edición sigue visible en `git diff -- archivo`.

## 1. Guardar trabajo sin terminar con git stash

Si estás a mitad de una tarea y necesitas cambiar urgente a otra rama sin hacer un commit sucio, usa `git stash`:
        
```bash
git stash push -m "wip: estilos del modal"
git stash list          # Ver pila de stashes
git stash pop           # Recupera el último y lo borra de la pila
git stash apply         # Recupera el último pero lo conserva
```

## 2. git restore para Staging y Working Tree

```bash
# Sacar un archivo del Staging Area (sin perder tus ediciones)
git restore --staged -- index.html

# Descartar cambios locales no guardados (¡cuidado, irreversible!)
git restore --worktree -- index.html
```

`--staged` toma el contenido de `HEAD` por defecto y modifica el índice. `--worktree` toma el contenido del índice por defecto y modifica el árbol de trabajo. Si preparaste una versión y luego hiciste más ediciones, restaurar el árbol de trabajo vuelve a esa versión preparada. [Referencia de `git restore`](https://git-scm.com/docs/git-restore)

## 3. git commit --amend

¿Olvidaste un archivo o escribiste mal el mensaje del último commit (que aún no has subido)?
        
```bash
git add archivo-olvidado.js
git commit --amend -m "feat: mensaje corregido"
```

## 4. Los 3 modos de git reset

| Comando | Mueve la referencia | Actualiza el índice | Actualiza el árbol de trabajo |
| --- | --- | --- | --- |
| git reset --soft HEAD~1 | Sí | No | No |
| git reset --mixed HEAD~1 | Sí | Sí, al commit destino | No |
| git reset --hard HEAD~1 | Sí | Sí, al commit destino | Ajusta las rutas rastreadas y puede retirar rutas no rastreadas que estorben |

## 5. git revert: la forma segura en main

Si el commit erróneo **ya fue subido a GitHub** y otras personas lo tienen, **no uses reset** (reescribe historia). Usa `git revert`, que crea un **nuevo commit** haciendo exactamente lo opuesto:
        
```bash
git revert <hash-del-commit>
git push origin main
```

## 6. git reflog: el salvavidas final

Incluso después de un `reset --hard`, Git recuerda dónde estuvo `HEAD` durante unos días en el `reflog`:
        
```bash
git reflog
# Localiza el hash previo y recupera:
git switch -c rescate <hash>
```

## 7. Diagrama de flujo del módulo

```mermaid
flowchart TD
    A[Identifica dónde vive el cambio] --> B{¿Ya está publicado?}
    B -- Sí --> C[Evalúa revert para conservar el historial]
    B -- No --> D[Elige restore, stash o reset según qué conservar]
```

## 8. Práctica guiada paso a paso

1. Abre la terminal integrada de VS Code dentro de una carpeta de práctica.
2. Ejecuta `git status` antes y después de cada comando para observar cómo cambia el estado.
3. Prueba los ejemplos de este módulo en una rama temporal antes de aplicarlos a tu repositorio principal.
4. Verifica los resultados en el **Simulador Interactivo** y en el **Quiz** del módulo.

## 9. Autoevaluación rápida

- **1. ¿Qué comando guarda tus cambios temporales sin hacer commit para poder cambiar de rama?**
  - Respuesta correcta: **git stash** — Correcto: git stash guarda tus cambios en una pila temporal.
- **2. ¿Qué comando debes usar para deshacer un commit que YA subiste a una rama compartida en GitHub?**
  - Respuesta correcta: **git revert** — Exacto: git revert crea un commit inverso sin reescribir el historial público.
- **3. ¿Cuál modo de git reset conserva tus archivos editados y los deja en Staging?**
  - Respuesta correcta: **--soft** — Correcto: --soft solo mueve HEAD y mantiene Staging intacto.

## 10. Checklist de finalización

- [ ] Comprendí los conceptos clave de **Deshacer Cambios y Stash**.
- [ ] Ejecuté los comandos en terminal sin errores.
- [ ] Completé el Quiz y el Laboratorio interactivo del módulo.
- [ ] Estoy listo para avanzar al siguiente módulo del bloque Git y GitHub.

## 11. Práctica interactiva recomendada
- Pon a prueba estas emergencias en **Ejercicio 11 — Rescate con Stash y Reset** (`GIT y GITHUB/Ejercicios/Intermedio/11-recuperacion-con-stash-reset-y-reflog/index.html`).

## Recuperar por tipo de estado

`reset --soft` mueve la rama, `--mixed` también actualiza el índice y `--hard` alinea además los archivos rastreados del árbol de trabajo. `--hard` puede eliminar archivos no rastreados que obstruyan rutas que debe escribir; no equivale a limpiar todo lo no rastreado.

### Operaciones y diagnóstico

`stash push -u -m "interrupción"` incluye archivos no rastreados, salvo los ignorados. `stash show -p 'stash@{0}'` revisa el cambio. `apply` conserva la entrada; `pop` intenta retirarla tras aplicarla con éxito; `drop` la elimina; `stash branch nombre 'stash@{0}'` parte del commit original y aplica ahí. Entrecomilla referencias con llaves en PowerShell.

### Criterio profesional

Un revert agrega otro commit a un historial compartido. `commit --amend` sustituye el commit privado actual. El reflog registra movimientos locales de referencias y puede caducar. Las ediciones nunca registradas en un commit o stash pueden carecer de recuperación.

### Laboratorio y comprobación

En una práctica, confirma base, edita un archivo y crea un archivo nuevo. Guarda ambos con `stash push -u`, inspecciona y aplica sin eliminar la entrada. En otra rama temporal crea un commit, anota su identificador, mueve la rama con `reset --mixed HEAD~1` y localiza el commit en `reflog`. Recupera con `git branch rescate <id>` y verifica usando `git show rescate`.

### Reto

¿Qué usarías al deshacer un commit ya publicado?

### Solucionario del reto

Revert, siempre que el cambio inverso sea el que el equipo quiere y las pruebas validen el resultado.

### Referencias oficiales

- [Referencia principal](https://git-scm.com/docs/git-reset)
- [Referencia complementaria](https://git-scm.com/docs/git-stash)
