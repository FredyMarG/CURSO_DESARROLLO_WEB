# Proyecto 04 · Sincronización entre colaboradores

**Prerrequisitos:** Módulos 01–03. **Terminal:** Git Bash. **Modalidad:** offline. Sin programación.

## Objetivo y preparación

Publica y sincroniza dos copias con un remoto local. Usa datos ficticios y una carpeta temporal nueva. Ejecuta cada línea por separado; detente ante fallos no previstos. En la modalidad guiada todas las operaciones deben completarse correctamente.

## Modalidad guiada

```bash
base=$(mktemp -d) && cd "$base" && git init --bare -b main remoto.git && git clone remoto.git clon-a && cd clon-a
git config --local user.name "Estudiante A"
git config --local user.email "a@example.invalid"
printf 'Base\n' > README.md
git add -- README.md
git commit -m "docs: base"
git push -u origin main
cd ..
git clone remoto.git clon-b
cd clon-b
git config --local user.name "Estudiante B"
git config --local user.email "b@example.invalid"
printf 'Aporte B\n' >> README.md
git add -- README.md
git commit -m "docs: aporte B"
git push origin main
cd ../clon-a
git rev-parse HEAD
git rev-parse origin/main
git fetch origin
git rev-parse HEAD
git rev-parse origin/main
git pull --ff-only
git rev-parse HEAD
git -C ../clon-b rev-parse HEAD
git status --short
cat README.md
```

## Modalidad semiguiada

Reproduce el escenario, pero elige los nombres de carpeta, mensajes y archivos. Comprueba cada referencia antes de publicar o integrar.

## Modalidad autónoma

Repite con un aporte desde A y sincroniza B. Después crea commits exclusivos en ambos clones, registra el rechazo y conserva las puntas para el módulo 04.

## Pistas progresivas

1. Distingue las tres ubicaciones de main.
2. Inspecciona remote -v, branch -vv y rev-parse antes de fetch.
3. Compara las referencias descargadas antes de decidir si un avance rápido es posible.

## Solucionario razonado

Antes de fetch, HEAD y origin/main de A señalan el commit base. Después de fetch, HEAD sigue igual y origin/main señala el aporte de B. Pull --ff-only adelanta HEAD sin crear un commit de merge. Los SHA de ambos clones coinciden, git status --short no imprime cambios y README.md contiene las líneas Base y Aporte B. En la modalidad autónoma divergente, conserva las dos puntas para el módulo 04. Nunca uses push forzado en esta práctica. La autenticación real es opcional, requiere conexión y permiso; nunca registres credenciales.

## Rúbrica

- Dos clones con identidad local y origin válido
- Fetch cambia origin/main sin mover HEAD
- Pull --ff-only iguala los SHA de ambas copias
- README contiene ambos aportes y el estado final está limpio

Entrega los comandos, salidas, SHA y justificación. [Rúbrica JSON](../rubrica.json).
