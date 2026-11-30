# 08. Pull Requests y Colaboración — Git y GitHub

> **Nivel:** Intermedio (Módulo 08 de 13)  
> **Duración estimada:** 60–75 min  
> **Prerrequisitos:** Haber completado los **Módulos 01–07** (ramas, remotos, conflictos, `rebase` privado). **No requiere conocimientos previos de HTML, CSS ni JavaScript.**

---

## 1. Objetivos de aprendizaje y mapa de alcance

Al terminar este módulo serás capaz de:
1. Explicar qué es un **Pull Request (PR)** como espacio de revisión técnica, trazabilidad de Issues y validación de pruebas antes de integrar a `main`.
2. Abrir un PR limpio (rama enfocada, descripción con evidencia, enlace automático de cierre `Closes #N` y checklist de verificación).
3. Distinguir entre **resolver una conversación** (atender un comentario con código nuevo), **aprobar la revisión** (decisión de otro revisor) y **cumplir los checks de CI**.
4. Elegir entre **Merge commit**, **Squash and merge** y **Rebase and merge** según la política del equipo.

### Clasificación de alcance del módulo

| Categoría | Conceptos en este módulo |
|---|---|
| **Obligatorio** | Ciclo Rama → Commit → Push → PR → Revisión → Merge, `Draft PR`, enlace a Issues (`Closes #N`, `Fixes #N`, `Resolves #N`), protección de rama (`main`), roles (`Autor` vs `Revisor`), diferencia entre resolver comentario y aprobar PR |
| **Introducción conceptual** | Estrategias de integración en GitHub (*Merge commit*, *Squash and merge*, *Rebase and merge*), `CODEOWNERS` y colaboración mediante *Fork* (`upstream`) |
| **Ampliación opcional** | Plantillas `.github/PULL_REQUEST_TEMPLATE.md` y GitHub CLI (`gh pr create`) |
| **Contenido de módulos posteriores** | Flujos de versionado y SemVer (Módulo 09), automatización de checks con GitHub Actions (Módulo 12) |

---

## 2. ¿Qué es un Pull Request y por qué protege `main`?

Un **Pull Request (PR)** es una solicitud formal para integrar los commits de una rama de trabajo (`feat/login`) hacia una rama destino (`main`). Permite:
- Revisar línea por línea el `diff` antes de que llegue a `main`.
- Ejecutar verificaciones automáticas (CI).
- Conectar el cambio con el problema que resuelve mediante palabras clave (`Closes #35`, `Fixes #35`, `Resolves #35`), cerrando el Issue automáticamente cuando el PR se integra en la rama predeterminada.

> **Analogía:** Un PR es la sala de revisión previa a publicar un artículo: el autor entrega su borrador, los revisores dejan comentarios específicos y las pruebas verifican ortografía antes de pasarlo a imprenta (`main`).

---

## 3. Reglas clave de revisión y estados de un PR

- **Resolver conversación ≠ Aprobar:** Cuando el revisor solicita cambios, el autor realiza un commit nuevo, responde explicando cómo atendió la observación y marca la conversación como resuelta. Aun así, **el revisor debe aprobar explícitamente** la nueva revisión.
- **Un commit nuevo reinicia la confianza:** Al hacer `push` de cambios nuevos al PR, las comprobaciones de CI deben volver a pasar sobre el commit más reciente.
- **Draft PR (Borrador):** Útil para pedir orientación temprana cuando el trabajo aún no está listo para integrarse.

---

## 4. Tres formas de integrar un Pull Request en GitHub

| Método | Qué deja en `main` | Cuándo conviene |
|---|---|---|
| **Create a merge commit** (`--no-ff`) | Conserva todos los commits de la rama y añade un commit de mezcla | Cuando interesa conservar el detalle histórico completo de cada paso |
| **Squash and merge** | Compacta todos los commits del PR en **un solo commit** en `main` | Ideal cuando la rama tuvo muchos commits pequeños y se busca un `main` limpio |
| **Rebase and merge** | Reaplica los commits del PR linealmente sobre `main` | Cuando cada commit del PR ya es limpio, atómico y se desea historia lineal |

---

## 5. Diagrama del ciclo de Pull Request

```mermaid
flowchart TD
    A["Issue #35 asignado"] --> B["Rama corta feat/issue-35 desde main"]
    B --> C["Commits + Push + Abrir PR (Closes #35)"]
    C --> D["Checks automáticos (CI) + Revisión"]
    D --> E{"¿Cambios solicitados?"}
    E -- "Sí" --> F["Autor corrige, hace push y responde comentario"]
    F --> D
    E -- "No (aprobado + CI verde)" --> G["Integrar a main y borrar rama"]
```

