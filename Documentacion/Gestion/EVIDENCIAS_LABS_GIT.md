# Evidencias Reproducibles de los 19 Laboratorios (`H-055`)

> **Propósito:** Evidencia individual de ejecución literal de los bloques publicados en las `13` guías de módulos y `6` guías de proyectos de `GIT y GITHUB`, diferenciada de las pruebas automatizadas (`scripts/git-labs.test.cjs`, `15/15`).

## 1. Entorno de ejecución verificado
- **Git:** `git version 2.52.0.windows.1`
- **PowerShell:** `5.1.26100.9818` (ejecutado con `$ErrorActionPreference = 'Stop'` y verificación de `$LASTEXITCODE`)
- **Git Bash:** `GNU bash, version 5.2.37(1)-release (x86_64-pc-msys)` (ejecutado con `set -e`)
- **Configuración global aislada (`GIT_CONFIG_GLOBAL`):** `init.defaultBranch = master` (para demostrar independencia respecto al `--global` del estudiante en `--bare --initial-branch=main` y `git init -b main`).

## 2. Diferenciación explícita: Pruebas automatizadas vs Ejecución literal
- **Pruebas automatizadas (`node --test scripts/git-labs.test.cjs`):** `15/15` casos en Node.js con repositorios temporales para validar escenarios técnicos (submódulos, hooks, conflictos, `.gitignore`).
- **Ejecución literal de guías (`H-055`):** `19/19` ejecuciones directas de los bloques PowerShell 5.1 y Git Bash extraídos literalmente de cada archivo Markdown del curso.

## 3. Registro individual (`13` módulos + `6` proyectos = `19` laboratorios)

