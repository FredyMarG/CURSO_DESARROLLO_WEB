# 06. Deshacer Cambios y Stash — Git y GitHub

> **Nivel:** Intermedio (Módulo 06 de 13)  
> **Duración estimada:** 60–75 min  
> **Prerrequisitos:** Haber completado los **Módulos 01–05** (working directory, staging area, `HEAD`, ramas y conflictos). **No requiere conocimientos previos de HTML, CSS ni JavaScript.**

---

## 1. Objetivos de aprendizaje y mapa de alcance

Al terminar este módulo serás capaz de:
1. Elegir el comando exacto para deshacer cambios según **dónde vive el cambio** (disco, índice o historial) y **si el historial ya es compartido o privado**.
2. Guardar borradores temporales de forma limpia con `git stash push -u`, inspeccionarlos (`git stash list`, `git stash show -p`) y recuperarlos sin perder respaldo (`apply` vs `pop`).
3. Retirar archivos del índice con `git restore --staged` sin perder ediciones físicas, y comprender el riesgo irreversible de `git restore --worktree` sobre cambios no confirmados.
4. Diferenciar los tres modos de `git reset` (`--soft`, `--mixed`, `--hard`) frente a `git revert` (seguro para ramas compartidas).
5. Rescatar commits privados tras un `reset` accidental mediante `git reflog`.

### Clasificación de alcance del módulo

| Categoría | Conceptos en este módulo |
|---|---|
| **Obligatorio** | `git stash push -u`, `git stash list`, `git stash apply` vs `pop`, `git restore --staged -- <ruta>`, `git restore --worktree -- <ruta>`, `git commit --amend` (solo privado), `git reset --soft / --mixed / --hard`, `git revert`, `git reflog` |
| **Introducción conceptual** | `git stash show -p 'stash@{0}'`, `git stash branch <nombre> 'stash@{0}'`, caducidad local del `reflog` |
| **Ampliación opcional** | `git reset HEAD -- <ruta>` como forma clásica de copiar al índice la versión de `HEAD`, equivalente a `git restore --staged -- <ruta>` para esa ruta |
| **Contenido de módulos posteriores** | Reescritura lineal con `git rebase` (Módulo 07), selección puntual con `git cherry-pick` (Módulo 10) |

---

## 2. Regla de oro: ¿dónde está el cambio y ya se publicó?

| Dónde está el error | ¿Ya se subió a rama compartida? | Comando recomendado | ¿Reescribe historial? |
|---|---|---|---|
| Editado en disco (sin `add`) | No | `git restore --worktree -- <ruta>` (descarta cambios locales) | No |
| Preparado en Staging (`git add`) | No | `git restore --staged -- <ruta>` (conserva tus ediciones en disco) | No |
| Trabajo a medias para cambiar de rama | No | `git stash push -u -m "wip: ..."` | No |
| Último commit privado (mensaje o archivo) | **No** | `git commit --amend` | Sí (solo el último commit local) |
| Últimos commits privados | **No** | `git reset --soft` / `--mixed` / `--hard` | Sí (mueve la rama atrás) |
| Commit **ya publicado y compartido** | **Sí** | `git revert <hash>` | **No** (crea un commit inverso nuevo) |

---

### Práctica guiada: elegir la versión que se copia al índice

En un repositorio temporal, con identidad ficticia local, confirma `texto.txt` con el contenido `padre` y vuelve a confirmarlo con `actual`. Luego guarda `borrador` en el disco y prepáralo con `git add -- texto.txt`. Estos pasos funcionan en PowerShell y Git Bash. Usa un editor para escribir los tres contenidos.

Antes de ejecutar cada comando, predice qué contenido se leerá con `git show :texto.txt`. Esa sintaxis lee el índice. Compara también `git diff --staged -- texto.txt` y abre el archivo en el editor para comprobar el disco.

| Comando | Contenido esperado en el índice | Por qué |
| --- | --- | --- |
| `git reset HEAD~1 -- texto.txt` | `padre` | Usa como fuente el padre de HEAD. El cambio contra HEAD sigue preparado. |
| `git restore --staged -- texto.txt` | `actual` | Con `--staged` y sin `--source`, la fuente predeterminada es HEAD. |
| `git reset HEAD -- texto.txt` | `actual` | Usa la misma fuente que el restore de la fila anterior. |

Los tres comandos apuntan a una ruta. El disco conserva `borrador` y HEAD permanece en el segundo commit. Entrega las tres lecturas del índice y comprueba que al final `git diff --staged -- texto.txt` no muestra cambios, mientras `git diff -- texto.txt` sí muestra el borrador.

## 3. `git stash`: guardar borradores sin ensuciar commits

