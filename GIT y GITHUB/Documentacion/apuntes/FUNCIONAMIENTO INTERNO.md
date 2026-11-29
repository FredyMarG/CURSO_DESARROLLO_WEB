# GUÍA DE ESTUDIO — Módulo 13: Funcionamiento Interno de Git

**Curso:** CURSO_DESARROLLO_WEB  
**Bloque:** 0 · Git y GitHub Profesional  
**Modalidad:** Autodidacta y práctica  
**Objetivo:** Comprende cómo almacena Git la información internamente mediante objetos (`blob`, `tree`, `commit`), referencias (`refs`, `HEAD`) e índice, verificándolo con `git cat-file`.

## 1. Git es una base de datos de objetos direccionable por contenido

Cada objeto dentro de `.git/objects/` se identifica por un hash criptográfico (SHA-1/SHA-256) calculado sobre su tipo, tamaño y contenido:

| Objeto | Qué representa | Qué contiene |
| --- | --- | --- |
| **Blob** | El contenido de un archivo | Solo bytes del archivo (no guarda el nombre ni la ruta) |
| **Tree** | Una carpeta / directorio | Lista de permisos, nombres y punteros a blobs u otros trees |
| **Commit** | Una fotografía en el tiempo | Puntero al `tree` raíz, commit(s) padre(s), autor y mensaje |
| **Tag anotado (`-a`)** | Una etiqueta versionada con metadatos | Puntero a un commit, autor, fecha y mensaje (no implica firma criptográfica) |
| **Tag firmado (`-s`)** | Una etiqueta verificada criptográficamente | Igual que el tag anotado, más firma GPG/SSH verificable con `git tag -v` |

## 2. Inspeccionar objetos reales con `git cat-file`

```bash
# Ver el tipo de objeto al que apunta HEAD (commit)
git cat-file -t HEAD

# Imprimir el contenido exacto del objeto commit (tree, parent, author, message)
git cat-file -p HEAD

# Listar los archivos del tree raíz del último commit
git cat-file -p HEAD^{tree}

# Ver dónde apunta HEAD actualmente
git symbolic-ref HEAD   # ej: refs/heads/main (falla en detached HEAD)

# Inspeccionar entradas del Staging Area (índice): modo, hash de blob y ruta
git ls-files --stage

# Detectar objetos huérfanos (inalcanzables) antes de que los limpie el recolector (gc)
git fsck --unreachable
```

## 3. ¿Por qué dos archivos idénticos no duplican espacio?

Como un **blob** se identifica únicamente por el hash de su contenido, si copias el mismo icono en 5 carpetas distintas, Git guarda **un solo blob** y los 5 `tree` apuntan al mismo hash.

## 4. Diagrama de relaciones internas

```mermaid
flowchart TD
    H[HEAD -> refs/heads/main] --> C[Commit 8f3a1c]
    C --> P[Parent Commit]
    C --> T[Tree raíz]
    T --> B1[Blob index.html]
    T --> T2[Tree src/]
    T2 --> B2[Blob app.js]
```

## 5. Autoevaluación rápida

- **1. ¿Qué objeto de Git almacena únicamente el contenido de un archivo sin su nombre?**
  - El objeto `blob`.
- **2. ¿Qué comando permite inspeccionar el `tree` raíz y los padres de un `commit`?**
  - `git cat-file -p <hash-o-HEAD>`.
- **3. ¿Qué diferencia hay entre `HEAD -> refs/heads/main` y *Detached HEAD*?**
  - En estado normal `HEAD` apunta simbólicamente a una rama; en *Detached HEAD* apunta directamente al hash de un commit.

## 6. Checklist de finalización

- [ ] Inspeccioné un `commit`, su `tree` y un `blob` con `git cat-file -p`.
- [ ] Verifiqué `.git/HEAD` y `.git/refs/heads/`.
- [ ] Comprendí por qué un cambio en el nombre del archivo modifica el `tree` pero no el `blob`.
