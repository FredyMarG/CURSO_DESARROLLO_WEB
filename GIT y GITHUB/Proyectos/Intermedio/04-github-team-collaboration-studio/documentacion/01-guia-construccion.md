# Proyecto 04 · GitHub Team Collaboration Studio (Guía Completa)

> **Nivel:** Intermedio (tras completar el Módulo 08: Pull requests y colaboración)  
> **Duración estimada:** 60 min  
> **Modalidad:** Autónomo y **100 % offline** (usa remoto local `--bare` y dos clones; **no requiere conocimientos de HTML, CSS ni JavaScript**).

---

## 1. Objetivos y prerrequisitos
- **Objetivos:** Coordinar un ciclo completo de Pull Request entre **Autor**, **Revisor** y **Líder**, comprobar reglas de protección de `main` (revisión + checks de CI), y reproducir la colaboración entre dos clones locales sincronizados con un remoto `--bare`.
- **Prerrequisitos:** Módulos `03`–`08` (remotos, ramas, conflictos, rebase y Pull Requests).

## 2. Escenario real y herramientas necesarias
- **Escenario real:** Trabajas en un equipo con rama `main` protegida. Ningún autor puede integrar código directamente; todo cambio parte de un *issue*, viaja en una rama `feat/*`, pasa revisión por pares y checks automáticos antes del `merge`.
- **Herramientas:** Navegador (`index.html`), Git instalado (`git --version`) y terminal PowerShell o Git Bash.

## 3. Preparación segura del entorno

### Windows PowerShell 5.1
```powershell
$base = Join-Path $env:TEMP ("proj04-" + [guid]::NewGuid().ToString("N"))
$dir = New-Item -ItemType Directory -Path $base -ErrorAction Stop
if (Test-Path $dir.FullName -PathType Container) {
    Set-Location $dir.FullName
    git init --bare --initial-branch=main remoto.git
    if ($LASTEXITCODE -ne 0) { throw "Error creando remoto bare" }
    git clone remoto.git clon-autor
    git clone remoto.git clon-revisor
}
```

### Git Bash
```bash
base=$(mktemp -d -t proj04-XXXXXX)
if [ -d "$base" ]; then
    cd "$base" || exit 1
    git init --bare --initial-branch=main remoto.git
    git clone remoto.git clon-autor
    git clone remoto.git clon-revisor
fi
```

## 4. Estructura esperada
```text
proj04-<id>/
├── remoto.git/      # Remoto central local (--bare)
├── clon-autor/      # Copia de trabajo del autor (rama feat/issue-1)
└── clon-revisor/    # Copia de trabajo del revisor (inspección y merge en main)
```

## 5. Desarrollo por etapas y comandos completos
1. **Simulador (`index.html`):** crea un *issue*, asígnalo, crea su rama, intenta integrar sin aprobación (verifica el bloqueo), luego aprueba la revisión + CI e integra en `main`.
2. **Terminal (Autor y Revisor):**
**PowerShell 5.1**

```powershell
# En clon-autor: preparar base inicial y publicar rama de trabajo
Set-Location clon-autor -ErrorAction Stop
git config --local user.name "Autor Equipo"
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git config --local user.email "autor@ejemplo.local"
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git commit --allow-empty -m "chore: base main"
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git push -u origin main
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git switch -c feat/issue-1
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
Set-Content -LiteralPath entrega.txt -Value 'cambio revisado' -Encoding ASCII -ErrorAction Stop
git add entrega.txt
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git commit -m "feat: implementa issue 1"
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git push -u origin feat/issue-1
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }

# En clon-revisor: descargar referencias, inspeccionar e integrar
Set-Location ../clon-revisor -ErrorAction Stop
git config --local user.name "Revisor Equipo"
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git config --local user.email "revisor@ejemplo.local"
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git fetch origin
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git diff origin/main..origin/feat/issue-1
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git switch --track origin/main
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git merge --no-ff origin/feat/issue-1 -m "merge: integra PR feat/issue-1"
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git push origin main
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git show -s --format=%P HEAD
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git rev-parse HEAD
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git ls-remote --heads origin main
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
```

**Git Bash**

```bash
# En clon-autor: preparar base inicial y publicar rama de trabajo
cd clon-autor
git config --local user.name "Autor Equipo"
git config --local user.email "autor@ejemplo.local"
git commit --allow-empty -m "chore: base main" && git push -u origin main
git switch -c feat/issue-1
printf "cambio revisado\n" > entrega.txt
git add entrega.txt && git commit -m "feat: implementa issue 1"
git push -u origin feat/issue-1

# En clon-revisor: descargar referencias, inspeccionar e integrar
cd ../clon-revisor
git config --local user.name "Revisor Equipo"
git config --local user.email "revisor@ejemplo.local"
git fetch origin
git diff origin/main..origin/feat/issue-1
git switch --track origin/main
git merge --no-ff origin/feat/issue-1 -m "merge: integra PR feat/issue-1"
git push origin main
git show -s --format=%P HEAD
git rev-parse HEAD
git ls-remote --heads origin main
```