```bash
# Guardar cambios rastreados Y archivos nuevos no rastreados (-u), evitando ignorados
git stash push -u -m "wip: borrador de configuracion"

# Ver entradas guardadas
git stash list

# Inspeccionar el parche de la entrada más reciente (entrecomillar en PowerShell)
git stash show -p 'stash@{0}'

# Recuperar conservando copia de respaldo (recomendado para verificar primero)
git stash apply

# Recuperar y borrar la entrada de la pila si aplica sin conflictos
git stash pop
```

---

## 4. `git reset` (`--soft`, `--mixed`, `--hard`) vs `git revert`

| Comando | ¿Mueve `HEAD` / rama? | ¿Actualiza el Índice (Staging)? | ¿Toca el Directorio de trabajo? |
|---|---|---|---|
| `git reset --soft HEAD~1` | Sí | **No** (deja los cambios preparados) | **No** |
| `git reset --mixed HEAD~1` *(por defecto)* | Sí | **Sí** (los saca del índice) | **No** (conserva ediciones en disco) |
| `git reset --hard HEAD~1` | Sí | **Sí** | **Sí** (alinea rutas rastreadas al commit destino; ¡descarta ediciones sin commit!) |
| `git revert <hash>` | Avanza con **nuevo commit** | Sí (prepara la inversión) | Sí (aplica la inversión limpia) |

> **Precaución:** `--hard` puede sobrescribir o retirar rutas no rastreadas si colisionan con archivos del commit destino. Las ediciones que **nunca** confirmaste ni guardaste en `stash` pueden ser irrecuperables.

---

## 5. `git reflog`: tu red de seguridad local

Git registra localmente cada movimiento de `HEAD` (`commit`, `switch`, `reset`, `merge`, `rebase`) durante semanas en el **reflog**:

```bash
# Ver historial local de movimientos de HEAD
git reflog

# Recuperar un commit perdido tras reset --hard sin alterar el estado actual
git branch rescate <hash-previo>
```

---

## 6. Diagrama de decisión de recuperación

```mermaid
flowchart TD
    A["Necesito deshacer o apartar un cambio"] --> B{"¿Ya fue publicado en rama compartida?"}
    B -- "Sí" --> C["git revert <hash> -> Crea commit inverso sin reescribir historia"]
    B -- "No (solo local)" --> D{"¿Dónde está el cambio?"}
    D -- "Solo en disco o índice" --> E["git restore --staged / git stash push -u"]
    D -- "En commits privados" --> F["git reset --soft / --mixed (o --hard tras verificar)"]
    F --> G{"¿Moviste HEAD por error?"}
    G -- "Sí" --> H["git reflog -> git branch rescate <hash>"]
```

---

## 7. Laboratorio real seguro paso a paso (*offline*)

### Opción A — Windows PowerShell 5.1
```powershell
$ErrorActionPreference = 'Stop'
$lab = Join-Path $env:TEMP ("lab-git-rescate-" + [guid]::NewGuid().ToString("N"))
New-Item -ItemType Directory -Path $lab | Out-Null
Set-Location $lab

git init -b main
git config --local user.name "Estudiante"
git config --local user.email "estudiante@ejemplo.local"

Set-Content -Path "app.txt" -Value "v1" -Encoding utf8
git add app.txt
git commit -m "chore: base v1"

# 1. Stash con archivo nuevo (-u) y recuperación con apply
Set-Content -Path "app.txt" -Value "borrador" -Encoding utf8
Set-Content -Path "notas.txt" -Value "pendiente" -Encoding utf8
git stash push -u -m "wip: borrador"
git status -s
git stash show -p 'stash@{0}'
git stash apply
git stash list   # Sigue existiendo la entrada de respaldo

# 2. Simular reset --hard accidental y rescatar con reflog
git add app.txt notas.txt
git commit -m "feat: cambio importante"
git reset --hard HEAD~1
git reflog -n 5
# Crea rama rescate apuntando a HEAD@{1} (el commit previo al reset)
git branch rescate 'HEAD@{1}'
git log --oneline rescate
```

### Opción B — Git Bash / Linux / macOS
```bash
set -e
lab="$(mktemp -d)"
cd "$lab"

git init -b main
git config --local user.name "Estudiante"
git config --local user.email "estudiante@ejemplo.local"

printf "v1\n" > app.txt
git add app.txt
git commit -m "chore: base v1"

# 1. Stash con -u y apply
printf "borrador\n" > app.txt
printf "pendiente\n" > notas.txt
git stash push -u -m "wip: borrador"
git status -s
git stash show -p 'stash@{0}'
git stash apply
git stash list

# 2. Reset --hard accidental y rescate con reflog
git add app.txt notas.txt
git commit -m "feat: cambio importante"
git reset --hard HEAD~1
git reflog -n 5
git branch rescate 'HEAD@{1}'
git log --oneline rescate
```

