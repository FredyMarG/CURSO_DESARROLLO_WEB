# 13. Funcionamiento Interno (`blob`, `tree`, `commit`, `refs` e índice) — Git y GitHub

> **Nivel:** Avanzado (Módulo 13 de 13)  
> **Duración estimada:** 60–75 min  
> **Prerrequisitos:** Haber completado los **Módulos 01–12** (commits, índice, ramas, `HEAD`, `reflog` y tags). **No requiere conocimientos previos de HTML, CSS ni JavaScript.**

---

## 1. Objetivos de aprendizaje y mapa de alcance

Al terminar este módulo serás capaz de:
1. Explicar por qué Git es una **base de datos de objetos direccionable por contenido** y distinguir los cuatro tipos de objetos (`blob`, `tree`, `commit` y `tag` anotado).
2. Comprender por qué dos archivos con el mismo contenido comparten **un único `blob`** (el nombre y permisos viven en el `tree`, no en el `blob`).
3. Distinguir comandos de usuario (*porcelain*, como `status` o `log`) de comandos de bajo nivel (*plumbing*, como `git cat-file`, `git ls-tree`, `git rev-parse`, `git symbolic-ref`, `git hash-object` y `git ls-files --stage`).
4. Trazar el camino completo **`HEAD` → rama (`refs/heads/...`) → `commit` → `tree` → `blob`** e identificar qué objetos son alcanzables frente a huérfanos (`git fsck --unreachable`).

### Clasificación de alcance del módulo

| Categoría | Conceptos en este módulo |
|---|---|
| **Obligatorio** | Objetos `blob`, `tree`, `commit` y `tag` anotado; por qué el `blob` solo guarda bytes (no el nombre); `git cat-file -t` y `-p`; `git ls-tree HEAD`; `git symbolic-ref HEAD`; `HEAD` simbólico vs *Detached HEAD*; `git ls-files --stage` |
| **Introducción conceptual** | Comandos *porcelain* vs *plumbing*, `git show-ref`, `git rev-parse`, `git hash-object`, `git fsck --unreachable` y recolección de basura (`gc`), objetos *loose* vs *packfiles* |
| **Ampliación opcional** | Formatos de hash SHA-1 vs SHA-256 en repositorios nuevos |
| **Cierre del curso** | Con este módulo completas la ruta integral de **Fundamentos → Intermedio → Avanzado** de Git y GitHub |

---

## 2. Los 4 objetos internos de `.git/objects/`

Cada objeto en Git se identifica por un hash criptográfico calculado sobre su **tipo, tamaño y contenido**:

| Objeto | Qué representa | Qué guarda exactamente |
|---|---|---|
| **`blob`** | Contenido de un archivo | **Únicamente los bytes** del archivo (no guarda ni nombre, ni ruta, ni fecha) |
| **`tree`** | Un directorio / carpeta | Entradas con modo de Git (ej. `100644` para archivo normal), **nombre** e ID del objeto. `git ls-tree` muestra además el tipo asociado al modo. |
| **`commit`** | Una instantánea en la historia | Puntero al `tree` raíz, hash de commit(s) padre(s), autor, *committer* y mensaje |
| **`tag` anotado (`-a`)** | Etiqueta versionada | Puntero al objeto destino (normalmente un `commit`), autor, fecha y mensaje |

> **Analogía:** Un `blob` es una hoja escrita sin título; el `tree` es la carpeta etiquetada que dice "esta hoja se llama `a.txt` y aquella copia idéntica se llama `b.txt`"; el `commit` es el acta fechada que fotografía esa carpeta y señala al acta anterior.

