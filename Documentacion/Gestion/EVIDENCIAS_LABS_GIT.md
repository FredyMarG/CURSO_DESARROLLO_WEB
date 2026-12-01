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

En `21b3ddd` seguía pendiente la comprobación semiguiada y autónoma de los proyectos 07 y 08. La sección 7 recoge el resultado posterior. Los resultados 01–06 de las secciones anteriores son históricos.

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

## 7. Escenarios semiguiados y autónomos reproducidos con Git real

La batería `node --test scripts/git-labs.test.cjs` ejecutó 16 escenarios de proyecto distintos. Se pueden repetir solos con `--test-name-pattern variante`. Cada caso prepara sus propias entradas, usa un entorno temporal y verifica su modalidad mediante comandos de Git y comprobaciones de archivos. Las etapas guiadas y las prácticas en GitHub alojado conservan evidencias propias.

| Proyecto | Variante semiguiada | Variante autónoma |
| --- | --- | --- |
| 01 · Repositorio personal | `docs/bienvenida` se integró por avance rápido. El clon verificó dos commits y ausencia de `borrador.tmp`. | Se agregaron bienvenida y contactos en commits separados. El clon verificó tres commits, README actualizado y que el borrador permaneció solo en la copia inicial. |
| 02 · Inspector | Una regla de `logs/*.log` excluyó el ruido y su excepción conservó `conservar.log`. El archivo rastreado retirado siguió en disco. | Primero se comprobó que `logs/` impedía la excepción. Se corrigió a `logs/*`, se verificó el índice y se contrastaron los tres incrementos de SemVer de forma independiente. |
| 03 · Flujos | `feature/manual` → `develop` → `release/1.1.0`. El hotfix llegó al historial de `develop` y a `v1.1.1`. | Se publicó `v1.0.1` en un remoto local. La etiqueta contenía el parche urgente y excluía `ejemplos.txt`. La mejora siguió en `develop`. |
| 04 · Colaboración | La comparación inicial mostró la eliminación de Seguridad. El autor publicó otro SHA y el merge tuvo ese SHA como segundo padre. | Una contribución adicional causó conflicto. Se comprobaron etapas, se conservaron las dos instrucciones y se publicó un merge con la revisión verificada. |
| 05 · Recuperación | `HEAD@{1}` identificó B. Bisect encontró el tercer commit como primer fallo. `stash apply` recuperó el borrador y mantuvo su entrada. | La rama `hotfix` se mantuvo separada hasta después del diagnóstico. `cherry-pick` trasladó `correccion.txt` y la referencia `respaldo` mantuvo su SHA. |
| 06 · Entrega | El validador pasó de `1` a `0`. Se publicó `v1.1.0` hacia el remoto local y la etiqueta apuntó al SHA integrado. | Se integraron el manual y una aportación divergente, se excluyó `.env.ficticio` y una corrección posterior produjo `v1.1.1` conservando el SHA de `v1.1.0`. |
| 07 · CI | El enlace inválido devolvió `1` y su ruta. Se distinguieron directorio inexistente y herramienta ausente. El destino restaurado devolvió `0`. | El recurso faltante se añadió en otro commit. Se verificaron tres SHA distintos, diagnóstico sobre la revisión defectuosa y `0` en la reparada. |
| 08 · Mantenimiento | Un manual con errata se corrigió en dos ramas mediante cherry-pick. La segunda copia verificó las cuatro etiquetas y la mejora exclusiva de 2.x. | El paso faltante del instalador quedó documentado en ambos árboles. El clon verificó ausencia del instalador nuevo en `v1.0.1` y presencia en `v2.0.1`. |

Los escenarios verifican el comportamiento y las evidencias de estado. La explicación escrita, las justificaciones y el dominio individual son criterios para evaluar una entrega real del estudiante.

## 8. Retos adicionales del centro y contrastes de ejercicios

