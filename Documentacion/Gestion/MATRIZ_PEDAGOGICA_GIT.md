# MATRIZ PEDAGÓGICA OFICIAL — GIT Y GITHUB (13 MÓDULOS)

> **Propósito (`H-043`):** Fuente única de coherencia pedagógica entre módulos, guías `.md`, presentaciones HTML, ejercicios, laboratorios, proyectos y evaluaciones. Evita que cualquier actividad exija conceptos no enseñados previamente y mantiene alineada la matriz visual de [GIT y GITHUB/index.html](../../GIT%20y%20GITHUB/index.html).

| ID | Módulo | Nivel | Objetivos | Prerrequisitos | Conceptos enseñados | Comandos enseñados | Guía oficial (`.md`) | Presentación | Ejercicios asociados | Laboratorios | Proyectos asociados | Evaluación | Resultado esperado |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `01` | Introducción y configuración | Fundamentos | Distinguir Git de GitHub, verificar instalación y auditar ámbitos de configuración | Terminal básica (`pwd`/`Get-Location`, `cd`/`Set-Location`) | Control de versiones distribuido, Git vs GitHub, niveles `--system`/`--global`/`--local`/`-c`, autoría vs firma, HTTPS (GCM/PAT) vs SSH, CRLF/LF | `git --version`, `git config --global/--local`, `git config --show-scope --show-origin --list` | `INTRODUCCION Y CONFIGURACION.md` | `Fundamentos/01-introduccion-y-configuracion/` | `01-configuracion-de-git` | `Laboratorios/` (config local en carpeta temporal) | Prepara base de `01-repositorio-personal` | `Evaluaciones/fundamentos.html` | Configura identidad local/global y diagnostica de qué archivo lee Git cada ajuste |
| `02` | Primer repositorio y commits | Fundamentos | Inicializar repos, separar Working Directory, Staging y `.git`, e ignorar rutas | Módulo `01` | Repositorio y `.git`, archivos rastreados vs no rastreados, estados (`??`, `A`, `M`, `MM`), mensajes atómicos, `.gitignore` | `git init -b main`, `git status -s`, `git add`, `git diff`, `git diff --staged`, `git commit -m`, `git log --oneline`, `git rm --cached` | `PRIMER REPOSITORIO.md` | `Fundamentos/02-primer-repositorio-y-commits/` | `02-dominio-del-staging-area`, `04-archivos-ignorados-y-rastreados` | `Laboratorios/` (staging e ignore) | Base de `01-repositorio-personal` | `Evaluaciones/fundamentos.html` | Prepara cambios selectivamente, inspecciona con `diff --staged` y excluye archivos con `.gitignore` |
| `03` | Repositorios remotos y GitHub | Fundamentos | Conectar un repo local con remotos locales (`--bare`) o GitHub y sincronizar historial | Módulos `01`–`02` | Remoto `origin`, URLs HTTPS/SSH, ramas de seguimiento remoto (`origin/main`), diferencia entre `fetch`, `pull` y `push` | `git remote -v`, `git remote add`, `git clone`, `git fetch`, `git pull`, `git push -u` | `REMOTOS Y GITHUB.md` | `Fundamentos/03-repositorios-remotos-y-github/` | `05-fetch-pull-y-push` | `Laboratorios/` (clones y remoto `--bare`) | `01-repositorio-personal` (remoto local) | `Evaluaciones/fundamentos.html` | Descarga referencias con `fetch` antes de integrar y publica una rama local |
| `04` | Ramas y merge | Fundamentos | Trabajar en ramas aisladas e integrarlas con `merge` | Módulos `01`–`03` | Punteros de rama, `HEAD`, creación y cambio de rama, *fast-forward* vs *merge commit*, comparación entre referencias | `git branch`, `git switch`, `git switch -c`, `git merge`, `git merge --ff-only`, `git diff A..B` | `RAMAS Y MERGE.md` | `Fundamentos/04-ramas-y-merge/` | `06-comparacion-de-versiones`, `03-simulador-terminal-git` | `Laboratorios/` (`no-ff` vs `squash`) | Cierre de `01-repositorio-personal` | `Evaluaciones/fundamentos.html` | Crea ramas de trabajo, compara revisiones e integra sin perder historial |
| `05` | Resolución de conflictos | Intermedio | Diagnosticar y resolver conflictos de contenido, `add/add` y `modify/delete` | Fundamentos `01`–`04` | Causa de conflictos, marcadores `<<<<<<<` / `=======` / `>>>>>>>`, etapas del índice (`base`, `ours`, `theirs`) | `git merge`, `git status`, `git diff`, `git add`, `git merge --abort` | `RESOLUCION DE CONFLICTOS.md` | `Intermedio/05-resolucion-de-conflictos/` | `07-estrategias-de-merge`, `08-ramas-divergentes`, `09-resolucion-de-conflictos`, `10-rechazo-de-push` | `Laboratorios/` (conflictos reales) | Base para `03-simulador-de-git-flow` | `Evaluaciones/intermedio.html` | Resuelve conflictos preservando intención funcional de ambos lados |
| `06` | Deshacer cambios y stash | Intermedio | Recuperar archivos, deshacer commits seguros y respaldar trabajo temporal | Módulos `01`–`05` | `Working Tree` vs `Staging` vs `HEAD`, `reset` (`soft`, `mixed`, `hard`), `revert`, `stash`, `reflog` | `git restore`, `git restore --staged`, `git reset`, `git revert`, `git stash -u`, `git stash apply`, `git reflog` | `DESHACER Y STASH.md` | `Intermedio/06-deshacer-cambios-y-stash/` | `11-recuperacion-con-stash-reset-y-reflog` | `Laboratorios/` (`stash` + `reflog`) | Base para `05-git-rescue-center` | `Evaluaciones/intermedio.html` | Elige `restore`, `revert`, `reset` o `stash` sin destruir trabajo necesario |
| `07` | Rebase e historial limpio | Intermedio | Reorganizar commits privados en ramas locales antes de compartirlos | Módulos `01`–`06` | Reaplicación de commits, nuevos hashes, regla de oro (no rebasar historial público), *squash* / *fixup* | `git rebase`, `git rebase -i`, `git rebase --continue`, `git rebase --abort` | `REBASE E HISTORIAL.md` | `Intermedio/07-rebase-e-historial-limpio/` | `12-rebase-y-preparacion-de-pull-requests` (tras M08) | `Laboratorios/` (rebase limpio) | Prepara PRs en `04-github-team-collaboration-studio` | `Evaluaciones/intermedio.html` | Limpia commits locales sobre base actualizada antes de abrir un PR |
| `08` | Pull requests y colaboración | Intermedio | Coordinar revisiones de código, reglas de rama protegida e integración en equipo | Módulos `01`–`07` | *Fork* vs rama en repo compartido, Pull Request, revisión por pares, checks de CI, *squash/merge* | Flujo `fetch` + `switch` + `push` + ciclo PR | `PULL REQUESTS.md` | `Intermedio/08-pull-requests-y-colaboracion/` | `12-rebase-y-preparacion-de-pull-requests` | `Laboratorios/` (dos clones divergentes) | `04-github-team-collaboration-studio` | `Evaluaciones/intermedio.html` | Gestiona revisiones, bloqueos y aprobación de PRs antes de integrar en `main` |
| `09` | Flujos de trabajo y versionado | Intermedio | Seleccionar flujo de ramas y versionar entregas con *Conventional Commits* y *SemVer* | Módulos `01`–`08` | *GitHub Flow*, *Git Flow*, *Trunk-Based*, *SemVer* (`MAJOR.MINOR.PATCH`), *tags* anotados | `git tag -a vX.Y.Z -m "..."`, `git push origin vX.Y.Z` | `FLUJOS Y VERSIONADO.md` | `Intermedio/09-flujos-de-trabajo-y-versionado/` | `13-conventional-commits-y-semver` | `Laboratorios/` (flujo de entrega) | `02-inspector-de-gitignore-y-conventional-commits`, `03-simulador-de-git-flow` | `Evaluaciones/intermedio.html` | Aplica estrategias de ramas y calcula versiones SemVer desde el historial |
| `10` | Git avanzado (Bisect, Worktree, Blame) | Avanzado | Aislar regresiones, rescatar commits puntuales y mantener múltiples árboles de trabajo | Fundamentos + Intermedio (`01`–`09`) | Búsqueda binaria de bugs, `cherry-pick`, autoría por línea (`blame`), búsqueda (`git grep`), `worktree` | `git bisect start/good/bad/reset`, `git cherry-pick`, `git blame`, `git grep`, `git worktree` | `GIT AVANZADO.md` | `Avanzado/10-git-avanzado/` | `14-investigacion-con-blame-y-grep`, `15-cherry-pick-y-git-bisect`, `19-diagnostico-de-staging-remoto-y-worktree` | `Laboratorios/` (`bisect`, `worktree`, `cherry-pick`) | `05-git-rescue-center` | `Evaluaciones/avanzado.html` | Localiza el commit que introdujo un fallo y aplica correcciones selectivas |
| `11` | Seguridad, `.gitignore` y secretos | Avanzado | Prevenir fugas de credenciales, auditar historial y firmar commits | Módulos `01`–`10` | Exposición de `.env`/tokens, rotación de secretos, hooks locales, firma de commits | `git rm --cached`, `git check-ignore -v`, hooks `.git/hooks/`, firma SSH/GPG | `SEGURIDAD Y BUENAS PRACTICAS.md` | `Avanzado/11-seguridad-y-buenas-practicas/` | `16-proteccion-de-secretos` | `Laboratorios/` (hook local + ignore) | `06-flujo-github-completo` | `Evaluaciones/avanzado.html` | Detecta secretos, bloquea commits riesgosos y responde ante una exposición |
| `12` | GitHub Actions y CI/CD | Avanzado | Interpretar *workflows* YAML de CI, diagnosticar pasos fallidos y reproducirlos localmente | Módulos `01`–`11` | *Triggers* (`push`, `pull_request`), *jobs*, *steps*, lectura de logs de CI, validación previa local | Flujos `.github/workflows/*.yml`, comprobación local previa al `push` | `GITHUB ACTIONS Y CI.md` | `Avanzado/12-github-actions-y-ci/` | `17-diagnostico-de-github-actions` | `Laboratorios/` (pipeline local) | `06-flujo-github-completo` | `Evaluaciones/avanzado.html` | Identifica el primer paso fallido de un pipeline y lo reproduce antes de publicar |
| `13` | Funcionamiento interno de Git | Avanzado | Comprender cómo Git almacena datos en `.git/objects` y mueve referencias | Módulos `01`–`12` | Objetos `blob`, `tree`, `commit`, `tag`, hashes SHA-1/SHA-256, `HEAD` y `refs/` | `git cat-file -t/-p`, `git rev-parse`, `git ls-files --stage` | `FUNCIONAMIENTO INTERNO.md` | `Avanzado/13-funcionamiento-interno/` | `18-objetos-internos-de-git` | `Laboratorios/` (blobs compartidos) | Integración en `Evaluaciones/avanzado.html` | `Evaluaciones/avanzado.html` | Relaciona rutas, árboles, blobs y padres dentro de `.git` |

