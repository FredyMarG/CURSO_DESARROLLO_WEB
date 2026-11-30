# 02. Primer Repositorio y Commits — Git y GitHub

> **Nivel:** Fundamentos (Módulo 02 de 13)  
> **Duración estimada:** 60–75 min  
> **Prerrequisitos:** Haber completado el **Módulo 01 (Introducción y configuración)** (terminal PowerShell o Git Bash, `git --version`, `user.name` y `user.email`). **No requiere conocimientos previos de HTML, CSS ni JavaScript.**

---

## 1. Objetivos de aprendizaje y mapa de alcance

Al terminar este módulo serás capaz de:
1. Explicar qué es un **repositorio local**, qué guarda el directorio oculto `.git` y cómo inicializar uno de forma segura con `git init -b main`.
2. Distinguir los **tres estados/áreas de trabajo** (**Directorio de trabajo**, **Staging Area / Índice** y **Repositorio local**) y diferenciar archivos **rastreados** de **no rastreados**.
3. Inspeccionar el estado y las diferencias antes de confirmar usando `git status`, `git status -s`, `git diff` y `git diff --staged`.
4. Seleccionar cambios de forma selectiva con `git add`, registrar instantáneas coherentes con `git commit -m "..."` y revisar el historial con `git log` / `git log --oneline`.
5. Ignorar archivos temporales o sensibles con `.gitignore` (y sacar del índice un archivo ya rastreado mediante `git rm --cached` sin borrarlo del disco).

### Clasificación de alcance del módulo

| Categoría | Conceptos en este módulo |
|---|---|
| **Obligatorio** | Repositorio y directorio `.git`, `git init -b main`, directorio de trabajo, *staging area*, repositorio local, archivos rastreados vs no rastreados, estados (`??`, `M`, `A`), `git status` / `git status -s`, `git add`, `git commit`, `git log` / `git log --oneline`, `git diff`, `git diff --staged`, `.gitignore` básico y buenas prácticas de mensajes de commit |
| **Introducción conceptual** | Convención *Conventional Commits* (`feat:`, `fix:`, `docs:`) como estilo opcional legible; `git rm --cached` cuando ya se rastreó un archivo por error |
| **Ampliación opcional** | `git add -p`, `git show HEAD`, visor técnico HTML/JS opcional de la lección (requiere cursos posteriores) |
| **Contenido de módulos posteriores** | Repositorios remotos y `push`/`pull` con GitHub (Módulo 03), ramas y `merge` (Módulo 04), `stash`/`reset`/`rebase` (Intermedio), objetos internos en profundidad (Avanzado) |

---

## 2. ¿Qué es un repositorio y qué guarda `.git`?

Un **repositorio** es una carpeta cuyo historial completo de cambios controla Git.

Cuando ejecutas `git init -b main` dentro de una carpeta de proyecto:
- Git crea una subcarpeta oculta llamada **`.git`**.
- Dentro de `.git` viven la base de datos de commits, la configuración `--local` (`.git/config`), el índice (*staging area*) y la referencia `HEAD` al commit actual.
- Si borras `.git`, la carpeta vuelve a ser una carpeta común sin historial Git (tus archivos visibles permanecen en disco).

> **Regla de oro:** nunca ejecutes `git init` en tu carpeta de usuario (`C:\Users\tu` o `~`) ni dentro de otro repositorio Git ya existente.

---

## 3. Directorio de trabajo, *Staging Area*, Repositorio local y estados

Git clasifica los archivos en dos grandes grupos:
- **No rastreados (*Untracked*, `??`):** archivos nuevos que aún no forman parte de ningún commit ni del índice.
- **Rastreados (*Tracked*):** archivos que Git ya conoce porque están en el último commit o fueron preparados con `git add`.

### Las 3 áreas por las que pasa tu trabajo

| Área | Qué contiene | Comando / acción |
|---|---|---|
| **1. Directorio de trabajo (Working Directory)** | Los archivos reales que editas o creas en tu carpeta | Creas o modificas archivos |
| **2. Staging Area (Índice)** | La zona de preparación donde eliges qué cambios entrarán en el próximo commit | `git add <archivo>` |
| **3. Repositorio local (`.git`)** | Las instantáneas (*commits*) ya guardadas en el historial local | `git commit -m "mensaje"` |

> **Analogía:** El **Directorio de trabajo** es tu mesa con documentos sueltos; el **Staging Area** es la bandeja donde colocas solo las hojas listas para archivar; el **`git commit`** sella esa bandeja dentro del archivador permanente (`.git`).

### Estados frecuentes en `git status -s`

