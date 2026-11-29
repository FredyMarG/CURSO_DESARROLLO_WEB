# GUÍA DE ESTUDIO — Módulo 10: Git Avanzado (Bisect, Worktree, Blame y Grep)

**Curso:** CURSO_DESARROLLO_WEB  
**Bloque:** 0 · Git y GitHub Profesional  
**Modalidad:** Autodidacta y práctica  
**Objetivo:** Localiza regresiones mediante búsqueda binaria (`git bisect`), audita líneas con `blame`/`grep`, trabaja múltiples ramas simultáneas con `worktree` y combina commits selectivos con `cherry-pick`.

> Esta guía amplía los módulos previos y se practica en `GIT y GITHUB/Ejercicios/05. Cherry-Pick y Git Bisect/index.html`.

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
# Crea una carpeta paralela apuntando a la rama main
git worktree add ../curso-hotfix main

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
- [ ] Practiqué `cherry-pick` y `bisect` en el Ejercicio 05 de Git.