---

## Solucionarios, criterios de aprobación y prerrequisitos técnicos (`H-036`, `H-040`)

### 1. Solucionarios y criterios de aprobación por nivel

| Nivel | Evaluación oficial | Solucionario separado | Criterio objetivo de aprobación |
|---|---|---|---|
| **Fundamentos (`01`–`04`)** | `Evaluaciones/fundamentos.html` + `Ejercicios/Fundamentos/01`–`06` | Plegado en `<details>` de `Evaluaciones/fundamentos.html` + Sección `Solucionario separado` de las guías `.md` | Superar decisiones de configuración, staging, remotos y merge + completar `Proyecto 01 · Repositorio personal` (`rubrica.json`) |
| **Intermedio (`05`–`09`)** | `Evaluaciones/intermedio.html` + `Ejercicios/Intermedio/07`–`13` | Plegado en `<details>` de `Evaluaciones/intermedio.html` + solucionarios en guías `.md` | Resolver conflictos, recuperación `stash`/`reset`/`reflog`, rebase privado, PRs y SemVer + `Proyectos 02`–`04` |
| **Avanzado (`10`–`13`)** | `Evaluaciones/avanzado.html` + `Ejercicios/Avanzado/14`–`19` | Plegado en `<details>` de `Evaluaciones/avanzado.html` + solucionarios en guías `.md` | Diagnosticar regresiones (`bisect`/`blame`), secretos, CI e internos + `Proyectos 05`–`06` |