`git status -s` muestra dos columnas (`XY`) seguidas de la ruta:
- `?? archivo` → archivo nuevo **no rastreado**.
- `A  archivo` → archivo nuevo **añadido** al *staging* (`git add`).
- ` M archivo` → archivo rastreado **modificado** en disco, pero aún **no** en *staging*.
- `M  archivo` → modificación **preparada** en *staging*, lista para `git commit`.
- `MM archivo` → tiene cambios preparados en *staging* **y además** nuevas ediciones en disco sin preparar.

---

## 4. Comandos esenciales paso a paso

```bash
# 1. Inicializar un repositorio nuevo con rama inicial 'main'
git init -b main

# 2. Comprobar estado completo y formato compacto
git status
git status -s

# 3. Preparar archivos específicos (o todos los cambios actuales)
git add notas.txt
git add .

# 4. Comparar qué cambió ANTES de git add (Working Directory vs Staging Area)
git diff

# 5. Comparar qué está PREPARADO para el próximo commit (Staging Area vs último commit)
git diff --staged

# 6. Guardar una instantánea permanente en el repositorio local
git commit -m "feat: agrega estructura inicial de notas"

# 7. Consultar el historial de commits locales
git log
git log --oneline --decorate
```

### Diferencia clave entre `git diff` y `git diff --staged`
- **`git diff`** (sin opciones) compara tu **directorio de trabajo** contra el **Staging Area**: te muestra lo que modificaste en disco pero todavía **no** agregaste con `git add`.
- **`git diff --staged`** (sinónimo de `--cached`) compara el **Staging Area** contra el **último commit**: te muestra exactamente qué cambios van a quedar guardados si ejecutas `git commit` ahora mismo.

---

## 5. Buenas prácticas para mensajes de commit

Un buen commit agrupa **una sola unidad lógica de trabajo** (por ejemplo, una corrección o una funcionalidad concreta, no "todo el día mezclado") y lleva un mensaje claro en imperativo:

| Mensaje poco útil ❌ | Mensaje claro ✅ |
|---|---|
| `cambios` / `arreglado` | `feat: agrega validación de correo en registro` |
| `asdfasdf` / `final` | `fix: evita división por cero en cálculo` |
| `todo el proyecto` | `docs: documenta pasos de instalación local` |

> **Nota pedagógica:** El prefijo tipo `feat:`, `fix:`, `docs:` proviene de *Conventional Commits*; aquí se presenta como buena práctica opcional de legibilidad, no como requisito obligatorio para usar Git.

---

## 6. Uso básico de `.gitignore`

El archivo `.gitignore` (ubicado normalmente en la raíz del proyecto) indica a Git qué rutas **no rastreadas** debe ignorar para que no aparezcan como `??` ni se incluyan por accidente con `git add .`:

```gitignore
# Dependencias y compilaciones
node_modules/
dist/

# Secretos y configuración privada local
.env
.env.local

# Archivos temporales y registros
*.log
.DS_Store
```

### Error frecuente: añadir a `.gitignore` un archivo que ya fue confirmado
`.gitignore` **solo afecta a archivos no rastreados**. Si ya hiciste `git commit` de `.env` antes de crear `.gitignore`, Git lo seguirá rastreando. Para sacarlo del índice **sin borrarlo de tu carpeta**:

```bash
git rm --cached .env
git commit -m "chore: deja de rastrear .env"
```

Si contenía claves reales y se compartió con un remoto, **rótalas de inmediato**.

---

## 7. Flujo local del Módulo 02 (Diagrama)

```mermaid
flowchart LR
    A["1. Directorio de trabajo"] --> B["2. git add -> Staging Area"]
    B --> C["3. git commit -> Repositorio (.git)"]
    D["Inspección antes de commit"] --> E["git diff (disco vs staging) / git diff --staged (staging vs HEAD)"]
```

---

## 8. Laboratorio real seguro paso a paso (carpeta temporal única)

Ejecuta esta práctica en una **carpeta temporal única** para experimentar todo el ciclo local sin riesgo ni modificaciones en otros proyectos.

### Opción A — Windows PowerShell
```powershell
# 1. Crea una ruta única con GUID y verifica que el directorio exista antes de iniciar Git
$lab = Join-Path $env:TEMP ("lab-git-m02-" + [guid]::NewGuid().ToString("N"))
$dir = New-Item -ItemType Directory -Path $lab -ErrorAction Stop
if (Test-Path -Path $dir.FullName -PathType Container) {
    Set-Location -Path $dir.FullName

    # 2. Inicializa el repositorio y fija identidad local solo para esta práctica
    git init -b main
    git config --local user.name "Estudiante Practica"
    git config --local user.email "practica@ejemplo.local"

    # 3. Crea dos archivos y una regla .gitignore para ignorar *.log
    Set-Content -Path "app.txt" -Value "version 1"
    Set-Content -Path ".gitignore" -Value "*.log"
    Set-Content -Path "error.log" -Value "registro temporal"

    # 4. Comprueba que error.log queda ignorado y app.txt/.gitignore aparecen sin rastrear (??)
    git status -s

    # 5. Prepara ambos archivos, revisa el staged y confirma el primer commit
    git add app.txt .gitignore
    git diff --staged
    git commit -m "feat: agrega app inicial y .gitignore"

    # 6. Edita app.txt, observa la diferencia sin preparar y consulta el historial
    Add-Content -Path "app.txt" -Value "version 2"
    git diff
    git log --oneline
}
```

