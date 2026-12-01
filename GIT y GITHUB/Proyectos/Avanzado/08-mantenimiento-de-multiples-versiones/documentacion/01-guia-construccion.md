# 08. Mantenimiento de múltiples versiones

**Nivel:** Avanzado. **Objetivo:** Mantener dos versiones y trasladar una corrección sin mezclar funcionalidades incompatibles.

## Preparación

**Prerrequisitos:** Módulos 03–05, 09–10 y 13. Practicarás publicación, ramas, conflictos, etiquetas, `worktree`, `cherry-pick` e inspección de árboles.

Crea un repositorio temporal con git init -b main e identidad local ficticia. Crea manual.txt con una errata y version.txt con 1.0.0; confirma ambos.

Ejecuta cada comando individualmente en PowerShell o Git Bash. Usa carpetas desechables y datos ficticios. [Preparación segura](../../../../Laboratorios/index.html#preparacion).

## Modalidad guiada

1. Etiqueta el commit inicial: git tag -a v1.0.0 -m "Versión inicial". Crea la rama mantenimiento/1.x. En main cambia version.txt a 2.0.0, crea novedades.txt, confirma y etiqueta v2.0.0.

2. Ejecuta git worktree add ../manual-mantenimiento mantenimiento/1.x. Comprueba git branch --show-current y git status en ambos directorios.

3. En main corrige solo la errata de manual.txt, prepara esa ruta, confirma y registra el SHA con git rev-parse HEAD.

4. En el árbol adicional ejecuta git cherry-pick SHA, sustituyendo SHA por el identificador real. Si hay conflicto, inspecciona status, resuelve y prepara; continúa con --continue o cancela con --abort.

5. Actualiza version.txt a 1.0.1 en mantenimiento y 2.0.1 en main; confirma cada cambio en su árbol y etiqueta v1.0.1 y v2.0.1. Comprueba git log --oneline --graph --all y git show para ambas etiquetas.

6. Crea un remoto bare local mediante git init --bare -b main en una carpeta hermana. Configura origin hacia su ruta, publica ambas ramas y las cuatro etiquetas explícitamente. Comprueba git ls-remote --heads --tags origin y un segundo clon. Elimina el worktree limpio con git worktree remove ../manual-mantenimiento desde el directorio principal.

### Recorrido en PowerShell

```powershell
$raiz = Join-Path $env:TEMP ('git-dos-versiones-' + [guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $raiz | Out-Null
Set-Location $raiz
git init -b main manual
Set-Location manual
git config --local user.name 'Estudiante'
git config --local user.email 'estudiante@example.invalid'
Set-Content manual.txt 'Manual de instalcion' -Encoding ascii
Set-Content version.txt '1.0.0' -Encoding ascii
git add -- manual.txt version.txt
git commit -m 'docs: publica el manual inicial'
git tag -a v1.0.0 -m 'Version inicial'
git branch mantenimiento/1.x
Set-Content version.txt '2.0.0' -Encoding ascii
Set-Content novedades.txt 'Mejora exclusiva de 2.x' -Encoding ascii
git add -- version.txt novedades.txt
git commit -m 'feat: prepara la version 2'
git tag -a v2.0.0 -m 'Version mayor'
git worktree add ../manual-mantenimiento mantenimiento/1.x
git worktree list
git branch --show-current
git -C ../manual-mantenimiento branch --show-current
git status --short
git -C ../manual-mantenimiento status --short
Set-Content manual.txt 'Manual de instalacion' -Encoding ascii
git add -- manual.txt
git commit -m 'fix: corrige errata del manual'
$correccion = git rev-parse HEAD
Set-Content version.txt '2.0.1' -Encoding ascii
git add -- version.txt
git commit -m 'chore: prepara 2.0.1'
git tag -a v2.0.1 -m 'Correccion en 2.x'
Set-Location ../manual-mantenimiento
git cherry-pick $correccion
Set-Content version.txt '1.0.1' -Encoding ascii
git add -- version.txt
git commit -m 'chore: prepara 1.0.1'
git tag -a v1.0.1 -m 'Correccion en 1.x'
Set-Location ../manual
git log --oneline --graph --all
git show v1.0.1:manual.txt
git show v2.0.1:manual.txt
git ls-tree --name-only v1.0.1
git ls-tree --name-only v2.0.1
git init --bare -b main ../remoto.git
git remote add origin ../remoto.git
git push origin main mantenimiento/1.x v1.0.0 v1.0.1 v2.0.0 v2.0.1
git ls-remote --heads --tags origin
git clone ../remoto.git ../verificacion
git -C ../verificacion branch -r
git -C ../verificacion tag --list
git worktree remove ../manual-mantenimiento
```

### Recorrido en Git Bash

```bash
raiz=$(mktemp -d)
cd "$raiz"
git init -b main manual
cd manual
git config --local user.name 'Estudiante'
git config --local user.email 'estudiante@example.invalid'
printf 'Manual de instalcion\n' > manual.txt
printf '1.0.0\n' > version.txt
git add -- manual.txt version.txt
git commit -m 'docs: publica el manual inicial'
git tag -a v1.0.0 -m 'Version inicial'
git branch mantenimiento/1.x
printf '2.0.0\n' > version.txt
printf 'Mejora exclusiva de 2.x\n' > novedades.txt
git add -- version.txt novedades.txt
git commit -m 'feat: prepara la version 2'
git tag -a v2.0.0 -m 'Version mayor'
git worktree add ../manual-mantenimiento mantenimiento/1.x
git worktree list
git branch --show-current
git -C ../manual-mantenimiento branch --show-current
git status --short
git -C ../manual-mantenimiento status --short
printf 'Manual de instalacion\n' > manual.txt
git add -- manual.txt
git commit -m 'fix: corrige errata del manual'
correccion=$(git rev-parse HEAD)
printf '2.0.1\n' > version.txt
git add -- version.txt
git commit -m 'chore: prepara 2.0.1'
git tag -a v2.0.1 -m 'Correccion en 2.x'
cd ../manual-mantenimiento
git cherry-pick "$correccion"
printf '1.0.1\n' > version.txt
git add -- version.txt
git commit -m 'chore: prepara 1.0.1'
git tag -a v1.0.1 -m 'Correccion en 1.x'
cd ../manual
git log --oneline --graph --all
git show v1.0.1:manual.txt
git show v2.0.1:manual.txt
git ls-tree --name-only v1.0.1
git ls-tree --name-only v2.0.1
git init --bare -b main ../remoto.git
git remote add origin ../remoto.git
git push origin main mantenimiento/1.x v1.0.0 v1.0.1 v2.0.0 v2.0.1
git ls-remote --heads --tags origin
git clone ../remoto.git ../verificacion
git -C ../verificacion branch -r
git -C ../verificacion tag --list
git worktree remove ../manual-mantenimiento
```

### Resultados y diagnóstico

- Ambos `git show` imprimen `Manual de instalacion`. Solo el árbol de `v2.0.1` contiene `novedades.txt`. Con `git show v1.0.1:version.txt` y `git show v2.0.1:version.txt` compruebas que cada rama incrementó su propia versión.
- `git ls-remote` muestra dos ramas y cuatro etiquetas. Una entrada adicional terminada en `^{}` indica el objeto al que apunta una etiqueta anotada. El segundo clon debe listar las mismas dos ramas remotas y las cuatro etiquetas.
- Si Git indica que la rama ya está activa en otro worktree, consulta su ruta con `git worktree list` y usa ese directorio. Si `cherry-pick` se detiene, usa `git status`, revisa `git diff` y decide entre resolver y continuar o cancelar con `git cherry-pick --abort`.

## Modalidad semiguiada

Repite con otra errata. Comprueba que novedades.txt no aparece en mantenimiento/1.x.

## Modalidad autónoma

Recibe dos requisitos: una mejora exclusiva de 2.x y una corrección compartida. Diseña ramas, selección de commits, etiquetas y verificación remota sin receta.

### Pistas progresivas

1. **Conceptual.** Mantener dos líneas exige conservar los cambios incompatibles fuera de la versión anterior.
2. **Herramienta.** Consulta `git worktree list`, `git cherry-pick <sha>`, `git ls-tree` y `git ls-remote --heads --tags origin`.
3. **Procedimiento.** Etiqueta ambas revisiones corregidas. En un segundo clon prueba que comparten la errata corregida y que la mejora exclusiva solo existe en la línea 2.x.

## Solución razonada

Cherry-pick reaplica el parche seleccionado, normalmente con otro SHA. Ambas versiones contienen la corrección, pero solo 2.x contiene novedades.txt. Las etiquetas apuntan a commits concretos. No muevas etiquetas publicadas para ocultar errores.

## Rúbrica manual

- **Separación:** git worktree list y ramas correctas.
- **Corrección selectiva:** Errata corregida en ambas líneas y novedades.txt exclusivo de 2.x.
- **Versiones:** Las cuatro etiquetas corresponden al contenido previsto.
- **Publicación:** Ramas y etiquetas verificadas en remoto local y segundo clon.

[Consultar rúbrica](../rubrica.json). Entrega salidas y justifica cada decisión. No incluyas credenciales.