### 2. Verificación de versiones mínimas de Git y comandos contrastados (`H-040`)

| Comando / Opción | Módulo que lo introduce | Versión mínima de Git / Nota técnica |
|---|---|---|
| `git init -b <rama>` | Módulo `01` / `02` | Requiere **Git >= `2.28`** (alternativa en versiones anteriores: `git init` seguido de `git symbolic-ref HEAD refs/heads/main`) |
| `git switch` / `git restore` | Módulo `04` / `06` | Introducidos en **Git `2.23`** como sustitutos claros de `git checkout` para ramas y archivos |
| `git init --bare` | Módulo `03` (y `Laboratorios/`) | Disponible en todas las versiones modernas; crea un repositorio remoto sin directorio de trabajo para prácticas offline |
| `git branch -vv` | Módulo `03` / `04` | Muestra ramas locales, hash de punta, rama remota de seguimiento (*upstream*) y estado adelantado/atrasado |
| `git check-ignore -v <ruta>` | Módulo `02` / `11` | Comprueba qué archivo `.gitignore` y número de línea está excluyendo una ruta antes de usar `git add` |
| `git -C <ruta> <subcomando>` | `Laboratorios/` y pruebas (`git-labs.test.cjs`) | Ejecuta Git como si el directorio de trabajo fuera `<ruta>` sin necesitar `cd` / `Set-Location` |

