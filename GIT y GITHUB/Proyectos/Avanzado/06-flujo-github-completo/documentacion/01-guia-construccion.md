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
    git init --bare remoto.git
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
    git init --bare remoto.git && git init -b main entrega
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
```bash
printf ".env\n*.log\n" > .gitignore
printf "# Servicio\n" > README.md
printf "ok=true\n" > servicio.txt
git check-ignore -v .gitignore servicio.txt || true
git add .gitignore README.md servicio.txt
git commit -m "feat: entrega inicial del servicio"
git tag -a v1.0.0 -m "Publicación v1.0.0"
git remote add origin ../remoto.git
git push -u origin main --follow-tags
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
- **Esperado:** `git ls-remote --tags origin` lista `refs/tags/v1.0.0`.
- **Error frecuente:** crear tags con `git tag` y ejecutar `git push` sin `--follow-tags` (los tags quedan solo en local).
- **Pista:** si `git check-ignore -v .env` no devuelve nada, revisa la ortografía del patrón en `.gitignore`.

## 7. Solucionario separado, rúbrica y retos
- **Solucionario:** Publicación inicial con `git tag -a v1.0.0` + `git push -u origin main --follow-tags`; ante fallo en rama compartida, `git revert <hash>` crea un nuevo commit inverso y preserva la trazabilidad.
- **Rúbrica:** (1) Kit `.gitignore` + `README` generado; (2) Revisión y CI superados en simulador; (3) Publicación con `--follow-tags` verificada en `remoto.git`; (4) Rollback seguro mediante `revert` o `hotfix`.
- **Reto:** comprueba con `git log --oneline --decorate` cómo `v1.0.0` y `v1.0.1` quedan anclados a sus commits exactos.
- **Ampliación opcional (tras estudiar JS):** consulta `actividad.js` y `Recursos/JS/git-workflow.js`.
- **Referencias:** [git-push](https://git-scm.com/docs/git-push) · [git-revert](https://git-scm.com/docs/git-revert) · [SemVer](https://semver.org/)
