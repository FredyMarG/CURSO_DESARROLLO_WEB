# Proyecto 05 · Git Rescue Center (Guía Completa)

> **Nivel:** Avanzado (tras completar los Módulos 06 y 10: Deshacer cambios, Stash, Reflog, Bisect y Worktree)  
> **Duración estimada:** 60 min  
> **Modalidad:** Autónomo y **100 % offline** (**no requiere conocimientos de HTML, CSS ni JavaScript**).

---

## 1. Objetivos y prerrequisitos
- **Objetivos:** Diagnosticar **9 incidentes críticos** (eliminación preparada, commits perdidos tras `reset --hard`, *detached HEAD*, push rechazado, rebase interrumpido) conservando la evidencia inicial y final, y reproducir rescates seguros con `git reflog` en carpeta temporal.
- **Prerrequisitos:** Módulos `01`–`10` (especialmente `06` deshacer/stash/reflog y `07` rebase).

## 2. Escenario real y herramientas necesarias
- **Escenario real:** Un compañero ejecutó `git reset --hard` antes de publicar o dejó un rebase a medias. Tu misión es diagnosticar sin destruir más historial y restaurar las referencias correctas.
- **Herramientas:** Navegador (`index.html`), Git instalado (`git --version`) y terminal PowerShell o Git Bash.

## 3. Preparación segura del entorno

### Windows PowerShell 5.1
```powershell
$lab = Join-Path $env:TEMP ("proj05-" + [guid]::NewGuid().ToString("N"))
$dir = New-Item -ItemType Directory -Path $lab -ErrorAction Stop
if (Test-Path $dir.FullName -PathType Container) {
    Set-Location $dir.FullName
    git init -b main
    if ($LASTEXITCODE -ne 0) { throw "Error inicializando repositorio" }
    git config --local user.name "Rescate Git"
    git config --local user.email "rescate@ejemplo.local"
}
```

### Git Bash
```bash
lab=$(mktemp -d -t proj05-XXXXXX)
if [ -d "$lab" ]; then
    cd "$lab" || exit 1
    git init -b main
    git config --local user.name "Rescate Git"
    git config --local user.email "rescate@ejemplo.local"
fi
```

## 4. Estructura de diagnóstico y desarrollo por etapas
1. **Centro de incidentes (`index.html`):** resuelve los 9 casos comparando **Estado inicial** vs **Estado final**.
2. **Práctica real de rescate con `git reflog`:**
**PowerShell 5.1**

```powershell
Set-Content -LiteralPath app.txt -Value 'v1' -Encoding ASCII -ErrorAction Stop
git add app.txt
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git commit -m "feat: v1"
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
Set-Content -LiteralPath app.txt -Value 'v2' -Encoding ASCII -ErrorAction Stop
git add app.txt
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git commit -m "feat: v2 valiosa"
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git branch backup-rescate           # Respaldo preventivo opcional
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git reset --hard HEAD~1             # Simula pérdida accidental de v2
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git reflog -n 5                     # Localiza el hash donde estaba v2
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git switch -c rescate 'HEAD@{1}'    # Recupera v2 en una rama segura
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git log --oneline --all --decorate
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
```

**Git Bash**

```bash
printf "v1\n" > app.txt && git add app.txt && git commit -m "feat: v1"
printf "v2\n" > app.txt && git add app.txt && git commit -m "feat: v2 valiosa"
git branch backup-rescate           # Respaldo preventivo opcional
git reset --hard HEAD~1             # Simula pérdida accidental de v2
git reflog -n 5                     # Localiza el hash donde estaba v2
git switch -c rescate 'HEAD@{1}'    # Recupera v2 en una rama segura
git log --oneline --all --decorate
```

- `git branch backup-rescate`: crea un puntero de seguridad antes de operar.
- `git reflog`: registra los movimientos locales de `HEAD` incluso tras `reset --hard`.
- `git restore --staged -- <ruta>`: saca del índice una eliminación o cambio preparado sin tocar el disco.

## 5. Diagrama de rescate no destructivo
```mermaid
flowchart TD
    A["1. Incidente detectado"] --> B["2. Diagnóstico: git status -s, git branch -vv, git reflog"]
    B --> C["3. Crear rama de respaldo (backup-rescate)"]
    C --> D["4. Recuperar según caso (restore / revert / reflog / rebase --abort)"]
    D --> E["5. Verificar contenido y grafo antes de borrar respaldo"]
```

