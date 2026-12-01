# 05. Resolución de Conflictos — Git y GitHub

> **Nivel:** Intermedio (Módulo 05 de 13)  
> **Duración estimada:** 60–75 min  
> **Prerrequisitos:** Haber completado **Fundamentos (Módulos 01–04)**: commits, `git status -s`, ramas y `git merge`. **No requiere conocimientos previos de HTML, CSS ni JavaScript.**

---

## 1. Objetivos de aprendizaje y mapa de alcance

Al terminar este módulo serás capaz de:
1. Explicar por qué ocurre un **conflicto de fusión** (ambas ramas modificaron la misma región respecto a su ancestro común, o una modificó un archivo que la otra eliminó).
2. Interpretar con precisión los marcadores `<<<<<<<`, `=======` y `>>>>>>>`, así como las 3 etapas del índice (`1` base, `2` *ours/HEAD*, `3` *theirs/entrante*).
3. Resolver conflictos de forma limpia y segura: editar el archivo, verificar con `git diff`, marcar como resuelto con `git add <ruta>` y concluir con `git merge --continue` (o `git commit`).
4. Abortar una fusión iniciada desde un árbol limpio y verificar el resultado con `git status`.

### Clasificación de alcance del módulo

| Categoría | Conceptos en este módulo |
|---|---|
| **Obligatorio** | Causa de un conflicto (base común vs dos cambios incompatibles), marcadores `<<<<<<<` / `=======` / `>>>>>>>`, flujo completo (`editar` → `git add` → `git merge --continue`), `git merge --abort`, estado `UU` en `git status -s` |
| **Introducción conceptual** | Etapas del índice `1` (base), `2` (*ours*), `3` (*theirs*) con `git ls-files -u`, conflictos `add/add` (`AA`) y `modify/delete` (`UD`/`DU`) |
| **Ampliación opcional** | `git checkout --ours` / `--theirs` en casos puntuales, `merge.conflictStyle diff3` para ver también la versión base |
| **Contenido de módulos posteriores** | Conflictos durante `git rebase` o `git cherry-pick` (Módulos 07 y 10) |

---

## 2. ¿Por qué Git detiene un `merge` y pide ayuda?

Git compara cada rama con su ancestro común e intenta combinar sus cambios. Puede detenerse si no logra decidir cómo integrar el contenido o las rutas. Estos son tres casos que puedes reproducir con el laboratorio:
- Dos ramas editaron las **mismas líneas** (o líneas adyacentes) de forma diferente respecto a su **ancestro común** (`base`).
- Ambas ramas crearon un archivo nuevo con la **misma ruta y contenido diferente** (`add/add`).
- Una rama modificó un archivo y la otra lo eliminó (`modify/delete`).