| Tipo | Guía | Códigos de salida (PS / Bash) | Última línea observada (PowerShell 5.1) | Última línea observada (Git Bash) |
|---|---|---|---|---|
| Módulo | `DESHACER Y STASH.md` ([guía](../../GIT%20y%20GITHUB/Documentacion/apuntes/DESHACER%20Y%20STASH.md)) | PS `0` / Bash `0` | `2b591db chore: base v1` | `bc4ed76 chore: base v1` |
| Módulo | `FLUJOS Y VERSIONADO.md` ([guía](../../GIT%20y%20GITHUB/Documentacion/apuntes/FLUJOS%20Y%20VERSIONADO.md)) | PS `0` / Bash `0` | `8a36f077c6ddf18fec18cf3250b432ee3813426d` | `b89884e593b2ff09fab426b76eb30d19a2d9fe70` |
| Módulo | `FUNCIONAMIENTO INTERNO.md` ([guía](../../GIT%20y%20GITHUB/Documentacion/apuntes/FUNCIONAMIENTO%20INTERNO.md)) | PS `0` / Bash `0` | `100644 blob 1a9b4df16efb75950cb00d16f52d904bf919cf2a	b.txt` | `100644 blob 65445d4c0c769dee1f443f94e9aa9ddfbec46c90	b.txt` |
| Módulo | `GIT AVANZADO.md` ([guía](../../GIT%20y%20GITHUB/Documentacion/apuntes/GIT%20AVANZADO.md)) | PS `0` / Bash `0` | `C:/Users/fredy/AppData/Local/Temp/lab-git-avanzado-7298b92fb2c84040bf334bb7ff285` | `C:/Users/fredy/AppData/Local/Temp/tmp.pAvOcjtZZx/wt-hotfix  d068824 [hotfix/aisl` |
| Módulo | `GITHUB ACTIONS Y CI.md` ([guía](../../GIT%20y%20GITHUB/Documentacion/apuntes/GITHUB%20ACTIONS%20Y%20CI.md)) | PS `0` / Bash `0` | `Código de salida check-frontend-syntax: 0` | `Código de salida check-frontend-syntax: 0` |
| Módulo | `INTRODUCCION Y CONFIGURACION.md` ([guía](../../GIT%20y%20GITHUB/Documentacion/apuntes/INTRODUCCION%20Y%20CONFIGURACION.md)) | PS `0` / Bash `0` | `local	file:.git/config	practica@ejemplo.local` | `local	file:.git/config	practica@ejemplo.local` |
| Módulo | `PRIMER REPOSITORIO.md` ([guía](../../GIT%20y%20GITHUB/Documentacion/apuntes/PRIMER%20REPOSITORIO.md)) | PS `0` / Bash `0` | `9161dfd feat: agrega app inicial y .gitignore` | `c2f1fab feat: agrega app inicial y .gitignore` |
| Módulo | `PULL REQUESTS.md` ([guía](../../GIT%20y%20GITHUB/Documentacion/apuntes/PULL%20REQUESTS.md)) | PS `0` / Bash `0` | `* cae2769 chore: base` | `* 208b173 chore: base` |
| Módulo | `RAMAS Y MERGE.md` ([guía](../../GIT%20y%20GITHUB/Documentacion/apuntes/RAMAS%20Y%20MERGE.md)) | PS `0` / Bash `0` | `* 330a38f chore: base v1` | `* 894f035 chore: base v1` |
| Módulo | `REBASE E HISTORIAL.md` ([guía](../../GIT%20y%20GITHUB/Documentacion/apuntes/REBASE%20E%20HISTORIAL.md)) | PS `0` / Bash `0` | `* f0a2048 chore: base` | `* 111722a chore: base` |
| Módulo | `REMOTOS Y GITHUB.md` ([guía](../../GIT%20y%20GITHUB/Documentacion/apuntes/REMOTOS%20Y%20GITHUB.md)) | PS `0` / Bash `0` | `1ec4078 docs: portada inicial` | `fe2ae29 docs: portada inicial` |
| Módulo | `RESOLUCION DE CONFLICTOS.md` ([guía](../../GIT%20y%20GITHUB/Documentacion/apuntes/RESOLUCION%20DE%20CONFLICTOS.md)) | PS `0` / Bash `0` | `4158c3e4c4340b7260538920435dc323532b9f7d 4c1f5f2452f5dba5a18cdc4bff12387260e6428` | `cba51c46508f648bb736b82fb05b614ce2ec414d 11820effecc0f772561a9b65782ac95bfbfc243` |
| Módulo | `SEGURIDAD Y BUENAS PRACTICAS.md` ([guía](../../GIT%20y%20GITHUB/Documentacion/apuntes/SEGURIDAD%20Y%20BUENAS%20PRACTICAS.md)) | PS `0` / Bash `0` | `!! .env` | `!! .env` |
| Proyecto | `05-git-rescue-center` ([guía](../../GIT%20y%20GITHUB/Proyectos/Avanzado/05-git-rescue-center/documentacion/01-guia-construccion.md)) | PS `0` / Bash `0` | `Initialized empty Git repository in C:/Users/fredy/AppData/Local/Temp/proj05-916` | `Initialized empty Git repository in C:/Users/fredy/AppData/Local/Temp/proj05-tOk` |
| Proyecto | `06-flujo-github-completo` ([guía](../../GIT%20y%20GITHUB/Proyectos/Avanzado/06-flujo-github-completo/documentacion/01-guia-construccion.md)) | PS `0` / Bash `0` | `Initialized empty Git repository in C:/Users/fredy/AppData/Local/Temp/proj06-3d9` | `Initialized empty Git repository in C:/Users/fredy/AppData/Local/Temp/proj06-KMJ` |
| Proyecto | `01-repositorio-personal` ([guía](../../GIT%20y%20GITHUB/Proyectos/Fundamentos/01-repositorio-personal/documentacion/01-guia-construccion.md)) | PS `0` / Bash `0` | `Initialized empty Git repository in C:/Users/fredy/AppData/Local/Temp/proj01-428` | `Initialized empty Git repository in C:/Users/fredy/AppData/Local/Temp/proj01-YHy` |
| Proyecto | `02-inspector-de-gitignore-y-conventional-commits` ([guía](../../GIT%20y%20GITHUB/Proyectos/Intermedio/02-inspector-de-gitignore-y-conventional-commits/documentacion/01-guia-construccion.md)) | PS `0` / Bash `0` | `Initialized empty Git repository in C:/Users/fredy/AppData/Local/Temp/proj02-240` | `Initialized empty Git repository in C:/Users/fredy/AppData/Local/Temp/proj02-FCu` |
| Proyecto | `03-simulador-de-git-flow` ([guía](../../GIT%20y%20GITHUB/Proyectos/Intermedio/03-simulador-de-git-flow/documentacion/01-guia-construccion.md)) | PS `0` / Bash `0` | `Initialized empty Git repository in C:/Users/fredy/AppData/Local/Temp/proj03-fa6` | `Initialized empty Git repository in C:/Users/fredy/AppData/Local/Temp/proj03-Rti` |
| Proyecto | `04-github-team-collaboration-studio` ([guía](../../GIT%20y%20GITHUB/Proyectos/Intermedio/04-github-team-collaboration-studio/documentacion/01-guia-construccion.md)) | PS `0` / Bash `0` | `Initialized empty Git repository in C:/Users/fredy/AppData/Local/Temp/proj04-3aa` | `Initialized empty Git repository in C:/Users/fredy/AppData/Local/Temp/proj04-Wze` |

## 3B. Evidencias Completas por Etapas de los 6 Proyectos (`H-057`)