### 3. Diferencias clave entre PowerShell 5.1 y Git Bash (`H-048`)

- **Variables y rutas temporales:** PowerShell usa `$env:TEMP` y `[guid]::NewGuid().ToString("N")`; Git Bash usa `/tmp` y `mktemp -d`.
- **Comillas literales:** en ambos, las comillas simples `'...'` evitan expansión de variables; para incluir una comilla simple literal dentro, PowerShell duplica `''` y Bash usa `'\''`.
- **Ejecución condicional vs `;`:** en PowerShell `5.1`, el punto y coma `;` **NO equivale a `&&` de Bash**; simplemente separa instrucciones ejecutando siempre la siguiente aunque la anterior falle. Para detener una práctica cuando falla un comando nativo como `git` en PowerShell 5.1, comprueba **`$LASTEXITCODE -ne 0`** (y usa `$ErrorActionPreference = 'Stop'` o `-ErrorAction Stop` para cmdlets de PowerShell):
  ```powershell
  git init -b main
  if ($LASTEXITCODE -ne 0) { throw "Error al inicializar el repositorio" }
  ```
  En Git Bash (o PowerShell 7+), `&&` sí ejecuta el segundo comando únicamente si el primero terminó con código `0`.

---

## 4. Auditoría de Cobertura de los 13 Módulos (`D-018`)

