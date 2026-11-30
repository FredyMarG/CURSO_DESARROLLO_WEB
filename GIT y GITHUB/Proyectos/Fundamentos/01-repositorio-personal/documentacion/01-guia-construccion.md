# Proyecto 01 · Repositorio Personal (Guía Completa)

> **Nivel:** Fundamentos (tras completar los Módulos 01–04)  
> **Duración estimada:** 45–60 min  
> **Modalidad:** Autónomo y **100 % offline** (usa remoto local `--bare` en carpeta temporal; **no requiere HTML, CSS ni JavaScript**).

---

## 1. Objetivos y prerrequisitos
- **Objetivos:** Inicializar un repositorio limpio con `main`, configurar identidad exclusivamente `--local`, excluir archivos temporales con `.gitignore`, trabajar en una rama de documentación, integrar con `git merge --ff-only`, publicar en un remoto local `--bare` y verificar el historial en un segundo clon.
- **Prerrequisitos:** Módulos `01`–`04` (configuración local, staging area, remotos locales, ramas y merge) y Git `>= 2.28` (para `git init -b main`).

## 2. Escenario real y herramientas necesarias
- **Escenario real:** Vas a gestionar la documentación de tu portafolio personal en tu equipo antes de subirlo a la nube, asegurando que borradores (`notas.tmp`) nunca entren al historial y que todo cambio pase por una rama de trabajo y un respaldo remoto local.
- **Herramientas:** Git instalado (`git --version`), terminal **PowerShell 5.1+** o **Git Bash**, y editor de texto plano.

## 3. Preparación segura del entorno (PowerShell y Bash)

### En Windows PowerShell 5.1 (con GUID y comprobación `$LASTEXITCODE`)
```powershell
$base = Join-Path $env:TEMP ("proj01-" + [guid]::NewGuid().ToString("N"))
$dir = New-Item -ItemType Directory -Path $base -ErrorAction Stop
if (Test-Path $dir.FullName -PathType Container) {
    Set-Location $dir.FullName
    git init --bare --initial-branch=main remoto.git
    if ($LASTEXITCODE -ne 0) { throw "Error creando remoto bare" }
    git init -b main portafolio
    if ($LASTEXITCODE -ne 0) { throw "Error inicializando portafolio" }
    Set-Location (Join-Path $dir.FullName "portafolio")
    git config --local user.name "Estudiante Portafolio"
    git config --local user.email "portafolio@ejemplo.local"
}
```

### En Git Bash / Linux / macOS
```bash
base=$(mktemp -d -t proj01-XXXXXX)
if [ -d "$base" ]; then
    cd "$base" || exit 1
    git init --bare --initial-branch=main remoto.git && git init -b main portafolio
    cd "$base/portafolio" || exit 1
    git config --local user.name "Estudiante Portafolio"
    git config --local user.email "portafolio@ejemplo.local"
fi
```

## 4. Estructura esperada
```text
proj01-<id>/
├── remoto.git/          # Remoto bare local (sin working tree)
├── portafolio/          # Repositorio principal de trabajo
│   ├── .gitignore       # Contiene: *.tmp
│   ├── README.md        # Portada del portafolio
│   └── notas.tmp        # Borrador local NO rastreado
└── clon-verificacion/   # Segundo clon para auditar publicación
```

## 5. Desarrollo detallado por etapas y explicación de comandos

### Etapa 1 — Base inicial y `.gitignore`
- `git init --bare --initial-branch=main remoto.git`: `--bare` crea un repositorio remoto sin archivos de trabajo para recibir `push`.
- `git init -b main portafolio`: `-b main` fija la rama inicial en `main`.
- `git config --local ...`: guarda identidad solo en `.git/config` sin alterar tu `--global`.

**PowerShell:**
```powershell
Set-Content -Path ".gitignore" -Value "*.tmp"
Set-Content -Path "README.md" -Value "# Mi Portafolio"
Set-Content -Path "notas.tmp" -Value "borrador privado"
git status -s
git add .gitignore README.md
git diff --staged
git commit -m "chore: agrega README e ignore de temporales"
```

**Bash:**
```bash
printf "*.tmp\n" > .gitignore
printf "# Mi Portafolio\n" > README.md
printf "borrador privado\n" > notas.tmp
git status -s
git add .gitignore README.md
git diff --staged
git commit -m "chore: agrega README e ignore de temporales"
```