Diferenciando **preparación del entorno** (carpeta temporal única y `--local`) de la **ejecución secuencial completa de todas las etapas** (bloques PowerShell 5.1 y Git Bash combinados en el mismo entorno):

| Proyecto | Bloques ejecutados (PS / Bash) | Códigos de salida (PS / Bash) | Verificación final observada (PS 5.1) | Verificación final observada (Git Bash) | Cumplimiento de rúbrica |
|---|---|---|---|---|---|
| `05-git-rescue-center` ([guía](../../GIT%20y%20GITHUB/Proyectos/Avanzado/05-git-rescue-center/documentacion/01-guia-construccion.md)) | `1` / `2` | `0` / `0` | `Initialized empty Git repository in C:/Users/fredy/AppData/Local/Temp/proj05-96854aaa44cb489eb3cd0f00e3ae1868/.git/` | `ada19c7 HEAD@{1}: commit: feat: v2 valiosa / a768338 HEAD@{2}: commit (initial): feat: v1 / ada19c7 (HEAD -> rescate, backup-rescate) feat: ` | Todas las etapas verificadas (`exit 0`) |
| `06-flujo-github-completo` ([guía](../../GIT%20y%20GITHUB/Proyectos/Avanzado/06-flujo-github-completo/documentacion/01-guia-construccion.md)) | `1` / `2` | `0` / `0` | `Initialized empty Git repository in C:/Users/fredy/AppData/Local/Temp/proj06-2b3c6059c8c3417cac0d0da9a021476e/remoto.git/ / Initialized empt` | `create mode 100644 .gitignore / create mode 100644 README.md / create mode 100644 servicio.txt / branch 'main' set up to track 'origin/main'` | Todas las etapas verificadas (`exit 0`) |
| `01-repositorio-personal` ([guía](../../GIT%20y%20GITHUB/Proyectos/Fundamentos/01-repositorio-personal/documentacion/01-guia-construccion.md)) | `2` / `4` | `0` / `0` | `[main (root-commit) d14fe1c] chore: agrega README e ignore de temporales / 2 files changed, 2 insertions(+) / create mode 100644 .gitignore ` | `docs/bio 5e3391c docs: agrega biografía en README / * main     5e3391c [origin/main] docs: agrega biografía en README / 5e3391c docs: agrega` | Todas las etapas verificadas (`exit 0`) |
| `02-inspector-de-gitignore-y-conventional-commits` ([guía](../../GIT%20y%20GITHUB/Proyectos/Intermedio/02-inspector-de-gitignore-y-conventional-commits/documentacion/01-guia-construccion.md)) | `1` / `2` | `0` / `0` | `Initialized empty Git repository in C:/Users/fredy/AppData/Local/Temp/proj02-45594caa89ba4a1e94a1128f875f0f98/.git/` | `create mode 100644 .env.example / create mode 100644 .gitignore / create mode 100644 app.txt / .gitignore:1:.env	.env` | Todas las etapas verificadas (`exit 0`) |
| `03-simulador-de-git-flow` ([guía](../../GIT%20y%20GITHUB/Proyectos/Intermedio/03-simulador-de-git-flow/documentacion/01-guia-construccion.md)) | `1` / `2` | `0` / `0` | `Initialized empty Git repository in C:/Users/fredy/AppData/Local/Temp/proj03-b0c27341f48446ab83f07dfdbba1e63d/.git/` | `[feature/login 2ad42ca] feat: agrega login / Merge made by the 'ort' strategy. / Merge made by the 'ort' strategy. / Already up to date.` | Todas las etapas verificadas (`exit 0`) |
| `04-github-team-collaboration-studio` ([guía](../../GIT%20y%20GITHUB/Proyectos/Intermedio/04-github-team-collaboration-studio/documentacion/01-guia-construccion.md)) | `1` / `2` | `0` / `0` | `Initialized empty Git repository in C:/Users/fredy/AppData/Local/Temp/proj04-c705373ba9e64234808f9767cf84c4a1/remoto.git/` | `Merge made by the 'ort' strategy. / entrega.txt / 1 + / 1 file changed, 1 insertion(+) / create mode 100644 entrega.txt` | Todas las etapas verificadas (`exit 0`) |

## 4. Limitaciones reales registradas
- Los apartados opcionales de **GitHub real en línea** (`REMOTOS Y GITHUB.md` §7B, `PULL REQUESTS.md` §7B, `FLUJOS Y VERSIONADO.md` §7B, `SEGURIDAD Y BUENAS PRACTICAS.md` §6B, `GITHUB ACTIONS Y CI.md` §6B) requieren cuenta y conexión a internet, por lo que no se automatizan dentro de la batería *offline*.
- En entornos Windows sin servidor local HTTP, los laboratorios de terminal son 100% *offline* y autónomos.
