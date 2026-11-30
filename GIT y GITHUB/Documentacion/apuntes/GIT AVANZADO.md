# GUÍA DE ESTUDIO — Módulo 10: Git Avanzado (Bisect, Worktree, Blame y Grep)

**Curso:** CURSO_DESARROLLO_WEB  
**Bloque:** 0 · Git y GitHub Profesional  
**Modalidad:** Autodidacta y práctica  
**Objetivo:** Localiza regresiones mediante búsqueda binaria (`git bisect`), audita líneas con `blame`/`grep`, trabaja múltiples ramas simultáneas con `worktree` y combina commits selectivos con `cherry-pick`.

> Esta guía amplía los módulos previos y se practica en `GIT y GITHUB/Ejercicios/Avanzado/15-cherry-pick-y-git-bisect/index.html`.

## Qué debes poder hacer

- **Nivel y dificultad** · Avanzado.
- **Prerrequisitos** · Rebase, reflog y lectura de un grafo de commits.
- **Objetivo y competencia** · Elegir una herramienta de diagnóstico según si buscas un texto, la historia de una línea o el primer cambio defectuoso.
- **Evidencia de aprendizaje** · Usa `git grep -n` para identificar el archivo afectado. Si conoces una revisión buena y otra defectuosa, usa `git bisect` con una prueba estable y registra el primer commit que satisface el criterio de defecto.

## 1. Diagnóstico rápido: `git bisect` (búsqueda binaria)

Cuando una funcionalidad dejó de funcionar entre hace 64 commits y hoy, revisar uno por uno toma 64 pruebas. `git bisect` divide el rango por la mitad en cada paso ($O(\log_2 n)$: máximo ~6 pruebas).

```bash
# 1. Inicia la sesión de búsqueda binaria
git bisect start

# 2. Marca el estado actual como defectuoso
git bisect bad

# 3. Marca un commit antiguo donde todo funcionaba
git bisect good v1.0.0

# 4. Prueba cada commit intermedio y responde:
git bisect good   # si funciona
git bisect bad    # si falla

# 5. Al encontrar el primer commit culpable, vuelve a tu rama normal:
git bisect reset
```

| Estrategia | Commits a probar (en 128 commits) | Cuándo usarla |
| --- | --- | --- |
| Revisión secuencial | Hasta 128 pruebas | Solo si hay 2–4 commits recientes |
| `git bisect` | Máximo 7–8 pruebas | Historiales medianos o largos |
| `git bisect run npm test` | Automático | Cuando existe una prueba reproducible |

## 2. `git worktree`: dos ramas abiertas sin `stash`

Si estás programando en `feat/ui` y necesitas revisar un bug urgente en `main` sin hacer commits sucios ni `stash`, `worktree` crea una segunda carpeta de trabajo vinculada al mismo `.git`:

```bash
# Desde un repositorio de práctica, crea una rama nueva con base en main
git worktree add -b hotfix/practica ../curso-hotfix main

# Lista worktrees activos
git worktree list

# Elimina el worktree al terminar
git worktree remove ../curso-hotfix
```

## 3. `git blame` y `git grep`: auditoría precisa

```bash
# Ver qué commit y autor modificó cada línea de app.js (ignorando espacios)
git blame -w -L 10,35 app.js

# Buscar texto exacto en archivos rastreados por Git (mucho más rápido que buscar en node_modules)
git grep -n "AbortController"
```

## 4. `git cherry-pick` y `git reflog`

- `git cherry-pick <hash>` copia un único commit desde otra rama creando un nuevo commit con nuevo hash.
- `git reflog` registra cada movimiento de `HEAD` localmente (útil para rescatar commits tras un `reset` o `rebase` equivocado).

## 5. Diagrama del flujo de diagnóstico

```mermaid
flowchart TD
    A[Bug detectado en HEAD] --> B[git bisect start + bad + good]
    B --> C{¿El commit medio falla?}
    C -- Sí --> D[git bisect bad]
    C -- No --> E[git bisect good]
    D --> F[Primer commit culpable localizado]
    E --> F
    F --> G[git bisect reset y corregir]
```

## 6. Autoevaluación rápida

- **1. ¿Por qué `git bisect` es más rápido que revisar commits uno por uno?**
  - Porque aplica búsqueda binaria, descartando la mitad del historial en cada comprobación.
