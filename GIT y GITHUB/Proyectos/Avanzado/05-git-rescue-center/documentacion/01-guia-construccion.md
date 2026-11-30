# Proyecto 05 · Git Rescue Center

> **Nivel:** Avanzado (tras completar los Módulos 06 y 10: Deshacer cambios, Stash, Reflog, Bisect y Worktree)  
> **Prerrequisitos:** Dominar `git status`, `git diff --cached`, `git restore --staged`, `git reset`, `git revert`, `git stash` y `git reflog`. **No requiere conocimientos de HTML, CSS ni JavaScript.**

---

## 1. Propósito del proyecto

En este proyecto diagnosticarás **9 incidentes reales simulados** en `index.html` (eliminaciones preparadas, commits perdidos tras `reset`, push rechazado, rebase interrumpido, etc.), aplicando primero diagnóstico no destructivo y luego la recuperación exacta.

---

## 2. Protocolo seguro de rescate en terminal Git

Antes de ejecutar cualquier comando de recuperación en una carpeta temporal:
1. **Respaldo preventivo:** crea una rama de respaldo (`git branch backup-rescate`) para no perder referencias actuales.
2. **Diagnóstico no destructivo:** ejecuta `git status -s`, `git diff --cached --name-status`, `git branch -vv`, `git remote -v` y `git reflog`.
3. **Recuperación selectiva según el incidente:**
   - Archivo retirado del índice por error (`D`): `git restore --staged -- <archivo>`.
   - Commit perdido tras `git reset --hard`: `git switch -c rescate <hash-del-reflog>`.
   - Push rechazado no *fast-forward*: `git fetch origin` e integración antes de volver a publicar.
   - Rebase interrumpido: inspecciona conflictos o recupera el estado previo con `git rebase --abort` / `git reflog`.

---

## 3. Criterios de verificación

- [ ] Resuelves los incidentes del centro conservando la evidencia inicial y final en `index.html`.
- [ ] Diferencias cuándo usar `git restore`, `git revert`, `git reset` y `git reflog` sin perder trabajo.
- [ ] **Ampliación opcional (solo tras estudiar HTML, CSS y JavaScript):** los escenarios internos están modelados en `Recursos/JS/git-rescue.js` como referencia opcional para cursos posteriores.