- `git fetch origin`: descarga ramas remotas sin tocar tu carpeta de trabajo hasta que revises el cambio.
- `git diff origin/main..origin/feat/issue-1`: audita las diferencias exactas del PR antes de aprobar.

## 6. Diagrama de colaboración
```mermaid
flowchart LR
    A["1. Autor: rama feat/issue-1 + push"] --> B["2. Revisor: git fetch + git diff"]
    B --> C{"3. ¿Aprobado y CI verde?"}
    C -- "No" --> D["Bloqueado en main / solicitar cambios"]
    C -- "Sí" --> E["4. Merge en main + push a origin"]
```

## 7. Resultados esperados, errores frecuentes y pistas
- **Esperado:** `git -C clon-revisor log --oneline --graph` muestra el commit de merge preservando la rama `feat/issue-1`.
- **Error frecuente:** usar `git pull` a ciegas sin inspeccionar con `git fetch` + `git diff`.
- **Pista:** si el tablero de `index.html` bloquea el merge, revisa si ejecutaste tanto la aprobación del revisor como la verificación de CI sobre la revisión vigente.

## 8. Solucionario separado, rúbrica y retos
- **Solucionario:** El autor solo publica `feat/issue-1`; el revisor descarga con `git fetch origin`, revisa `git diff origin/main..origin/feat/issue-1` e integra en `main` con `--no-ff`.
- **Evidencias:** conserva la rama de trabajo publicada, el diff inspeccionado, los dos padres de la fusión y la punta remota. Explica por qué un PR queda bloqueado mientras falta una condición. Puedes observar el bloqueo en el simulador o en un repositorio propio de GitHub.
- **Reto:** añade un segundo commit en `clon-autor` después de una primera revisión y observa en `index.html` cómo los checks quedan invalidados hasta volver a verificar.
- **Ampliación opcional (tras estudiar JS):** consulta `Recursos/JS/git-workflow.js`.
- **Referencias:** [git-fetch](https://git-scm.com/docs/git-fetch) · [GitHub Pull Requests](https://docs.github.com/en/pull-requests)

**Aprobación:** cumple los 4 criterios del [archivo de evaluación](../rubrica.json). Entrega las salidas de Git indicadas y explica qué prueban. El simulador sirve para ensayar las decisiones de Git. Su implementación web es una ampliación voluntaria.

## Modalidades semiguiada y autónoma — Colaboración y revisión verificable

**Prerrequisitos:** Módulos 01–09. GitHub real es opcional y requiere cuenta y permiso.

**Contexto profesional:** Un autor modifica documentación y un revisor detecta que eliminó una advertencia importante. El equipo debe corregir la propuesta antes de integrar.

### Modalidad guiada

Completa las etapas anteriores y conserva la evidencia exigida por la rúbrica original.

### Modalidad semiguiada

Crea dos clones de un remoto bare. El autor publica una rama de propuesta. El revisor descarga y compara con main; registra una revisión accionable. El autor corrige y publica otra revisión. Verifica el nuevo SHA antes de integrar.

### Pistas progresivas

1. **Conceptual.** Una aprobación solo acredita el SHA revisado. Cambiar la propuesta obliga a comprobar la nueva revisión.
2. **Herramienta.** En el clon revisor usa `git fetch origin`, `git diff origin/main...origin/docs/propuesta` y `git rev-parse origin/docs/propuesta`. Adapta el nombre de rama al que publicaste.
3. **Procedimiento.** Detecta el requisito ausente, verifica la corrección en el segundo SHA y comprueba que el segundo padre del merge corresponde a lo revisado.

### Modalidad autónoma

Coordina dos contribuciones que afectan la misma sección. Resuelve la incompatibilidad conservando las intenciones válidas, registra revisión y evidencias, y entrega una integración reproducible. Si dispones de un repositorio autorizado, replica el proceso mediante PR real; de lo contrario declara que es una práctica local.

Utiliza carpetas temporales desechables y datos ficticios. Ejecuta los comandos Git individualmente en PowerShell o Git Bash. Para crear o modificar archivos, utiliza tu editor; no necesitas aprender scripts de terminal avanzados.

### Entregables y rúbrica complementaria de dominio

Entrega el repositorio de práctica, las salidas de verificación, un informe de decisiones y los resultados finales. Excluye credenciales, datos personales y archivos innecesarios.

El cambio se revisa antes de integrar; la observación especifica ruta, problema y verificación; la corrección conserva la advertencia; la revisión final se vincula al SHA correcto; no se afirma haber creado un PR real si solo se usó Git local.

Cada requisito debe demostrarse mediante evidencia reproducible; si falta una evidencia, corrige y vuelve a comprobar. Esta valoración es manual y no sustituye la rúbrica original ni la nota del simulador.

### Solucionario de referencia (consulta después del intento)

El revisor descarga la rama, inspecciona la diferencia desde el ancestro común y documenta un defecto verificable. El autor añade un commit correctivo y lo publica. El revisor vuelve a descargar y comprueba ese nuevo SHA. Integra solo cuando los requisitos acordados se cumplan. Los checks, aprobación y permiso de merge son condiciones separadas en GitHub.

Se admiten alternativas técnicamente válidas que satisfagan los requisitos y preserven la información.
