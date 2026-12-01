# Proyecto 06 · Flujo GitHub Completo (Guía Completa)

> **Nivel:** Avanzado (cierre integrador tras completar los Módulos 01–12)  
> **Duración estimada:** 75 min  
> **Modalidad:** Autónomo y **100 % offline** (usa remoto `--bare` local; **no requiere conocimientos de HTML, CSS ni JavaScript**).

---

## 1. Objetivos y prerrequisitos
- **Objetivos:** Integrar en un único flujo profesional `.gitignore`, *Conventional Commits*, revisión por roles, verificación de CI, publicación SemVer con tags anotados (`--follow-tags`), y respuesta controlada mediante *hotfix* o *rollback* con `git revert`.
- **Prerrequisitos:** Módulos `01`–`12` (incluyendo seguridad de secretos y lectura de CI/CD).

## 2. Escenario real y herramientas necesarias
- **Escenario real:** Eres responsable de la entrega `v1.0.0` de un servicio y de responder ante un fallo detectado inmediatamente después de publicar.
- **Herramientas:** Navegador (`index.html`), Git instalado (`git --version`) y terminal PowerShell o Git Bash.

## 3. Preparación segura del entorno

### Windows PowerShell 5.1
```powershell
$base = Join-Path $env:TEMP ("proj06-" + [guid]::NewGuid().ToString("N"))
$dir = New-Item -ItemType Directory -Path $base -ErrorAction Stop
if (Test-Path $dir.FullName -PathType Container) {
    Set-Location $dir.FullName
    git init --bare --initial-branch=main remoto.git
    if ($LASTEXITCODE -ne 0) { throw "Error creando remoto bare" }
    git init -b main entrega
    if ($LASTEXITCODE -ne 0) { throw "Error inicializando entrega" }
    Set-Location (Join-Path $dir.FullName "entrega")
    git config --local user.name "Entrega Pro"
    git config --local user.email "entrega@ejemplo.local"
}
```

### Git Bash
```bash
base=$(mktemp -d -t proj06-XXXXXX)
if [ -d "$base" ]; then
    cd "$base" || exit 1
    git init --bare --initial-branch=main remoto.git && git init -b main entrega
    cd "$base/entrega" || exit 1
    git config --local user.name "Entrega Pro"
    git config --local user.email "entrega@ejemplo.local"
fi
```

## 4. Estructura esperada y desarrollo por etapas
```text
proj06-<id>/
├── remoto.git/
└── entrega/
    ├── .gitignore     # Protege .env y *.log
    ├── README.md      # Documentación de la entrega
    └── servicio.txt   # Artefacto versionado
```

1. **Simulador (`index.html`):** genera `.gitignore` + `README.md` y completa el ciclo de entrega → publicación SemVer → `hotfix` / `rollback`.
2. **Terminal:**
**PowerShell 5.1**

```powershell
Set-Content -LiteralPath .gitignore -Value '.env', '*.log' -Encoding ASCII -ErrorAction Stop
Set-Content -LiteralPath README.md -Value '# Servicio' -Encoding ASCII -ErrorAction Stop
Set-Content -LiteralPath servicio.txt -Value 'ok=true' -Encoding ASCII -ErrorAction Stop
Set-Content -LiteralPath .env -Value 'DEMO_FICTICIO' -Encoding ASCII -ErrorAction Stop
git check-ignore -v -- .env
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git ls-files -- .env
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git add .gitignore README.md servicio.txt
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git commit -m "feat: entrega inicial del servicio"
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git tag -a v1.0.0 -m "Publicación v1.0.0"
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git remote add origin ../remoto.git
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git push -u origin main --follow-tags
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
Set-Content -LiteralPath servicio.txt -Value 'ok=false' -Encoding ASCII -ErrorAction Stop
git add -- servicio.txt
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git commit -m "fix: simula una corrección que falla"
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git push origin main
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git revert --no-edit HEAD
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git tag -a v1.0.1 -m "Restauración v1.0.1"
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git push origin main --follow-tags
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git ls-remote --tags origin
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git log -3 --oneline --decorate
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git show HEAD:servicio.txt
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
```

**Git Bash**

```bash
printf ".env\n*.log\n" > .gitignore
printf "# Servicio\n" > README.md
printf "ok=true\n" > servicio.txt
printf "DEMO_FICTICIO\n" > .env
git check-ignore -v -- .env
git ls-files -- .env
git add .gitignore README.md servicio.txt
git commit -m "feat: entrega inicial del servicio"
git tag -a v1.0.0 -m "Publicación v1.0.0"
git remote add origin ../remoto.git
git push -u origin main --follow-tags
printf "ok=false\n" > servicio.txt
git add -- servicio.txt
git commit -m "fix: simula una corrección que falla"
git push origin main
git revert --no-edit HEAD
git tag -a v1.0.1 -m "Restauración v1.0.1"
git push origin main --follow-tags
git ls-remote --tags origin
git log -3 --oneline --decorate
git show HEAD:servicio.txt
```

- `git push -u origin main --follow-tags`: publica la rama `main` junto con los tags anotados que apuntan a commits incluidos.
- Si tras publicar aparece un bug en un commit público, revierte con `git revert <hash>` y etiqueta `v1.0.1` en lugar de usar `git reset --hard`.

## 5. Diagrama de entrega y respuesta a incidentes
```mermaid
flowchart LR
    A["1. .gitignore + README + feat:"] --> B["2. Revisión + CI local"]
    B --> C["3. Merge en main + tag v1.0.0"]
    C --> D["4. git push --follow-tags"]
    D --> E{"5. ¿Fallo en producción?"}
    E -- "Sí" --> F["git revert o hotfix + tag v1.0.1"]
    E -- "No" --> G["Entrega estable"]
```