---

## 6. Errores frecuentes y buenas prácticas

### Errores frecuentes
1. **Abrir PRs gigantes con 40 archivos de 5 tareas distintas:** dificulta la revisión y oculta errores.
2. **Suponer que `Closes #35` cierra el issue en cualquier rama:** GitHub solo cierra automáticamente cuando el PR se integra en la **rama predeterminada** (habitualmente `main`).
3. **Auto-aprobarse o desactivar checks para acelerar:** rompe la trazabilidad y el control de calidad.

### Buenas prácticas
- Mantén PRs pequeños, enfocados en un solo Issue o objetivo.
- Incluye en la descripción: **qué cambia**, **por qué**, **cómo se verificó** y **`Closes #N`**.
- Borra la rama remota después de integrar para mantener limpio el repositorio.

---

## 7. Laboratorio real seguro paso a paso (*offline* con `--bare`)

Puedes practicar la preparación completa de un PR y la simulación de revisión entre dos clones locales (`autor` y `revisor`) sin internet:

### Opción A — Windows PowerShell 5.1
```powershell
$ErrorActionPreference = 'Stop'
$lab = Join-Path $env:TEMP ("lab-git-pr-" + [guid]::NewGuid().ToString("N"))
New-Item -ItemType Directory -Path $lab | Out-Null

git init --bare --initial-branch=main (Join-Path $lab "remoto.git")
git clone (Join-Path $lab "remoto.git") (Join-Path $lab "autor")
Set-Location (Join-Path $lab "autor")
git config --local user.name "Autor"
git config --local user.email "autor@ejemplo.local"
git checkout -b main
Set-Content -Path "README.md" -Value "# App" -Encoding utf8
git add README.md
git commit -m "chore: base"
git push -u origin main

# 1. Autor abre rama de tarea, hace commit y publica
git switch -c feat/issue-35
Set-Content -Path "estado.txt" -Value "listo" -Encoding utf8
git add estado.txt
git commit -m "feat: agrega estado (Closes #35)"
git push -u origin feat/issue-35

# 2. Revisor clona en otra carpeta, hace fetch e inspecciona el diff antes de aprobar
Set-Location $lab
git clone (Join-Path $lab "remoto.git") (Join-Path $lab "revisor")
Set-Location (Join-Path $lab "revisor")
git config --local user.name "Revisor"
git config --local user.email "revisor@ejemplo.local"
git fetch origin
git diff origin/main..origin/feat/issue-35
git switch main
git merge --no-ff origin/feat/issue-35 -m "Merge PR #1: Closes #35"
git push origin main
git log --oneline --graph
```

### Opción B — Git Bash / Linux / macOS
```bash
set -e
lab="$(mktemp -d)"

git init --bare --initial-branch=main "$lab/remoto.git"
git clone "$lab/remoto.git" "$lab/autor"
cd "$lab/autor"
git config --local user.name "Autor"
git config --local user.email "autor@ejemplo.local"
git checkout -b main
printf "# App\n" > README.md
git add README.md
git commit -m "chore: base"
git push -u origin main

# 1. Rama de PR
git switch -c feat/issue-35
printf "listo\n" > estado.txt
git add estado.txt
git commit -m "feat: agrega estado (Closes #35)"
git push -u origin feat/issue-35

# 2. Revisión e integración por el mantenedor
git clone "$lab/remoto.git" "$lab/revisor"
cd "$lab/revisor"
git config --local user.name "Revisor"
git config --local user.email "revisor@ejemplo.local"
git fetch origin
git diff origin/main..origin/feat/issue-35
git switch main
git merge --no-ff origin/feat/issue-35 -m "Merge PR #1: Closes #35"
git push origin main
git log --oneline --graph
```

---

## 7B. Práctica guiada en GitHub real: Issue, PR, Revisión y Protección de rama (requiere internet)

En tu repositorio real de práctica en GitHub (sin requerir conocimientos de programación web):

1. **Crea un Issue:** entra a la pestaña **Issues → New issue**, escribe un título claro (ej. `docs: mejorar guía de uso`) y anota su número (ej. `#1`).
2. **Publica una rama desde tu terminal:**
   ```bash
   git switch -c feat/issue-1
   # Edita o crea un archivo de texto / README.md y confirma el cambio
   git add README.md
   git commit -m "docs: actualiza README (Closes #1)"
   git push -u origin feat/issue-1
   ```