### Etapa 2 — Rama de documentación e integración `--ff-only`
- `git switch -c docs/bio`: crea y cambia a la rama `docs/bio` (Git `>= 2.23`).
- `git merge --ff-only docs/bio`: avanza `main` solo si es avance rápido limpio (sin crear merge commit innecesario).

**PowerShell 5.1**

```powershell
git switch -c docs/bio
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
Add-Content -LiteralPath README.md -Value 'Bio del portafolio' -Encoding ASCII -ErrorAction Stop
git add README.md
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git commit -m "docs: agrega biografía en README"
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git switch main
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
git merge --ff-only docs/bio
if ($LASTEXITCODE -ne 0) { throw "Detén la práctica y revisa el último comando Git." }
```

**Git Bash**

```bash
git switch -c docs/bio
printf "Bio del portafolio\n" >> README.md
git add README.md
git commit -m "docs: agrega biografía en README"
git switch main
git merge --ff-only docs/bio
```

### Etapa 3 — Publicación en remoto local y segundo clon

Los comandos siguientes son iguales en PowerShell y Git Bash. Ejecuta una línea a la vez y detente si Git devuelve un error.
- `git remote add origin ../remoto.git`: vincula el remoto local `origin`.
- `git push -u origin main`: publica `main` y configura seguimiento (`-u`).

```bash
git remote add origin ../remoto.git
git push -u origin main
git branch -vv
cd ..
git clone remoto.git clon-verificacion
git -C clon-verificacion log --oneline
git -C clon-verificacion branch --show-current
git -C clon-verificacion ls-files -- notas.tmp
```

## 6. Diagrama del flujo del proyecto
```mermaid
flowchart LR
    A["1. Crear remoto.git (--bare) y portafolio (main)"] --> B["2. Commit inicial con .gitignore y README.md"]
    B --> C["3. Rama docs/bio + commit"]
    C --> D["4. git switch main + merge --ff-only"]
    D --> E["5. git push -u origin main + verificar en segundo clon"]
```

## 7. Resultados esperados y puntos de verificación
1. `git status -s` nunca muestra `notas.tmp` como `??`.
2. `git branch -vv` muestra `main ... [origin/main]`.
3. `git -C clon-verificacion log --oneline` lista exactamente los **2** commits creados y `clon-verificacion` **no** contiene `notas.tmp`.

## 8. Errores frecuentes y pistas progresivas
- **Error:** ejecutar `git add .` antes de crear `.gitignore` → `notas.tmp` queda rastreado. *Pista:* usa `git rm --cached notas.tmp`.
- **Error:** olvidar `--bare` en `remoto.git` → `git push` falla al intentar escribir en una rama activa.
- **Pista 1:** lee la regla `*.tmp` y compara `git status -s` con los archivos que ves en la carpeta. El diagnóstico por número de línea con `git check-ignore -v` se desarrolla más adelante.

## 9. Solucionario separado
- **Verificación clave:** `git -C portafolio status -s` queda limpio (el archivo `notas.tmp` sigue en disco gracias a `*.tmp`), `git -C portafolio log --oneline` muestra `docs: agrega biografía en README` y `chore: agrega README e ignore de temporales`, y `clon-verificacion` reproduce ambos commits sin `notas.tmp`.

## 10. Rúbrica objetiva y evidencias de aprendizaje
| Criterio | Evidencia requerida |
|---|---|
| Identidad local aislada | `git config --show-scope user.name` devuelve `local` |
| Exclusión efectiva | `notas.tmp` está en el árbol del autor, `git status -s` no lo ofrece para preparar y el segundo clon no lo contiene |
| Integración lineal | `git log --oneline --graph` muestra historial lineal tras `--ff-only` |
| Sincronización offline | `git -C clon-verificacion log --oneline` coincide con `portafolio` |

## 11. Retos adicionales y referencias oficiales
- **Reto:** crea una segunda rama `docs/contacto`, añade otro commit y comprueba qué ocurre si `main` avanza antes de integrar (`--ff-only` rechazará el merge).
- [git-init](https://git-scm.com/docs/git-init) · [gitignore](https://git-scm.com/docs/gitignore) · [git-merge](https://git-scm.com/docs/git-merge)

**Aprobación:** cumple los 4 criterios del [archivo de evaluación](../rubrica.json). Entrega las salidas de Git indicadas y explica qué prueban. El simulador sirve para ensayar las decisiones de Git. Su implementación web es una ampliación voluntaria.