| Laboratorio | Comprobación ejecutada |
| --- | --- |
| Fundamentos | `MM README.md` antes del commit; `HEAD` contenía la edición preparada y el diff conservaba la edición pendiente. |
| Configuración | La invocación `-c` devolvió Temporal, el valor local persistió y una clave inexistente devolvió `1`. |
| Historial | `HEAD~2` falló en dos commits y `HEAD~1` identificó el primero. La punta se mantuvo. |
| Remotos | Publicar sin `-u` y con `push.autoSetupRemote=false` dejó el seguimiento vacío. Se estableció `origin/main` y se verificó el SHA. |
| Ramas | `--ff-only` rechazó dos puntas divergentes sin mover `HEAD`. La fusión posterior conservó ambos padres y los tres archivos. |
| Conflictos | Add/add produjo etapas `2` y `3`. `--abort` repuso el árbol limpio. La repetición terminó con ambas aportaciones y sin entradas sin fusionar. |
| Recuperación | Reset soft trasladó `HEAD` a A y conservó el contenido B en disco e índice. Reflog y rama respaldo permitieron recuperar B. |
| Colaboración | Con base común, dos clones divergentes produjeron rechazo de publicación y `1/1` en la comparación. La fusión y publicación posteriores conservaron ambos archivos. |
| Seguridad | Una ruta ya rastreada permaneció en el índice tras añadir la regla. Tras retirarla quedó en disco e ignorada y su commit previo seguía siendo verificable con material ficticio. |
| Automatización | El enlace roto devolvió `1` y nombró el destino. Crear el recurso o corregir la referencia devolvió `0`. |
| Internos | Un identificador inválido falló. El identificador obtenido de `HEAD:manual.txt` devolvió `blob` y el contenido esperado. |
| Entrega | La etiqueta anotada se verificó primero sobre A y luego sobre B tras recrearla en el repositorio temporal que nunca la había publicado. |

En E13 se automatizó la selección en el editor de secuencia para ejecutar `rebase -i` real. Quedaron dos commits desde la base y `git diff respaldo HEAD` quedó vacío. El ensayo de conflicto verificó que `--abort` restaura la punta. E16 contrastó `git grep -n` y `git blame -L` con los separadores admitidos. E20 comprobó los tres identificadores de una ruta modificada en Git real.
### Validación local del bloque de evaluaciones — 2026-11-30

`node --test scripts/git-labs.test.cjs` ejecutó 42 pruebas en Windows con Git 2.52.0.windows.1 y repositorios desechables. Pasaron las 42 sin omisiones. Para los cambios de contenido, el control de índice e ignore confirma las observaciones del módulo 02 y el caso `bisect skip conserva la incertidumbre entre candidatos` confirma la omisión de una revisión del módulo 10. Esta ejecución acredita los casos automatizados de Git local. H-082 sigue pendiente para las prácticas de GitHub alojado y la reproducción manual literal de cada guía por consola se registra por separado.

### Clasificación y fallo de bisect en Git real — 2026-11-30

La suite pasó 43 pruebas. En el caso nuevo, con tres commits y límites bueno y malo ya registrados, la revisión intermedia era `HEAD`. El programa de prueba devolvió `128`; Git lo informó, conservó esa revisión y dejó `git bisect log` igual. `git bisect reset` restauró `main` y el SHA que tenía antes de empezar.

También se ejecutaron literalmente los cuerpos de los clasificadores del apunte `GIT AVANZADO.md` en Windows PowerShell y Git Bash. Con `sistema.txt` ausente, bien formado con `estado=OK` y bien formado con `estado=ERROR`, ambas consolas devolvieron respectivamente `125`, `0` y `1`. Bash mostró el diagnóstico de archivo ausente. El ensayo se realizó en un directorio temporal y los programas solo leyeron datos de ejemplo.

### H-082 — secuencia de comprobación alojada pendiente de autorización

La cuenta y el repositorio de práctica deben estar autorizados antes de iniciar. Usar un repositorio aislado, datos ficticios, una rama de trabajo y los roles de autor, revisor y administrador que autorice el propietario. El estado actual de todas las filas es **pendiente**.

| Paso | Acción en el entorno autorizado | Resultado y evidencia que registrar |
|---|---|---|
| 1. Autenticación | Clonar el repositorio aislado con la URL autorizada. Consultar `git remote -v` para confirmar destino. Crear una rama de práctica y publicar su primer commit. | Protocolo utilizado, alias del remoto, rama publicada y SHA. Omitir URL privada, claves y datos de cuenta del registro público. |
| 2. PR y revisión | Abrir un pull request de la rama de práctica hacia la rama base autorizada. Hacer que el revisor autorizado deje una observación. Corregirla y publicar de nuevo en la misma rama. | Número o referencia saneada de PR, SHA revisado, SHA corregido y resumen del cambio. Comprobar que el PR sigue la rama publicada. |
| 3. Acciones | Activar y ejecutar únicamente el flujo autorizado del repositorio aislado. Usar un cambio de ejemplo que haga fallar la comprobación y una corrección posterior que la haga pasar. | SHA de cada ejecución, nombre del trabajo, primer paso fallido y resultado de la corrección. |
| 4. Regla y merge | Si el alcance lo permite, aplicar en la rama de práctica la regla de revisión y comprobaciones acordada. Intentar la integración con un requisito pendiente y repetir tras completarlo. | Requisito que bloqueó la integración, revisión y comprobación del mismo cambio, estrategia e identificador de merge si se autorizó. |
| 5. Entrega | Si el alcance lo permite, preparar un borrador de release del repositorio aislado sobre una etiqueta de práctica y comprobar el SHA de destino. La publicación requiere autorización expresa. | Identificador de borrador, etiqueta y commit de destino. Registrar el estado que se observó. |