Para interpretar `git ls-tree HEAD`, lee las columnas como modo, tipo mostrado, identificador y nombre. El modo `100755` marca un archivo ejecutable. Una entrada de submódulo usa modo `160000` y se muestra como `commit`, el tipo que se introdujo en M10 para una revisión fijada. [Manual de git ls-tree](https://git-scm.com/docs/git-ls-tree)

---

## 3. Comandos *plumbing* para inspeccionar Git por dentro

```bash
# 1. Ver a qué rama apunta simbólicamente HEAD (falla en Detached HEAD)
git symbolic-ref HEAD

# 2. Ver el tipo de objeto ('commit') y su contenido completo
git cat-file -t HEAD
git cat-file -p HEAD

# 3. Listar entradas del árbol raíz (modo, tipo, hash de blob/tree y ruta)
git ls-tree HEAD

# 4. Inspeccionar un blob concreto por su hash o ruta en revisión
git cat-file -p HEAD:a.txt

# 5. Ver las entradas actuales del Staging Area (índice)
git ls-files --stage

# 6. Calcular el hash de un archivo sin guardarlo (-w lo escribe en .git/objects)
git hash-object a.txt
```

---

### Práctica evaluable: raíces y alcanzabilidad

En un repositorio temporal con al menos un commit, crea `prueba.txt` con un texto nuevo. Ejecuta `git hash-object -w -- prueba.txt` y conserva el ID que imprime. El objeto existe, pero todavía no se incluyó en un árbol confirmado ni en el índice. Predice si lo listará `git fsck --unreachable`. Luego ejecuta `git add -- prueba.txt` y vuelve a predecir y repetir la inspección. Comprueba con `git ls-files --stage -- prueba.txt` que el índice contiene el mismo ID.

Entrega ambas predicciones, la evidencia de cada ejecución y una explicación de por qué el resultado cambia sin haber creado un commit. Consulta qué ocurriría con un commit retenido solo por un reflog al añadir `--no-reflogs`.

[Manual de git fsck](https://git-scm.com/docs/git-fsck)

## 4. Diagrama de relaciones internas (`HEAD` → `blob`)

```mermaid
flowchart TD
    H["HEAD -> refs/heads/main"] --> C["Commit (tree + parent + autor + mensaje)"]
    C --> P["Commit padre"]
    C --> T["Tree raíz"]
    T --> B1["100644 blob H1 -> a.txt"]
    T --> B2["100644 blob H1 -> b.txt (mismo contenido = mismo blob H1)"]
    T --> T2["040000 tree -> subcarpeta/"]
```

---

## 5. Errores frecuentes y buenas prácticas

### Errores frecuentes
1. **Buscar el nombre del archivo dentro del `blob`:** si renombras `a.txt` a `renombrado.txt` sin cambiar sus bytes, cambia el `tree` pero el hash del `blob` sigue siendo exactamente el mismo.
2. **Suponer que `git fsck --unreachable` borra objetos:** solo diagnostica objetos inalcanzables; la limpieza real depende de la retención de reflogs y de `git gc`.
3. **Confundir el índice con el `tree` de `HEAD`:** `git ls-files --stage` lee lo que está preparado para el **próximo** commit; `git ls-tree HEAD` lee lo ya confirmado.

### Buenas prácticas
- Usa comandos *plumbing* (`cat-file`, `ls-tree`, `rev-parse`) para scripts o auditorías exactas en lugar de parsear salidas *porcelain* (`status`, `log`) que pueden cambiar de formato según idioma o configuración.
- Conserva siempre una rama o tag antes de experimentar con objetos huérfanos.

---

## 6. Laboratorio real seguro paso a paso (*offline*)

Comprobarás en tu propia terminal que dos archivos con contenido idéntico reutilizan **el mismo hash de `blob`**.

### Opción A — Windows PowerShell 5.1
```powershell
$ErrorActionPreference = 'Stop'
$lab = Join-Path $env:TEMP ("lab-git-interno-" + [guid]::NewGuid().ToString("N"))
New-Item -ItemType Directory -Path $lab | Out-Null
Set-Location $lab

git init -b main
git config --local user.name "Estudiante"
git config --local user.email "estudiante@ejemplo.local"

# 1. Crea dos archivos con los MISMOS bytes exactos
Set-Content -Path "a.txt" -Value "contenido compartido" -Encoding utf8 -NoNewline
Set-Content -Path "b.txt" -Value "contenido compartido" -Encoding utf8 -NoNewline
git add a.txt b.txt
git commit -m "chore: dos archivos identicos"

# 2. Inspecciona HEAD, su commit y su árbol raíz
git symbolic-ref HEAD
git cat-file -t HEAD
git cat-file -p HEAD
git ls-tree HEAD   # Verás que a.txt y b.txt apuntan EXACTAMENTE al mismo hash de blob

# 3. Modifica solo b.txt y confirma de nuevo
Set-Content -Path "b.txt" -Value "contenido distinto" -Encoding utf8 -NoNewline
git add b.txt
git commit -m "chore: modifica b.txt"
git ls-tree HEAD   # a.txt conserva exactamente el hash anterior del blob
```

### Opción B — Git Bash / Linux / macOS
```bash
set -e
lab="$(mktemp -d)"
cd "$lab"

git init -b main
git config --local user.name "Estudiante"
git config --local user.email "estudiante@ejemplo.local"

printf "contenido compartido" > a.txt
printf "contenido compartido" > b.txt
git add a.txt b.txt
git commit -m "chore: dos archivos identicos"

git symbolic-ref HEAD
git cat-file -t HEAD
git cat-file -p HEAD
git ls-tree HEAD

printf "contenido distinto" > b.txt
git add b.txt
git commit -m "chore: modifica b.txt"
git ls-tree HEAD
```

---

## 7. Ejercicios, retos y autoevaluación

1. **Predicción:** Si dos archivos `a.txt` y `b.txt` tienen exactamente los mismos bytes, `git ls-tree HEAD` muestra el mismo hash de `blob` para ambos. ¿Dónde guarda Git los nombres `a.txt` y `b.txt`?
2. **Reto práctico:** En el laboratorio, pasa a *Detached HEAD* con `git switch --detach HEAD~1` y ejecuta `git symbolic-ref HEAD` para comprobar por qué falla, luego vuelve con `git switch main`.
3. **Autoevaluación:**
   - ¿Cuál es la diferencia entre `git ls-files --stage` y `git ls-tree HEAD`?
   - ¿Por qué `git status` se considera *porcelain* y `git cat-file` *plumbing*?

---

## 8. Solucionario separado

**Raíces y alcanzabilidad.** Sin objetos de partida explícitos, `git fsck` toma como raíces las referencias, el índice y los reflogs. Al principio imprime `unreachable blob` seguido del ID de la prueba. Al preparar el archivo, el índice referencia ese blob y deja de aparecer como inalcanzable. `--no-reflogs` excluye los reflogs. Para que el commit retenido por un reflog aparezca como inalcanzable, ninguna de las raíces restantes debe permitir llegar a él.

- **Pregunta 1:** En las entradas del objeto **`tree`**. Un mismo `blob` puede estar referenciado bajo múltiples nombres y rutas simultáneamente.
- **Reto 2:** En *Detached HEAD*, `HEAD` contiene directamente un hash de commit y **no** una referencia simbólica (`ref: refs/heads/...`), por eso `git symbolic-ref HEAD` devuelve error hasta que regresas a `main`.
- **Autoevaluación 3:** `git ls-files --stage` inspecciona el **índice (Staging Area)** actual; `git ls-tree HEAD` inspecciona el **árbol del último commit**. *Porcelain* son comandos diseñados para lectura humana; *plumbing* son comandos de bajo nivel con salida estable para automatización y diagnóstico interno.

---

## 9. Resumen, hoja de referencia y referencias oficiales

| Comando *plumbing* | Qué inspecciona |
|---|---|
| `git cat-file -t <obj>` / `-p <obj>` | Tipo (`blob`/`tree`/`commit`/`tag`) y contenido legible |
| `git ls-tree HEAD` | Entradas del árbol raíz del commit actual |
| `git symbolic-ref HEAD` | Rama simbólica a la que apunta `HEAD` |
| `git ls-files --stage` | Estado crudo del índice (modo, hash de blob, etapa, ruta) |
| `git rev-parse HEAD` | Resuelve una referencia a su hash completo |
| `git fsck --unreachable` | Detecta objetos inalcanzables en `.git/objects` |

- [Documentación oficial de `git-cat-file`](https://git-scm.com/docs/git-cat-file)
- [Documentación oficial de `gitrepository-layout`](https://git-scm.com/docs/gitrepository-layout)
- Práctica interactiva asociada: [Módulo 13 — Funcionamiento Interno](../../Avanzado/13-funcionamiento-interno/index.html)

## Ampliación de dominio: Modelo de objetos y referencias

Blob representa contenido, tree asocia nombres y modos con objetos, commit referencia árbol y padres, tag anotado es un objeto. El historial es un grafo dirigido acíclico. HEAD suele ser una referencia simbólica y una rama apunta a un commit.

```bash
git cat-file -p HEAD
```

**Reto autónomo:** En una carpeta temporal confirma dos archivos con contenido idéntico. Ejecuta git ls-tree HEAD y compara identificadores. Cambia uno, confirma y repite; inspecciona el commit y su padre.

Utiliza un entorno temporal, nunca el repositorio del curso. Los comandos Git se ejecutan uno por uno en PowerShell o Git Bash; detente ante errores inesperados.

### Pistas progresivas

1. **Conceptual.** Un árbol asocia nombres y objetos. El blob identifica los bytes de una versión.
2. **Herramienta.** Usa `git cat-file -p HEAD`, `git ls-tree HEAD` y `git cat-file -t <sha>`.
3. **Procedimiento.** Compara dos nombres con los mismos bytes, modifica uno y comprueba qué identificador permanece.

### Solución razonada y criterio de aprobación

Los dos nombres inicialmente apuntan al mismo blob. Después cambia el blob de la ruta editada y aparecen tree y commit nuevos. El blob anterior sigue alcanzable desde el commit previo. git cat-file -t identifica tipo; -p muestra una representación legible.

Entrega evidencias y explica cada decisión. [Referencia oficial](https://git-scm.com/docs/git-cat-file).

## Ampliación de dominio: Índice y conservación de objetos

El índice guarda entradas preparadas con ruta, modo e identificador del objeto, además de metadatos. Las referencias permiten alcanzar commits y sus objetos. Los packfiles comprimen almacenamiento; gc realiza mantenimiento y puede retirar objetos inalcanzables según políticas y antigüedad.

```bash
git ls-files --stage
```

**Reto autónomo:** En un repositorio temporal modifica un archivo rastreado, añade el cambio y modifica de nuevo. Compara el identificador del índice con HEAD y el disco mediante git ls-files --stage, git ls-tree HEAD y git hash-object archivo.txt.

Utiliza un entorno temporal, nunca el repositorio del curso. Los comandos Git se ejecutan uno por uno en PowerShell o Git Bash; detente ante errores inesperados.

### Pistas progresivas

1. **Conceptual.** Disco, índice y HEAD pueden tener tres versiones de la misma ruta.
2. **Herramienta.** Contrasta `git ls-files --stage`, `git ls-tree HEAD` y `git hash-object archivo.txt`.
3. **Procedimiento.** Registra los tres identificadores antes de confirmar y predice cuál cambia tras otro add.

### Solución razonada y criterio de aprobación

El identificador preparado corresponde al contenido del momento de add; HEAD conserva el contenido confirmado y hash-object calcula el contenido actual según sus opciones. No modifiques manualmente .git/index ni fuerces gc para aprender recuperación: perderías objetos que podrían ser necesarios.

Entrega evidencias y explica cada decisión. [Referencia oficial](https://git-scm.com/docs/git-ls-files).

## Reto de alcanzabilidad: predicción y evidencia individual

En un repositorio temporal con un commit, crea un archivo nuevo `alcance.txt` con contenido único. Prepáralo con `git add -- alcance.txt` y registra su identificador mediante `git ls-files --stage -- alcance.txt`. Ejecuta `git fsck --unreachable` y predice si aparecerá ese blob. Retira la entrada con `git restore --staged -- alcance.txt`, sin borrar el archivo del disco. Repite fsck. No ejecutes gc ni prune.

**Predicción:** un blob A pertenece al árbol de HEAD; B solo aparece en el índice; C existe pero ninguna raíz llega a él. ¿Cuáles considera alcanzables fsck? ¿Qué cambia si un commit está retenido únicamente por un reflog?

### Pistas progresivas

1. **Conceptual:** existir en la base de objetos no equivale a ser alcanzable.
2. **Herramienta:** compara `git ls-files --stage`, `git fsck --unreachable` y `git cat-file -t` con el identificador observado.
3. **Procedimiento:** registra ambos resultados de fsck y verifica que el archivo continúa en disco. Una ruta sin preparar no constituye una raíz.

### Solución razonada y criterio de aprobación

Sin objetos explícitos como argumentos, fsck utiliza por defecto el índice, las referencias y los reflogs como raíces. A y B son alcanzables; C es inalcanzable si ninguna raíz lo referencia directa o indirectamente. Al retirar la entrada del índice, el blob nuevo puede quedar inalcanzable, aunque siga existiendo en Git y su contenido permanezca en disco. `--no-reflogs` excluye los reflogs de las raíces; no elimina objetos. Entrega la predicción, el identificador, las dos salidas y tu explicación. [Manual oficial](https://git-scm.com/docs/git-fsck).
