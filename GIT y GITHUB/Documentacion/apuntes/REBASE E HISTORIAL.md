# 07. Rebase e Historial Limpio — Git y GitHub

> **Nivel:** Intermedio (Módulo 07 de 13)  
> **Duración estimada:** 60–75 min  
> **Prerrequisitos:** Haber completado los **Módulos 01–06** (ramas, `merge`, conflictos y recuperación con `reflog`). **No requiere conocimientos previos de HTML, CSS ni JavaScript.**

---

## 1. Objetivos de aprendizaje y mapa de alcance

Al terminar este módulo serás capaz de:
1. Explicar qué hace `git rebase` internamente (reaplica commits privados sobre una nueva base, generando **nuevos hashes**) y en qué se diferencia de `git merge`.
2. Aplicar la **regla de oro del rebase**: nunca reescribir commits ya publicados en ramas compartidas (`main` o ramas de equipo).
3. Ordenar y limpiar commits privados antes de abrir un Pull Request mediante `git rebase -i` (`pick`, `reword`, `squash`, `fixup`, `drop`) y comparar la equivalencia final con `git diff`.
4. Usar `git push --force-with-lease` con seguridad cuando necesites actualizar una rama **propia** tras un rebase privado.

### Clasificación de alcance del módulo

| Categoría | Conceptos en este módulo |
|---|---|
| **Obligatorio** | Qué es `git rebase <base>`, por qué cambian los hashes, `merge` vs `rebase`, regla de no reescribir historia compartida, rebase interactivo (`pick`, `reword`, `squash`, `fixup`, `drop`), `git rebase --continue` / `--abort`, rama de respaldo previa |
| **Introducción conceptual** | `git push --force-with-lease` vs `--force`, inversión de *ours* y *theirs* durante un conflicto de rebase, `git range-diff` |
| **Ampliación opcional** | `git commit --fixup <hash>` + `git rebase -i --autosquash` |
| **Contenido de módulos posteriores** | Pull Requests y revisión de equipo (Módulo 08), rebase interactivo avanzado y submódulos (Módulo 10) |

---

## 2. ¿Qué es `git rebase` y cómo cambia el grafo?

Cuando tu rama `feat/api` nació de `A` y `main` avanzó a `D`, tienes dos formas de actualizar `feat/api`:
- **`git merge main`:** conserva el punto de bifurcación `A` y crea un commit de fusión con dos padres (`B` y `D`).
- **`git rebase main`:** toma tus commits privados (`B`, `C`), los **recalcula uno por uno encima de `D`** creando nuevos commits (`B′`, `C′`) con nuevo hash, logrando un historial lineal.

> **Analogía:** `merge` es añadir un apéndice al libro explicando cómo se unieron dos borradores; `rebase` es pasar en limpio tus páginas nuevas colocándolas al final de la edición más reciente del libro.

---

## 3. Regla de oro y seguridad en ramas compartidas

**Nunca hagas rebase de commits que ya compartiste en `main` o en una rama donde otros trabajan.** Al cambiar los hashes (`B` → `B′`), el historial de tus compañeros queda divergente respecto al tuyo.

