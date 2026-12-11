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
| `10` | Git avanzado (Bisect, Worktree, Blame) | Avanzado | Aislar regresiones, rescatar commits puntuales y mantener múltiples árboles de trabajo | Fundamentos + Intermedio (`01`–`09`) | Búsqueda binaria de bugs, `cherry-pick`, autoría por línea (`blame`), búsqueda (`git grep`), `worktree` | `git bisect start/good/bad/reset`, `git cherry-pick`, `git blame`, `git grep`, `git worktree` | `GIT AVANZADO.md` | `Avanzado/10-git-avanzado/` | `15-investigacion-con-blame-y-grep`, `16-cherry-pick-y-git-bisect`, `20-diagnostico-de-staging-remoto-y-worktree` | `Laboratorios/` (`bisect`, `worktree`, `cherry-pick`) | `05-git-rescue-center` | `Evaluaciones/avanzado.html` | Localiza el commit que introdujo un fallo y aplica correcciones selectivas |
| `11` | Seguridad, `.gitignore` y secretos | Avanzado | Prevenir fugas de credenciales, auditar historial y firmar commits | Módulos `01`–`10` | Exposición de `.env`/tokens, rotación de secretos, hooks locales, firma de commits | `git rm --cached`, `git check-ignore -v`, hooks `.git/hooks/`, firma SSH/GPG | `SEGURIDAD Y BUENAS PRACTICAS.md` | `Avanzado/11-seguridad-y-buenas-practicas/` | `17-proteccion-de-secretos` | `Laboratorios/` (hook local + ignore) | `06-flujo-github-completo` | `Evaluaciones/avanzado.html` | Detecta secretos, bloquea commits riesgosos y responde ante una exposición |
| `12` | GitHub Actions y CI/CD | Avanzado | Interpretar *workflows* YAML de CI, diagnosticar pasos fallidos y reproducirlos localmente | Módulos `01`–`11` | *Triggers* (`push`, `pull_request`), *jobs*, *steps*, lectura de logs de CI, validación previa local | Flujos `.github/workflows/*.yml`, comprobación local previa al `push` | `GITHUB ACTIONS Y CI.md` | `Avanzado/12-github-actions-y-ci/` | `18-diagnostico-de-github-actions` | `Laboratorios/` (pipeline local) | `06-flujo-github-completo` | `Evaluaciones/avanzado.html` | Identifica el primer paso fallido de un pipeline y lo reproduce antes de publicar |
| `13` | Funcionamiento interno de Git | Avanzado | Comprender cómo Git almacena datos en `.git/objects` y mueve referencias | Módulos `01`–`12` | Objetos `blob`, `tree`, `commit`, `tag`, hashes SHA-1/SHA-256, `HEAD` y `refs/` | `git cat-file -t/-p`, `git rev-parse`, `git ls-files --stage` | `FUNCIONAMIENTO INTERNO.md` | `Avanzado/13-funcionamiento-interno/` | `19-objetos-internos-de-git` | `Laboratorios/` (blobs compartidos) | Integración en `Evaluaciones/avanzado.html` | `Evaluaciones/avanzado.html` | Relaciona rutas, árboles, blobs y padres dentro de `.git` |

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

## 4. Línea base histórica de cobertura antes de las ampliaciones (`D-018`)

Inspección real sobre el estado actual de los `13` módulos (`GIT y GITHUB/Fundamentos/`, `Intermedio/`, `Avanzado/`) contrastando la profundidad de sus presentaciones (`<section class="slide">`), cuestionarios, bloques de diagnóstico (`<details>`), guías `.md` y ejercicios asociados frente al **Estándar Permanente de Aprendizaje Integral y Dominio Profesional (`D-018`)**:

| ID | Módulo | Láminas / Quiz / `<details>` actuales | Estado de cobertura actual | Brechas detectadas para ampliación (`D-018`) |
|---|---|---|---|---|
| `01` | Introducción y configuración | `12` / `1` / `4` | **Completo y verificado (Módulo 01)** | Cerrado: introducción básica a la terminal (PowerShell y Git Bash), anatomía progresiva de comandos, Ejercicio 01 ampliado a `8` comprobaciones automáticas, Laboratorio 02 reproducible en PowerShell/Bash con auditoría de dos entornos independientes (`4` niveles de ayuda), `2` casos específicos en Evaluación de Fundamentos (`7/7` preguntas) y `docs-data.js` regenerado. |
| `02` | Primer repositorio y commits | `12` / `1` / `3` | **Completo y verificado (Módulo 02)** | Cerrado: indicador corregido (`1 / 12`), lámina 4 ampliada (`AM`/`MM`, `git status -s --ignored`), `git diff --staged` soportado en `git-simulator.js` con prueba de regresión, abreviaturas internas limpiadas en vistas del estudiante, `docs-data.js` regenerado y procedimientos ejecutados literalmente en Git Bash de Windows (`os.tmpdir()`). |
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

## 5. Línea base histórica y plan práctico anterior a las ampliaciones (`D-019`)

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

### Contraste focal de teoría y práctica sobre `b4bd607`

| Módulo y prerrequisito | Concepto y recursos | Práctica y evaluación | Evidencia y alcance |
| --- | --- | --- | --- |
| M05 · base común, ramas e índice de M02–04 | La lámina inicial y el apunte describen conflictos de contenido y de rutas. El apunte relaciona `status` con las entradas sin fusionar. | El reto de M05 y el ejercicio 10 permiten diagnosticar y resolver un conflicto. | Las pruebas locales reproducen contenido, alta simultánea y modificación contra borrado. El renombrado se presenta como ejemplo complementario. |
| M07 · referencias remotas de M03 y recuperación de M06 | El apunte diferencia referencia de seguimiento y punta esperada. La demostración termina comparando el rango al terminar el rebase. | El ejercicio 13 evalúa el historial privado y la cancelación de conflictos. El solucionario del apunte explica la actualización en segundo plano. | Hay evidencia local de los árboles y la recuperación. La gestión de una rama ya publicada queda como análisis conceptual. |
| M12 · revisión por SHA de M08 y lectura de eventos y pasos | Lámina 4 y apunte separan el trabajo, el paso y el entorno de ejecución. | Ejercicio 19 y P07 diagnostican el primer paso fallido a partir de una revisión identificada. | La prueba de P07 reproduce un fallo del comprobador local y su reparación. Los tipos de runner se contrastaron con GitHub Docs. |
| M09 · seguimiento remoto de M03 | Lámina 5 y apunte vinculan la etiqueta concreta con el commit de entrega. | P06 valida el SHA antes de publicar la etiqueta en un remoto local. | La reproducción focal comprueba la diferencia entre etiqueta anotada alcanzable y ligera con `push.followTags`. |
| M13 · instantáneas de M02 y submódulos de M10 | Lámina inicial y apunte distinguen campos del árbol y presentación de `ls-tree`. | El reto del módulo pide predecir y comparar los IDs al modificar una de dos rutas con el mismo blob. | La suite local verifica blobs compartidos y la revisión fija del submódulo. |

