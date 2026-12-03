# Proyecto 02 · Sistema de documentación versionada

**Nivel:** Fundamentos, después de M02. **Terminal:** Git Bash. **Modalidad:** offline, sin programación.

## Objetivo y seguridad

Construye un manual con commits atómicos y borradores excluidos. Usa exclusivamente una carpeta temporal nueva y datos ficticios. No ejecutes los comandos en el repositorio del curso. Ejecuta una línea a la vez y detente ante errores. En el segundo proyecto, la eliminación de obsoleto.txt se aplica solo al archivo ficticio creado en esa carpeta.

## Preparación

```bash
base=$(mktemp -d) && cd "$base" && git init -b main && git config --local user.name "Estudiante Proyecto" && git config --local user.email "proyecto@example.invalid"
```

Comprueba `pwd` y `git status` antes de continuar.

## Modalidad guiada

### Escenario inicial

```bash
printf 'Manual de bienvenida\n' > README.md
printf 'Instalación inicial\n' > instalacion.txt
printf '*.tmp\n' > .gitignore
printf 'Borrador ficticio\n' > notas.tmp
git add -- README.md instalacion.txt .gitignore
git commit -m "docs: inicia manual"
```

### Resolución paso a paso

Predice el estado del índice y del disco; usa cada consulta antes de confirmar. `printf` escribe texto, `>` sustituye el contenido y `>>` añade una línea. `--` separa opciones y rutas. `--no-pager` muestra la salida sin paginación.

```bash
printf 'Objetivo del manual\n' >> README.md
printf 'Verifica la instalación\n' >> instalacion.txt
git add -- README.md
git --no-pager diff --staged
git commit -m "docs: explica objetivo"
git add -- instalacion.txt
git --no-pager diff --staged
git commit -m "docs: amplía instalación"
git status --short --ignored
git --no-pager log --oneline
```

## Modalidad semiguiada

Crea un manual con dos archivos, una regla de exclusión y tres commits con propósitos diferentes. Decide rutas y mensajes.

## Modalidad autónoma

Un equipo solicita actualizar dos documentos existentes y mantener un borrador privado ficticio. Entrega un historial legible, dos mejoras independientes y evidencia de exclusión.

### Pistas progresivas

1. Conceptual: distingue el índice del disco y del último commit.
2. Herramienta: consulta `git status --short --ignored`, `git diff`, `git diff --staged` y `git log --oneline`.
3. Procedimiento: predice, prepara solo rutas autorizadas, inspecciona y confirma. Conserva las salidas.

## Solucionario razonado

Prepara cada documento por separado, revisa diff --staged antes de cada commit y verifica el contenido y el borrador al finalizar.

## Evidencias y aprobación

- **Tres commits con propósitos separados:** git log --oneline muestra tres revisiones; git show --stat HEAD y HEAD~1 muestran cambios independientes.
- **Borrador excluido:** notas.tmp existe físicamente, git ls-files -- notas.tmp no imprime rutas y status --ignored muestra !!.
- **Contenido verificable:** git show HEAD:README.md y git show HEAD:instalacion.txt contienen las mejoras.
- **Índice y disco coherentes:** git status --short no muestra cambios pendientes no ignorados.

Entrega salidas reales, explicación y repositorio de práctica; no incluyas datos privados. Cumple todos los criterios de la [rúbrica](../rubrica.json). La visita al proyecto no acredita dominio.

[Volver a la ficha](../index.html) · [Guía de M02](../../../../Documentacion/apuntes/PRIMER%20REPOSITORIO.md)