Inspección real sobre el estado actual de los `13` módulos (`GIT y GITHUB/Fundamentos/`, `Intermedio/`, `Avanzado/`) contrastando la profundidad de sus presentaciones (`<section class="slide">`), cuestionarios, bloques de diagnóstico (`<details>`), guías `.md` y ejercicios asociados frente al **Estándar Permanente de Aprendizaje Integral y Dominio Profesional (`D-018`)**:

| ID | Módulo | Láminas / Quiz / `<details>` actuales | Estado de cobertura actual | Brechas detectadas para ampliación (`D-018`) |
|---|---|---|---|---|
| `01` | Introducción y configuración | `11` / `1` / `4` | **Parcial (base sólida)** | Ampliar comparativa de precedencia `--system`/`--global`/`--local`/`-c` con ejemplos de error real (`user.email` faltante), SSH `Ed25519` vs HTTPS GCM/PAT y predicción de salidas antes de ejecutar |
| `02` | Primer repositorio y commits | `11` / `1` / `3` | **Parcial (base sólida)** | Profundizar en estados combinados (`MM`, `AM`), reglas de negación `!` en `.gitignore` cuando una carpeta padre está ignorada y ejercicios de predicción de `git diff` vs `git diff --staged` |
| `03` | Repositorios remotos y GitHub | `10` / `1` / `2` | **Insuficiente en presentación (tope 10 láminas)** | Separar en más láminas `fetch` vs `pull` (`--ff-only` vs `--rebase`), ramas de seguimiento *upstream* (`-u`, `@{u}`), lectura de `git branch -vv` y errores típicos de `push` rechazado |
| `04` | Ramas y merge | `10` / `1` / `2` | **Insuficiente en presentación (tope 10 láminas)** | Desdoblar punteros `HEAD`/ramas, *fast-forward* vs *3-way merge*, *detached HEAD* básico y ejercicios de predicción de grafo antes/después del `merge` |
| `05` | Resolución de conflictos | `10` / `1` / `2` | **Parcial (apoyado en E07–E10)** | Ampliar en la presentación conflictos `add/add`, `modify/delete`, marcadores `diff3` (`|||||||`) y toma de decisiones cuándo usar `--abort` vs editar |
| `06` | Deshacer cambios y stash | `10` / `1` / `2` | **Insuficiente en presentación (tope 10 láminas)** | Separar claramente `restore` (disco vs índice), `reset` (`--soft`, `--mixed`, `--hard`), `revert` (historial compartido), `stash -u`/`pop`/`apply` y recuperación por `reflog` en láminas dedicadas |
| `07` | Rebase e historial limpio | `10` / `1` / `2` | **Insuficiente en presentación (tope 10 láminas)** | Ampliar reescritura de hashes, regla de oro en ramas compartidas, `rebase -i` (`squash`, `fixup`, `reword`, `drop`) y resolución de conflictos paso a paso con `--continue`/`--abort` |
| `08` | Pull requests y colaboración | `10` / `1` / `2` | **Parcial** | Profundizar en diferencias reales *fork* vs rama interna, estrategias *merge commit* vs *squash* vs *rebase and merge*, lectura de checks y revisión constructiva |
| `09` | Flujos de trabajo y versionado | `10` / `1` / `2` | **Parcial** | Ampliar criterios de decisión *GitHub Flow* vs *Git Flow* vs *Trunk-Based*, alcance real de *Conventional Commits* (`BREAKING CHANGE`, `!`) y etiquetas ligeras vs anotadas |
| `10` | Git avanzado (`Bisect`, `Worktree`, `Blame`) | `10` / `1` / `1` | **Insuficiente (solo 1 `<details>`, 10 láminas)** | Cada herramienta (`bisect` manual y `bisect run`, `cherry-pick`, `worktree`, `blame`/`grep`) requiere láminas y ejercicios de diagnóstico independientes sin comprimirlas |
| `11` | Seguridad, `.gitignore` y secretos | `10` / `1` / `1` | **Insuficiente (solo 1 `<details>`, 10 láminas)** | Ampliar rotación obligatoria ante exposición, alcance real de limpieza de historial (`git filter-repo` como referencia), hooks `.git/hooks/` y verificación de firmas SSH/GPG |
| `12` | GitHub Actions y CI/CD | `10` / `1` / `1` | **Insuficiente (solo 1 `<details>`, 10 láminas)** | Desdoblar anatomía de YAML (`on`, `jobs`, `runs-on`, `steps`, `matrix`), lectura de logs reales, permisos `GITHUB_TOKEN` y reproducción local antes de `push` |
| `13` | Funcionamiento interno de Git | `10` / `1` / `1` | **Insuficiente (solo 1 `<details>`, 10 láminas)** | Separar modelo DAG, objetos `blob`/`tree`/`commit`/`tag`, formato de `.git/index`, `refs/heads/*`, `refspec` y recolección (`git gc` / *packfiles* básicos) |

