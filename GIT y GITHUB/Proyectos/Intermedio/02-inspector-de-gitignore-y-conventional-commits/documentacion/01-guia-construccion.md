# Proyecto 02 · Inspector de `.gitignore` y Conventional Commits (Guía Completa)

> **Nivel:** Intermedio (tras completar el Módulo 09: Flujos de trabajo y versionado)  
> **Duración estimada:** 45 min  
> **Modalidad:** Autónomo y **100 % offline** (**no requiere conocimientos de HTML, CSS ni JavaScript**).

---

## 1. Objetivos y prerrequisitos
- **Objetivos:** Predecir qué rutas ignora `.gitignore`, distinguir archivos no rastreados de archivos ya rastreados en el índice, redactar mensajes *Conventional Commits* válidos y calcular el incremento SemVer (`PATCH`, `MINOR`, `MAJOR`).
- **Prerrequisitos:** Módulos `02` (`.gitignore` y `git rm --cached`) y `09` (*Conventional Commits* y *SemVer*).

## 2. Escenario real y herramientas necesarias
- **Escenario real:** Tu equipo necesita automatizar notas de versión y evitar que archivos de registro (`*.log`) o credenciales locales (`.env`) se cuelen en entregas. Primero simularás las reglas en `index.html` y luego las comprobarás con Git real.
- **Herramientas:** Navegador (para `index.html`), Git instalado (`git --version`) y terminal PowerShell o Git Bash.

## 3. Preparación segura del entorno

### Windows PowerShell 5.1
```powershell
$lab = Join-Path $env:TEMP ("proj02-" + [guid]::NewGuid().ToString("N"))
$dir = New-Item -ItemType Directory -Path $lab -ErrorAction Stop
if (Test-Path $dir.FullName -PathType Container) {
    Set-Location $dir.FullName
    git init -b main
    if ($LASTEXITCODE -ne 0) { throw "Error inicializando repositorio" }
    git config --local user.name "Inspector Practica"
    git config --local user.email "inspector@ejemplo.local"
}
```

### Git Bash
```bash
lab=$(mktemp -d -t proj02-XXXXXX)
if [ -d "$lab" ]; then
    cd "$lab" || exit 1
    git init -b main
    git config --local user.name "Inspector Practica"
    git config --local user.email "inspector@ejemplo.local"
fi
```

## 4. Estructura esperada y desarrollo por etapas
```text
proj02-<id>/
├── .gitignore      # Reglas *.log, .env*, !.env.example
├── .env.example    # Plantilla visible y rastreada
├── .env            # Secreto local ignorado
└── app.txt         # Archivo de trabajo para commits SemVer
```

### Etapa 1 — Simulador visual en `index.html`
1. Abre `index.html` y prueba `*.log`, `.env*` y `!.env.example`. El comodín alcanza `.env.example` y la excepción posterior lo vuelve a incluir.
2. Observa la diferencia entre **Ignorado**, **Visible** y **Rastreado**.
3. Introduce mensajes `fix: ...`, `feat: ...` y `feat!: ...` para comprobar el salto SemVer desde `1.0.0`.

### Etapa 2 — Verificación real en terminal (`git check-ignore` y `git rm --cached`)
- `git check-ignore -v <ruta>` muestra archivo, línea y regla coincidente. `--no-index` consulta la regla sin filtrar rutas ya rastreadas. Una regla que empieza con `!` permite una ruta si su directorio aún es visible.
- `git ls-files -- legacy.log` consulta la ruta en el índice. `--` separa el comando y sus opciones del nombre del archivo. Compara la salida antes y después de retirar la ruta del índice.
- `git rm --cached -- legacy.log` saca la ruta del índice y conserva el archivo en la carpeta. Los tres commits con `--allow-empty` sirven para practicar la clasificación del mensaje sin inventar cambios de aplicación.

**PowerShell 5.1**