### Diagnóstico de cobertura · Sesión A sobre `0d6e59c`

| Estado | Competencia y evidencia | Hallazgo |
| --- | --- | --- |
| Explicado sin práctica individual identificada | M01 presenta la conversión de saltos de línea. El reto de configuración verifica ámbitos y precedencia; no produce evidencia de diagnóstico de conversión. | H-115 |
| Explicado sin práctica individual identificada | M05 describe el caso de renombrado divergente. La reproducción previa es evidencia de mantenimiento. | H-123 |
| Practicado sin evaluación específica | M13 ejecuta `git fsck` para comprobar integridad. La evidencia de esa práctica no distingue por sí misma objetos alcanzables e inalcanzables. | H-121 |
| Exigido antes de desarrollar el prerrequisito | M03 introduce `merge` y exige terminar una integración divergente. M04 desarrolla el commit de integración. | H-117 |
| Práctica documentada y ejecución pendiente | M08, M09, M11 y M12 incluyen tareas que requieren un entorno autorizado. Las simulaciones y Git local aportan evidencia de sus propias competencias. | H-124 y H-082 |

[Diagnóstico por módulo y evidencia](DIAGNOSTICO_PEDAGOGICO_GIT.md)

### Cambios de cobertura · Sesión B

| Hallazgo | Actividad y evidencia esperada |
| --- | --- |
| H-115, H-116 · M01 | La guía y la presentación explican la conversión de texto y el requisito del lanzador del editor. El diagnóstico compara índice, disco y atributos. |
| H-117 · M03 → M04 | M03 entrega el rechazo y los commits exclusivos sin ejecutar la integración. M04 se sirve de los mismos clones para verificar el commit de dos padres, ambos archivos y el SHA publicado. Se conserva el número de ejercicios independientes. |
| H-118 · M06 | La práctica guiada compara la revisión fuente de tres comandos y exige comprobar índice, disco y HEAD. El escenario 44 reproduce el recorrido. |
| H-119 · M07 | La lámina y el ejemplo breve muestran una base y tres commits posteriores. El estudiante comprueba qué commit designa `HEAD~3` antes de iniciar el rebase. |

### Etapa 00 · aplicación de H-120 y H-121

| Hallazgo | Evidencia que entrega el estudiante |
| --- | --- |
| H-120 · M10 | Resultado del parche independiente, diagnóstico del dependiente y comparación de HEAD y el árbol antes y después de cancelar. La práctica conserva el prerrequisito de resolución de conflictos de M05. |
| H-121 · M13 | Dos predicciones de alcanzabilidad, ID del mismo blob antes y después de añadirlo al índice y explicación de las raíces por defecto. El solucionario distingue el efecto de `--no-reflogs`. |

### Secuencia ajustada y evidencia de competencias

| Nivel | Cierre práctico y evaluación | Prerrequisito contrastado |
|---|---|---|
| Fundamentos · 01–07 | Ejercicio 07 antes de la evaluación de Fundamentos (ruta histórica `04a-seleccion-de-fragmentos`) | Módulo 02 explica la selección de cambios y la diferencia entre índice, disco y `HEAD`. |
| Intermedio · 08–15 | Ejercicio 15 antes de la evaluación de Intermedio (ruta histórica `14-revision-de-pull-request`) | Módulo 08 presenta revisión. El ejercicio usa un remoto local y registra el SHA comparado. El proyecto 04 requiere revisión y colaboración del módulo 08. Su comprobación de CI es simulada. |
| Avanzado · 16–22 | Ejercicio 22 antes de la evaluación integradora. Proyectos 07 y 08 | El módulo 10 enseña diagnóstico con `bisect`, `worktree` y `cherry-pick`. El módulo 12 prepara para leer el flujo de validación del proyecto 07. La evidencia práctica de ambos está en [EVIDENCIAS_LABS_GIT.md](EVIDENCIAS_LABS_GIT.md). |

## Cobertura revisada desde `21b3ddd`

Se leyeron encabezados, objetivos, prerrequisitos, ejemplos, retos y criterios de las presentaciones y sus 13 apuntes. Las 17 ampliaciones de los apuntes tienen pistas conceptual, de herramienta y de procedimiento, seguidas del solucionario razonado. Las evidencias de ejecución guiada anteriores se conservan por separado.