> **Conclusión de auditoría:** todos los módulos `01`–`13` presentan actualmente una restricción uniforme de `10`–`11` láminas y `1` solo bloque `quiz-box` por presentación (con solo `1` `<details>` en los módulos `10`–`13`). Según **`D-018`**, se elimina ese tope artificial para ampliar progresivamente cada módulo con láminas, ejemplos reproducibles y actividades de dominio completos.

---

## 5. Auditoría de Cobertura Práctica y Plan Consolidado (`D-019`)

Diagnóstico real de los `19` ejercicios, `12` laboratorios, `6` proyectos y `3` evaluaciones actuales de `GIT y GITHUB`, clasificados según **Conservar**, **Perfeccionar**, **Ampliar**, **Crear**, **Unificar** y **Validar**:

| Área | Inventario actual | Clasificación (`D-019`) | Brechas detectadas en inspección | Plan de ampliación consolidado |
|---|---|---|---|---|
| **Ejercicios de consola y diagnóstico (`03`, `09`, `11`, `12`, `15`)** | `5` ejercicios con entrada interactiva (`<input>`/`<textarea>`) | **Conservar + Ampliar** | Faltan variantes de error intencional, pistas escalonadas en `4` niveles y aceptación de comandos alternativos válidos (ej. `switch -c` vs `checkout -b`) | Añadir pistas de 4 niveles, casos negativos de diagnóstico y variantes autónomas sin comandos sugeridos |
| **Ejercicios basados en selección/casos (`01`, `02`, `04`–`08`, `10`, `13`, `14`, `16`–`19`)** | `14` ejercicios renderizados por `git-exercises.js` sin `<input>` directo | **Perfeccionar + Ampliar** | Predomina la selección guiada; faltan retos de producción de comandos desde cero, predicción de salidas y justificación escrita | Incorporar ejercicios de escritura/corrección de comandos, predicción de `status`/`log`/`diff` y solucionarios razonados ampliados |
| **Nuevos ejercicios por vacíos detectados** | `0` ejercicios específicos de `rebase -i` completo, `git worktree` práctico autónomo y `git reflog` + `cherry-pick` combinado | **Crear** | Competencias avanzadas con un único escenario guiado | Diseñar (con aporte de ChatGPT) nuevos ejercicios de predicción/diagnóstico para `rebase -i`, `git bisect run`, `worktree` y lectura de errores reales |
| **Centro de Laboratorios (`Laboratorios/index.html`)** | `12` bloques (`52` comandos copiables) en PS y Bash | **Perfeccionar + Ampliar** | Faltan escenarios de fallo provocado, diagnóstico y recuperación en varios bloques, y distinción visual explícita local vs simulación vs GitHub real | Añadir etapa de error provocado + verificación + recuperación en cada uno de los `12` laboratorios y ampliar nuevos laboratorios si un módulo avanzado lo requiere |
| **Proyectos (`01`–`06`)** | `6` proyectos con guía paso a paso (`01-guia-construccion.md`) y `rubrica.json` | **Conservar + Ampliar** | Actualmente están enfocados principalmente en modalidad **guiada**; faltan etapas **semiguiada** y **autónoma** dentro de cada proyecto | Agregar en cada proyecto secciones/variantes **Semiguiado** (requisitos + pistas) y **Autónomo** (problema profesional + rúbrica sin pasos) más retos integradores |
| **Evaluaciones (`fundamentos`, `intermedio`, `avanzado`)** | `3` evaluaciones dinámicas (`5` decisiones por nivel) | **Perfeccionar + Crear** | `5` decisiones por nivel resultan insuficientes para acreditar los `14` criterios de evaluación y dominio de §15 | Ampliar evaluaciones por nivel con bloques de diagnóstico, predicción y producción de comandos, además de **retos integradores finales** distribuidos |

