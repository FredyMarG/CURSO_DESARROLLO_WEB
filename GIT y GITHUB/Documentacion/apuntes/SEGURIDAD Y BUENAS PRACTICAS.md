# 11. Seguridad, `.gitignore` y Secretos — Git y GitHub

> **Nivel:** Avanzado (Módulo 11 de 13)  
> **Duración estimada:** 60–75 min  
> **Prerrequisitos:** Haber completado los **Módulos 01–10** (`.gitignore`, `git rm --cached`, remotos y reescritura de historial). **No requiere conocimientos previos de HTML, CSS ni JavaScript.**

---

## 1. Objetivos de aprendizaje y mapa de alcance

Al terminar este módulo serás capaz de:
1. Prevenir la exposición de credenciales usando `.gitignore`, plantillas seguras (`.env.example`) y verificación previa (`git status -s`, `git diff --cached`).
2. Retirar archivos sensibles rastreados por error antes de publicar (`git rm --cached`) sin borrarlos del disco local.
3. Ejecutar el protocolo correcto de **contención ante una credencial publicada**: **1) revocar y rotar primero**, **2) auditar alcance e historial**, **3) corregir `.gitignore` y limpiar historial solo de forma coordinada** (`git filter-repo` / BFG).
4. Comprender la diferencia entre verificación de autoría (`user.name`/`user.email`, editables) y **firma criptográfica de commits/tags** (`commit.gpgsign`, SSH/GPG) más reglas `.gitattributes` contra fin de línea (`CRLF`/`LF`).

### Clasificación de alcance del módulo

| Categoría | Conceptos en este módulo |
|---|---|
| **Obligatorio** | Prevención con `.gitignore` + `.env.example`, por qué `.gitignore` no oculta archivos ya rastreados, `git rm --cached`, protocolo ante secreto publicado (**revocar/rotar primero**, luego auditar y limpiar), `git push` seguro sin tokens en URLs |
| **Introducción conceptual** | Reescritura coordinada de historial con `git filter-repo`, caché de secretos en forks/clones, firma criptográfica de commits y tags (`git commit -S`, `git tag -s`), `.gitattributes` para equipo multiplataforma |
| **Ampliación opcional** | *Hooks* locales `pre-commit` y *Secret Scanning* / *Push Protection* en GitHub |
| **Contenido de módulos posteriores** | Permisos mínimos de `GITHUB_TOKEN` en Workflows (Módulo 12) |

---

## 2. Regla de oro ante un secreto publicado: ¡Revoca primero!

Si subiste una clave API o contraseña a GitHub (aunque sea por 10 segundos y aunque luego hagas un commit borrando el archivo):
- **Borrar el archivo en un commit nuevo NO elimina el secreto del historial.**
- **Añadir `.env` a `.gitignore` después NO lo borra ni deja de rastrearlo si ya estaba en el índice.**
- **Reescribir el historial tampoco invalida una clave que ya pudo copiarse en clones, cachés o logs.**

### Protocolo oficial de respuesta en 4 pasos
1. **Revoca y rota inmediatamente** la credencial en el proveedor (GitHub, nube, base de datos). Eso vuelve inútil el valor filtrado.
2. **Audita alcance y registros** (`git log -S` o logs de acceso del servicio) para saber quién o qué pudo usarla.
3. **Corrige el flujo:** agrega `.env` a `.gitignore`, retíralo del índice con `git rm --cached .env` y entrega un `.env.example` con marcadores ficticios (`API_KEY=CAMBIAR_EN_LOCAL`).
4. **Si el repositorio requiere limpieza del historial:** coordina con todo el equipo el uso de `git filter-repo`, fuerza actualización coordinada y pide reclonar copias antiguas.

---

## 3. Prevención en capas y firma criptográfica

| Capa | Herramienta / Práctica | Qué protege |
|---|---|---|
| **Antes de preparar** | `.gitignore` + `.env.example` | Evita que archivos locales sensibles aparezcan como `??` |
| **Antes de confirmar** | `git status -s` + `git diff --cached` | Detecta archivos inesperados o claves pegadas por descuido |
| **Autenticación** | GCM / SSH con frase de paso (nunca tokens en `remote url`) | Evita guardar secretos dentro de `.git/config` |
| **Autoría verificable** | Firma SSH/GPG (`git commit -S`, `git tag -s`) | Demuestra criptográficamente quién firmó un commit o tag |

---

## 4. Diagrama de decisión ante exposición de secreto

```mermaid
flowchart TD
    A["Se detecta credencial en el repositorio"] --> B{"¿El commit ya salió a un remoto?"}
    B -- "No (solo local sin push)" --> C["git rm --cached + .gitignore + enmendar/reescribir commit privado"]
    B -- "Sí (ya publicado)" --> D["1. REVOCAR y ROTAR credencial de inmediato"]
    D --> E["2. Auditar historial y accesos"]
    E --> F["3. Actualizar .gitignore + .env.example"]
    F --> G["4. Limpiar historial coordinadamente (git filter-repo) si aplica"]
```

