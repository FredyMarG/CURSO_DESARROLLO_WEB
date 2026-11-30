# GUÍA DE ESTUDIO — Módulo 07: Rebase e Historial Limpio

**Curso:** CURSO_DESARROLLO_WEB  
**Bloque:** 0 · Git y GitHub Profesional  
**Modalidad:** Autodidacta y práctica  
**Objetivo:** Comprende qué hace git rebase frente a git merge, cómo limpiar commits con rebase interactivo (-i) y la regla de oro de no reescribir historia pública.

> Esta guía acompaña al módulo interactivo `GIT y GITHUB/Intermedio/07-rebase-e-historial-limpio/index.html`. Practica cada comando directamente en tu terminal o en los simuladores del curso.

## Qué debes poder hacer

- **Nivel y dificultad** · Intermedio · alta.
- **Prerrequisitos** · Ramas divergentes, merges y conflictos.
- **Objetivo y competencia** · Explicar cómo cambian los commits al reproducir una serie sobre otra base.
- **Evidencia de aprendizaje** · Anota el identificador de `HEAD` antes del rebase de una rama privada de práctica. Al terminar, `git log --graph --oneline --all` debe mostrar la nueva base. Comprueba el contenido final y compara los identificadores cuando Git haya tenido que recrear commits.

## 1. ¿Qué hace git rebase?

`git rebase main` toma los commits de tu rama actual y los **reaplica uno por uno** encima del último commit de `main`, dejando un historial totalmente lineal.
        
```bash
git switch feat/perfil
git rebase main
# Si hay conflictos: resuelve, git add ., git rebase --continue
```

## 2. Merge vs Rebase: ¿cuál elegir?

| Criterio | git merge | git rebase |
| --- | --- | --- |
| Historial | Conserva bifurcaciones y merge commits | Lineal, limpio, sin merge commits |
| Hashes de commits | No los modifica | Crea hashes nuevos para los commits movidos |
| Seguridad en ramas compartidas | Alta | Peligrosa si otros ya bajaron esa rama |

## 3. La regla de oro del Rebase

**Nunca hagas rebase sobre una rama pública/compartida (como `main`)** que otras personas ya clonaron o de la que sacaron ramas.
        Úsalo únicamente sobre **tu rama local personal** antes de abrir un Pull Request.

## 4. Rebase interactivo: squash y reword

Si hiciste 4 commits pequeños ("wip", "fix typo", "casi listo"), puedes unirlos en uno solo antes del PR:
        
```bash
git rebase -i HEAD~3
# En el editor:
# pick   a1b2c3d feat: crea formulario
# squash d4e5f60 fix typo
# squash 071829a ajuste css
```

## 5. Evitar merge commits innecesarios al hacer pull

```bash
# Descarga lo remoto y coloca tus commits locales encima
git pull --rebase origin main
```

        Es muy usado para mantener limpio tu historial antes de hacer push.

## 6. Bonus: copiar un commit puntual con cherry-pick

¿Necesitas traer un solo fix de otra rama sin fusionar toda la rama?
        
```bash
git switch main
git cherry-pick <hash-del-commit>
```

## 7. Diagrama de flujo del módulo

```mermaid
flowchart TD
    A[Identifica la nueva base] --> B[Guarda referencia de respaldo]
    B --> C[Reproduce los cambios privados]
    C --> D[Compara contenido y revisiones]
```

## 8. Práctica guiada paso a paso

1. Abre la terminal integrada de VS Code dentro de una carpeta de práctica.
2. Ejecuta `git status` antes y después de cada comando para observar cómo cambia el estado.
3. Prueba los ejemplos de este módulo en una rama temporal antes de aplicarlos a tu repositorio principal.
4. Verifica los resultados en el **Simulador Interactivo** y en el **Quiz** del módulo.

## 9. Autoevaluación rápida

- **1. ¿Qué efecto visual tiene git rebase sobre el historial?**
  - Respuesta correcta: **Crea un historial lineal reubicando tus commits encima de la rama base** — Correcto: rebase reaplica tus commits sobre la punta de la rama base.
- **2. ¿Por qué NO debes hacer rebase de main después de que otros ya hicieron pull?**
  - Respuesta correcta: **Porque cambia los hashes y desincroniza el historial del equipo** — Exacto: reescribir historia pública rompe la sincronía de los demás.
- **3. En git rebase -i, ¿qué acción une un commit con el anterior?**
  - Respuesta correcta: **squash** — Correcto: squash fusiona el commit con el previo.

## 10. Checklist de finalización

- [ ] Comprendí los conceptos clave de **Rebase e Historial Limpio**.
- [ ] Ejecuté los comandos en terminal sin errores.
- [ ] Completé el Quiz y el Laboratorio interactivo del módulo.
- [ ] Estoy listo para avanzar al siguiente módulo del bloque Git y GitHub.

## 11. Práctica interactiva recomendada
- Practica `squash`, `drop` y limpieza de historial en **Ejercicio 12 — Rebase Interactivo y Pull Request** (`GIT y GITHUB/Ejercicios/Intermedio/12-rebase-y-preparacion-de-pull-requests/index.html`).

## Reproducir una serie de cambios

Un rebase cambia los padres de los commits recreados; cambia por ello su identidad. `git rebase --onto nueva antigua tema` reproduce lo seleccionado tras `antigua` sobre `nueva`. Guarda una rama de respaldo local para comparar y recuperar.

### Operaciones y diagnóstico

En `git rebase -i HEAD~3`, `pick` conserva; `reword` edita el mensaje; `edit` pausa; `squash` combina cambios y permite ajustar mensajes; `fixup` absorbe descartando el mensaje; `drop` quita la entrada. Reordenar puede alterar dependencias. `git commit --fixup <id>` junto a `rebase -i --autosquash` coloca una corrección junto al commit objetivo.

### Criterio profesional

Ante un conflicto, inspecciona los archivos, prepara la resolución y usa `--continue`. `--skip` omite el commit actual y puede perder su cambio; `--abort` vuelve al estado previo. Usa `git range-diff` para revisar series equivalentes y sigue las reglas de coordinación si la rama ya fue compartida.

### Laboratorio y comprobación

En una rama privada de práctica crea tres commits con contenidos diferenciados. Guarda una rama de respaldo y reordena solo dos independientes. Une una corrección con fixup y compara `git diff respaldo HEAD`, el número de commits y los mensajes. Explica cualquier diferencia en el árbol final.

### Reto

¿Por qué un parche equivalente puede tener otro hash?

### Solucionario del reto

Un commit registra padres, árbol y metadatos. Un padre distinto basta para cambiar la identidad.

### Referencias oficiales

- [Referencia principal](https://git-scm.com/docs/git-rebase)
- [Referencia complementaria](https://git-scm.com/docs/git-range-diff)