## 6. Resultados esperados, errores frecuentes y pistas
- **Esperado:** `rescate` contiene `"feat: v2 valiosa"` íntegro en `app.txt`.
- **Error frecuente:** limpiar antes del diagnóstico. `git clean -fdx` puede borrar archivos no rastreados, incluidos ignorados. `git gc --prune=now` acelera la limpieza de objetos inalcanzables. Guarda un respaldo y verifica qué material puedes recuperar.
- **Pista:** los archivos nunca confirmados ni guardados en `stash` **no** aparecen en `reflog`; por eso `git stash -u` es clave antes de limpiar.

## 7. Solucionario separado, rúbrica y retos
- **Solucionario:** Ante `reset --hard`, `git reflog` expone `HEAD@{1}` (el commit previo); `git switch -c rescate <hash>` restaura la rama sin reescribir `main`.
- **Evidencias:** justifica la elección de operación para los nueve incidentes. En terminal, demuestra qué revisión conserva el respaldo y qué contenido recupera `rescate` mientras `main` mantiene su propia punta.
- **Reto:** provoca un conflicto en `git rebase`, resuélvelo parcialmente y practica `git rebase --abort` comprobando que vuelves al estado exacto previo.
- **Ampliación opcional (tras estudiar JS):** consulta `Recursos/JS/git-rescue.js`.
- **Referencias:** [git-reflog](https://git-scm.com/docs/git-reflog) · [git-restore](https://git-scm.com/docs/git-restore) · [git-reset](https://git-scm.com/docs/git-reset)

**Aprobación:** cumple los 3 criterios del [archivo de evaluación](../rubrica.json). Entrega las salidas de Git indicadas y explica qué prueban. El simulador sirve para ensayar las decisiones de Git. Su implementación web es una ampliación voluntaria.

## Modalidades semiguiada y autónoma — Recuperación de un incidente múltiple

**Prerrequisitos:** Módulos 01–10. Solo repositorios desechables.

**Contexto profesional:** Una rama perdió su último commit, hay un borrador guardado en stash y una revisión anterior introdujo una regresión. Recupera los datos y documenta el incidente sin destruir evidencia.

### Modalidad guiada

Completa las etapas anteriores y conserva la evidencia exigida por la rúbrica original.

### Modalidad semiguiada

Crea un historial de cinco commits de estado.txt con OK en los dos primeros y ERROR en los restantes. Guarda un borrador con stash -u y una rama respaldo. Simula la pérdida de la punta en una copia temporal. Recupera el commit y el borrador; identifica la primera revisión mala.

### Pistas progresivas

1. **Conceptual.** La punta perdida, el borrador y la regresión son problemas distintos. Conserva cada estado antes de mover referencias.
2. **Herramienta.** Consulta `git reflog`, `git stash list`, `git bisect` y `git cherry-pick`.
3. **Procedimiento.** Restituye primero la revisión valiosa. Usa la misma prueba en cada paso de bisect y conserva el stash hasta comprobar que el borrador volvió.

### Modalidad autónoma

Recibe un historial de prueba con una corrección aislada en hotfix y dos incidentes: pérdida de punta y regresión. Preserva referencias, recupera el trabajo, identifica el primer fallo y traslada solo la corrección necesaria. Entrega un informe de causa, recuperación y prevención.

Utiliza carpetas temporales desechables y datos ficticios. Ejecuta los comandos Git individualmente en PowerShell o Git Bash. Para crear o modificar archivos, utiliza tu editor; no necesitas aprender scripts de terminal avanzados.

### Entregables y rúbrica complementaria de dominio

Entrega el repositorio de práctica, las salidas de verificación, un informe de decisiones y los resultados finales. Excluye credenciales, datos personales y archivos innecesarios.

El commit perdido queda alcanzable por una rama; el borrador se recupera conservando copia de seguridad; se identifica la tercera revisión como primera mala en el historial definido; la corrección selectiva se aplica y se comprueba; el informe distingue hechos de hipótesis.

Cada requisito debe demostrarse mediante evidencia reproducible; si falta una evidencia, corrige y vuelve a comprobar. Esta valoración es manual y no sustituye la rúbrica original ni la nota del simulador.

### Solucionario de referencia (consulta después del intento)

Antes de reset crea una referencia respaldo y guarda cambios no confirmados. Usa reflog para localizar la punta anterior y git branch recuperado HASH para preservarla. Recupera stash con apply. Para bisect marca una revisión buena y otra mala, clasifica mediante el archivo y termina con bisect reset. Traslada el parche mediante cherry-pick del hash elegido; aborta si no puedes resolver un conflicto. No uses gc ni manipules .git manualmente.

Se admiten alternativas técnicamente válidas que satisfagan los requisitos y preserven la información.