---

## 5. Errores frecuentes y buenas prácticas

### Errores frecuentes
1. **Confiar en que añadir `.env` a `.gitignore` protege un `.env` ya confirmado:** `.gitignore` solo ignora archivos **no rastreados**.
2. **Incrustar un PAT en la URL del remoto (`https://TOKEN@github.com/...`):** queda guardado en texto plano dentro de `.git/config`.
3. **Hacer `git commit --amend` tras haber hecho `push` creyendo que desapareció el secreto del servidor:** el commit antiguo puede seguir accesible por hash o en forks.

### Buenas prácticas
- Usa `.env.example` versionado con valores ficticios documentados.
- Configura `.gitattributes` (`* text=auto`) para evitar falsos diffs por `CRLF` vs `LF` entre Windows y Linux.
- Activa la protección contra *push* de secretos (*Push Protection*) en GitHub en tus repositorios públicos y privados.

---

## 6. Laboratorio real seguro paso a paso (*offline*)

Practicarás con un **marcador ficticio inocuo** (`DEMO_TOKEN_FICTICIO_000`) cómo diagnosticar un `.env` rastreado por error y corregirlo sin perder tu archivo físico.

### Opción A — Windows PowerShell 5.1
```powershell
$ErrorActionPreference = 'Stop'
$lab = Join-Path $env:TEMP ("lab-git-seguridad-" + [guid]::NewGuid().ToString("N"))
New-Item -ItemType Directory -Path $lab | Out-Null
Set-Location $lab

git init -b main
git config --local user.name "Estudiante"
git config --local user.email "estudiante@ejemplo.local"

# 1. Simula olvido: se confirma .env junto con app.txt
Set-Content -Path ".env" -Value "TOKEN=DEMO_TOKEN_FICTICIO_000" -Encoding utf8
Set-Content -Path "app.txt" -Value "inicio" -Encoding utf8
git add .env app.txt
git commit -m "chore: inicio (con .env por descuido)"

# 2. Agrega .gitignore después -> observa que .env SIGUE rastreado
Set-Content -Path ".gitignore" -Value ".env" -Encoding utf8
git ls-files -- .env   # Imprime '.env' porque sigue en el índice

# 3. Retira .env del índice sin borrarlo del disco y añade .env.example
git rm --cached .env
Set-Content -Path ".env.example" -Value "TOKEN=COLOCA_TU_TOKEN_LOCAL" -Encoding utf8
git add .gitignore .env.example
git commit -m "chore: excluye .env y agrega plantilla segura"

# 4. Verifica que .env sigue en tu carpeta pero ya es ignorado
Test-Path ".env"
git status -s --ignored
```

### Opción B — Git Bash / Linux / macOS
```bash
set -e
lab="$(mktemp -d)"
cd "$lab"

git init -b main
git config --local user.name "Estudiante"
git config --local user.email "estudiante@ejemplo.local"

printf "TOKEN=DEMO_TOKEN_FICTICIO_000\n" > .env
printf "inicio\n" > app.txt
git add .env app.txt
git commit -m "chore: inicio (con .env por descuido)"

printf ".env\n" > .gitignore
git ls-files -- .env

git rm --cached .env
printf "TOKEN=COLOCA_TU_TOKEN_LOCAL\n" > .env.example
git add .gitignore .env.example
git commit -m "chore: excluye .env y agrega plantilla segura"

test -f .env
git status -s --ignored
```

---

## 6B. Práctica guiada en GitHub real: Secret Scanning y rotación de credenciales (requiere internet)

1. En tu repositorio de práctica en `github.com`, abre **Settings → Code security** (o *Security & analysis*).
2. Revisa el estado de **Secret scanning** y **Push protection** (disponibles en repositorios públicos sin costo adicional y en repositorios privados según plan).
3. Si alguna vez revocas un **Personal Access Token (PAT)** o una **llave SSH**, hazlo desde tu perfil de GitHub en **Settings → Developer settings → Personal access tokens** o **Settings → SSH and GPG keys**, eliminando la credencial comprometida antes de limpiar cualquier archivo local.

---

## 7. Ejercicios, retos y autoevaluación

1. **Caso de respuesta:** Un colaborador subió accidentalmente una clave de base de datos a `main` en GitHub hace 15 minutos. Enumera en orden exacto las **3 primeras acciones** que deben ejecutarse.
2. **Reto práctico:** En el laboratorio, comprueba con `git log -p -- .env` que el commit inicial todavía guarda el texto `DEMO_TOKEN_FICTICIO_000` en el historial, demostrando por qué `git rm --cached` por sí solo no reemplaza la revocación.
3. **Autoevaluación:**
   - ¿Por qué `.gitignore` no oculta un archivo que ya fue confirmado en un commit anterior?
   - ¿Qué diferencia hay entre `user.name`/`user.email` y un commit firmado con `-S`?

---

## 8. Solucionario separado

