# 03. Repositorios Remotos y GitHub — Git y GitHub

> **Nivel:** Fundamentos (Módulo 03 de 13)  
> **Duración estimada:** 60–75 min  
> **Prerrequisitos:** Haber completado los **Módulos 01 y 02** (identidad local, `git init -b main`, `git add`, `git commit`, `git status -s` y `git log --oneline`). **No requiere conocimientos previos de HTML, CSS ni JavaScript.**

---

## 1. Objetivos de aprendizaje y mapa de alcance

Al terminar este módulo serás capaz de:
1. Distinguir claramente entre tu **repositorio local** (`main`), el **repositorio remoto** (`origin`) y la **referencia de seguimiento** descargada localmente (`origin/main`).
2. Conectar un repositorio local existente con un remoto (`git remote add origin <url>`), inspeccionar remotos (`git remote -v`) y clonar repositorios existentes (`git clone`).
3. Diferenciar con precisión **`git fetch`** (solo descarga y actualiza `origin/main` sin tocar tu rama), **`git merge origin/main`** / **`git pull`** (descarga e integra) y **`git push`** (publica tus commits si el remoto es ancestro).
4. Diagnosticar por qué Git rechaza un `push` (*non-fast-forward*) usando `git log --oneline --left-right HEAD...origin/main` y resolverlo sin sobrescribir trabajo ajeno.
5. Practicar todo el ciclo remoto **100% offline** usando un repositorio `--bare` en carpeta temporal segura.

### Clasificación de alcance del módulo

| Categoría | Conceptos en este módulo |
|---|---|
| **Obligatorio** | Qué es un remoto y `origin`, `git remote -v`, `git remote add`, `git clone`, `origin/main` como referencia local de lectura, `git fetch`, `git pull`, `git push -u origin main`, rechazo *non-fast-forward* y comparación `HEAD...origin/main` |
| **Introducción conceptual** | *Clone* vs *Fork*, autenticación HTTPS (GCM/PAT) vs SSH al hacer `push`/`clone`, estructura básica de un `README.md` |
| **Ampliación opcional** | `git remote set-url`, `git push --force-with-lease` en ramas privadas (se profundiza en Intermedio) |
| **Contenido de módulos posteriores** | Ramas paralelas y `merge` de dos padres (Módulo 04), resolución de conflictos línea por línea (Módulo 05), Pull Requests y revisión en equipo (Módulo 08) |

---

## 2. Tres lugares distintos que debes separar mentalmente

Muchos errores con GitHub ocurren porque el estudiante cree que `origin/main` es "el servidor en vivo". En realidad existen **tres estados separados**:

| Ubicación | Qué es | Cómo se actualiza |
|---|---|---|
| **1. `main` (local)** | Tu rama de trabajo actual en tu equipo | Con tus propios `git commit` o al integrar con `git merge` / `git pull` |
| **2. `origin/main` (referencia local de seguimiento)** | La última fotografía que tu Git descargó del remoto | **Únicamente** al ejecutar `git fetch` (o `git pull` / `git push`) |
| **3. `main` en `origin` (remoto real o carpeta `--bare`)** | La rama almacenada en GitHub o en el servidor remoto | Cuando tú u otra persona ejecutan `git push` |

> **Analogía:** `origin` es la sucursal del banco en la nube; `origin/main` es el último estado de cuenta impreso que guardaste en tu carpeta. Si otro compañero deposita dinero hoy, tu estado de cuenta impreso **no cambia** hasta que vas al cajero a actualizarlo (`git fetch`).

---

## 3. Conectar, clonar y distinguir `fetch`, `pull` y `push`

### Enlazar un repositorio local existente con un remoto
```bash
# 1. Consultar remotos configurados (-v muestra URL de descarga y publicación)
git remote -v

# 2. Registrar el remoto llamado 'origin'
git remote add origin https://github.com/usuario/mi-proyecto.git

# 3. Publicar main por primera vez y guardar su relación de seguimiento (-u / --set-upstream)
git push -u origin main
```

### Descargar un repositorio que ya existe (`clone` vs `fork`)
- **`git clone <url>`:** Crea una carpeta nueva, descarga todo el historial `.git`, configura `origin` apuntando a esa `<url>` y deja tu copia lista para trabajar.
- **Fork (en GitHub):** Crea una **copia independiente en tu propia cuenta de GitHub** cuando no tienes permisos de escritura en el repositorio original. Luego clonas **tu fork** (`origin` apunta a tu cuenta).