---

## 8. Ejercicios, retos y autoevaluación

1. **Predicción:** Preparaste `.env` por error con `git add .env` (aún sin commit). ¿Qué comando lo retira del índice sin borrarlo de tu carpeta?
2. **Reto práctico:** Después del laboratorio anterior, comprueba con `git status --short --branch` que sigues en `main` y tienes el árbol limpio. Cambia a `rescate` con `git switch rescate`. Predice cómo quedarán `app.txt`, `notas.txt` y el historial tras `git revert --no-edit HEAD`. Comprueba tu predicción con `git status --short --branch`, `git ls-tree --name-only HEAD` y `git log --oneline -3`. La opción `--no-edit` acepta el mensaje generado por Git sin abrir un editor.
3. **Autoevaluación:**
   - ¿Por qué en PowerShell conviene escribir `'stash@{0}'` o `'HEAD@{1}'` entre comillas simples?
   - ¿Qué diferencia hay entre `git reset --soft HEAD~1` y `git reset --mixed HEAD~1`?

---

## 9. Solucionario separado

- **Pregunta 1:** `git restore --staged -- .env` (o `git rm --cached .env` si aún no existe ningún commit en el repositorio).
- **Reto 2:** La rama `rescate` queda limpia, `app.txt` vuelve al contenido `v1` y `notas.txt` desaparece porque fue añadido por el commit revertido. El historial conserva el commit original debajo del nuevo commit de reversión. `main` sigue apuntando a la base. En otros historiales, los cambios posteriores pueden causar un conflicto al invertir el parche.
- **Autoevaluación 3:** En PowerShell las llaves `{` y `}` tienen significado especial de bloque de script; entrecomillar `'stash@{0}'` evita errores de sintaxis. `--soft` conserva los cambios preparados en el índice; `--mixed` los retira del índice dejándolos modificados en el directorio de trabajo.

---

## 10. Resumen, hoja de referencia y referencias oficiales

| Comando | Efecto principal |
|---|---|
| `git restore --staged -- <ruta>` | Saca cambios del índice sin tocar el archivo en disco |
| `git stash push -u -m "msg"` | Guarda cambios rastreados y no rastreados en pila |
| `git stash apply` / `pop` | Aplica el último stash (conservando o retirando la entrada) |
| `git reset --soft / --mixed / --hard HEAD~1` | Retrocede una rama privada conservando o descartando áreas |
| `git revert <hash>` | Crea un commit inverso seguro para historial público |
| `git reflog` | Lista movimientos recientes de `HEAD` para rescate |

- [Documentación oficial de `git-restore`](https://git-scm.com/docs/git-restore)
- [Documentación oficial de `git-reset`](https://git-scm.com/docs/git-reset)
- [Documentación oficial de `git-stash`](https://git-scm.com/docs/git-stash)
- Práctica interactiva asociada: [Ejercicio 12 — Recuperación con Stash, Reset y Reflog](../../Ejercicios/Intermedio/11-recuperacion-con-stash-reset-y-reflog/index.html)

## Ampliación de dominio: Elegir cómo recuperar trabajo

Restore --staged cambia el índice, no el disco. Reset --soft mueve HEAD; --mixed también reinicia el índice; --hard además cambia el disco y puede perder cambios. Revert crea un nuevo commit inverso. Stash apply conserva la entrada, pop intenta eliminarla si la aplicación tiene éxito.

```bash
git reflog
```

**Reto autónomo:** En una copia temporal con dos commits A y B, crea una rama respaldo en B. Ejecuta git reset --soft HEAD~1. Predice HEAD, índice y disco; recupera B. Después practica stash con un archivo nuevo usando -u.

Utiliza el entorno temporal de la guía. Los comandos Git son comunes a PowerShell y Git Bash; crea o edita los archivos con tu editor. Ejecuta una línea por vez y detente ante errores.

### Pistas progresivas

1. **Conceptual.** Separa el movimiento de la rama de las copias del índice y disco.
2. **Herramienta.** Compara `git reflog`, `git diff --staged` y `git status --short`.
3. **Procedimiento.** Registra la punta original y comprueba que restaurarla con la rama de respaldo no borra la entrada de stash.

### Solución razonada y criterio de aprobación

HEAD vuelve a A y el índice y disco conservan B. git reset --soft respaldo recupera la punta B; verifica status y log. git stash push -u guarda también archivos no rastreados; git stash apply recupera sin borrar el respaldo. Reflog es local y caduca; no garantiza recuperación de cambios nunca guardados.

Entrega evidencias equivalentes y explica por qué son correctas. [Referencia oficial](https://git-scm.com/docs/git-reset).