- **Caso 1:** 1) **Revocar y rotar** la credencial en la base de datos inmediatamente; 2) **auditar** logs de acceso e historial para medir exposición; 3) **actualizar `.gitignore`** + plantilla segura y, si la política lo requiere, coordinar limpieza de historial con `git filter-repo`.
- **Reto 2:** `git log -p -- .env` muestra el parche del primer commit con el valor ficticio completo, confirmando que el historial conserva versiones pasadas hasta que se reescribe coordinadamente.
- **Autoevaluación 3:** `.gitignore` solo aplica a archivos **no rastreados**; si ya están en el índice o en `HEAD`, Git continúa rastreándolos hasta retirarlos con `git rm --cached`. `user.name`/`user.email` son metadatos editables; `-S` añade una firma criptográfica verificable con clave pública.

---

## 9. Resumen, hoja de referencia y referencias oficiales

| Comando / Archivo | Finalidad |
|---|---|
| `git rm --cached <archivo>` | Saca un archivo del seguimiento de Git conservándolo en disco |
| `git ls-files -- <archivo>` | Verifica si una ruta sigue rastreada por el índice |
| `git status -s --ignored` | Muestra archivos ignorados (`!!`) por `.gitignore` |
| `.env.example` | Plantilla segura versionada sin valores reales |

- [Documentación oficial de `gitignore`](https://git-scm.com/docs/gitignore)
- [Documentación oficial de GitHub — Removing sensitive data](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)
- Práctica interactiva asociada: [Módulo 11 — Seguridad y Buenas Prácticas](../../Avanzado/11-seguridad-y-buenas-practicas/index.html)

## Ampliación de dominio: Incidentes y secretos

Un archivo ignorado no deja de estar rastreado automáticamente. Un secreto confirmado permanece en el historial aunque lo borres del último estado. Ante exposición real, revoca o rota primero; una limpieza coordinada del historial no elimina clones ni copias ajenas.

```bash
git log -p -- .env
```

**Reto autónomo:** En un repositorio desechable confirma .env con TOKEN=FICTICIO_SIN_VALOR. Añade .env a .gitignore, retira el archivo del índice conservando el disco y verifica si el valor ficticio sigue en el historial.

Utiliza un entorno temporal, nunca el repositorio del curso. Los comandos Git se ejecutan uno por uno en PowerShell o Git Bash; detente ante errores inesperados.

### Pistas progresivas

1. **Conceptual.** Una regla de exclusión afecta altas futuras. La versión confirmada sigue existiendo en el historial.
2. **Herramienta.** Usa `git ls-files -- .env`, `git check-ignore -v -- .env` y `git log -p -- .env` con datos ficticios.
3. **Procedimiento.** Comprueba por separado archivo físico, índice e historial. Indica la primera medida frente a una exposición real.

### Solución razonada y criterio de aprobación

git rm --cached -- .env retira el seguimiento y un nuevo commit registra la retirada. git check-ignore -v .env identifica la regla; git log -p -- .env aún muestra el valor ficticio histórico. En incidentes reales no publiques la salida, rota la credencial y coordina una limpieza autorizada.

Entrega evidencias y explica cada decisión. [Referencia oficial](https://git-scm.com/docs/gitignore).

## Ampliación de dominio: Hooks y firmas

Los hooks locales son ejecutables asociados a eventos; pre-commit puede impedir un commit si devuelve un código distinto de cero, pero no sustituye controles remotos. Una firma criptográfica permite comprobar integridad y posesión de una clave, no demuestra que el código esté libre de defectos.

```bash
git log --show-signature -1
```

**Reto autónomo:** Analiza este hook sin programarlo. En `pre-commit`, busca `FICTICIO_SIN_VALOR` únicamente entre líneas añadidas al diff preparado. Si aparece, informa de la ruta y devuelve `1`. En otro caso devuelve `0`. Predice qué ocurre si el archivo no está en el índice y qué pasa si se prepara. Compara con una comprobación remota obligatoria.

Utiliza un entorno temporal, nunca el repositorio del curso. Los comandos Git se ejecutan uno por uno en PowerShell o Git Bash; detente ante errores inesperados.

### Pistas progresivas

1. **Conceptual.** Un hook local toma decisiones según su entrada. En este caso recibe el diff preparado.
2. **Herramienta.** Consulta `git diff --cached` como entrada del hook descrito. La firma se inspecciona por separado con `git log --show-signature -1`.
3. **Procedimiento.** Predice el código con el mismo texto preparado y sin preparar. Propón un control en el servidor para el equipo.

### Solución razonada y criterio de aprobación

Un hook que inspecciona exclusivamente el índice no rechaza un cambio que todavía no se ha preparado. Si detecta el texto preparado y devuelve 1, el commit se cancela. Los hooks no se distribuyen automáticamente mediante clone; no uses --no-verify como solución. Firma y verificación requieren claves y configuración autorizadas.

Entrega evidencias y explica cada decisión. [Referencia oficial](https://git-scm.com/docs/githooks).