[Revisiones y reglas de PR](https://docs.github.com/en/pull-requests/reference/managing-and-standardizing-pull-requests) · [Configuración de GitHub Actions](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/managing-github-actions-settings-for-a-repository)

#### Verificación local de H-082 — 2026-12-01

El propietario indicó trabajar en el proyecto local. La suite `node --test scripts/git-labs.test.cjs` pasó 43 casos con repositorios desechables. La evidencia se limita a Git local y a la lógica comprobada de los validadores.

| Competencia | Escenario local y evidencia |
| --- | --- |
| Publicación y seguimiento | Dos clones divergieron. El remoto local rechazó el avance que habría omitido cambios y aceptó la integración que preservó ambos aportes. |
| Revisión de contribuciones | P04 comparó el SHA publicado antes y después de corregir la observación. La integración incluyó el SHA revisado. |
| Comprobación de la revisión | P07 asoció el fallo y la reparación a SHA distintos y comprobó el código de salida de cada estado. |
| Etiquetado de la entrega | P06 publicó en el remoto local una etiqueta que apunta al SHA validado. La variante autónoma añadió una entrega correctiva y conservó la referencia anterior. |

[Casos ejecutables](../../scripts/git-labs.test.cjs) · [Auditoría](AUDITORIAS.md)

La validación posterior al merge `9da474f` volvió a ejecutar los 43 casos de Git real. La reconciliación de la cuadrícula y las pruebas de navegador quedó registrada en `13a5205`. Los procedimientos y resultados de consola se conservan arriba. Las operaciones alojadas permanecen fuera del alcance autorizado.

### M06 — reversión en rama de rescate

| Consola | Base en `main` | Commit rescatado | Reversión |
|---|---|---|---|
| Windows PowerShell | `abedc3c` | `6f60c36` | `e8bfcb4` |
| Git Bash | `bc2f068` | `d6c858f` | `a025bf6` |

Ambos laboratorios se reprodujeron en repositorios temporales. Antes del reto, `git status --short --branch` indicó `main` sin cambios. Después indicó `rescate` sin cambios. `git ls-tree --name-only HEAD` devolvió solo `app.txt`, con contenido `v1`, y el historial conservó el commit rescatado. `git diff --exit-code main HEAD` devolvió 0.

### Alcance de los ejemplos corregidos en M05, M07 y M12

Pasaron los 43 escenarios de la suite local. En PowerShell y Git Bash se reprodujo además el ejemplo de renombrado en repositorios desechables. Un mismo archivo se movió a destinos distintos en cada rama. `git merge` informó `rename/rename`, `git status --short` mostró `UA derecha.txt`, `AU izquierda.txt` y `DD original.txt`, y `git ls-files -u` devolvió tres entradas. La cancelación dejó el árbol limpio en ambas consolas. La expectativa de publicación de M07 y la comparación de tipos de runner se contrastaron con las guías oficiales. Su ejecución alojada queda pendiente. [Auditoría](AUDITORIAS.md#h-110-h-111-y-h-112--perfeccionamiento-focal-de-teoría)

### Sesión B · finales de línea y revisión fuente del índice

- **M01.** En PowerShell y un repositorio temporal, después de preparar un archivo CRLF con `core.autocrlf=true`, `git ls-files --eol` mostró `i/lf w/crlf`. Una vez declarada la regla `*.txt text eol=lf`, al extraer de nuevo el archivo ausente mostró `i/lf w/lf attr/text eol=lf`. El contraste comprueba la nueva extracción. Cambiar atributos no implica reescribir en el acto un archivo presente.
- **M06.** La prueba nueva confirma `padre` y `actual`, prepara `borrador` y compara las fuentes. `reset HEAD~1 -- texto.txt` deja `padre` preparado. Tanto `restore --staged -- texto.txt` como `reset HEAD -- texto.txt` restauran `actual` al índice. La punta sigue en el segundo commit y el disco conserva `borrador`. [Prueba automatizada](../../scripts/git-labs.test.cjs)

### Etapa 00 · diagnóstico de parches y raíces de alcanzabilidad

- **M10 · Git local.** El cherry-pick independiente incorporó solo `arreglo.txt`. El parche dependiente terminó con salida 1 y el estado `DU dependencia.txt`. Al cancelar, la punta y el árbol limpio coincidieron con el estado de partida.
- **M13 · Git local.** `fsck --unreachable` listó un blob escrito sin referencia. Tras añadirlo al índice, el ID permaneció igual y dejó de aparecer con y sin reflogs. HEAD conservó el mismo commit.

[Pruebas ejecutables](../../scripts/git-labs.test.cjs)