### Comparativa operativa: `fetch` vs `pull` vs `push`

| Comando | ¿Contacta al remoto? | ¿Cambia `origin/main`? | ¿Modifica tu `main` o tus archivos? |
|---|---|---|---|
| `git fetch origin` | Sí (solo lectura) | Sí | **No** (es 100% seguro para inspeccionar primero) |
| `git pull` | Sí | Sí | **Sí** (`fetch` + `merge` o `rebase` según configuración) |
| `git push origin main` | Sí | Sí (si tiene éxito) | No toca tus archivos; actualiza el remoto si tu historial incluye al remoto |

---

## 4. ¿Por qué Git rechaza un `push` (*non-fast-forward*)?

Si el remoto avanzó con un commit `C` que tú todavía no tienes en tu copia local y tú creaste otro commit `B`, las puntas **divergieron**. Git rechaza `git push` para impedir que borres el commit `C`.

### Diagnóstico antes de integrar
```bash
# 1. Descarga el estado real del remoto sin tocar tu rama
git fetch origin

# 2. Compara commits exclusivos de tu rama (<) y del remoto (>)
git log --oneline --left-right HEAD...origin/main
```

- **`<` (izquierda):** commits que solo existen en tu `HEAD` local.
- **`>` (derecha):** commits que existen en `origin/main` y aún no integraste.
- **Solución segura:** ejecuta `git merge origin/main` (o `git pull --no-rebase`), resuelve conflictos si aparecen y luego publica con `git push origin main`.

---

## 5. Diagrama de flujo del módulo

```mermaid
flowchart TD
    A["Otro clon publica commit C en origin"] --> B["Tu main local tiene commit B (divergencia)"]
    B --> C["git push origin main -> Rechazado (non-fast-forward)"]
    C --> D["git fetch origin -> Actualiza origin/main sin tocar tus archivos"]
    D --> E["git log --left-right HEAD...origin/main -> Inspecciona < y >"]
    E --> F["git merge origin/main -> Integra ambos linajes"]
    F --> G["git push origin main -> Publicación aceptada"]
```

---

## 6. Errores frecuentes y buenas prácticas

### Errores frecuentes
1. **Usar `git push --force` en `main` tras un rechazo:** sobrescribe commits publicados por el equipo.
2. **Olvidar `git fetch` antes de diagnosticar:** sin `fetch`, `git status` y `origin/main` muestran información desactualizada.
3. **Subir archivos generados o credenciales:** verifica `git status -s` y `.gitignore` antes de cada `push`.

### Buenas prácticas
- Ejecuta `git fetch` y `git log --oneline --left-right HEAD...origin/main` antes de integrar cambios remotos importantes.
- Usa `git push -u origin main` la primera vez para simplificar futuros `git status` (verás cuántos commits estás `ahead`/`behind`).
- Mantén un `README.md` claro con propósito del proyecto, requisitos y pasos de verificación.

---

## 7. Laboratorio real seguro paso a paso (*offline* con remoto `--bare`)

Simularás GitHub **sin internet** usando un repositorio desnudo (`--bare`) y **dos clones locales** (`clon-a` y `clon-b`) dentro de una carpeta temporal única.

### Opción A — Windows PowerShell 5.1
```powershell
$ErrorActionPreference = 'Stop'
$lab = Join-Path $env:TEMP ("lab-git-remoto-" + [guid]::NewGuid().ToString("N"))
New-Item -ItemType Directory -Path $lab | Out-Null

# 1. Crea el remoto simulado (--bare)
git init --bare (Join-Path $lab "remoto.git")
if ($LASTEXITCODE -ne 0) { throw "Falló git init --bare" }

# 2. Clona en clon-a, crea commit inicial y publica con -u
git clone (Join-Path $lab "remoto.git") (Join-Path $lab "clon-a")
Set-Location (Join-Path $lab "clon-a")
git config --local user.name "Estudiante A"
git config --local user.email "a@ejemplo.local"
git checkout -b main
Set-Content -Path "README.md" -Value "# Proyecto Remoto" -Encoding utf8
git add README.md
git commit -m "docs: portada inicial"
git push -u origin main

# 3. Clona en clon-b y publica un segundo commit desde allí
Set-Location $lab
git clone (Join-Path $lab "remoto.git") (Join-Path $lab "clon-b")
Set-Location (Join-Path $lab "clon-b")
git config --local user.name "Estudiante B"
git config --local user.email "b@ejemplo.local"
Add-Content -Path "README.md" -Value "`nCambio desde clon B" -Encoding utf8
git add README.md
git commit -m "docs: agrega nota de B"
git push origin main

