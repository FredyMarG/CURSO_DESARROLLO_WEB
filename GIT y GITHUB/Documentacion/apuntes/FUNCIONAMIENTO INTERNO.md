# GUÍA DE ESTUDIO — Módulo 13: Funcionamiento Interno de Git

**Curso:** CURSO_DESARROLLO_WEB  
**Bloque:** 0 · Git y GitHub Profesional  
**Modalidad:** Autodidacta y práctica  
**Objetivo:** Comprende cómo almacena Git la información internamente mediante objetos (`blob`, `tree`, `commit`), referencias (`refs`, `HEAD`) e índice, verificándolo con `git cat-file`.

## Qué debes poder hacer

- **Nivel y dificultad** · Avanzado.
- **Prerrequisitos** · Leer el grafo de commits y reconocer el índice.
- **Objetivo y competencia** · Relacionar una referencia con un commit, su árbol y los blobs que representan el contenido.
- **Evidencia de aprendizaje** · `git cat-file -t HEAD` devuelve `commit`. Después, `git ls-tree HEAD` muestra modo, tipo, identificador y ruta de las entradas del árbol raíz. Inspecciona un blob con `git cat-file -p` y explica por qué el nombre del archivo aparece en el árbol.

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

## Del nombre del archivo al objeto

Un blob contiene bytes; un árbol registra nombres, modos e identificadores; un commit apunta a un árbol y a sus padres. Un tag anotado puede apuntar a otro objeto. El identificador depende de la representación del objeto y del formato de hash, SHA-1 o SHA-256. La disposición física puede variar entre objetos loose, packfiles y formatos de referencias.

### Operaciones y diagnóstico

`git symbolic-ref HEAD` identifica la rama si HEAD es simbólica. `git show-ref` enumera referencias; `git rev-parse HEAD` resuelve un nombre. `git hash-object archivo` calcula el identificador sin guardarlo salvo con `-w`. `git ls-files --stage` lee el índice y `git cat-file` inspecciona objetos. `status` es porcelain; `cat-file` es plumbing.

### Criterio profesional

Un objeto es alcanzable si hay un camino desde una raíz considerada por Git. Las referencias y los reflogs pueden mantener objetos vivos. `git fsck` comprueba integridad y ofrece diagnóstico; el recolector puede retirar objetos antiguos según política y configuración. Conserva una referencia antes de experimentar.

### Laboratorio y comprobación

En un repositorio de práctica confirma dos archivos con exactamente los mismos bytes. Usa `git ls-tree HEAD` y compara sus identificadores. Cambia uno, crea otro commit y comprueba que el blob del archivo intacto se reutiliza. Dibuja el camino `HEAD → rama → commit → árbol → blob` y comprueba padres con `git cat-file -p HEAD`.

### Reto

Si dos archivos comparten blob, ¿dónde están sus nombres?

### Solucionario del reto

En las entradas del árbol. Un mismo blob puede aparecer bajo nombres distintos.

### Referencias oficiales

- [Referencia principal](https://git-scm.com/docs/git-cat-file)
- [Referencia complementaria](https://git-scm.com/docs/gitrepository-layout)