También puede haber conflictos de rutas, por ejemplo, al renombrar el mismo archivo a destinos distintos. Empieza con `git status` para saber qué rutas requieren atención y con `git ls-files -u` para ver las versiones que existen en el índice. Una ruta en conflicto puede carecer de marcadores dentro del archivo. [Estrategias de fusión de Git](https://git-scm.com/docs/merge-strategies)

> **Analogía:** Si dos editores corrigen el mismo párrafo de un documento partiendo de un borrador base, la imprenta se detiene y coloca ambas propuestas una encima de otra para que tú decidas el texto final antes de imprimir.

---

## 3. Anatomía de los marcadores y las 3 etapas del índice

```text
<<<<<<< HEAD
timeout=15
=======
timeout=20
>>>>>>> feat/config
```

- **`<<<<<<< HEAD` hasta `=======`:** versión de tu rama actual (*ours*, etapa `2` del índice).
- **`=======` hasta `>>>>>>> feat/config`:** versión de la rama entrante (*theirs*, etapa `3` del índice).
- **Etapa `1` (base):** versión original del ancestro común (puedes consultarla con `git show :1:config.txt`, `:2:config.txt` y `:3:config.txt` o activando `git config --local merge.conflictStyle diff3`).

---

## 4. Protocolo seguro de resolución paso a paso

1. **Inspecciona:** `git status -s` muestra `UU config.txt` (*unmerged, both modified*) y `git ls-files -u` muestra las etapas `1`, `2`, `3`.
2. **Edita el archivo:** decide conservar `HEAD`, la rama entrante o combinar ambas, y **borra por completo** las líneas `<<<<<<<`, `=======` y `>>>>>>>`.
3. **Marca como resuelto:** ejecuta `git add config.txt`. Esto sustituye las 3 etapas de conflicto del índice por tu versión final.
4. **Verifica y concluye:** confirma que no queden rutas pendientes en `git status -s` y ejecuta `git merge --continue` (o `git commit`).
5. **Si prefieres cancelar:** ejecuta `git merge --abort` mientras la fusión siga abierta. Git intenta reconstruir el estado anterior. Si ya había cambios sin confirmar, algunos pueden ser difíciles de recuperar. Antes de fusionar, revisa `git status --short` y confirma los cambios que quieras conservar. En el módulo 06 aprenderás a guardarlos temporalmente con `stash`.

---

## 5. Diagrama de flujo del módulo

```mermaid
flowchart TD
    A["git merge feat/config"] --> B{"¿Choque en la misma ruta?"}
    B -- "No" --> C["Fusión automática completada"]
    B -- "Sí (estado UU)" --> D{"¿Continuar o cancelar?"}
    D -- "Cancelar" --> E["git merge --abort -> Intenta restaurar el estado previo"]
    D -- "Resolver" --> F["Editar archivo y quitar marcadores <<<<<<< ======= >>>>>>>"]
    F --> G["git add <archivo> -> Limpia etapas 1, 2 y 3 del índice"]
    G --> H["git merge --continue -> Crea commit de integración"]
```

---

## 6. Errores frecuentes y buenas prácticas

### Errores frecuentes
1. **Hacer `git add` sin borrar los marcadores:** Git aceptará el archivo como "resuelto" y guardará `<<<<<<< HEAD` dentro de tu proyecto.
2. **Olvidar `git add` tras editar:** `git merge --continue` fallará indicando que aún hay archivos sin resolver (`unmerged files`).
3. **Confundir `HEAD` y entrante durante un `rebase`:** en `merge`, `HEAD` es tu rama destino; en `rebase` (Módulo 07), los roles de *ours* y *theirs* se invierten.

### Buenas prácticas
- Ejecuta `git diff --check` antes de concluir un merge para detectar marcadores olvidados o espacios sobrantes.
- Activa `git config --local merge.conflictStyle diff3` (o `zdiff3`) si quieres ver también el bloque original de la base común (`|||||||`).

---

## 7. Laboratorio real seguro paso a paso (*offline*)

### Opción A — Windows PowerShell 5.1
```powershell
$ErrorActionPreference = 'Stop'
$lab = Join-Path $env:TEMP ("lab-git-conflicto-" + [guid]::NewGuid().ToString("N"))
New-Item -ItemType Directory -Path $lab | Out-Null
Set-Location $lab

git init -b main
git config --local user.name "Estudiante"
git config --local user.email "estudiante@ejemplo.local"

Set-Content -Path "config.txt" -Value "timeout=10" -Encoding utf8
git add config.txt
git commit -m "chore: timeout base 10"

# Rama entrante cambia timeout a 20
git switch -c feat/timeout-20
Set-Content -Path "config.txt" -Value "timeout=20" -Encoding utf8
git add config.txt
git commit -m "feat: sube timeout a 20"

# main cambia timeout a 15
git switch main
Set-Content -Path "config.txt" -Value "timeout=15" -Encoding utf8
git add config.txt
git commit -m "fix: ajusta timeout a 15"

# Provocar conflicto controlado (git merge devolverá salida distinta de 0)
git merge feat/timeout-20
git status -s
git ls-files -u

# Resolver acordando timeout=20, preparar y concluir sin abrir editor (equivalente a git merge --continue)
Set-Content -Path "config.txt" -Value "timeout=20" -Encoding utf8
git add config.txt
git commit --no-edit
if ($LASTEXITCODE -ne 0) { throw "Falló git commit --no-edit" }
git show -s --format=%P HEAD
```

### Opción B — Git Bash / Linux / macOS
```bash
set -e
lab="$(mktemp -d)"
cd "$lab"

git init -b main
git config --local user.name "Estudiante"
git config --local user.email "estudiante@ejemplo.local"

printf "timeout=10\n" > config.txt
git add config.txt
git commit -m "chore: timeout base 10"

git switch -c feat/timeout-20
printf "timeout=20\n" > config.txt
git add config.txt
git commit -m "feat: sube timeout a 20"

git switch main
printf "timeout=15\n" > config.txt
git add config.txt
git commit -m "fix: ajusta timeout a 15"

# Esperamos conflicto (no abortar el script en esta línea)
git merge feat/timeout-20 || true
git status -s
git ls-files -u

printf "timeout=20\n" > config.txt
git add config.txt
git commit --no-edit
git show -s --format=%P HEAD
```

---

## 8. Ejercicios, retos y autoevaluación

1. **Diagnóstico:** En un conflicto, `git ls-files -u` muestra tres líneas para `config.txt` con números `1`, `2` y `3`. ¿Qué representa cada número?
2. **Reto práctico:** Repite el laboratorio hasta el punto de conflicto y prueba `git merge --abort`. Comprueba con `git status -s` y `Get-Content config.txt` / `cat config.txt` que el archivo volvió intacto a `timeout=15`.
3. **Autoevaluación:**
   - ¿Qué comando marca un archivo conflictivo como resuelto en el índice?
   - Si en `git status -s` aparece `DU compat.txt` (*deleted by us, updated by them*), ¿qué tipo de conflicto ocurrió?

---

## 9. Solucionario separado

- **Pregunta 1:** `1` es el **ancestro común** (*base*), `2` es la versión de tu rama actual (**ours / `HEAD`**) y `3` es la versión de la rama entrante (**theirs**).
- **Reto 2:** `git merge --abort` limpia el estado de fusión pendiente (`MERGE_HEAD`), restaura `config.txt` a `timeout=15` y deja el árbol limpio.
- **Autoevaluación 3:** `git add <archivo>` marca la ruta como resuelta en el índice. `DU` indica un conflicto **`modify/delete`**: tu rama eliminó el archivo mientras la otra rama lo modificó.

---

## 10. Resumen, hoja de referencia y referencias oficiales

| Comando | Finalidad |
|---|---|
| `git status -s` | Identifica archivos en conflicto (`UU`, `AA`, `DU`, `UD`) |
| `git ls-files -u` | Muestra las etapas `1` (base), `2` (*ours*) y `3` (*theirs*) |
| `git add <archivo>` | Registra la resolución final en el índice |
| `git merge --continue` | Finaliza la integración creando el commit de mezcla |
| `git merge --abort` | Cancela la fusión en curso e intenta restaurar el estado previo |

- [Documentación oficial de `git-merge` (How conflicts are presented)](https://git-scm.com/docs/git-merge#_how_conflicts_are_presented)
- [Documentación oficial de `git-ls-files`](https://git-scm.com/docs/git-ls-files)
- Práctica interactiva asociada: [Ejercicio 10 — Resolución de Conflictos](../../Ejercicios/Intermedio/09-resolucion-de-conflictos/index.html)

## Ampliación de dominio: Conflictos de rutas y contenido

En add/add ambas ramas crean la misma ruta; en modify/delete una modifica y otra elimina. La etapa 1 es la base común, 2 corresponde a nuestra versión y 3 a la otra durante un merge normal. Una etapa puede faltar. diff3 muestra además la base.

```bash
git ls-files -u
```

**Reto autónomo:** Desde un commit sin notas.txt, crea dos ramas, añade notas.txt con textos distintos en cada una y confirma. Fusiona conservando ambos textos. Repite con una ruta que una rama elimina y otra modifica.

Utiliza el entorno temporal de la guía. Los comandos Git son comunes a PowerShell y Git Bash; crea o edita los archivos con tu editor. Ejecuta una línea por vez y detente ante errores.

### Pistas progresivas

1. **Conceptual.** En add/add la ruta no existía en la base. En modify/delete una punta la quitó y la otra editó su contenido.
2. **Herramienta.** Inspecciona etapas con `git ls-files -u` y rutas con `git status --short`.
3. **Procedimiento.** Decide si la ruta se conserva según el requisito, prepara y comprueba que desaparecen sus etapas del índice.

### Solución razonada y criterio de aprobación

Antes de editar consulta git status y git ls-files -u. Para conservar ambos textos, edita la ruta, retira marcadores y ejecuta git add notas.txt. En modify/delete decide conservar con git add o eliminar con git rm según el requisito. Comprueba git diff --cached y concluye con git commit. Si no puedes decidir, git merge --abort mientras el merge siga abierto.

Entrega evidencias equivalentes y explica por qué son correctas. [Referencia oficial](https://git-scm.com/docs/git-merge).