| Módulo | Prerrequisito y alcance contrastados | Evidencia de dominio |
| --- | --- | --- |
| 01 · Configuración | Arranca con terminal y directorios. GitHub y autenticación introducen la diferencia entre cuenta y autoría. | Compara el origen y el valor efectivo local con una sola invocación `-c`. La consulta posterior conserva la identidad local. |
| 02 · Commits | Parte de identidad local. Introduce disco, índice, `HEAD` e ignorados antes de la selección parcial. | En un archivo rastreado predice `MM` y demuestra con ambos diffs qué fragmento queda fuera del commit. |
| 03 · Remotos | Parte de un commit válido. Describe `origin/main` y proporciona la regla de ancestro para la predicción de `--ff-only`; el grafo completo se estudia en M04. | Tras `fetch`, identifica la punta descargada y demuestra que el intento sin avance rápido conserva `HEAD`. |
| 04 · Ramas | Parte de commits y referencias locales. Separa avance, merge explícito y squash. | Reconstruye A, B y C y cuenta padres tras cada estrategia. Las verificaciones de Git real contrastan estos resultados. |
| 05 · Conflictos | Parte del merge de tres vías. La regeneración de `package-lock.json` es una ampliación opcional para cuando se conozca npm. | Explica las etapas 1–3. Aborta un add/add desde árbol limpio, repite y compara con modify/delete. |
| 06 · Recuperación | Parte de índice, historial y distinción local/remota. | Distingue la punta, el índice y el disco antes y después de reset. Recupera el borrador y verifica si conserva la entrada de stash. |
| 07 · Rebase | Parte del grafo, resolución de conflictos y referencias de rescate. El reto declara un commit base adicional para `HEAD~3`. | Combina dos commits privados, prueba igualdad de árbol y demuestra que abortar un rebase con conflicto restaura la punta previa. |
| 08 · Colaboración | Parte de ramas y remotos. El revisor usa en el diff la referencia publicada, con un SHA por revisión. | Documenta el requisito eliminado y su reparación. Confirma que la revisión actualizada difiere de la inicial y que integra la punta revisada. |
| 09 · Flujos y versiones | Parte de PR y estrategia de ramas. Clasifica impacto SemVer sobre el consumidor del proyecto. | Justifica una versión para una corrección, mejora y ruptura. Inspecciona el objeto `tag` y su commit. |
| 10 · Diagnóstico | Parte de historial, recuperación y ramas. Separa culpabilidad, observación y reproducción. | Ejecuta bisect con una prueba fija, distingue un resultado incierto y traslada únicamente el parche elegido entre árboles. |
| 11 · Seguridad | Parte de seguimiento e historia publicada. La firma y la configuración real se tratan como extensiones con requisitos propios. | Compara exclusión, índice y objetos históricos. Predice el resultado del hook descrito sin programarlo y justifica revocar ante una exposición real. |
| 12 · CI | Parte de PR, checks y permisos. Node ejecuta herramientas ya preparadas. | Explica evento, trabajo y primer paso fallido. Reproduce rutas y órdenes; diagnostica con una traza ficticia el permiso que exigiría una operación de escritura alojada. |
| 13 · Internos | Parte de snapshots, referencias e índice. | Demuestra dos nombres con igual blob y posteriormente tres contenidos en disco, índice y `HEAD`. Distingue inspección de conservación de objetos. |