### Opción B — Git Bash / Linux / macOS
```bash
# 1. Crea un directorio temporal único y verifica su existencia antes de continuar
lab=$(mktemp -d -t lab-git-m02-XXXXXX)
if [ -d "$lab" ]; then
    cd "$lab" || exit 1

    # 2. Inicializa el repositorio y fija identidad local solo para esta práctica
    git init -b main
    git config --local user.name "Estudiante Practica"
    git config --local user.email "practica@ejemplo.local"

    # 3. Crea dos archivos y una regla .gitignore para ignorar *.log
    printf "version 1\n" > app.txt
    printf "*.log\n" > .gitignore
    printf "registro temporal\n" > error.log

    # 4. Comprueba que error.log queda ignorado y app.txt/.gitignore aparecen como ??
    git status -s

    # 5. Prepara ambos archivos, revisa el staged y confirma el primer commit
    git add app.txt .gitignore
    git diff --staged
    git commit -m "feat: agrega app inicial y .gitignore"

    # 6. Edita app.txt, observa la diferencia sin preparar y consulta el historial
    printf "version 2\n" >> app.txt
    git diff
    git log --oneline
fi
```

---

## 9. Evaluación del módulo (más allá del quiz)

> **Niveles de aprendizaje:**
> 1. **Lectura:** estudiar esta guía o las diapositivas del módulo.
> 2. **Práctica:** completar el simulador de la Diapositiva 8 y el laboratorio real en carpeta temporal.
> 3. **Aprobación del quiz:** responder las preguntas rápidas (verificación inicial, no dominio).
> 4. **Dominio demostrado:** superar con evidencia verificable las **cuatro partes** siguientes y el ejercicio [02. Dominio del Staging Area](../../Ejercicios/Fundamentos/02-dominio-del-staging-area/index.html).

### Parte A — Aplicación práctica (Staging selectivo)
Tienes dos archivos rastreados modificados: `app.txt` (listo para guardar) y `borrador.txt` (incompleto).
1. ¿Qué comando prepara únicamente `app.txt` sin incluir `borrador.txt`?
2. Si luego ejecutas `git commit -m "feat: actualiza app"`, ¿qué pasa con los cambios de `borrador.txt`?
- **Criterio verificable de aprobación (Parte A):** respondes el comando selectivo exacto y explicas que `borrador.txt` permanece modificado en el directorio de trabajo sin perderse ni entrar al commit.

### Parte B — Interpretación de resultados (`git status -s` y `diff`)
Ejecutas `git status -s` y obtienes:
```text
M  app.txt
 M borrador.txt
?? notas.txt
```
Explica qué significa cada una de las tres líneas y qué comando muestra los cambios de `app.txt` frente a los de `borrador.txt`.
- **Criterio verificable de aprobación (Parte B):** distingues `M ` (preparado en staging), ` M` (modificado solo en disco) y `??` (no rastreado), y asocias `git diff --staged` con `app.txt` y `git diff` con `borrador.txt`.

### Parte C — Diagnóstico de errores
1. Agregaste `secreto.txt` a `.gitignore`, pero al editar `secreto.txt` sigue apareciendo en `git status` como ` M secreto.txt`. ¿Por qué ocurre y cómo lo resuelves sin borrar el archivo de tu carpeta?
2. Ejecutaste `git add app.txt` y luego ejecutaste `git diff`, pero salió vacío. ¿Significa que perdiste tus cambios?
- **Criterio verificable de aprobación (Parte C):** identificas que `secreto.txt` ya estaba rastreado (solución: `git rm --cached secreto.txt` + commit) y explicas que `git diff` sin `--staged` salió vacío porque los cambios ya pasaron al *staging area*.

### Parte D — Evidencia de ejecución del laboratorio real
Ejecuta el **Laboratorio real seguro** (Sección 8) en tu carpeta temporal única y conserva la salida real de:
```bash
git status -s
git diff --staged
git diff
git log --oneline
```
- **Criterio verificable de aprobación (Parte D):** muestras que `error.log` fue ignorado, `git diff --staged` mostró el contenido preparado antes del commit, `git diff` mostró `+version 2` tras editar `app.txt`, y `git log --oneline` listó el commit creado.

