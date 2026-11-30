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
├── .gitignore      # Reglas *.log, .env, !.env.example
├── .env.example    # Plantilla visible y rastreada
├── .env            # Secreto local ignorado
└── app.txt         # Archivo de trabajo para commits SemVer
```

### Etapa 1 — Simulador visual en `index.html`
1. Abre `index.html`, prueba `*.log`, `.env` y `!.env.example`.
2. Observa la diferencia entre **Ignorado**, **Visible** y **Rastreado**.
3. Introduce mensajes `fix: ...`, `feat: ...` y `feat!: ...` para comprobar el salto SemVer desde `1.0.0`.

### Etapa 2 — Verificación real en terminal (`git check-ignore` y `git rm --cached`)
- `git check-ignore -v <ruta>`: muestra exactamente qué archivo y línea de `.gitignore` excluye una ruta.
- `git rm --cached .env`: saca `.env` del índice sin borrarlo de tu carpeta si se confirmó por error antes de `.gitignore`.

```bash
printf ".env\n*.log\n" > .gitignore
printf "TOKEN=COLOCA_TU_TOKEN_LOCAL\n" > .env.example
printf "TOKEN=DEMO_FICTICIO_000\n" > .env
printf "app=v1\n" > app.txt
git add .gitignore .env.example app.txt
git commit -m "feat: agrega plantilla .env.example y app inicial"
git check-ignore -v .env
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
| Reglas y excepciones `.gitignore` | `git check-ignore -v .env` e `index.html` muestran exclusión correcta |
| Limpieza de rastreo previo | `git ls-files` no lista `.env` tras `git rm --cached` |
| Conventional Commits y SemVer | `git log --oneline` y cálculo en `index.html` coinciden en `PATCH/MINOR/MAJOR` |

- **Reto adicional:** crea una subcarpeta `logs/` con `.gitignore` propio e investiga cómo interactúa con la raíz.
- **Ampliación opcional (tras estudiar JS):** consulta `actividad.js` y `Recursos/JS/git-inspector.js`.
- **Referencias oficiales:** [gitignore](https://git-scm.com/docs/gitignore) · [git-check-ignore](https://git-scm.com/docs/git-check-ignore) · [Conventional Commits](https://www.conventionalcommits.org/)