```powershell
Set-Content -LiteralPath legacy.log -Value 'dato de prueba' -Encoding ASCII -ErrorAction Stop
git add -- legacy.log
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git commit -m "chore: agrega archivo de prueba antes de las exclusiones"
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
Set-Content -LiteralPath .gitignore -Value '.env*', '!.env.example', '*.log' -Encoding ASCII -ErrorAction Stop
Set-Content -LiteralPath .env.example -Value 'TOKEN=COLOCA_TU_TOKEN_LOCAL' -Encoding ASCII -ErrorAction Stop
Set-Content -LiteralPath .env -Value 'TOKEN=DEMO_FICTICIO_000' -Encoding ASCII -ErrorAction Stop
Set-Content -LiteralPath app.txt -Value 'app=v1' -Encoding ASCII -ErrorAction Stop
git add .gitignore .env.example app.txt
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git commit -m "feat: agrega plantilla .env.example y app inicial"
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git check-ignore -v -- .env
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git check-ignore -v --no-index -- .env.example
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git ls-files -- legacy.log
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git rm --cached -- legacy.log
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git commit -m "chore: deja de rastrear el log de prueba"
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git ls-files -- legacy.log
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git status --short --ignored
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git commit --allow-empty -m "fix: ajusta un valor compatible"
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git commit --allow-empty -m "feat: añade una salida compatible"
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git commit --allow-empty -m "feat!: cambia el formato de salida"
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git log -3 --oneline
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
```

**Git Bash**

```bash
printf "dato de prueba\n" > legacy.log
git add -- legacy.log
git commit -m "chore: agrega archivo de prueba antes de las exclusiones"
printf ".env*\n!.env.example\n*.log\n" > .gitignore
printf "TOKEN=COLOCA_TU_TOKEN_LOCAL\n" > .env.example
printf "TOKEN=DEMO_FICTICIO_000\n" > .env
printf "app=v1\n" > app.txt
git add .gitignore .env.example app.txt
git commit -m "feat: agrega plantilla .env.example y app inicial"
git check-ignore -v -- .env
git check-ignore -v --no-index -- .env.example
git ls-files -- legacy.log
git rm --cached -- legacy.log
git commit -m "chore: deja de rastrear el log de prueba"
git ls-files -- legacy.log
git status --short --ignored
git commit --allow-empty -m "fix: ajusta un valor compatible"
git commit --allow-empty -m "feat: añade una salida compatible"
git commit --allow-empty -m "feat!: cambia el formato de salida"
git log -3 --oneline
```

## 5. Diagrama del proceso
```mermaid
flowchart LR
    A["1. Definir reglas en .gitignore"] --> B["2. Verificar con git check-ignore -v"]
    B --> C["3. Confirmar con feat: / fix: / feat!:"]
    C --> D["4. Calcular SemVer (MINOR / PATCH / MAJOR)"]
```

## 6. Resultados esperados, puntos de verificación y errores frecuentes
- **Esperado:** `.env` queda ignorado y `.env.example` queda rastreado gracias a la regla negada `!.env.example`.
- **Error frecuente:** añadir `.env` a `.gitignore` después de haber hecho `git commit` de `.env` y esperar que desaparezca solo.
- **Pista 1:** ejecuta `git ls-files` para comprobar qué archivos siguen realmente rastreados en el índice.

## 7. Solucionario separado
- Para sacar un `.env` ya confirmado: `git rm --cached .env` seguido de `git commit -m "chore: deja de rastrear .env"`.
- Impacto SemVer desde `1.0.0`: `fix:` → `1.0.1` (`PATCH`), `feat:` → `1.1.0` (`MINOR`), `feat!:` o `BREAKING CHANGE:` → `2.0.0` (`MAJOR`).

## 8. Rúbrica objetiva, evidencias y retos
| Criterio | Evidencia |
|---|---|
| Reglas y excepciones `.gitignore` | `git check-ignore -v -- .env` señala exclusión y `git check-ignore -v --no-index -- .env.example` muestra la negación |
| Limpieza de rastreo previo | `git ls-files -- legacy.log` queda vacío tras `git rm --cached` y `git status --short --ignored` muestra `!! legacy.log` |
| Conventional Commits y SemVer | `git log -3 --oneline` aporta los casos compatibles e incompatible. Evalúa cada uno desde la misma base `1.0.0`. |