## Seguimiento de ampliaciones — 1ef93b9

Inventario vigente: 13 módulos, 22 ejercicios independientes, 8 proyectos, 12 laboratorios y 3 evaluaciones. Catálogo general: 190 entradas.

| Intervención | Commit | Resultado publicado |
|---|---|---|
| Fundamentos | 4be360a | 8 láminas, 4 retos y guías |
| Intermedio | f38f4a1 | 10 láminas, 5 retos y guías |
| Avanzado | 0fcd4b2 | 16 láminas, 8 retos y guías |
| Ejercicios existentes | f77100b, 65c6998, 2e0a09a | 19 variantes prácticas |
| Proyectos existentes | 6e45fab | 12 variantes y 6 guías |
| Laboratorios y evaluaciones | e81936f | 12 retos y 15 casos |
| Ejercicios nuevos | ab8373f | 20–22 |
| Proyectos nuevos | e4efc74 | 07–08 |
| Portal | 1ef93b9 | Agrupación por áreas |

CI confirmada: [proyectos](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/46374007140) y [portal](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/46374710548), ambas exitosas. Las pruebas existentes no acreditan automáticamente la ejecución de las nuevas prácticas.

### Pendientes de aceptación integral

- Revisar cobertura y prerrequisitos de cada competencia D-018/D-019; las ampliaciones son una primera implementación.
- Ejecutar las nuevas prácticas en PowerShell y Git Bash, documentar salidas y contrastar rúbricas.
- H-081: revisar comentarios explicativos por archivo; H-082: prácticas GitHub reales en entorno autorizado; H-083: lector de pantalla.
- Medir rendimiento, comprobar coherencia visual, navegación, accesibilidad y regresión de recursos compartidos.
- No etiquetar el piloto ni replicar a otros cursos hasta aprobarlo integralmente.

### Secuencia ajustada y evidencia de competencias

| Nivel | Cierre práctico y evaluación | Prerrequisito contrastado |
|---|---|---|
| Fundamentos · 01–07 | Ejercicio 07 antes de la evaluación de Fundamentos (ruta histórica `20-seleccion-de-fragmentos`) | Módulo 02 explica la selección de cambios y la diferencia entre índice, disco y `HEAD`. |
| Intermedio · 08–15 | Ejercicio 15 antes de la evaluación de Intermedio (ruta histórica `21-revision-de-pull-request`) | Módulo 08 presenta revisión. El ejercicio usa un remoto local y registra el SHA comparado. El proyecto 04 requiere revisión y colaboración del módulo 08. Su comprobación de CI es simulada. |
| Avanzado · 16–22 | Ejercicio 22 antes de la evaluación integradora. Proyectos 07 y 08 | El módulo 10 enseña diagnóstico con `bisect`, `worktree` y `cherry-pick`. El módulo 12 prepara para leer el flujo de validación del proyecto 07. La evidencia práctica de ambos está en [EVIDENCIAS_LABS_GIT.md](EVIDENCIAS_LABS_GIT.md). |
