# 09. Flujos de Trabajo y Versionado — Git y GitHub

> **Nivel:** Intermedio (Módulo 09 de 13)  
> **Duración estimada:** 60–75 min  
> **Prerrequisitos:** Haber completado los **Módulos 01–08** (ramas, remotos, conflictos, `rebase` y Pull Requests). **No requiere conocimientos previos de HTML, CSS ni JavaScript.**

---

## 1. Objetivos de aprendizaje y mapa de alcance

Al terminar este módulo serás capaz de:
1. Comparar **GitHub Flow**, **Git Flow** y **Trunk-Based Development** para elegir el flujo adecuado según la cadencia de entregas y tamaño del equipo.
2. Aplicar **Versionado Semántico (`SemVer`: `MAJOR.MINOR.PATCH`)** con criterio de compatibilidad de contrato público (incluyendo pre-releases como `-rc.1` y metadatos `+build`).
3. Relacionar **Conventional Commits** (`fix:`, `feat:`, `feat!:`) con el incremento de versión y la redacción de un `CHANGELOG.md`.
4. Crear etiquetas ligeras vs **etiquetas anotadas (`git tag -a`)**, publicarlas explícitamente y distinguir un `tag` de Git de un **Release** de GitHub.

### Clasificación de alcance del módulo

| Categoría | Conceptos en este módulo |
|---|---|
| **Obligatorio** | GitHub Flow vs Git Flow vs Trunk-Based, SemVer (`MAJOR.MINOR.PATCH`), Conventional Commits (`fix:`, `feat:`, `!:`), `git tag -a vX.Y.Z -m "..."`, `git push origin vX.Y.Z`, diferencia entre `tag` y Release, rollback operativo |
| **Introducción conceptual** | Etiquetas ligeras vs anotadas (`git cat-file -t`), etiquetas firmadas (`git tag -s`), pre-releases (`1.2.0-rc.1`) vs build metadata (`+build.8`), `CHANGELOG.md` |
| **Ampliación opcional** | Automatización de versiones y changelogs en CI |
| **Contenido de módulos posteriores** | Inspección interna del objeto `tag` con `git cat-file` (Módulo 13) |

---

## 2. Tres modelos de flujo de ramas

| Flujo | Estructura principal | Ideal para |
|---|---|---|
| **GitHub Flow** | `main` siempre desplegable + ramas cortas por tarea + PR | Aplicaciones web y despliegue continuo |
| **Git Flow** | `main` (producción) + `develop` (integración) + `feature/*`, `release/*`, `hotfix/*` | Software con versiones planificadas o mantenimiento paralelo |
| **Trunk-Based Development** | Ramas muy cortas (o commits pequeños revisados) integrados varias veces al día en `trunk`/`main` con CI rápida | Equipos con alta automatización de pruebas y feature flags |

---

## 3. Versionado Semántico (`SemVer`) y Conventional Commits

El formato `MAJOR.MINOR.PATCH` comunica qué cambió respecto a la API o contrato público anterior:

| Tipo de cambio | Prefijo Conventional Commit | Incremento SemVer | Ejemplo |
|---|---|---|---|
| Corrección compatible | `fix: ...` | **PATCH** (`+0.0.1`) | `1.2.0` → `1.2.1` |
| Nueva capacidad compatible | `feat: ...` | **MINOR** (`+0.1.0`) | `1.2.1` → `1.3.0` |
| Cambio incompatible (*breaking*) | `feat!: ...` o `BREAKING CHANGE:` | **MAJOR** (`+1.0.0`) | `1.3.0` → `2.0.0` |

- **Pre-releases:** `1.2.0-rc.1` precede a `1.2.0`.
- **Metadatos de compilación:** `1.2.0+build.8` no altera la precedencia de la versión.

---

## 4. Etiquetas (`git tag`) vs Releases y Rollback

```bash
# Crear una etiqueta anotada (crea un objeto Git con autor, fecha y mensaje)
git tag -a v1.0.0 -m "Primera entrega estable"

# Comprobar el tipo del objeto (devuelve 'tag') y el commit al que apunta
git cat-file -t v1.0.0
git rev-parse 'v1.0.0^{commit}'

# Publicar una etiqueta específica sin depender de la configuración push.followTags
git push origin v1.0.0
```