Fuentes de contraste para restauración, rebase, regresiones y sintaxis del workflow. [git-restore](https://git-scm.com/docs/git-restore) · [git-rebase](https://git-scm.com/docs/git-rebase) · [git-bisect](https://git-scm.com/docs/git-bisect) · [GitHub Actions](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax)

### Ejercicios y evaluaciones (`D-019`)

Cada ficha tiene tres pistas graduadas y una solución separada para su reto. Las 13 fichas automáticas y las tres evaluaciones disponen además de su propia ayuda graduada. La última columna indica qué evidencia se ejecutó durante esta fase. Un contraste parcial de la competencia no acredita toda la redacción de un informe manual.

| Ejercicio | Prerrequisito y criterio | Evidencia observada |
| --- | --- | --- |
| 01 | M01 · diferencia alcance y origen | Consulta temporal `-c`, clave inexistente, persistencia local, PATH, rama inicial y seguridad SSH. Corrector de ocho campos. |
| 02 | M02 · confirma solo lo preparado | `MM`, commit e inspección de la edición pendiente. Corrector de tres campos. |
| 03 | M02 · distingue estados e historial | Cinco misiones de la terminal, rechazo de ruta inválida y reinicio en navegador. |
| 04 | M02 · distingue regla e índice | La excepción bajo directorio excluido se contrasta con `check-ignore`; corrección sin pérdida en las variantes P02. |
| 05 | M03 · separa fetch de integración y push | Dos clones y seguimiento. Demostración de navegador y tres campos del corrector. |
| 06 | M02–04 · disco, índice e historia | Diferencias de índice y disco contrastadas con Git. Selección de las tres comparaciones en el corrector. |
| 07 | M02 · selecciona un fragmento | Entrada `y/n` a `git add -p`, índice, commit y archivo físico verificados. |
| 08 | M04–05 · cuenta padres y decide estrategia | Git real reproduce avance, merge explícito y squash; corrector acepta conteos equivalentes. |
| 09 | M04–05 · mide divergencia | `rev-list` y rechazo `--ff-only` contrastados con dos clones y ramas divergentes. |
| 10 | M05 · resuelve modify/delete | Estados del índice en conflicto y resolución proyectados con Git. Simulador rechaza marcadores sin resolver. |
| 11 | M03–05 · conserva ambos aportes ante rechazo | Git real rechaza la publicación y conserva ambos cambios tras integrar. Corrector rechaza secuencias incompletas o invertidas. |
| 12 | M06 · recupera commit y borrador | Reflog, reset y stash verificados. Simulador conserva la entrada tras apply. |
| 13 | M07–08 · reordena historia privada y prueba el árbol | Rebase interactivo combina dos commits, preserva el árbol y recupera la punta tras abortar un conflicto independiente. |
| 14 | M09 · clasifica tres impactos independientes | Generador verifica PATCH, MINOR y MAJOR y el corrector comprueba versiones y marca de ruptura. |
| 15 | M08 · vincula comentario y cambio publicado | Dos clones, diff desde base común y SHA revisado antes y después en P04. La revisión remota alojada corresponde a H-082. |
| 16 | M10 · distingue hallazgo y causa | `grep` y `blame` comparados con Git real, con y sin separador según la sintaxis. |
| 17 | M10 · separa diagnóstico y traslado de parche | Bisect identifica el primer fallo y cherry-pick conserva un solo padre. |
| 18 | M11 · distingue el archivo actual del histórico | Regla, índice y persistencia en historia comprobados con marcador ficticio. Corrector de respuesta ante incidente. |
| 19 | M12 · diagnostica por SHA | Dos variantes de P07 con estados válido, roto y restaurado. Permisos de escritura se analizan con trazas ficticias. |
| 20 | M13 · compara blob, índice y árbol | Dos rutas comparten SHA; al editar y preparar se observan tres identificadores y dos diffs distintos. |
| 21 | M10–13 · diagnostica dos árboles y sus índices | Chrome aceptó alternativas de los cinco incidentes y conservó el estado ante errores. Las variantes P08 verifican ramas y árboles separados. |
| 22 | M10 · admite una revisión indeterminada | Git devolvió más de un candidato con `bisect skip` y recuperó la punta con `bisect reset`. |

| Evaluación | Entrada y criterio | Resultado observado |
| --- | --- | --- |
| Fundamentos | M01–04 · siete comprobaciones automáticas y seis casos de evidencia práctica independiente | Navegador rechaza el intento vacío, acepta `--staged`, conserva foco al reordenar y recupera aprobación tras recargar. |
| Intermedio | M05–09 · cinco comprobaciones de recuperación, revisión y versión | Navegador acepta `git add -- titulo.txt` y `v2.5.0`, comprueba las dos evidencias de revisión y recupera la aprobación. |
| Avanzado | M01–13 · siete comprobaciones y práctica de diagnóstico | Navegador valida el resultado completo y recupera aprobación. Git real contrasta por separado staging, divergencia, conflictos, bisect y objetos. |

Las variantes de los ocho proyectos y los doce retos del centro se registran individualmente en [EVIDENCIAS_LABS_GIT.md](EVIDENCIAS_LABS_GIT.md). Las decisiones argumentadas y el dominio del estudiante requieren revisar sus propias entregas.

| Proyecto | Módulos aplicados | Evidencia que entrega el estudiante |
| --- | --- | --- |
| 01 · Repositorio personal | M01–04 · configuración, commits, remoto y fusión | La copia inicial y el segundo clon coinciden en la revisión entregada. El borrador queda fuera del historial. |
| 02 · Inspector de reglas y mensajes | M02 y M09 · exclusión, índice, mensajes y SemVer | Identifica el patrón efectivo, comprueba el archivo retirado del índice y justifica tres incrementos de versión. |
| 03 · Flujos | M04–05 y M09 · ramas, integración y versiones | Ambas ramas incorporan el parche. La entrega urgente excluye la mejora pendiente y su etiqueta verifica el contenido. |
| 04 · Colaboración | M03–05 y M08 · remotos, conflictos y revisión | Compara los SHA publicados antes y después de la corrección. El merge incorpora la revisión comprobada. |
| 05 · Recuperación | M06–07 y M10 · recuperación, historia y diagnóstico | Identifica el primer fallo, conserva la referencia de respaldo y demuestra la recuperación del borrador o el traslado del parche. |
| 06 · Flujo GitHub completo | M01–12 · detalle por criterio en la tabla siguiente | Integra ambos aportes, verifica la entrega por SHA y publica una corrección trazable. |
| 07 · Auditoría de CI | M02, M04, M08 y M12 · commits, ramas, checks y diagnóstico de CI | Identifica los SHA de línea base, fallo y reparación. Conserva los códigos de salida, el diff y el diagnóstico. |
| 08 · Mantenimiento de versiones | M03–05, M09–10 y M13 · remotos, ramas, etiquetas, árboles de trabajo y objetos de árbol | Los dos árboles reciben la corrección. Un clon verifica las cuatro etiquetas y que la novedad pertenece a 2.x. |

| Proyecto 06 · Flujo GitHub completo | Módulo que prepara la competencia | Evidencia que entrega el estudiante |
| --- | --- | --- |
| Preparación y exclusión | M02 y M11 · índice, reglas de exclusión y archivos sensibles | La regla se identifica con `git check-ignore -v` y la ruta ficticia está ausente de `git ls-files`. |
| Revisión e integración | M03–05 y M08 · remotos, ramas, conflictos y revisión | El historial conserva ambos aportes y el informe justifica la estrategia de integración. |
| Publicación y recuperación | M06 y M09 · revert, versiones y etiquetas | Las etiquetas publicadas resuelven a revisiones distintas. El commit inverso recupera el contenido y conserva el historial. |
| Verificación de la entrega | M12 · ejecución local de validadores y evidencia de CI por SHA | El comprobador detecta el enlace roto. La revisión integrada pasa la misma comprobación y el SHA coincide con la revisión etiquetada. |


## Lectura y reconstrucción del código del curso piloto

**Nivel:** itinerario transversal optativo, después de estudiar HTML, CSS y JavaScript. No es prerrequisito de Git. **Objetivo:** explicar cómo la plataforma representa y comprueba prácticas sin confundir una simulación con Git real.

| Actividad | Qué inspeccionar | Evidencia de comprensión |
|---|---|---|
| 1. Estructura | HTML del módulo 08; identificadores prTitle, prIssue, prVerified, prPreview y prHint | Dibuja qué elemento recibe datos, cuál presenta el resultado y cuál comunica errores. |
| 2. Estado y eventos | Intermedio/08-pull-requests-y-colaboracion/actividad.js | Predice la vista previa con issue vacío, 12 y 0; explica por qué solo 12 genera Closes #12. |
| 3. Estado numérico | Intermedio/09-flujos-de-trabajo-y-versionado/actividad.js | Desde 1.0.0, aplica PATCH, MINOR, PATCH y MAJOR; explica los reinicios. |
| 4. Asincronía y accesibilidad | Laboratorios/actividad.js y Proyectos/Avanzado/06-flujo-github-completo/actividad.js | Distingue pendiente, copiado, seleccionado y fallo; explica por qué una promesa antigua no debe reemplazar el aviso actual. |
| 5. Persistencia | Proyectos/actividad.js | Explica qué ocurre si sessionStorage falla y por qué los enlaces directos siguen funcionando. |

### Laboratorio de reconstrucción

Trabaja en una carpeta desechable, no sobre el curso. Tras completar JavaScript, crea un formulario con título e issue opcional, un bloque de salida y una región de estado. Primero implementa la vista HTML sin lógica; luego vincula los controles por ID; después actualiza el texto mediante eventos. Añade validación de entero positivo y distingue campo vacío de dato inválido. Finalmente incorpora estilos de foco visible y comprueba el resultado con teclado.

**Pistas:** (1) separa entrada, transformación y salida; (2) consulta getElementById, textContent, addEventListener y aria-invalid; (3) calcula primero si el número cumple el patrón y construye la salida solo después. No copies el archivo del piloto hasta completar tu propia versión.

### Solucionario razonado (consultar después del intento)

- El issue vacío no genera enlace ni error; 12 genera Closes #12; 0 muestra un aviso y no genera enlace. La salida textual no interpreta las etiquetas que escriba el usuario.
- La secuencia de versiones es 1.0.1, 1.1.0, 1.1.1 y 2.0.0. MINOR reinicia PATCH y MAJOR reinicia ambos segmentos inferiores.
- Seleccionar texto no copia: la confirmación de escritura requiere que la promesa se resuelva. Los identificadores de intento protegen contra respuestas fuera de orden.
- sessionStorage guarda el ámbito durante la sesión de la pestaña; el acceso por enlace no depende de poder escribirlo.

**Rúbrica:** explica la responsabilidad de cada control, predice los cuatro casos de entrada (incluido texto no numérico), justifica la salida textual, demuestra navegación por teclado y reconstruye sin copiar. Registra por separado estudiado, practicado, evaluado y dominado. Esta actividad es material nuevo no ejecutado en navegador en esta intervención.


### Ampliación optativa: patrones, simulación y diseño adaptable

Después de JavaScript y CSS, reconstruye tres mecanismos sin consultar la implementación: (1) convierte los patrones `*.log`, `a?c` y `**/tmp` en comparaciones de rutas y explica por qué un asterisco simple no cruza `/`; (2) dibuja la base común y las ramas main y correccion del simulador cherry-pick y predice el nuevo padre; (3) crea una fila flexible con título y cápsula y compara el comportamiento a 320 y 768 px. Pistas: separa caracteres literales de comodines; separa estado simulado y DOM; descompón flex en grow, shrink y basis. Solución: el primer patrón admite nombres acabados en .log dentro de un segmento, el segundo exige un carácter entre a y c, y el tercero admite cero o más directorios antes de tmp. Cherry-pick crea un commit nuevo sobre main, no un merge de dos padres. El título crece y puede encoger; la cápsula conserva su tamaño y puede pasar a otra fila. Contrasta el inspector con git check-ignore -v en un repositorio desechable; el inspector no implementa toda la sintaxis Git. Evalúa mediante predicciones, explicación y reconstrucción propia; no se exige para aprobar Git.


### Práctica optativa: reconstrucción de un corrector de recuperación

Después de JavaScript, reconstruye un cuestionario con dos casos y una función de evaluación que reciba el índice elegido. Distingue datos de escenario, estado del simulador, representación DOM y persistencia. Predice qué ocurre al elegir una respuesta incorrecta, reiniciar el caso y bloquear localStorage. Pistas: usa un array de objetos, compara índices desde cero y evalúa las condiciones sobre el estado resultante. Solución conceptual: la respuesta incorrecta solo cambia la retroalimentación; reiniciar recrea el estado inicial; un fallo de almacenamiento no invalida el resultado mostrado. Para stash, conservar una entrada y recuperar archivos son dos condiciones distintas. No ejecutes las órdenes destructivas de las opciones sobre tu repositorio de trabajo. Evidencia: prueba los tres casos y explica por qué el texto de una orden no demuestra su éxito. Esta práctica no se exige para aprobar Git.


### Lectura optativa de los motores compartidos

Prerrequisitos: objetos, arrays, funciones, DOM y almacenamiento de JavaScript. No exigido para aprobar Git. Reconstruye tres modelos pequeños: (1) un grafo de cuatro commits con un ancestro común y dos padres en la fusión; recórrelo sin repetir identificadores; (2) un corrector que distingue orden de conjunto y devuelve un booleano por pregunta; (3) una migración de claves con colisión entre un registro histórico completado y otro canónico pendiente. Pistas: usa Set para visitados, compara por posición en orden y por pertenencia en conjunto, y preserva completed mediante OR. Solución: el ancestro común aparece una sola vez, invertir una secuencia de pasos puede invalidarla pero invertir un conjunto no, y la colisión conserva completed verdadero y los otros campos canónicos. Repite la migración sobre una copia: no debe reescribir claves ya canónicas. Comprueba además que los datos de otros cursos no cambian. Utiliza almacenamiento ficticio en lugar de modificar el progreso real. Evalúa predicción, explicación, implementación autónoma y pruebas de límites.


### Práctica optativa: navegación, decisiones y reconstrucción de sesiones

Prerrequisitos: HTML semántico, DOM, eventos, arrays, objetos y almacenamiento web. No es requisito de Git. Reconstruye un catálogo de tres actividades con enlaces anterior/siguiente y un escenario de dos decisiones. Añade una bitácora que registre únicamente acciones aceptadas y reconstruya el estado al recargar. Pistas: usa el índice del catálogo para calcular los vecinos; separa la función de transición del renderizado; conserva las acciones válidas y vuelve a aplicarlas sobre un estado inicial. Solución conceptual: la primera actividad carece de anterior y la última de siguiente dentro del catálogo; una decisión incorrecta no avanza el escenario; una acción rechazada no se agrega a la bitácora. Al recargar se reconstruye el estado a partir de acciones válidas. Usa texto visible para comunicar el resultado y una región status para cambios dinámicos. Prueba los límites, una decisión incorrecta, almacenamiento bloqueado y recarga. Evalúa mediante predicción, reconstrucción sin copiar y explicación de la diferencia entre un simulador y Git real.


### Práctica optativa de reconstrucción: comparar historias sin alterar el repositorio

Después de los módulos 04 y 07, dibuja dos ramas divergentes, predice las referencias y padres tras merge y rebase y contrasta ambas alternativas en las demostraciones de los módulos. Repite en dos repositorios temporales separados con Git real, usando archivos distintos para evitar conflictos. Evidencia: `git log --graph --oneline --all`, identificación de los padres y explicación de por qué rebase puede cambiar identificadores. No reescribas ramas compartidas. Como ampliación posterior a JavaScript, reconstruye un panel que muestre las puntas y los padres a partir de datos de prueba, sin ejecutar comandos reales desde el navegador. La actividad es optativa y no presupone JavaScript durante Git.


### Autoevaluación optativa: separar aprobación automática y dominio real

Después de completar una ficha, escribe sin consultar la solución qué comando usarías, qué estado modifica y qué evidencia comprobarías antes y después. Reproduce el caso en un repositorio temporal cuando corresponda. En colaboración, distingue el estado del PR simulado del estado de un PR alojado: el simulador no crea objetos en GitHub. Como ampliación posterior a JavaScript, explica por qué el corrector separa lectura, evaluación pura, actualización del DOM y persistencia. No se exige programar durante el curso Git.
### Precisión de competencias evaluadas — 2026-11-30

| Nivel y requisito | Competencia contrastada | Evidencia y pendiente |
|---|---|---|
| Fundamentos · módulo 02, después de configurar Git en 01 | Explicar que el índice puede guardar una versión diferente de la que está en disco y predecir cuándo se aplica una regla de ignore. | El quiz distingue rastreo de ignore y el laboratorio comprueba estados reales del índice. Falta certificar la correspondencia individual de todos los criterios de dominio del nivel. |
| Avanzado · módulo 10, después de ramas, historia y recuperación | Clasificar un resultado de prueba como bueno, malo o no evaluable y diagnosticar una prueba que aborta. | El quiz verifica `125`. La variante semiguiada pide comparar omisión e interrupción y entregar el mensaje, el log de bisect y el estado de la rama recuperada. La suite de Git real comprueba que `128` conserva el log y que `reset` vuelve a la punta inicial. [Evidencias de ejecución](EVIDENCIAS_LABS_GIT.md). |

El contraste de esta ronda usa los manuales oficiales de [git-add](https://git-scm.com/docs/git-add), [gitignore](https://git-scm.com/docs/gitignore) y [git-bisect](https://git-scm.com/docs/git-bisect).

En M03, el clon se verifica con `git remote -v` y `git log --oneline -5`, después del historial local de M02. La plantilla README describe una bitácora dentro del alcance de Fundamentos.

En M10, la variante semiguiada acredita predicción, diagnóstico, justificación y recuperación ante fallos de la prueba de bisect. El estudiante debe distinguir un archivo ausente (`125`) de un resultado fallido (`1`) y de una interrupción de la automatización (`128`). El ejercicio conserva la comparación de hipótesis y pide verificar el retorno a la rama inicial. [Pruebas en dos consolas y salida observada](EVIDENCIAS_LABS_GIT.md).
### M05 — condición inicial de la práctica de cancelación

La evidencia de M05 parte de un árbol limpio. El estudiante comprueba `git status --short`, provoca el conflicto y explica qué muestran el archivo, el índice y la rama tras abortar. El guardado temporal con `stash` se estudia en M06. [Manual de git merge](https://git-scm.com/docs/git-merge).

## Cobertura individual de la integración

Los prerrequisitos, competencias y evidencias de Git real se conservan en las tablas anteriores y en [EVIDENCIAS_LABS_GIT.md](EVIDENCIAS_LABS_GIT.md). Esta matriz registra la cobertura técnica de la revisión de integración. Las pruebas de interfaz acreditan las acciones indicadas en cada fila.

### Módulos

| Recurso | Evidencia | Corrección |
| --- | --- | --- |
| [01 · introduccion y configuracion](../../GIT%20y%20GITHUB/Fundamentos/01-introduccion-y-configuracion/index.html) | Práctica, carrusel y evaluación de módulo en Chrome. | Cuadrícula recuperada. Se comprobó a 320, 390, 1366 y 1440 px. |
| [02 · primer repositorio y commits](../../GIT%20y%20GITHUB/Fundamentos/02-primer-repositorio-y-commits/index.html) | Práctica, carrusel y evaluación de módulo en Chrome. | Cuadrícula recuperada. Se comprobó a 320, 390, 1366 y 1440 px. |
| [03 · repositorios remotos y github](../../GIT%20y%20GITHUB/Fundamentos/03-repositorios-remotos-y-github/index.html) | Práctica, carrusel y evaluación de módulo en Chrome. | Cuadrícula recuperada. Se comprobó a 320, 390, 1366 y 1440 px. |
| [04 · ramas y merge](../../GIT%20y%20GITHUB/Fundamentos/04-ramas-y-merge/index.html) | Práctica, carrusel y evaluación de módulo en Chrome. | Cuadrícula recuperada. Se comprobó a 320, 390, 1366 y 1440 px. |
| [05 · resolucion de conflictos](../../GIT%20y%20GITHUB/Intermedio/05-resolucion-de-conflictos/index.html) | Práctica, carrusel y evaluación de módulo en Chrome. | Cuadrícula recuperada. Se comprobó a 320, 390, 1366 y 1440 px. |
| [06 · deshacer cambios y stash](../../GIT%20y%20GITHUB/Intermedio/06-deshacer-cambios-y-stash/index.html) | Práctica, carrusel y evaluación de módulo en Chrome. | Cuadrícula recuperada. Se comprobó a 320, 390, 1366 y 1440 px. |
| [07 · rebase e historial limpio](../../GIT%20y%20GITHUB/Intermedio/07-rebase-e-historial-limpio/index.html) | Práctica, carrusel y evaluación de módulo en Chrome. | Cuadrícula recuperada. Se comprobó a 320, 390, 1366 y 1440 px. |
| [08 · pull requests y colaboracion](../../GIT%20y%20GITHUB/Intermedio/08-pull-requests-y-colaboracion/index.html) | Práctica, carrusel y evaluación de módulo en Chrome. | Cuadrícula recuperada. Se comprobó a 320, 390, 1366 y 1440 px. |
| [09 · flujos de trabajo y versionado](../../GIT%20y%20GITHUB/Intermedio/09-flujos-de-trabajo-y-versionado/index.html) | Práctica, carrusel y evaluación de módulo en Chrome. | Cuadrícula recuperada. Se comprobó a 320, 390, 1366 y 1440 px. |
| [10 · git avanzado](../../GIT%20y%20GITHUB/Avanzado/10-git-avanzado/index.html) | Práctica, carrusel y evaluación de módulo en Chrome. | Cuadrícula recuperada. Se comprobó a 320, 390, 1366 y 1440 px. |
| [11 · seguridad y buenas practicas](../../GIT%20y%20GITHUB/Avanzado/11-seguridad-y-buenas-practicas/index.html) | Práctica, carrusel y evaluación de módulo en Chrome. | Cuadrícula recuperada. Se comprobó a 320, 390, 1366 y 1440 px. |
| [12 · github actions y ci](../../GIT%20y%20GITHUB/Avanzado/12-github-actions-y-ci/index.html) | Práctica, carrusel y evaluación de módulo en Chrome. | Cuadrícula recuperada. Se comprobó a 320, 390, 1366 y 1440 px. |
| [13 · funcionamiento interno](../../GIT%20y%20GITHUB/Avanzado/13-funcionamiento-interno/index.html) | Práctica, carrusel y evaluación de módulo en Chrome. | Cuadrícula recuperada. Se comprobó a 320, 390, 1366 y 1440 px. |

### Ejercicios

| Recurso | Evidencia | Corrección |
| --- | --- | --- |
| [01 · configuracion de git](../../GIT%20y%20GITHUB/Ejercicios/Fundamentos/01-configuracion-de-git/index.html) | Apertura, número y navegación anterior/siguiente en Chrome. | Ficha conservada. |
| [02 · dominio del staging area](../../GIT%20y%20GITHUB/Ejercicios/Fundamentos/02-dominio-del-staging-area/index.html) | Apertura, número y navegación anterior/siguiente en Chrome. | Ficha conservada. |
| [03 · simulador terminal git](../../GIT%20y%20GITHUB/Ejercicios/Fundamentos/03-simulador-terminal-git/index.html) | Apertura, número y navegación anterior/siguiente en Chrome. | Ficha conservada. |
| [04 · archivos ignorados y rastreados](../../GIT%20y%20GITHUB/Ejercicios/Fundamentos/04-archivos-ignorados-y-rastreados/index.html) | Apertura, número y navegación anterior/siguiente en Chrome. | Ficha conservada. |
| [05 · fetch pull y push](../../GIT%20y%20GITHUB/Ejercicios/Fundamentos/05-fetch-pull-y-push/index.html) | Apertura, número y navegación anterior/siguiente en Chrome. | Ficha conservada. |
| [06 · comparacion de versiones](../../GIT%20y%20GITHUB/Ejercicios/Fundamentos/06-comparacion-de-versiones/index.html) | Apertura, número y navegación anterior/siguiente en Chrome. | Ficha conservada. |
| [07 · seleccion de fragmentos](../../GIT%20y%20GITHUB/Ejercicios/Fundamentos/04a-seleccion-de-fragmentos/index.html) | Apertura, número y navegación anterior/siguiente en Chrome. | Ficha conservada. |
| [08 · estrategias de merge](../../GIT%20y%20GITHUB/Ejercicios/Intermedio/07-estrategias-de-merge/index.html) | Apertura, número y navegación anterior/siguiente en Chrome. | Ficha conservada. |
| [09 · ramas divergentes](../../GIT%20y%20GITHUB/Ejercicios/Intermedio/08-ramas-divergentes/index.html) | Apertura, número y navegación anterior/siguiente en Chrome. | Ficha conservada. |
| [10 · resolucion de conflictos](../../GIT%20y%20GITHUB/Ejercicios/Intermedio/09-resolucion-de-conflictos/index.html) | Apertura, número y navegación anterior/siguiente en Chrome. | Ficha conservada. |
| [11 · rechazo de push](../../GIT%20y%20GITHUB/Ejercicios/Intermedio/10-rechazo-de-push/index.html) | Apertura, número y navegación anterior/siguiente en Chrome. | Ficha conservada. |
| [12 · recuperacion con stash reset y reflog](../../GIT%20y%20GITHUB/Ejercicios/Intermedio/11-recuperacion-con-stash-reset-y-reflog/index.html) | Apertura, número y navegación anterior/siguiente en Chrome. | Ficha conservada. |
| [13 · rebase y preparacion de pull requests](../../GIT%20y%20GITHUB/Ejercicios/Intermedio/12-rebase-y-preparacion-de-pull-requests/index.html) | Apertura, número y navegación anterior/siguiente en Chrome. | Ficha conservada. |
| [14 · conventional commits y semver](../../GIT%20y%20GITHUB/Ejercicios/Intermedio/13-conventional-commits-y-semver/index.html) | Apertura, número y navegación anterior/siguiente en Chrome. | Ficha conservada. |
| [15 · revision de pull request](../../GIT%20y%20GITHUB/Ejercicios/Intermedio/14-revision-de-pull-request/index.html) | Apertura, número y navegación anterior/siguiente en Chrome. | Ficha conservada. |
| [16 · investigacion con blame y grep](../../GIT%20y%20GITHUB/Ejercicios/Avanzado/15-investigacion-con-blame-y-grep/index.html) | Apertura, número y navegación anterior/siguiente en Chrome. | Ficha conservada. |
| [17 · cherry pick y git bisect](../../GIT%20y%20GITHUB/Ejercicios/Avanzado/16-cherry-pick-y-git-bisect/index.html) | Apertura, número y navegación anterior/siguiente en Chrome. | Ficha conservada. |
| [18 · proteccion de secretos](../../GIT%20y%20GITHUB/Ejercicios/Avanzado/17-proteccion-de-secretos/index.html) | Apertura, número y navegación anterior/siguiente en Chrome. | Ficha conservada. |
| [19 · diagnostico de github actions](../../GIT%20y%20GITHUB/Ejercicios/Avanzado/18-diagnostico-de-github-actions/index.html) | Apertura, número y navegación anterior/siguiente en Chrome. | Ficha conservada. |
| [20 · objetos internos de git](../../GIT%20y%20GITHUB/Ejercicios/Avanzado/19-objetos-internos-de-git/index.html) | Apertura, número y navegación anterior/siguiente en Chrome. | Ficha conservada. |
| [21 · diagnostico de staging remoto y worktree](../../GIT%20y%20GITHUB/Ejercicios/Avanzado/20-diagnostico-de-staging-remoto-y-worktree/index.html) | Apertura, número y navegación anterior/siguiente en Chrome. | Ficha conservada. |
| [22 · investigacion de regresiones no clasificables](../../GIT%20y%20GITHUB/Ejercicios/Avanzado/21-investigacion-de-regresiones-no-clasificables/index.html) | Apertura, número y navegación anterior/siguiente en Chrome. | Ficha conservada. |

### Proyectos

| Recurso | Evidencia | Corrección |
| --- | --- | --- |
| [01 · repositorio personal](../../GIT%20y%20GITHUB/Proyectos/Fundamentos/01-repositorio-personal/index.html) | Apertura, título, navegación y enlace a rúbrica en Chrome. | Guía y rúbrica conservadas. |
| [02 · inspector de gitignore y conventional commits](../../GIT%20y%20GITHUB/Proyectos/Intermedio/02-inspector-de-gitignore-y-conventional-commits/index.html) | Apertura, título, navegación y enlace a rúbrica en Chrome. | Guía y rúbrica conservadas. |
| [03 · simulador de git flow](../../GIT%20y%20GITHUB/Proyectos/Intermedio/03-simulador-de-git-flow/index.html) | Apertura, título, navegación y enlace a rúbrica en Chrome. | Guía y rúbrica conservadas. |
| [04 · github team collaboration studio](../../GIT%20y%20GITHUB/Proyectos/Intermedio/04-github-team-collaboration-studio/index.html) | Apertura, título, navegación y enlace a rúbrica en Chrome. | Guía y rúbrica conservadas. |
| [05 · git rescue center](../../GIT%20y%20GITHUB/Proyectos/Avanzado/05-git-rescue-center/index.html) | Apertura, título, navegación y enlace a rúbrica en Chrome. | Guía y rúbrica conservadas. |
| [06 · flujo github completo](../../GIT%20y%20GITHUB/Proyectos/Avanzado/06-flujo-github-completo/index.html) | M02 prepara la selección explícita para el índice y M11 prepara la verificación de ignorados. La prueba del generador cambia el entorno y comprueba en ambos la regla `.env` y la revisión del índice antes del commit. | El kit web y el kit Node permiten practicar la exclusión exigida por la rúbrica. |
| [07 · auditoria de integracion continua](../../GIT%20y%20GITHUB/Proyectos/Avanzado/07-auditoria-de-integracion-continua/index.html) | Apertura, título, navegación y enlace a rúbrica en Chrome. | Guía y rúbrica conservadas. |
| [08 · mantenimiento de multiples versiones](../../GIT%20y%20GITHUB/Proyectos/Avanzado/08-mantenimiento-de-multiples-versiones/index.html) | Apertura, título, navegación y enlace a rúbrica en Chrome. | Guía y rúbrica conservadas. |

### Laboratorios

| Recurso | Evidencia | Corrección |
| --- | --- | --- |
| [01 · fundamentos](../../GIT%20y%20GITHUB/Laboratorios/index.html#fundamentos) | Enlace a la sección, controles de comando y ayudas plegadas en Chrome. | Comandos conservados. |
| [02 · configuracion](../../GIT%20y%20GITHUB/Laboratorios/index.html#configuracion) | Enlace a la sección, controles de comando y ayudas plegadas en Chrome. | Comandos conservados. |
| [03 · historial](../../GIT%20y%20GITHUB/Laboratorios/index.html#historial) | Enlace a la sección, controles de comando y ayudas plegadas en Chrome. | Comandos conservados. |
| [04 · remotos](../../GIT%20y%20GITHUB/Laboratorios/index.html#remotos) | Enlace a la sección, controles de comando y ayudas plegadas en Chrome. | Comandos conservados. |
| [05 · ramas](../../GIT%20y%20GITHUB/Laboratorios/index.html#ramas) | Enlace a la sección, controles de comando y ayudas plegadas en Chrome. | Comandos conservados. |
| [06 · conflictos](../../GIT%20y%20GITHUB/Laboratorios/index.html#conflictos) | Enlace a la sección, controles de comando y ayudas plegadas en Chrome. | Comandos conservados. |
| [07 · recuperacion](../../GIT%20y%20GITHUB/Laboratorios/index.html#recuperacion) | Enlace a la sección, controles de comando y ayudas plegadas en Chrome. | Comandos conservados. |
| [08 · colaboracion](../../GIT%20y%20GITHUB/Laboratorios/index.html#colaboracion) | Enlace a la sección, controles de comando y ayudas plegadas en Chrome. | Comandos conservados. |
| [09 · seguridad](../../GIT%20y%20GITHUB/Laboratorios/index.html#seguridad) | Enlace a la sección, controles de comando y ayudas plegadas en Chrome. | Comandos conservados. |
| [10 · automatizacion](../../GIT%20y%20GITHUB/Laboratorios/index.html#automatizacion) | Enlace a la sección, controles de comando y ayudas plegadas en Chrome. | Comandos conservados. |
| [11 · internos](../../GIT%20y%20GITHUB/Laboratorios/index.html#internos) | Enlace a la sección, controles de comando y ayudas plegadas en Chrome. | Comandos conservados. |
| [12 · entrega](../../GIT%20y%20GITHUB/Laboratorios/index.html#entrega) | Enlace a la sección, controles de comando y ayudas plegadas en Chrome. | Comandos conservados. |

### Evaluaciones

| Recurso | Evidencia | Corrección |
| --- | --- | --- |
| [01 · fundamentos](../../GIT%20y%20GITHUB/Evaluaciones/fundamentos.html) | Cuadrícula, corrección del formulario y aprobación persistente en Chrome. | Cuadrícula recuperada. |
| [02 · intermedio](../../GIT%20y%20GITHUB/Evaluaciones/intermedio.html) | Cuadrícula, corrección del formulario y aprobación persistente en Chrome. | Cuadrícula recuperada. |
| [03 · avanzado](../../GIT%20y%20GITHUB/Evaluaciones/avanzado.html) | Cuadrícula, corrección del formulario y aprobación persistente en Chrome. | Cuadrícula recuperada. |

### M01 — revisión focal del módulo modelo (2026-12-01)

M01: el laboratorio de configuración aislada acredita la lectura de identidad local y global, el alcance `command` de `-c`, el nombre de rama inicial y la conservación del archivo global en dos repositorios temporales (Git 2.47.3, Linux). La presentación y el apunte se alinearon en `cd28236`, y el simulador rechaza terminales desconocidas en `303fe22`. La evidencia de ejecución del estudiante sigue siendo individual; las pruebas de mantenimiento no acreditan su dominio. P01 completo queda tras M04.


## M02 · Ampliación de transferencia (2026-12-03)

- 07A · Interpretación de estados: Predice y reproduce estados combinados.
- 07B · Construcción de commits atómicos: Separa modificaciones según su propósito.
- 07C · Inspección de instantáneas: Contrasta disco, índice y HEAD.
- 07D · Diagnóstico de un repositorio desordenado: Organiza cambios sin perder información.
- 07E · Auditoría de archivos rastreados: Corrige exclusiones y comprueba el historial.
- P09 · Sistema de documentación versionada: Construye un manual con commits atómicos y borradores excluidos. Evidencia mediante rúbrica y Git real.
- P10 · Auditoría de un repositorio desorganizado: Inspecciona cambios mezclados y entrega solo los autorizados. Evidencia mediante rúbrica y Git real.

Los 27 ejercicios y 10 proyectos conservan los identificadores históricos. Las nuevas prácticas 07A–07E preceden a la evaluación de Fundamentos; P09–P10 son accesibles desde M02 y la exhibición. Verificación CI pendiente.


## 2026-12-03 · Ampliación M03

Base fac7804: CI y despliegue exitosos. Se incorporan 05A–05E y P11–P12, con correctores, guías, rúbricas, progreso local, catálogo, navegación y documentación offline. Evaluación de Fundamentos ampliada a 14 preguntas y 8 casos prácticos. Inventario: 32 ejercicios, 12 proyectos. Se añaden comprobaciones de Git real y navegador. Validación de este lote pendiente; la integración divergente corresponde a M04. No se certifica todavía el dominio del estudiante.


## 2026-12-03 · Ampliación M04

Se incorporan 06A–06F y P13–P14 en Fundamentos, con prácticas reproducibles en Git Bash, corrector, guías, rúbricas y evidencias. Se reorganiza la secuencia de M02–M04 manteniendo los identificadores históricos. Evaluación de Fundamentos: 18 preguntas y 9 casos. Inventario previsto: 38 ejercicios, 14 proyectos. Se añaden pruebas reales de referencias e integración. Validación CI pendiente; no se declara cierre definitivo.