- Si tu propia rama ya está publicada y acordaste reescribirla, `git push --force-with-lease` exige que la punta remota coincida con el valor esperado. En la forma abreviada, ese valor sale de tu referencia de seguimiento local, como `origin/feat/api`. Un `fetch` automático puede actualizarla antes de que revises los commits recibidos.
- Si el equipo autoriza reescribir una rama personal, captura y revisa su SHA remoto antes del rebase. La forma explícita `--force-with-lease=refs/heads/feat/api:SHA_REVISADO` fija la expectativa en ese SHA. Si la rama remota cambió, inspecciona el historial entrante antes de decidir. Para practicar sin reescribir el remoto, compara ambos historiales en local. [Manual de git push](https://git-scm.com/docs/git-push)
- Antes de reescribir una rama importante, crea una referencia temporal de respaldo: `git branch respaldo-antes-rebase`.

---

## 4. Rebase interactivo (`git rebase -i`): limpiar antes de entregar

Parte de una rama privada con este historial lineal: `A ← B ← C ← D (HEAD)`. `A` es el commit base y `B`, `C` y `D` son los tres que vas a editar. Comprueba el orden con `git log --oneline -4` y que `git rev-parse HEAD~3` identifica a `A`. Con solo tres commits en todo el repositorio, ese tercer antepasado no existe.

En ese estado, `git rebase -i HEAD~3` abre tu editor con `B`, `C` y `D` para asignarles acciones. La lista va del más antiguo al más reciente y deja fuera el commit base:

| Acción | Qué hace |
|---|---|
| `pick` (`p`) | Conserva el commit tal como está |
| `reword` (`r`) | Conserva los cambios pero te permite editar el mensaje |
| `squash` (`s`) | Fusiona el commit con el anterior y te deja combinar ambos mensajes |
| `fixup` (`f`) | Fusiona el commit con el anterior y **descarta** su mensaje (ideal para correcciones menores) |
| `drop` (`d`) | Elimina por completo ese commit del historial |

---

## 5. Diagrama de decisión: `merge` vs `rebase`

```mermaid
flowchart TD
    A["Tu rama feat/api divergió de main"] --> B{"¿La rama es privada (solo tuya)?"}
    B -- "No (compartida / main)" --> C["Usa git merge o git revert. Prohibido rebase."]
    B -- "Sí (privada)" --> D["Crea respaldo: git branch respaldo"]
    D --> E["git rebase main (o git rebase -i HEAD~n)"]
    E --> F{"¿Conflicto al reaplicar?"}
    F -- "Sí" --> G["Editar -> git add -> git rebase --continue (o --abort)"]
    F -- "No" --> H["Verificar equivalencia con git diff respaldo HEAD"]
```

---

## 6. Errores frecuentes y buenas prácticas

### Errores frecuentes
1. **Confundir `ours` y `theirs` durante un rebase:** al hacer `git rebase main` estando en `feat/api`, Git coloca primero `HEAD` en `main` (ese es `ours`) y reaplica tus commits encima (`theirs`).
2. **Hacer `drop` de un commit que contenía código necesario:** verifica siempre el resultado final con `git diff respaldo HEAD`.
3. **Ejecutar `git rebase` con cambios sin confirmar:** limpia o guarda en `stash` antes de iniciar.

### Buenas prácticas
- Crea `git branch respaldo` antes de un `rebase -i` complejo y bórrala con `git branch -D respaldo` solo después de comprobar `git diff respaldo HEAD`.
- Mantén tus commits atómicos desde el inicio para reducir la necesidad de reescribir.

---

## 7. Laboratorio real seguro paso a paso (*offline*)

### Opción A — Windows PowerShell 5.1
```powershell
$ErrorActionPreference = 'Stop'
$lab = Join-Path $env:TEMP ("lab-git-rebase-" + [guid]::NewGuid().ToString("N"))
New-Item -ItemType Directory -Path $lab | Out-Null
Set-Location $lab

git init -b main
git config --local user.name "Estudiante"
git config --local user.email "estudiante@ejemplo.local"

Set-Content -Path "base.txt" -Value "inicio" -Encoding utf8
git add base.txt
git commit -m "chore: base"

# 1. Crea rama privada feat/api con un commit
git switch -c feat/api
Set-Content -Path "api.txt" -Value "endpoint v1" -Encoding utf8
git add api.txt
git commit -m "feat: agrega endpoint"

# 2. Mientras tanto, main avanza con otro archivo
git switch main
Set-Content -Path "docs.txt" -Value "guia" -Encoding utf8
git add docs.txt
git commit -m "docs: agrega guia"

# 3. Vuelve a feat/api, crea respaldo y ejecuta rebase sobre main
git switch feat/api
git branch respaldo
git rebase main
if ($LASTEXITCODE -ne 0) { throw "Falló git rebase" }

# 4. Comprueba historial lineal y equivalencia de contenido en api.txt
git log --oneline --graph --all
git diff respaldo..HEAD -- api.txt
```

### Opción B — Git Bash / Linux / macOS
```bash
set -e
lab="$(mktemp -d)"
cd "$lab"

git init -b main
git config --local user.name "Estudiante"
git config --local user.email "estudiante@ejemplo.local"

printf "inicio\n" > base.txt
git add base.txt
git commit -m "chore: base"

git switch -c feat/api
printf "endpoint v1\n" > api.txt
git add api.txt
git commit -m "feat: agrega endpoint"

git switch main
printf "guia\n" > docs.txt
git add docs.txt
git commit -m "docs: agrega guia"

git switch feat/api
git branch respaldo
git rebase main

git log --oneline --graph --all
git diff respaldo..HEAD -- api.txt
```

---

## 8. Ejercicios, retos y autoevaluación

1. **Predicción:** Tienes 4 commits privados: `c1: formulario base`, `c2: corrige margen`, `c3: agrega etiqueta` y `c4: log temporal de depuración`. ¿Qué acciones de `rebase -i` aplicas para dejar **un solo commit limpio** sin el log temporal?
2. **Reto práctico:** En el laboratorio anterior, haz un nuevo commit en `feat/api` y practica `git rebase --abort` si provocas un conflicto editando `docs.txt` en ambas ramas.
3. **Autoevaluación:**
   - ¿Por qué el hash de un commit cambia después de un `rebase` aunque el archivo editado sea idéntico?
   - ¿Qué ventaja tiene `git push --force-with-lease` sobre `git push --force`?

---

## 9. Solucionario separado

- **Pregunta 1:** `pick` en `c1`, `fixup` (o `squash`) en `c2` y `c3`, y `drop` en `c4`. Así `c2` y `c3` se absorben en `c1` y `c4` desaparece.
- **Reto 2:** `git rebase --abort` devuelve `feat/api` y `HEAD` exactamente al estado previo a iniciar el rebase.
- **Autoevaluación 3:** El ID se calcula a partir del objeto commit, que incluye sus padres cuando los hay. Un commit recreado con otro padre tiene otro ID. La protección de `--force-with-lease` depende de la punta esperada. Si un `fetch` en segundo plano actualiza `origin/feat/api`, la forma abreviada puede aceptar una punta que todavía no revisaste.

---

## 10. Resumen, hoja de referencia y referencias oficiales

| Comando | Uso |
|---|---|
| `git rebase main` | Reaplica los commits de la rama actual encima de `main` |
| `git rebase -i HEAD~n` | Abre el plan interactivo para `pick`, `reword`, `squash`, `fixup`, `drop` |
| `git rebase --continue` / `--abort` | Continúa tras resolver conflictos o cancela limpiamente |
| `git push --force-with-lease` | Actualiza una rama propia reescrita verificando el remoto |

- [Documentación oficial de `git-rebase`](https://git-scm.com/docs/git-rebase)
- [Pro Git — Rewriting History](https://git-scm.com/book/en/v2/Git-Tools-Rewriting-History)
- Práctica de integración tras el Módulo 08: [Ejercicio 13 — Rebase y Preparación de Pull Requests](../../Ejercicios/Intermedio/12-rebase-y-preparacion-de-pull-requests/index.html). Usa la práctica guiada del Módulo 07 para ensayar el rebase antes de estudiar PR.

## Ampliación de dominio: Rebase interactivo y cancelación

Rebase reaplica commits; cambiar padres, contenido o metadatos cambia el hash. Pick conserva, reword cambia mensaje, edit pausa, squash combina y permite editar mensaje, fixup combina descartando su mensaje por defecto, drop omite. No reescribas historial compartido sin coordinación.

```bash
git rebase -i HEAD~3
```

**Reto autónomo:** Crea un commit base con un archivo inicial y abre una rama privada desde ahí. Crea tres commits en esa rama: función, corrección y documentación. Crea rama respaldo. Combina los dos primeros, verifica el árbol final y luego ensaya cancelar un rebase con conflicto en otra rama temporal.

Utiliza el entorno temporal de la guía. Los comandos Git son comunes a PowerShell y Git Bash; crea o edita los archivos con tu editor. Ejecuta una línea por vez y detente ante errores.

### Pistas progresivas

1. **Conceptual.** Separar historial de contenido permite crear otros commits con el mismo árbol final.
2. **Herramienta.** Usa `git rebase -i HEAD~3` y compara luego con `git diff respaldo HEAD`.
3. **Procedimiento.** Combina la corrección con su cambio anterior y contrasta el SHA antes y después de abortar en la prueba independiente.

### Solución razonada y criterio de aprobación

En el editor ordena pick, fixup, pick. Quedan dos commits y git diff respaldo HEAD debe estar vacío si solo reorganizaste. Ante conflicto inspecciona status, edita, añade y usa git rebase --continue; --abort recupera el estado previo. --skip omite el parche y requiere justificar que no se pierde un cambio necesario.

Entrega evidencias equivalentes y explica por qué son correctas. [Referencia oficial](https://git-scm.com/docs/git-rebase).
