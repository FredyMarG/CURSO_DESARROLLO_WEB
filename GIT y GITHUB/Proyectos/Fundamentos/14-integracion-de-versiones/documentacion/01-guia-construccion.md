# Proyecto 14 · Laboratorio de integración de versiones

**Nivel:** Fundamentos · módulo 04. **Prerrequisitos:** Módulos 01–04. **Terminal:** Git Bash. Sin conexión ni programación.

## Modalidad guiada

Contrasta avance rápido, merge explícito y squash. Ejecuta una línea a la vez, en una carpeta temporal nueva. Detente ante errores inesperados.

```bash
base=$(mktemp -d) && cd "$base" && git init -b main
git config --local user.name "Estudiante"
git config --local user.email "estudiante@example.invalid"
printf 'Base\n' > README.md
git add -- README.md
git commit -m "docs: base"
git branch escenario-ff
git branch escenario-merge
git branch escenario-squash
git switch -c feature
printf 'Mejora\n' > mejora.txt
git add -- mejora.txt
git commit -m "docs: mejora"
git switch escenario-ff
git merge --ff-only feature
git rev-parse HEAD feature
git show -s --format=%P HEAD
git switch escenario-merge
git merge --no-ff feature -m "merge: integra mejora"
git show -s --format=%P HEAD
git switch escenario-squash
git rev-parse HEAD
git merge --squash feature
git rev-parse HEAD
git diff --staged
git commit -m "docs: integra mejora"
git show -s --format=%P HEAD
git log --graph --oneline --all
git diff escenario-ff escenario-merge
git diff escenario-ff escenario-squash
```

## Modalidad semiguiada

Repite el escenario con otros nombres y archivos; predice el resultado antes de ejecutar.

## Modalidad autónoma

Repite con dos commits en feature; explica por qué contenido idéntico no implica historial idéntico.

## Pistas progresivas

1. Identifica la rama activa y las puntas.
2. Comprueba la ascendencia antes de integrar.
3. Contrasta grafo, SHA, padres y contenido.

## Solucionario y rúbrica

Los tres escenarios parten del mismo commit. escenario-ff termina en la punta exacta de feature; escenario-merge tiene dos padres. Squash prepara la mejora sin mover HEAD hasta confirmar y crea un commit de un padre. Las dos comparaciones finales con git diff no imprimen diferencias: los árboles coinciden, pero sus historiales son distintos.

- Tres escenarios parten de la misma base
- FF conserva la punta de feature
- Merge explícito tiene dos padres
- Squash tiene un padre y los tres árboles contienen la misma mejora

Entrega comandos, salidas y justificación. No uses borrado forzado. [Rúbrica](../rubrica.json).