# 4. Vuelve a clon-a, inspecciona con fetch y compara con --left-right
Set-Location (Join-Path $lab "clon-a")
git fetch origin
git log --oneline --left-right HEAD...origin/main
git merge --ff-only origin/main
git log --oneline
```

### Opción B — Git Bash / Linux / macOS
```bash
set -e
lab="$(mktemp -d)"

# 1. Remoto bare offline
git init --bare "$lab/remoto.git"

# 2. Clon A publica base
git clone "$lab/remoto.git" "$lab/clon-a"
cd "$lab/clon-a"
git config --local user.name "Estudiante A"
git config --local user.email "a@ejemplo.local"
git checkout -b main
printf "# Proyecto Remoto\n" > README.md
git add README.md
git commit -m "docs: portada inicial"
git push -u origin main

# 3. Clon B publica avance
git clone "$lab/remoto.git" "$lab/clon-b"
cd "$lab/clon-b"
git config --local user.name "Estudiante B"
git config --local user.email "b@ejemplo.local"
printf "Cambio desde clon B\n" >> README.md
git add README.md
git commit -m "docs: agrega nota de B"
git push origin main

# 4. Clon A observa primero con fetch e integra con ff-only
cd "$lab/clon-a"
git fetch origin
git log --oneline --left-right HEAD...origin/main
git merge --ff-only origin/main
git log --oneline
```

---

## 8. Ejercicios, retos y autoevaluación

1. **Predicción:** Si `git log --oneline --left-right HEAD...origin/main` imprime dos líneas con `<` y una línea con `>`, ¿cuántos commits exclusivos tiene tu rama local y cuántos tiene el remoto?
2. **Reto práctico:** En `clon-a` crea un archivo `local.txt` y confírmalo sin hacer `push`; en `clon-b` crea `equipo.txt`, confírmalo y haz `push`. Vuelve a `clon-a`, intenta `git push origin main` y observa el rechazo. Resuélvelo con `git fetch origin`, `git merge origin/main` y `git push origin main`.
3. **Autoevaluación rápida:**
   - ¿Qué comando actualiza `origin/main` sin tocar tu directorio de trabajo ni tus commits?
   - ¿Qué opción de `git push` registra la rama remota por defecto para futuros `push`/`pull`?

---

## 9. Solucionario separado

- **Pregunta 1:** `<` indica **2 commits exclusivos en tu `HEAD` local** y `>` indica **1 commit exclusivo en `origin/main`**. Como ambos lados avanzaron, no es posible un *fast-forward*; debes integrar con `merge` (o coordinar `rebase` en ramas privadas).
- **Reto 2:** `git push` falla con `(non-fast-forward)` porque `clon-a` no contiene el commit de `clon-b`. Al ejecutar `git fetch origin` y `git merge origin/main`, se crea un commit de integración con ambos archivos (`local.txt` y `equipo.txt`), y el `git push origin main` posterior avanza `remoto.git` limpiamente.
- **Autoevaluación 3:** `git fetch` (o `git fetch origin`); la opción de seguimiento es `-u` (`--set-upstream`).

---

## 10. Resumen, hoja de referencia y referencias oficiales

| Comando | Finalidad |
|---|---|
| `git remote -v` | Lista los remotos configurados y sus URLs |
| `git remote add origin <url>` | Enlaza un remoto llamado `origin` |
| `git clone <url>` | Descarga un repositorio completo y configura `origin` |
| `git fetch origin` | Descarga referencias del remoto sin modificar tu rama |
| `git log --oneline --left-right HEAD...origin/main` | Compara commits exclusivos locales (`<`) vs remotos (`>`) |
| `git push -u origin main` | Publica `main` y guarda su seguimiento |

- [Documentación oficial de `git-remote`](https://git-scm.com/docs/git-remote)
- [Documentación oficial de `git-fetch`](https://git-scm.com/docs/git-fetch)
- [Documentación oficial de `git-push`](https://git-scm.com/docs/git-push)
- Práctica interactiva asociada: [Ejercicio 05 — Fetch, Pull y Push](../../Ejercicios/Fundamentos/05-fetch-pull-y-push/index.html)