- **Tag ≠ Release:** `git tag` marca un commit exacto en Git; un **GitHub Release** asocia notas humanas y artefactos descargables a ese tag.
- **Publicación:** `git push` no incluye todas las etiquetas por defecto. `--follow-tags` o la configuración `push.followTags` también pueden publicar etiquetas anotadas alcanzables desde las referencias que se publican. Para entregar una versión concreta, comprueba primero su commit y publica su etiqueta por nombre. [Manual de git push](https://git-scm.com/docs/git-push)
- **Sobre la mutabilidad de etiquetas:** las etiquetas en Git **no son inmutables por defecto**. Localmente pueden moverse (`git tag -f`) o eliminarse (`git tag -d`), y también en un remoto si se empuja con fuerza (`--force`), a menos que el servidor aplique **reglas de protección de tags**. Si necesitas verificar criptográficamente quién creó la etiqueta, usa etiquetas firmadas (`git tag -s` y `git tag -v`).
- **Rollback operativo:** puedes volver a desplegar el artefacto de la versión estable anterior (conservando todo el historial y tags) o integrar un `git revert` en `main`.

---

## 5. Diagrama de decisión SemVer y entrega

```mermaid
flowchart TD
    A["Cambios listos e integrados en main"] --> B{"¿Rompe compatibilidad pública?"}
    B -- "Sí" --> C["Incrementar MAJOR (vX.0.0)"]
    B -- "No" --> D{"¿Agrega capacidad nueva compatible?"}
    D -- "Sí" --> E["Incrementar MINOR (vX.Y.0)"]
    D -- "No (solo corrige)" --> F["Incrementar PATCH (vX.Y.Z)"]
    C --> G["git tag -a + git push origin <tag> + Release"]
    E --> G
    F --> G
```

---

## 6. Errores frecuentes y buenas prácticas

### Errores frecuentes
1. **Creer que `git push` sube los tags:** sin `git push origin <tag>` (o `--tags`), la etiqueta queda solo en local.
2. **Clasificar una corrección que rompe compatibilidad como `PATCH`:** si rompe el contrato público previo, sigue siendo `MAJOR` aunque su motivo sea corregir un bug.
3. **Mover un tag ya publicado a otro commit:** rompe la reproducibilidad de quienes ya descargaron esa versión.

### Buenas prácticas
- Usa siempre **tags anotados (`-a`)** para lanzamientos formales.
- Entrecomilla `'v1.0.0^{commit}'` en PowerShell para evitar interpretación de llaves `{}`.

---

## 7. Laboratorio real seguro paso a paso (*offline*)

### Opción A — Windows PowerShell 5.1
```powershell
$ErrorActionPreference = 'Stop'
$lab = Join-Path $env:TEMP ("lab-git-semver-" + [guid]::NewGuid().ToString("N"))
New-Item -ItemType Directory -Path $lab | Out-Null
Set-Location $lab

git init -b main
git config --local user.name "Estudiante"
git config --local user.email "estudiante@ejemplo.local"

Set-Content -Path "app.txt" -Value "version=1.0.0" -Encoding utf8
git add app.txt
git commit -m "feat: lanzamiento inicial"
git tag -a v1.0.0 -m "Entrega inicial v1.0.0"

# Nueva funcionalidad compatible -> MINOR (v1.1.0)
Add-Content -Path "app.txt" -Value "`nmodulo=reportes" -Encoding utf8
git add app.txt
git commit -m "feat: agrega modulo de reportes"
git tag -a v1.1.0 -m "Agrega reportes"

# Corrección compatible -> PATCH (v1.1.1)
Add-Content -Path "app.txt" -Value "`nfix=formato" -Encoding utf8
git add app.txt
git commit -m "fix: corrige formato de salida"
git tag -a v1.1.1 -m "Corrige formato"

git tag -l
git cat-file -t v1.1.1
git rev-parse 'v1.1.1^{commit}'
```

### Opción B — Git Bash / Linux / macOS
```bash
set -e
lab="$(mktemp -d)"
cd "$lab"

git init -b main
git config --local user.name "Estudiante"
git config --local user.email "estudiante@ejemplo.local"

printf "version=1.0.0\n" > app.txt
git add app.txt
git commit -m "feat: lanzamiento inicial"
git tag -a v1.0.0 -m "Entrega inicial v1.0.0"

printf "modulo=reportes\n" >> app.txt
git add app.txt
git commit -m "feat: agrega modulo de reportes"
git tag -a v1.1.0 -m "Agrega reportes"

printf "fix=formato\n" >> app.txt
git add app.txt
git commit -m "fix: corrige formato de salida"
git tag -a v1.1.1 -m "Corrige formato"

git tag -l
git cat-file -t v1.1.1
git rev-parse 'v1.1.1^{commit}'
```

---

## 7B. Práctica guiada en GitHub real: publicar tag y crear Release (requiere internet)

1. Tras publicar tu rama `main` en tu repositorio real de GitHub, sube explícitamente la etiqueta anotada:
   ```bash
   git push origin v1.1.1
   ```
2. En la página de tu repositorio en `github.com`, entra a **Releases → Draft a new release**.
3. En **Choose a tag**, selecciona `v1.1.1` (verás que la etiqueta ya existe gracias al `push` anterior).
4. Escribe un título (`v1.1.1 — Corrección de formato`), redacta notas claras de cambio y pulsa **Publish release**. Comprueba que el tag y las notas del Release son piezas separadas pero vinculadas.

---

## 8. Ejercicios, retos y autoevaluación

1. **Predicción:** Estás en `v1.4.2`. Publicas un commit `fix!: cambia el formato obligatorio de fecha para corregir un error`. ¿Cuál es la versión SemVer correcta?
2. **Reto práctico:** En el laboratorio, crea un tag ligero `git tag prueba-ligera` y compáralo con `git cat-file -t prueba-ligera` frente a `git cat-file -t v1.1.1`.
3. **Autoevaluación:**
   - ¿Qué diferencia práctica existe entre GitHub Flow y Git Flow?
   - ¿Qué comando sube una etiqueta específica `v1.1.1` al remoto `origin`?

---

## 9. Solucionario separado

- **Pregunta 1:** **`v2.0.0` (`MAJOR`)**, porque cambia el contrato público de forma incompatible aunque la motivación haya sido corregir un error.
- **Reto 2:** `git cat-file -t prueba-ligera` devuelve **`commit`** (es solo un puntero directo), mientras que `git cat-file -t v1.1.1` devuelve **`tag`** (es un objeto etiqueta independiente con mensaje y autor).
- **Autoevaluación 3:** GitHub Flow usa `main` + ramas cortas + PR para despliegue continuo; Git Flow separa `main`, `develop`, `release/*` y `hotfix/*` para lanzamientos planificados. Para subir un tag: `git push origin v1.1.1`.

---

## 10. Resumen, hoja de referencia y referencias oficiales

| Herramienta / Norma | Propósito |
|---|---|
| `SemVer` (`MAJOR.MINOR.PATCH`) | Comunica impacto de compatibilidad de cada versión |
| `Conventional Commits` | Estandariza `feat:`, `fix:`, `feat!:` para historial legible |
| `git tag -a vX.Y.Z -m "..."` | Crea una etiqueta anotada reproducible |
| `git push origin vX.Y.Z` | Publica la etiqueta en el remoto |

- [Especificación oficial de SemVer 2.0.0](https://semver.org/spec/v2.0.0.html)
- [Documentación oficial de `git-tag`](https://git-scm.com/docs/git-tag)
- Prácticas integradoras asociadas: [Proyecto 03 — Simulador de Git Flow](../../Proyectos/Intermedio/03-simulador-de-git-flow/index.html) y [Proyecto 06 — Flujo GitHub Completo](../../Proyectos/Avanzado/06-flujo-github-completo/index.html)

## Ampliación de dominio: Versionar con criterio

SemVer MAJOR indica ruptura de API pública, MINOR funcionalidad compatible, PATCH corrección compatible. Conventional Commits ayuda a describir cambios: ! o BREAKING CHANGE identifica una ruptura declarada; la compatibilidad real debe verificarse. Las etiquetas anotadas tienen metadatos y mensaje.

```bash
git tag -a v1.1.0 -m "Entrega compatible"
```

**Reto autónomo:** Desde 1.0.0 clasifica cambios independientes: corrección compatible, opción nueva compatible y eliminación de una opción pública. Elige una estrategia de ramas para entregas frecuentes y crea una etiqueta anotada en un repositorio temporal.

Utiliza el entorno temporal de la guía. Los comandos Git son comunes a PowerShell y Git Bash; crea o edita los archivos con tu editor. Ejecuta una línea por vez y detente ante errores.

### Pistas progresivas

1. **Conceptual.** Clasifica el impacto de cada cambio de forma independiente para quien usa el proyecto.
2. **Herramienta.** Aplica MAJOR, MINOR o PATCH y verifica el objeto con `git cat-file -t v1.1.0`.
3. **Procedimiento.** Justifica los tres resultados partiendo de 1.0.0. Verifica la etiqueta que apunta al commit elegido.

### Solución razonada y criterio de aprobación

1.0.1, 1.1.0 y 2.0.0 respectivamente. GitHub Flow favorece ramas cortas y PR; Git Flow separa ramas de entrega; Trunk-Based exige integración frecuente y controles. Comprueba git show v1.1.0; publicar una etiqueta requiere push explícito.

Entrega evidencias equivalentes y explica por qué son correctas. [Referencia oficial](https://git-scm.com/docs/git-tag).