## 6. Resultados esperados, errores frecuentes y pistas
- **Esperado:** `git ls-remote --tags origin` lista `refs/tags/v1.0.0` y `refs/tags/v1.0.1`. `git show HEAD:servicio.txt` muestra `ok=true` y el log contiene la reversión y el commit revertido.
- **Error frecuente:** crear tags con `git tag` y ejecutar `git push` sin `--follow-tags` (los tags quedan solo en local).
- **Pista:** si `git check-ignore -v .env` no devuelve nada, revisa la ortografía del patrón en `.gitignore`.

## 7. Solucionario separado, rúbrica y retos
- **Solucionario:** Publicación inicial con `git tag -a v1.0.0` + `git push -u origin main --follow-tags`; ante fallo en rama compartida, `git revert <hash>` crea un nuevo commit inverso y preserva la trazabilidad.
- **Evidencias:** conserva las comprobaciones de exclusión, el historial del `revert` y las dos etiquetas publicadas. Justifica qué revisión recibió el check y por qué aprobar un PR y publicar una versión son decisiones distintas. El generador ofrece un ejemplo de archivos iniciales para ensayar.
- **Reto:** comprueba con `git log --oneline --decorate` cómo `v1.0.0` y `v1.0.1` quedan anclados a sus commits exactos.
- **Ampliación opcional (tras estudiar JS):** consulta `actividad.js` y `Recursos/JS/git-workflow.js`.
- **Referencias:** [git-push](https://git-scm.com/docs/git-push) · [git-revert](https://git-scm.com/docs/git-revert) · [SemVer](https://semver.org/)

**Aprobación:** cumple los 4 criterios del [archivo de evaluación](../rubrica.json). Entrega las salidas de Git indicadas y explica qué prueban. El simulador sirve para ensayar las decisiones de Git. Su implementación web es una ampliación voluntaria.

## Modalidades semiguiada y autónoma — Entrega profesional y auditoría de CI

**Prerrequisitos:** Módulos 01–12. Para comprobar enlaces en las modalidades semiguiada y autónoma, usa Node.js y el comprobador del módulo 12.

**Contexto profesional:** Un equipo publica un manual versionado. Una propuesta rompe un enlace, aparece un archivo sensible ficticio y una corrección urgente debe llegar después de la entrega.

### Modalidad guiada

Completa las etapas anteriores y conserva la evidencia exigida por la rúbrica original.

### Modalidad semiguiada

En una copia temporal prepara un cambio, comprueba archivos rastreados y ejecuta un validador existente. Provoca un enlace roto, registra el fallo y corrígelo. Clasifica el incremento de versión, revisa el cambio y etiqueta la revisión validada.

Desde la raíz de `CURSO_DESARROLLO_WEB`, ejecuta este comando en PowerShell o en Git Bash. Sustituye `RUTA_ABSOLUTA_DE_LA_COPIA_TEMPORAL` por la ruta de la práctica.

```text
node scripts/check-links.cjs --root "RUTA_ABSOLUTA_DE_LA_COPIA_TEMPORAL"
```

Para reproducir el fallo, incluye en `index.html` un enlace local a `manual.html` antes de crear ese destino. Conserva la salida que identifica el enlace roto y el código 1. Tras reparar e integrar el cambio, vuelve a ejecutar el comando y conserva el código 0 junto con el SHA de esa revisión.

### Pistas progresivas

1. **Conceptual.** Una entrega requiere evidencia de la revisión integrada. Una comprobación anterior no acredita el cambio posterior.
2. **Herramienta.** Usa `git diff --staged`, `git ls-files`, el validador preparado y `git rev-parse`.
3. **Procedimiento.** Registra el SHA y la salida fallida. Corrige e integra antes de volver a validar. Etiqueta solo la revisión que acabas de comprobar.

### Modalidad autónoma

Administra de forma autónoma un repositorio de documentación con dos aportes divergentes, un fallo de validación, un archivo ficticio que no debe rastrearse y una corrección posterior a la entrega. Entrega historial, decisiones de integración, evidencias de comprobaciones, versión y plan de recuperación.

Utiliza carpetas temporales desechables y datos ficticios. Ejecuta los comandos Git individualmente en PowerShell o Git Bash. Para crear o modificar archivos, utiliza tu editor; no necesitas aprender scripts de terminal avanzados.

### Entregables y rúbrica complementaria de dominio

Entrega el repositorio de práctica, las salidas de verificación, un informe de decisiones y los resultados finales. Excluye credenciales, datos personales y archivos innecesarios.

Ambos aportes válidos están integrados; el archivo ficticio no está en la entrega; el fallo se reproduce y desaparece tras corregirlo; la etiqueta corresponde a la revisión comprobada; la corrección posterior queda trazada; el informe distingue CI local, simulada y real.

Cada requisito debe demostrarse mediante evidencia reproducible; si falta una evidencia, corrige y vuelve a comprobar. Esta valoración es manual y no sustituye la rúbrica original ni la nota del simulador.

### Solucionario de referencia (consulta después del intento)

Inspecciona el índice antes de cada commit. Si un secreto real fue expuesto, revócalo primero; en esta práctica usa únicamente datos ficticios. Ejecuta el validador preparado antes y después de corregir el enlace y conserva su código de salida. Integra los cambios mediante una estrategia justificada, etiqueta el SHA comprobado y usa un nuevo commit correctivo para la entrega posterior. En GitHub real comprueba el SHA y el primer step fallido; no amplíes permisos innecesariamente.

Se admiten alternativas técnicamente válidas que satisfagan los requisitos y preserven la información.
