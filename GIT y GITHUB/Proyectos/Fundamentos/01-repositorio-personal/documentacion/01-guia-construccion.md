# Proyecto de Fundamentos — Repositorio personal

Después de los módulos 01–04 debes poder distinguir disco, índice, historial, ramas y remoto. Este proyecto usa archivos de texto y Git instalado. Las operaciones se ejecutan en un directorio temporal propio.

## 1. Prepara la ubicación

`New-Item` crea una carpeta y `Set-Location` cambia el directorio de trabajo. En Bash, usa `mktemp -d` para crear una carpeta única y `cd` para entrar. Comprueba la ubicación con `Get-Location` o `pwd` antes de iniciar Git.

En PowerShell:

```powershell
$practicaGit = Join-Path ([IO.Path]::GetTempPath()) ('git-personal-' + [guid]::NewGuid())
New-Item -ItemType Directory -Path $practicaGit | Out-Null
$trabajoGit = Join-Path $practicaGit 'trabajo'
New-Item -ItemType Directory -Path $trabajoGit | Out-Null
Set-Location $trabajoGit
'# Mi portafolio' | Set-Content -Encoding utf8 README.md
'*.tmp' | Set-Content -Encoding utf8 .gitignore
'Borrador' | Set-Content -Encoding utf8 notas.tmp
```

En Bash:

```bash
practica_git=$(mktemp -d)
mkdir "$practica_git/trabajo"
cd "$practica_git/trabajo" || exit
printf '%s\n' '# Mi portafolio' > README.md
printf '%s\n' '*.tmp' > .gitignore
printf '%s\n' 'Borrador' > notas.tmp
```

## 2. Comprueba las reglas y registra el primer cambio

`git init -b main` crea el repositorio con el nombre elegido para su rama inicial. Configura la identidad solo aquí. `git check-ignore -v` muestra la regla aplicada. `git add` prepara las rutas indicadas y `git diff --cached` te permite revisar la instantánea antes de confirmarla.

```text
git init -b main
git config --local user.name "Estudiante de Git"
git config --local user.email "estudiante@example.invalid"
git check-ignore -v -- notas.tmp
git add -- README.md .gitignore
git diff --cached
git commit -m "docs: inicia el portafolio"
```

Si el archivo temporal aparece preparado, comprueba la regla con el inspector y revisa si esa ruta estaba ya bajo seguimiento.

## 3. Integra la mejora

`git switch -c` crea la rama y cambia hacia ella. Añade una línea a README.md con el editor, revisa el cambio y confirma. `--ff-only` exige que el destino pueda avanzar hasta el commit entrante sin crear uno adicional.

```text
git switch -c docs/mejora
git diff -- README.md
git add -- README.md
git commit -m "docs: describe el portafolio"
git switch main
git merge --ff-only docs/mejora
```

## 4. Publica en una carpeta local

`git init --bare` crea un remoto sin árbol de trabajo. `--initial-branch=main` configura su rama predeterminada. `remote add` registra la ubicación. `push -u` publica y registra la relación de seguimiento. Ejecuta estas órdenes dentro de la carpeta temporal.

```text
git init --bare --initial-branch=main ../central.git
git remote add origin ../central.git
git push -u origin main
git branch -vv
git clone ../central.git ../verificacion
git -C ../verificacion log --oneline
git status --short
```

Si practicas más de una vez, usa un directorio padre temporal distinto o nombres únicos para `central.git` y `verificacion`. Así cada entrega parte de un remoto vacío. La opción de publicar en GitHub requiere cuenta, conexión y un repositorio de práctica propio.

## 5. Evalúa tu entrega

- `git check-ignore -v -- notas.tmp` explica por qué el borrador queda fuera.
- La rama principal muestra `origin/main` como referencia de seguimiento.
- El clon de verificación contiene las dos revisiones y su carpeta de trabajo carece del archivo temporal.
- Puedes explicar qué hizo el avance rápido y qué diferencia hay entre la rama local, la referencia descargada y la rama del remoto.

Como variante, añade una tercera revisión, descarga desde el segundo clon e inspecciona el historial antes de integrarla.