3. **Abre el Pull Request:** en GitHub pulsa **Compare & pull request**, incluye `Closes #1` en la descripción, verifica la pestaña **Files changed** y, si colaboras con otra cuenta, solicita revisión (*Reviewers*).
4. **Revisión y protección de rama (según disponibilidad de tu plan/repositorio):** en **Settings → Branches / Rulesets**, puedes activar protección sobre `main` (por ejemplo, requerir Pull Request y aprobaciones antes de fusionar en repositorios públicos o planes compatibles).
5. **Integra y verifica:** fusiona el PR desde GitHub y confirma que el Issue `#1` pasó automáticamente a estado **Closed**.

---

## 8. Ejercicios, retos y autoevaluación

1. **Verificación:** Un revisor pidió cambios en tu PR. Subiste un commit nuevo y marcaste la conversación como resuelta. ¿Ya puedes fusionar el PR aunque la aprobación previa haya quedado obsoleta o pendiente?
2. **Reto práctico:** En el módulo interactivo 08, practica en el simulador el flujo completo con los roles `Líder` → `Autor` → `Revisor` → `Líder` pasando por una solicitud de cambios.
3. **Autoevaluación:**
   - Menciona tres palabras clave válidas en GitHub para cerrar automáticamente el Issue `#42` al fusionar un PR.
   - ¿Qué diferencia hay entre *Squash and merge* y *Merge commit*?

---

## 9. Solucionario separado

- **Pregunta 1:** No. Marcar una conversación como resuelta no sustituye la **aprobación** del revisor ni los checks de CI sobre el nuevo commit publicado.
- **Reto 2:** El flujo exige `issue` → `assign` → `branch` → `edit`/`stage`/`commit`/`push` → `request` → `changes` → nuevo commit + `push` + `reply` → `approve` + `ci` → `merge`.
- **Autoevaluación 3:** `Closes #42`, `Fixes #42` y `Resolves #42`. *Squash and merge* agrupa todos los commits del PR en uno solo en `main`; *Merge commit* preserva el historial individual de la rama y añade un commit de fusión de dos padres.

---

## 10. Resumen, hoja de referencia y referencias oficiales

| Concepto / Comando | Finalidad |
|---|---|
| `git diff origin/main..origin/feat/x` | Revisa el cambio completo que introduce un PR |
| `Closes #N` / `Fixes #N` / `Resolves #N` | Enlaza y cierra un Issue al integrar en la rama por defecto |
| `Squash and merge` | Compacta commits de la rama en un solo commit limpio |
| `Draft PR` | Comparte avance temprano sin habilitar integración final |

- [Documentación oficial de GitHub — About pull requests](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests)
- [Documentación oficial de GitHub — Linking a pull request to an issue](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/linking-a-pull-request-to-an-issue)
- Práctica interactiva asociada: [Proyecto 04 — GitHub Team Collaboration Studio](../../Proyectos/Intermedio/04-github-team-collaboration-studio/index.html)

## Ampliación de dominio: Revisión profesional

Un fork es otro repositorio y una rama interna comparte repositorio. Un PR propone cambios entre referencias. Revisión, checks y permiso de integración son condiciones distintas. Merge commit conserva ambas líneas, squash crea un commit de conjunto y rebase and merge reaplica commits.

```bash
git diff origin/main...HEAD
```

**Reto autónomo:** En dos clones locales, publica `docs/manual`, una rama que elimina por error una sección requerida del README. El revisor ejecuta fetch y compara el cambio; redacta una revisión accionable y verifica la corrección publicada.

Utiliza el entorno temporal de la guía. Los comandos Git son comunes a PowerShell y Git Bash; crea o edita los archivos con tu editor. Ejecuta una línea por vez y detente ante errores.

### Pistas progresivas

1. **Conceptual.** La revisión se aplica al SHA comprobado. Un push nuevo cambia la referencia revisada.
2. **Herramienta.** Desde el clon revisor usa `git fetch origin` y `git diff origin/main...origin/docs/manual`.
3. **Procedimiento.** Registra el primer SHA, señala la sección ausente y verifica el SHA y el diff de la revisión corregida.

### Solución razonada y criterio de aprobación

Identifica archivo, requisito incumplido, impacto y prueba. El autor publica un nuevo commit; el revisor revisa el nuevo SHA. Un remoto bare no crea PR web: para practicar aprobaciones y protecciones reales usa una cuenta y repositorio autorizados, con conexión.

Entrega evidencias equivalentes y explica por qué son correctas. [Referencia oficial](https://git-scm.com/docs/git-diff).
