# Proyecto 03 · Simulador de Git Flow (Guía Completa)

> **Nivel:** Intermedio (tras completar el Módulo 09: Flujos de trabajo y versionado)  
> **Duración estimada:** 60 min  
> **Modalidad:** Autónomo y **100 % offline** (**no requiere conocimientos de HTML, CSS ni JavaScript**).

---

## 1. Objetivos y prerrequisitos
- **Objetivos:** Comparar políticas de ramas (**Git Flow**, **GitHub Flow** y **Trunk-Based**), ejecutar ciclos de `feature/*`, `release/*` y `hotfix/*`, y etiquetar entregas con tags anotados SemVer (`git tag -a`).
- **Prerrequisitos:** Módulos `04`–`09` (ramas, merge, conflictos, PRs, flujos y SemVer).

## 2. Escenario real y herramientas necesarias
- **Escenario real:** Tu equipo mantiene una versión estable en producción (`main`) mientras desarrolla la siguiente versión (`develop`). Debes simular la entrega de una funcionalidad, una rama de `release` y un `hotfix` de emergencia.
- **Herramientas:** Navegador (simulador `index.html`), Git instalado (`git --version`) y terminal PowerShell o Git Bash.

## 3. Preparación segura del entorno

### Windows PowerShell 5.1
```powershell
$lab = Join-Path $env:TEMP ("proj03-" + [guid]::NewGuid().ToString("N"))
$dir = New-Item -ItemType Directory -Path $lab -ErrorAction Stop
if (Test-Path $dir.FullName -PathType Container) {
    Set-Location $dir.FullName
    git init -b main
    if ($LASTEXITCODE -ne 0) { throw "Error inicializando repositorio" }
    git config --local user.name "Release Manager"
    git config --local user.email "release@ejemplo.local"
}
```

### Git Bash
```bash
lab=$(mktemp -d -t proj03-XXXXXX)
if [ -d "$lab" ]; then
    cd "$lab" || exit 1
    git init -b main
    git config --local user.name "Release Manager"
    git config --local user.email "release@ejemplo.local"
fi
```

## 4. Estructura esperada de ramas
```text
main       ──●──────────────────● (v1.1.0) ──● (v1.1.1 hotfix)
              \                /            /
develop        ●── feature/x ─●─ release ──●
```

## 5. Desarrollo por etapas y comandos completos

Los comandos Git se ejecutan igual en PowerShell 5.1 y Git Bash. Copia cada línea después de comprobar la salida anterior.
```bash
# 1. Base estable en main (v1.0.0) y rama develop
git commit --allow-empty -m "chore: inicio v1.0.0"
git tag -a v1.0.0 -m "Versión inicial 1.0.0"
git switch -c develop

# 2. Funcionalidad en feature/login e integración a develop
git switch -c feature/login
git commit --allow-empty -m "feat: agrega login"
git switch develop
git merge --no-ff feature/login -m "merge: integra feature/login en develop"

# 3. Preparar release/1.1.0 y publicar en main con tag anotado
git switch -c release/1.1.0
git commit --allow-empty -m "chore: prepara la version 1.1.0"
git switch main
git merge --no-ff release/1.1.0 -m "release: v1.1.0"
git tag -a v1.1.0 -m "Release 1.1.0"
git switch develop
git merge --no-ff release/1.1.0 -m "chore: sincroniza release/1.1.0 en develop"
git log --oneline --graph --all
git tag --list
git cat-file -t v1.1.0
```

- `--allow-empty`: permite practicar grafos de ramas en laboratorio sin crear archivos adicionales.
- `--no-ff`: conserva el commit de integración para distinguir el ciclo de cada rama en `git log --graph`.
- `git tag -a v1.1.0 -m "..."`: crea una etiqueta anotada (objeto con autor, fecha y mensaje) asociada al commit de entrega; no es inmutable por defecto (puede moverse con `-f` o borrarse con `-d` salvo reglas de protección en el servidor, y requiere firma `-s` para verificación criptográfica).

## 6. Diagrama del flujo Git Flow
```mermaid
flowchart LR
    A["main (v1.0.0)"] --> B["develop"]
    B --> C["feature/* -> merge en develop"]
    C --> D["release/1.1.0 -> merge en main + tag v1.1.0"]
    D --> E["hotfix/* -> merge en main + develop"]
```

## 7. Resultados esperados, puntos de verificación y errores frecuentes
- **Verificación:** `git log --oneline --graph --decorate --all` muestra `tag: v1.0.0` y `tag: v1.1.0` sobre `main`.
- **Error frecuente:** aplicar un `hotfix/*` solo en `main` y olvidar fusionarlo de vuelta en `develop` (el bug reaparece en la próxima release).
- **Pista:** en `index.html`, prueba también publicar sin integrar para observar la regla de bloqueo.

## 8. Solucionario separado, rúbrica y retos
- **Solucionario:** `main` y `develop` integran la punta de `release/1.1.0` en dos merges. Sus hashes difieren porque tienen padres distintos. La etiqueta `v1.1.0` se crea sobre la integración en `main`. Examina el grafo antes de borrar ramas temporales con `git branch -d`.
- **Reto:** simula `hotfix/1.1.1` desde `main` y etiquétalo como `v1.1.1`.
- **Ampliación opcional (tras estudiar JS):** consulta `actividad.js` y `Recursos/JS/git-simulator.js`.
- **Referencias:** [git-branch](https://git-scm.com/docs/git-branch) · [git-tag](https://git-scm.com/docs/git-tag) · [git-merge](https://git-scm.com/docs/git-merge)

**Aprobación:** cumple los 3 criterios del [archivo de evaluación](../rubrica.json). Entrega las salidas de Git indicadas y explica qué prueban. El simulador sirve para ensayar las decisiones de Git. Su implementación web es una ampliación voluntaria.
