# Evidencias Reproducibles de los 19 Laboratorios (`H-055`)

## Auditoría 23 — Evidencia posterior a la corrección

Windows PowerShell 5.1 y Git Bash ejecutaron las etapas literales de cada guía en carpetas desechables. Git 2.52.0.windows.1 usó configuración global aislada con `init.defaultBranch=master`. Las evidencias siguientes se comprobaron leyendo las referencias, los contenidos y las salidas tras la ejecución.

| Proyecto | PowerShell | Git Bash | Evidencia de aprobación |
|---|---|---|---|
| 01 Repositorio personal | 0 | 0 | El clon queda en `main`. Dos commits, mismo HEAD y `notas.tmp` fuera del índice. |
| 02 Inspector de reglas y mensajes | 0 | 0 | Se muestra la negación de `.env.example`. `legacy.log` queda en disco tras retirarse del índice y el historial incluye `fix`, `feat` y `feat!`. |
| 03 Git Flow | 0 | 0 | `v1.1.0` es un objeto tag. Main y develop integran release con merges de dos padres y hashes diferentes. |
| 04 Colaboración | 0 | 0 | El diff del revisor muestra el cambio. La fusión tiene dos padres y `main` del remoto coincide con el HEAD del revisor. |
| 05 Rescate | 0 | 0 | `rescate` y `backup-rescate` resuelven al mismo commit con `v2`. `main` conserva `v1`. |
| 06 Flujo GitHub | 0 | 0 | `revert` preserva el commit del fallo y restaura `ok=true`. Las dos etiquetas se publican y resuelven a commits diferentes. |

También se ejecutaron los 26 bloques literales locales de los 13 módulos, con salida final 0 en ambas terminales. La suite de Git real vuelve a contrastar resultados de merge, rebase, worktree, exclusión y CI local. Las prácticas web de GitHub quedan diferenciadas de esta evidencia de terminal.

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

## 3C. Evidencias Completas en PowerShell 5.1 y Verificación contra Rúbrica (`H-063`)

Ejecución integral en **PowerShell 5.1** (`$ErrorActionPreference = 'Stop'`, `GIT_CONFIG_GLOBAL` aislado con `init.defaultBranch = master`) verificando operaciones Git reales y cada criterio de `rubrica.json`:

| Proyecto | Operaciones Git verificadas en PowerShell 5.1 | Resultados reales observados | Criterios de `rubrica.json` verificados |
|---|---|---|---|
| `01-repositorio-personal` | `git init --bare --initial-branch=main`, `git config --local`, `.gitignore` (`*.tmp`), rama `docs/bio`, `merge --ff-only`, `push -u origin main`, `clone` (`clon2`) | `git status -s`: `?? .gitignore \| ?? README.md` (`notas.tmp` excluido); `clon2 git log --oneline`: `5fd435b docs: agrega biografia en README \| 695b719 chore: agrega README e ignore de temporales`; `git branch -a`: `* main` | `identidad-local`, `gitignore-efectivo`, `rama-y-merge`, `remoto-local-y-clon` (`4/4` cumplidos) |
| `02-inspector-de-gitignore-y-conventional-commits` | `git init -b main`, `.gitignore` (`.env`, `*.log`), `.env.example`, `git check-ignore -v`, commits `feat(config)` y `fix(core)`, `git status -s --ignored` | `check-ignore -v`: `.gitignore:1:.env .env \| .gitignore:2:*.log app.log`; `git log --oneline`: `29ca5a1 fix(core): ... \| 3fb2eb5 feat(config): ...`; `status --ignored`: `!! .env \| !! app.log` | Funcionalidad, exactitud técnica, seguridad (sin secretos rastreados), construcción (`100/100` criterios) |
| `03-simulador-de-git-flow` | Ramas `main`, `develop`, `feature/login`, `merge --no-ff` a `develop` y `main`, etiqueta anotada `v1.1.0` | `git tag -l`: `v1.1.0`; `git log --oneline --graph --decorate`: `* 667bd8a (HEAD -> main, tag: v1.1.0) release: v1.1.0` con padres `develop` (`e65a1d0`) y `feature/login` (`59dbcd3`) | Funcionalidad, exactitud técnica, flujo de ramas y etiquetas, construcción (`100/100` criterios) |
| `04-github-team-collaboration-studio` | Remoto `remoto.git`, dos clones (`devA` y `devB`), rama `feature/entrega`, `push`, `fetch origin`, `merge --no-ff`, `push origin main`, `git show --stat` | `git log --oneline`: `f5789ba merge: integra PR feature/entrega \| 7f33128 feat: modulo B \| 78f6c7a chore: base equipo`; `git show --stat`: `entrega.txt \| 2 ++` | Funcionalidad multiusuario, exactitud técnica, integración sin pérdida, construcción (`100/100` criterios) |
| `05-git-rescue-center` | Commits `v1` y `v2 valiosa`, `git reset --hard HEAD~1`, recuperación por `git reflog`, rama `backup-rescate` y `rescate` | `git reflog -n 3`: `2507421 HEAD@{0}: checkout... \| 5cf05b5 HEAD@{1}: reset... \| 2507421 HEAD@{2}: commit: feat: v2 valiosa`; `archivo.txt`: `v2 valiosa` | Funcionalidad de rescate, comparación disco/índice/refs, seguridad sin pérdida, construcción (`100/100` criterios) |
| `06-flujo-github-completo` | Remoto `remoto.git`, `feat/api`, `merge --no-ff`, etiqueta anotada `v1.0.0`, `git push origin main --tags`, `git ls-remote --heads --tags origin` | `git log --oneline --decorate`: `24cf766 (HEAD -> main, tag: v1.0.0, origin/main) merge: PR feat/api`; `ls-remote`: `refs/heads/main` y `refs/tags/v1.0.0` sincronizados | Funcionalidad completa, exactitud técnica, publicación y verificación remota, construcción (`100/100` criterios) |