- **2. ¿Qué ventaja ofrece `git worktree` frente a `git stash`?**
  - Permite tener dos ramas abiertas en carpetas distintas al mismo tiempo sin interrumpir servidores ni editores.
- **3. ¿Qué debes ejecutar siempre al finalizar una sesión de `git bisect`?**
  - `git bisect reset` para salir del estado *detached HEAD* y regresar a tu rama.

## 7. Checklist de finalización

- [ ] Probé `git bisect` en una carpeta de práctica desechable.
- [ ] Listé y eliminé un `worktree` sin errores.
- [ ] Practiqué `cherry-pick` y `bisect` en el Ejercicio 15 de Git.

## Investigar antes de corregir

`blame` indica la revisión registrada para una línea, no quién causó un problema. Cruza `git grep -n`, `git show`, `git log --follow -- ruta` y `git diff A B -- ruta`. `log -S` filtra variaciones en el número de apariciones de texto; `log -G` busca líneas cambiadas que coincidan con una expresión.

### Operaciones y diagnóstico

`bisect run` automatiza un veredicto reproducible: 0 indica bueno, 125 indica revisión no evaluable. Con demasiados skips pueden quedar varios candidatos. `cherry-pick` reproduce un cambio en otro linaje; si se detiene, resuelve y continúa o aborta.

### Criterio profesional

Usa `git clean -n` como vista previa en una práctica; no presupongas que los archivos mostrados están recuperables. `git archive` empaqueta un snapshot. `format-patch` y `am` transportan cambios con metadatos de commits. Submodules enlazan otra revisión; sparse-checkout limita las rutas materializadas; un clon shallow limita historial y puede impedir análisis profundos.

### Laboratorio y comprobación

Prepara commits con una prueba que pasa en los dos primeros y falla en los siguientes. Localiza la regresión con bisect, prueba un skip intermedio y termina con `git bisect reset`. Usa un worktree con rama nueva para reproducir una corrección aislada y tráela a otra rama mediante cherry-pick. Comprueba qué commits y archivos cambiaron.

### Reto

¿Qué haces si no hay un único culpable tras saltar revisiones?

### Solucionario del reto

Informa el conjunto de candidatos y adapta la prueba para reducir las revisiones no evaluables.

## Dependencias versionadas con submódulos

Un submódulo es otro repositorio. El proyecto principal registra una revisión exacta mediante una entrada del árbol de tipo `gitlink`. El archivo `.gitmodules` describe cómo localizar y clonar la dependencia. Esta separación permite repetir una compilación sin asumir que la rama más nueva de la dependencia es compatible.

1. Crea un repositorio pequeño para la biblioteca y otro para la aplicación, ambos independientes. Confirma primero un archivo en cada uno.
2. Prepara un remoto de práctica controlado para la biblioteca. `git submodule add URL biblioteca` registra la URL y la ruta y prepara los cambios en el repositorio principal. Sustituye `URL` por el remoto del ejercicio. Usa un remoto propio de GitHub si eliges practicar en línea.
3. Compara `git diff --cached` y `git ls-files --stage -- biblioteca`. La entrada de la biblioteca usa el modo `160000`. Confirma el cambio y comprueba que `git submodule status` muestra la revisión fijada.
4. En otro clon del proyecto principal, `git submodule update --init --recursive` inicializa y coloca la dependencia en la revisión que registró el proyecto.

Si necesitas actualizar la biblioteca, revisa sus cambios y prepara nuevamente la ruta del submódulo en el proyecto principal. Verifica origen y revisión de cualquier dependencia antes de ejecutar su código.

## Historial de una rama privada

Primero domina el rebase simple del módulo 07. En una copia con tres commits privados, reserva una rama de respaldo. `git rebase -i HEAD~3` permite revisar las tres operaciones que se aplicarán. Con `reword` cambias un mensaje, con `fixup` incorporas una corrección al commit anterior. Compara `git diff respaldo HEAD` para comprobar si el contenido final sigue igual y `git log --oneline` para revisar el historial nuevo.

### Referencias oficiales

- [Referencia principal](https://git-scm.com/docs/git-bisect)
- [Referencia complementaria](https://git-scm.com/docs/git-log)
- [Submódulos de Git](https://git-scm.com/docs/gitsubmodules)
- [Rebase](https://git-scm.com/docs/git-rebase)
