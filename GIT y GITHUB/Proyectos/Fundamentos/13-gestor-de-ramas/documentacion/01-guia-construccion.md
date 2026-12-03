# Proyecto 13 · Gestor de ramas de desarrollo

**Nivel:** Fundamentos · M04. **Prerrequisitos:** M01–M04. **Terminal:** Git Bash. Sin conexión ni programación.

## Modalidad guiada

Aísla mejoras documentales e integra cambios de forma segura. Ejecuta una línea a la vez, en una carpeta temporal nueva. Detente ante errores inesperados.

```bash
base=$(mktemp -d) && cd "$base" && git init -b main
git config --local user.name "Estudiante"
git config --local user.email "estudiante@example.invalid"
printf 'Base\n' > README.md
git add -- README.md
git commit -m "docs: base"
git switch -c docs/portada
printf 'Portada\n' > portada.txt
git add -- portada.txt
git commit -m "docs: portada"
git switch main
git merge --ff-only docs/portada
git branch -d docs/portada
git switch -c docs/contacto
printf 'Contacto\n' > contacto.txt
git add -- contacto.txt
git commit -m "docs: contacto"
git switch main
printf 'Indice\n' > indice.txt
git add -- indice.txt
git commit -m "docs: indice"
git merge --no-ff docs/contacto -m "merge: integra contacto"
git show -s --format=%P HEAD
git log --graph --oneline --all
git branch -d docs/contacto
git status --short
```

## Modalidad semiguiada

Repite el escenario con otros nombres y archivos; predice el resultado antes de ejecutar.

## Modalidad autónoma

Crea una tercera mejora independiente, decide qué integración corresponde y justifica mediante el grafo.

## Pistas progresivas

1. Identifica la rama activa y las puntas.
2. Comprueba la ascendencia antes de integrar.
3. Contrasta grafo, SHA, padres y contenido.

## Solucionario y rúbrica

- Mejoras aisladas en ramas de trabajo
- Avance rápido sin commit adicional
- Merge divergente con dos padres y ambos archivos
- Ramas eliminadas solo tras comprobar integración

Entrega comandos, salidas y justificación. No uses borrado forzado. [Rúbrica](../rubrica.json).