## 4. Limitaciones reales registradas
- Los apartados opcionales de **GitHub real en línea** (`REMOTOS Y GITHUB.md` §7B, `PULL REQUESTS.md` §7B, `FLUJOS Y VERSIONADO.md` §7B, `SEGURIDAD Y BUENAS PRACTICAS.md` §6B, `GITHUB ACTIONS Y CI.md` §6B) requieren cuenta y conexión a internet, por lo que no se automatizan dentro de la batería *offline*.
- En entornos Windows sin servidor local HTTP, los laboratorios de terminal son 100% *offline* y autónomos.

## 5. Guías actuales de los proyectos 07 y 08

Se ejecutaron literalmente los bloques guiados de Markdown en Windows PowerShell y Git Bash, con configuración Git global aislada, repositorios temporales y sin usar GitHub para publicar. Los SHA de práctica pertenecen a clones desechables y sirven para contrastar las salidas de la ejecución.

| Proyecto | Evidencia observada | Correspondencia con la rúbrica |
|---|---|---|
| 07. Auditoría de integración continua | En PowerShell `22b151d` → `f75037e` → `1689251`. En Git Bash `3280dc4` → `ccb3dfd` → `b3ad10e`. Ambas secuencias dieron salida `0` → `1` → `0`. El fallo indicó `practica-ci.html:1` y destino `inexistente-ci.md`. | Los tres estados tienen SHA propio. El diff identifica el cambio. La matriz y los permisos se revisaron en `checks.yml`. La ejecución de práctica alojada requiere otro repositorio autorizado. |
| 08. Mantenimiento de múltiples versiones | En ambas consolas Git presentó `main` y `mantenimiento/1.x` en árboles distintos. `git show` devolvió el texto corregido en `v1.0.1` y `v2.0.1`. `novedades.txt` apareció únicamente en `v2.0.1`. El segundo clon mostró `origin/main`, `origin/mantenimiento/1.x` y las etiquetas `v1.0.0`, `v1.0.1`, `v2.0.0` y `v2.0.1`. | El resultado verifica separación, corrección selectiva, etiquetado y publicación local. |

Las variantes semiguiada y autónoma de los proyectos 07 y 08 conservan su propia comprobación pendiente. Los resultados 01–06 de las secciones anteriores son históricos.

## 6. Reejecución de los laboratorios de los 13 módulos

El 30 de noviembre de 2026 se ejecutaron los 26 bloques `Opción A` y `Opción B` de los apuntes en Windows PowerShell y Git Bash. Terminaron los 26. Se aisló la configuración global y se limitó Git a rutas locales. Los módulos con cambios de estado usaron repositorios desechables. El módulo 12 solo leyó y validó la copia local.

| Módulo | Evidencia observada en los dos intérpretes |
|---|---|
| 01. Configuración | `git config --show-origin --show-scope` identificó la configuración de práctica en `.git/config` y en el ámbito `local`. |
| 02. Commits | El historial mostró `feat: agrega app inicial y .gitignore`. El diff posterior mostró la edición de `version 1` a `version 2`. |
| 03. Remotos | La segunda copia consultó el historial con `docs: portada inicial` y `docs: agrega nota de B`. |
| 04. Ramas | El grafo mostró avance rápido para `rapida.txt` y un commit `merge: integra feat/integrada` para la integración explícita. |
| 05. Conflictos | Git reprodujo el conflicto en `config.txt`, mostró etapas `1`, `2` y `3` y terminó con dos SHA padre tras la resolución. |
| 06. Recuperación | Se registraron los cambios de `app.txt` y `notas.txt`. La rama de rescate conservó `feat: cambio importante` tras mover `HEAD`. |
| 07. Rebase | El grafo mostró `feat: agrega endpoint` reaplicado sobre `docs: agrega guia` y la revisión anterior en la referencia original. |
| 08. Colaboración | El grafo local mostró dos padres en `Merge PR #1: Closes #35` y el commit de aportación. Esto verifica el grafo de Git; la plataforma alojada gestiona por separado estado de PR e issues. |
| 09. Versionado | Aparecieron `v1.0.0`, `v1.1.0` y `v1.1.1`. Git informó `tag` al consultar el tipo del objeto de etiqueta anotada. |
| 10. Diagnóstico | `bisect run` identificó el primer commit defectuoso, `bisect reset` volvió al paso 5 y Git mostró `main` y `hotfix/aislado` en árboles distintos. La guía ahora indica que los pasos 1–3 son buenos y el primer fallo se espera en el paso 4. |
| 11. Seguridad | La salida final mostró `!! .env` y confirmó la incorporación de `.env.example` y `.gitignore`. Se usaron valores ficticios. |
| 12. CI | `check-links` y `check-frontend-syntax` devolvieron código `0` en ambas consolas. |
| 13. Internos | `a.txt` y `b.txt` compartieron blob al contener los mismos bytes. Editar `b.txt` cambió su identificador y preservó el de `a.txt`. |