### Pistas progresivas
- **Pista 1 (Parte A y B):** En `git status -s`, la primera columna compara *Staging* contra `HEAD`; la segunda compara *Disco* contra *Staging*.
- **Pista 2 (Parte C1):** `.gitignore` solo ignora archivos que aún no están en el índice de Git.
- **Pista 3 (Parte C2):** Para inspeccionar lo que ya pasó por `git add`, añade `--staged` a `git diff`.

---

## 10. Solucionario separado

- **Parte A:** 1) `git add app.txt`. 2) El commit guarda solo `app.txt`; `borrador.txt` permanece intacto en tu directorio de trabajo con sus cambios pendientes (` M borrador.txt`).
- **Parte B:** `M  app.txt` está en el *Staging Area*; ` M borrador.txt` está modificado solo en el directorio de trabajo; `?? notas.txt` es un archivo nuevo no rastreado. `git diff --staged` muestra los cambios de `app.txt` y `git diff` muestra los de `borrador.txt`.
- **Parte C:**
  1. `secreto.txt` ya había sido guardado en un commit anterior; `.gitignore` no deja de rastrearlo automáticamente. Ejecuta `git rm --cached secreto.txt` y confirma con `git commit -m "chore: deja de rastrear secreto.txt"`.
  2. No se perdieron: pasaron del directorio de trabajo al *Staging Area*. Puedes verlos con `git diff --staged`.
- **Parte D:** La salida esperada muestra `?? .gitignore` y `?? app.txt` (sin `error.log`), las líneas añadidas en `git diff --staged`, el commit registrado en `git log --oneline` y `+version 2` en `git diff`.

---

## 11. Hoja de referencia rápida (Cheat Sheet)

| Comando | Propósito |
|---|---|
| `git init -b main` | Inicializa un repositorio Git creando `.git` |
| `git status` / `git status -s` | Muestra el estado del directorio de trabajo y del *staging* |
| `git add <archivo>` | Pasa los cambios de un archivo al *Staging Area* |
| `git diff` | Compara directorio de trabajo vs *Staging Area* |
| `git diff --staged` | Compara *Staging Area* vs último commit |
| `git commit -m "mensaje"` | Guarda una instantánea en el repositorio local |
| `git log --oneline` | Muestra el historial local resumido en una línea por commit |
| `git rm --cached <archivo>` | Saca un archivo del seguimiento de Git sin borrarlo del disco |

---

## 12. Práctica guiada y recursos del módulo

- **Presentación interactiva y simulador:** [Módulo 02 — Primer repositorio y commits](../../Fundamentos/02-primer-repositorio-y-commits/index.html)
- **Ejercicio de Staging Area:** [02. Dominio del Staging Area](../../Ejercicios/Fundamentos/02-dominio-del-staging-area/index.html)
- **Ejercicio de .gitignore y rastreo:** [04. Archivos ignorados y rastreados](../../Ejercicios/Fundamentos/04-archivos-ignorados-y-rastreados/index.html)
- **Ampliación tras el Módulo 04:** [03. Simulador Terminal Git](../../Ejercicios/Fundamentos/03-simulador-terminal-git/index.html). La misión de ramas aplica lo aprendido en ese módulo.

## 13. Referencias oficiales

- [Documentación oficial de `git-init`](https://git-scm.com/docs/git-init)
- [Documentación oficial de `git-status`](https://git-scm.com/docs/git-status)
- [Documentación oficial de `git-add`](https://git-scm.com/docs/git-add)
- [Documentación oficial de `git-commit`](https://git-scm.com/docs/git-commit)
- [Documentación oficial de `gitignore`](https://git-scm.com/docs/gitignore)

## Ampliación de dominio: Índice y cambios parciales

El índice guarda una versión preparada de cada ruta. Si editas después de add, el índice y el disco pueden diferir. MM indica una ruta modificada tanto en índice como en disco.

```bash
git diff --staged
```

**Reto autónomo:** Confirma un archivo de dos líneas. Modifica la primera, prepara el archivo y modifica la segunda. Predice status -s y los dos diff. Confirma solo la modificación preparada.

Utiliza el entorno temporal descrito en esta guía. Registra la predicción, comandos y salidas.

### Pistas progresivas

1. **Conceptual.** Cada ruta preparada conserva su versión aunque sigas editando en disco.
2. **Herramienta.** Contrasta `git status --short`, `git diff --staged` y `git diff`.
3. **Procedimiento.** Anota qué edición aparece en cada diff antes del commit y verifica cuál sobrevive después.

### Solución razonada y criterio de aprobación

MM; diff --staged compara HEAD con índice y diff compara índice con disco. Después del commit la segunda modificación continúa pendiente. Usa git add -p para seleccionar fragmentos cuando existan bloques separables.

Entrega evidencias equivalentes y justifica tu decisión. [Referencia oficial](https://git-scm.com/docs/git-diff).
