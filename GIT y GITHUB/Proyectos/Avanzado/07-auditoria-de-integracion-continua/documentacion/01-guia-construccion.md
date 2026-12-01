# 07. Auditoría de integración continua

**Nivel:** Avanzado. **Objetivo:** Diagnosticar una validación fallida y asociar cada evidencia al commit comprobado.

## Preparación

**Prerrequisitos:** Módulos 02, 04, 08 y 12. Practicarás commits, ramas, revisión y diagnóstico de CI por SHA.

En una copia temporal del curso, verifica Git y Node.js 22. Usa el validador preparado, sin programarlo. No modifiques el original.

Ejecuta cada comando individualmente en PowerShell o Git Bash. Usa carpetas desechables y datos ficticios. [Preparación segura](../../../../Laboratorios/index.html#preparacion).

## Modalidad guiada

1. Ejecuta node scripts/check-links.cjs desde la raíz de la copia. Registra la salida y git rev-parse HEAD. Si la línea base falla, diagnostica antes de continuar.

2. Crea una rama auditoria/enlaces. Edita un enlace HTML interno para que apunte a un destino inexistente, revisa git diff, prepara exclusivamente esa ruta y confirma.

3. Ejecuta de nuevo el validador. Registra la ruta afectada y código de salida: PowerShell usa $LASTEXITCODE y Bash echo $? inmediatamente después.

4. Restaura el destino válido, confirma la corrección, repite el validador y registra el nuevo SHA.

5. Lee .github/workflows/checks.yml y localiza eventos, jobs, runners, pasos y permisos. Distingue ejecución local de GitHub Actions alojado.

### Recorrido en PowerShell

Desde la raíz de una copia local **con historial de Git** del curso, ejecuta lo siguiente. El archivo de práctica se crea exclusivamente en un clon temporal. El validador acepta advertencias de plantilla y falla si encuentra un enlace roto.

```powershell
$curso = (Get-Location).Path
$practica = Join-Path $env:TEMP ('git-ci-' + [guid]::NewGuid().ToString('N'))
git clone --no-local -- $curso $practica
Set-Location $practica
git remote remove origin
git config --local user.name 'Estudiante'
git config --local user.email 'estudiante@example.invalid'
git switch -c auditoria/enlaces
Set-Content practica-ci.html '<!doctype html><title>Auditoria</title><a href="README.md">Guia</a>' -Encoding ascii
git add -- practica-ci.html
git commit -m 'docs: prepara enlace de prueba'
git rev-parse HEAD
node scripts/check-links.cjs
$LASTEXITCODE
Set-Content practica-ci.html '<!doctype html><title>Auditoria</title><a href="inexistente-ci.md">Guia</a>' -Encoding ascii
git diff -- practica-ci.html
git add -- practica-ci.html
git commit -m 'docs: reproduce un enlace roto'
git rev-parse HEAD
node scripts/check-links.cjs
$LASTEXITCODE
Set-Content practica-ci.html '<!doctype html><title>Auditoria</title><a href="README.md">Guia</a>' -Encoding ascii
git diff -- practica-ci.html
git add -- practica-ci.html
git commit -m 'fix: restaura el destino de la guia'
git rev-parse HEAD
node scripts/check-links.cjs
$LASTEXITCODE
Get-Content .github/workflows/checks.yml
```

### Recorrido en Git Bash

```bash
curso=$PWD
practica=$(mktemp -d)
git clone --no-local -- "$curso" "$practica"
cd "$practica"
git remote remove origin
git config --local user.name 'Estudiante'
git config --local user.email 'estudiante@example.invalid'
git switch -c auditoria/enlaces
printf '%s\n' '<!doctype html><title>Auditoria</title><a href="README.md">Guia</a>' > practica-ci.html
git add -- practica-ci.html
git commit -m 'docs: prepara enlace de prueba'
git rev-parse HEAD
node scripts/check-links.cjs
echo "$?"
printf '%s\n' '<!doctype html><title>Auditoria</title><a href="inexistente-ci.md">Guia</a>' > practica-ci.html
git diff -- practica-ci.html
git add -- practica-ci.html
git commit -m 'docs: reproduce un enlace roto'
git rev-parse HEAD
node scripts/check-links.cjs
echo "$?"
printf '%s\n' '<!doctype html><title>Auditoria</title><a href="README.md">Guia</a>' > practica-ci.html
git diff -- practica-ci.html
git add -- practica-ci.html
git commit -m 'fix: restaura el destino de la guia'
git rev-parse HEAD
node scripts/check-links.cjs
echo "$?"
cat .github/workflows/checks.yml
```

### Resultados y diagnóstico

- Registra tres SHA distintos y sus códigos de salida `0`, `1` y `0`. El mensaje de error central debe señalar `practica-ci.html` y `inexistente-ci.md`. En el último diff el destino vuelve a ser `README.md`.
- Si el clon falla, comprueba que estás en la raíz de un repositorio con `git rev-parse --show-toplevel`. Si `node` no se reconoce, comprueba la instalación con `node --version`. Si el validador informa de otro enlace, léelo antes de atribuir el fallo al cambio de práctica.
- En `checks.yml`, explica qué activa el flujo, qué trabajo usa la matriz Windows/Linux y qué significa `contents: read`. La ejecución local comprueba un paso. Para relacionarlo con Actions, consulta el SHA, el entorno y la salida del paso de una ejecución alojada.

## Modalidad semiguiada

Repite con otro enlace. Descarta tres hipótesis: destino incorrecto, directorio de trabajo incorrecto y herramienta ausente.

## Modalidad autónoma

Recibe una copia defectuosa con un check anterior aprobado. Reproduce, diagnostica y corrige sin receta; entrega un informe por SHA. La práctica en GitHub real es opcional y requiere un repositorio autorizado.

### Pistas progresivas

1. **Conceptual.** Separa la evidencia de la revisión defectuosa de la salida que corresponde a una versión anterior.
2. **Herramienta.** Usa `git diff`, `git rev-parse HEAD` y `node scripts/check-links.cjs` en la copia autorizada de práctica local.
3. **Procedimiento.** Verifica el directorio y la herramienta antes de corregir la ruta. Registra tres revisiones y distingue los códigos del paso y del intérprete.

## Solución razonada

El validador debe fallar ante el enlace inexistente y pasar tras restaurarlo si la línea base era válida. Un check antiguo no acredita un SHA nuevo. Una ruta incorrecta requiere corregir el destino; una herramienta ausente requiere preparar el entorno; un permiso insuficiente requiere identificar el alcance mínimo, no conceder permisos globales.

## Rúbrica manual

- **Línea base:** SHA y código de salida inicial.
- **Fallo reproducible:** SHA defectuoso, ruta y código no cero.
- **Corrección:** SHA correctivo, diff revisado y código cero.
- **Diagnóstico:** Explica eventos, pasos, permisos y diferencias entre CI local y alojada.

[Consultar rúbrica](../rubrica.json). Entrega salidas y justifica cada decisión. No incluyas credenciales.
