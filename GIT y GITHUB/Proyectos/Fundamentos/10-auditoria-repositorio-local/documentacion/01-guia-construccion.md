# Proyecto 10 · Auditoría de un repositorio desorganizado

**Nivel:** Fundamentos, después de M02. **Terminal:** Git Bash. **Modalidad:** offline, sin programación.

## Objetivo y seguridad

Inspecciona cambios mezclados y entrega solo los autorizados. Usa exclusivamente una carpeta temporal nueva y datos ficticios. No ejecutes los comandos en el repositorio del curso. Ejecuta una línea a la vez y detente ante errores. En el segundo proyecto, la eliminación de obsoleto.txt se aplica solo al archivo ficticio creado en esa carpeta.

## Preparación

```bash
base=$(mktemp -d) && cd "$base" && git init -b main && git config --local user.name "Estudiante Proyecto" && git config --local user.email "proyecto@example.invalid"
```

Comprueba `pwd` y `git status` antes de continuar.

## Modalidad guiada

### Escenario inicial

```bash
printf 'Manual inicial\n' > manual.txt
printf 'Registro ficticio\n' > legacy.log
printf 'Archivo anterior\n' > obsoleto.txt
git add -- manual.txt legacy.log obsoleto.txt
git commit -m "docs: establece base de auditoría"
printf 'Mejora autorizada\n' >> manual.txt
git add -- manual.txt
printf 'Idea pendiente\n' >> manual.txt
rm -- obsoleto.txt
printf 'Nueva propuesta\n' > nuevo.txt
printf '*.log\n' > .gitignore
printf 'Temporal ficticio\n' > temporal.log
```

### Resolución paso a paso

Predice el estado del índice y del disco; usa cada consulta antes de confirmar. `printf` escribe texto, `>` sustituye el contenido y `>>` añade una línea. `--` separa opciones y rutas. `--no-pager` muestra la salida sin paginación.

```bash
git status --short --ignored
git --no-pager diff
git --no-pager diff --staged
git ls-files -- legacy.log
git check-ignore -v -- temporal.log
git rm --cached -- legacy.log
git add -- .gitignore
git --no-pager diff --staged
git commit -m "docs: entrega mejora y exclusión"
git status --short --ignored
git --no-pager show HEAD:manual.txt
git --no-pager show HEAD~1:legacy.log
```

## Modalidad semiguiada

Reproduce el escenario inicial. Decide cómo conservar las ediciones pendientes y retirar únicamente el registro rastreado, sin borrar su copia.

## Modalidad autónoma

Un equipo entrega un repositorio con cambios mezclados. Solo autoriza una mejora documental y la retirada de un registro ficticio. Conserva todas las demás modificaciones y justifica tus decisiones.

### Pistas progresivas

1. Conceptual: distingue el índice del disco y del último commit.
2. Herramienta: consulta `git status --short --ignored`, `git diff`, `git diff --staged` y `git log --oneline`.
3. Procedimiento: predice, prepara solo rutas autorizadas, inspecciona y confirma. Conserva las salidas.

## Solucionario razonado

El índice ya contiene la primera edición del manual. No vuelvas a añadirlo. Retira legacy.log del índice, prepara .gitignore, revisa y confirma. Verifica el estado pendiente y el historial.

## Evidencias y aprobación

- **Solo cambios autorizados:** El segundo commit incluye la primera edición de manual.txt, .gitignore y retirada del índice de legacy.log.
- **Conservación de trabajo:** La segunda edición de manual.txt, la eliminación de obsoleto.txt y nuevo.txt siguen pendientes; no se alteran sus estados.
- **Registro conservado en disco:** legacy.log existe, git ls-files -- legacy.log no lo lista; temporal.log está ignorado.
- **Evidencia histórica:** git show HEAD~1:legacy.log contiene el dato ficticio anterior; no se reescribe el historial.

Entrega salidas reales, explicación y repositorio de práctica; no incluyas datos privados. Cumple todos los criterios de la [rúbrica](../rubrica.json). La visita al proyecto no acredita dominio.

[Volver a la ficha](../index.html) · [Guía de M02](../../../../Documentacion/apuntes/PRIMER%20REPOSITORIO.md)
