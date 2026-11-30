# 08. Mantenimiento de múltiples versiones

**Nivel:** Avanzado. **Objetivo:** Mantener dos versiones y trasladar una corrección sin mezclar funcionalidades incompatibles.

## Preparación

Crea un repositorio temporal con git init -b main e identidad local ficticia. Crea manual.txt con una errata y version.txt con 1.0.0; confirma ambos.

Ejecuta cada comando individualmente en PowerShell o Git Bash. Usa carpetas desechables y datos ficticios. [Preparación segura](../../../../Laboratorios/index.html#preparacion).

## Modalidad guiada

1. Etiqueta el commit inicial: git tag -a v1.0.0 -m "Versión inicial". Crea la rama mantenimiento/1.x. En main cambia version.txt a 2.0.0, crea novedades.txt, confirma y etiqueta v2.0.0.

2. Ejecuta git worktree add ../manual-mantenimiento mantenimiento/1.x. Comprueba git branch --show-current y git status en ambos directorios.

3. En main corrige solo la errata de manual.txt, prepara esa ruta, confirma y registra el SHA con git rev-parse HEAD.

4. En el árbol adicional ejecuta git cherry-pick SHA, sustituyendo SHA por el identificador real. Si hay conflicto, inspecciona status, resuelve y prepara; continúa con --continue o cancela con --abort.

5. Actualiza version.txt a 1.0.1 en mantenimiento y 2.0.1 en main; confirma cada cambio en su árbol y etiqueta v1.0.1 y v2.0.1. Comprueba git log --oneline --graph --all y git show para ambas etiquetas.

6. Crea un remoto bare local mediante git init --bare -b main en una carpeta hermana. Configura origin hacia su ruta, publica ambas ramas y las cuatro etiquetas explícitamente. Comprueba git ls-remote --heads --tags origin y un segundo clon. Elimina el worktree limpio con git worktree remove ../manual-mantenimiento desde el directorio principal.

## Modalidad semiguiada

Repite con otra errata. Comprueba que novedades.txt no aparece en mantenimiento/1.x.

## Modalidad autónoma

Recibe dos requisitos: una mejora exclusiva de 2.x y una corrección compartida. Diseña ramas, selección de commits, etiquetas y verificación remota sin receta.

## Solución razonada

Cherry-pick reaplica el parche seleccionado, normalmente con otro SHA. Ambas versiones contienen la corrección, pero solo 2.x contiene novedades.txt. Las etiquetas apuntan a commits concretos. No muevas etiquetas publicadas para ocultar errores.

## Rúbrica manual

- **Separación:** git worktree list y ramas correctas.
- **Corrección selectiva:** Errata corregida en ambas líneas y novedades.txt exclusivo de 2.x.
- **Versiones:** Las cuatro etiquetas corresponden al contenido previsto.
- **Publicación:** Ramas y etiquetas verificadas en remoto local y segundo clon.

[Consultar rúbrica](../rubrica.json). Entrega salidas y justifica cada decisión. No incluyas credenciales.