- **Reto adicional:** crea una subcarpeta `logs/` con `.gitignore` propio e investiga cómo interactúa con la raíz.
- **Ampliación opcional (tras estudiar JS):** consulta `actividad.js` y `Recursos/JS/git-inspector.js`.
- **Referencias oficiales:** [gitignore](https://git-scm.com/docs/gitignore) · [git-check-ignore](https://git-scm.com/docs/git-check-ignore) · [Conventional Commits](https://www.conventionalcommits.org/)

**Aprobación:** cumple los 3 criterios del [archivo de evaluación](../rubrica.json). Entrega las salidas de Git indicadas y explica qué prueban. El simulador sirve para ensayar las decisiones de Git. Su implementación web es una ampliación voluntaria.

## Modalidades semiguiada y autónoma — Auditoría de exclusiones y versiones

**Prerrequisitos:** Módulos 01–09. No exige programar el inspector.

**Contexto profesional:** Un repositorio de documentación incluye logs, archivos temporales y una plantilla de configuración. Debes impedir que los residuos entren al historial sin excluir los archivos necesarios, y clasificar cambios compatibles e incompatibles.

### Modalidad guiada

Completa las etapas anteriores y conserva la evidencia exigida por la rúbrica original.

### Modalidad semiguiada

Crea un directorio logs con ruido.log y conservar.log. Prueba reglas de exclusión con una excepción; comprueba el comportamiento de una ruta previamente rastreada. Prepara commits con mensajes apropiados y calcula versiones desde 1.0.0.

### Pistas progresivas

1. **Conceptual.** Una excepción solo puede rescatar una ruta si Git todavía recorre su directorio. El patrón y el índice se comprueban por separado.
2. **Herramienta.** Usa `git check-ignore -v`, `git ls-files` y `git status --short --ignored`.
3. **Procedimiento.** Prueba la regla inicial, ajusta el alcance y retira el registro del índice conservando el archivo físico. Clasifica por separado los tres cambios SemVer.

### Modalidad autónoma

Recibes un repositorio desechable con un registro temporal rastreado y reglas demasiado amplias. Corrige el seguimiento sin borrar datos locales, conserva una excepción dentro de logs, entrega una política de mensajes y clasifica tres cambios independientes según compatibilidad.

Utiliza carpetas temporales desechables y datos ficticios. Ejecuta los comandos Git individualmente en PowerShell o Git Bash. Para crear o modificar archivos, utiliza tu editor; no necesitas aprender scripts de terminal avanzados.

### Entregables y rúbrica complementaria de dominio

Entrega el repositorio de práctica, las salidas de verificación, un informe de decisiones y los resultados finales. Excluye credenciales, datos personales y archivos innecesarios.

El registro temporal permanece en disco pero deja de rastrearse; el archivo permitido está versionado; las reglas coinciden con las salidas de Git; los incrementos PATCH, MINOR y MAJOR están justificados por compatibilidad.

Cada requisito debe demostrarse mediante evidencia reproducible; si falta una evidencia, corrige y vuelve a comprobar. Esta valoración es manual y no sustituye la rúbrica original ni la nota del simulador.

### Solucionario de referencia (consulta después del intento)

Ignorar logs/ impide reintroducir una ruta hija; usa logs/* seguido de !logs/conservar.log. Retira un archivo rastreado con git rm --cached -- ruta y confirma la retirada. Para cambios independientes desde 1.0.0: corrección compatible 1.0.1, opción compatible 1.1.0 y ruptura de interfaz pública 2.0.0. Los mensajes Conventional Commits ayudan a expresar intención, pero no sustituyen el análisis de compatibilidad.

Se admiten alternativas técnicamente válidas que satisfagan los requisitos y preserven la información.
