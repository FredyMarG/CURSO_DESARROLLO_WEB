# Proyecto 11 · Sincronización entre colaboradores

**Prerrequisitos:** M01–M03. **Terminal:** Git Bash. **Modalidad:** offline. Sin programación.

## Objetivo y preparación

Publica y sincroniza dos copias con un remoto local. Usa datos ficticios y una carpeta temporal nueva. Ejecuta cada línea por separado; detente ante fallos no previstos. En P12 el último push se rechaza deliberadamente; registra la salida y continúa con fetch.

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
```

## Modalidad semiguiada

Reproduce el escenario, pero elige los nombres de carpeta, mensajes y archivos. Comprueba cada referencia antes de publicar o integrar.

## Modalidad autónoma

Repite con un aporte desde A y sincroniza B. Después crea commits exclusivos en ambos clones, registra el rechazo y conserva las puntas para M04.

## Pistas progresivas

1. Distingue las tres ubicaciones de main.
2. Inspecciona remote -v, branch -vv y rev-parse antes de fetch.
3. Compara las referencias descargadas antes de decidir si un avance rápido es posible.

## Solucionario razonado

Repite con un aporte desde A y sincroniza B. Después crea commits exclusivos en ambos clones, registra el rechazo y conserva las puntas para M04. Nunca uses push forzado en esta práctica. La autenticación real es opcional, requiere conexión y permiso; nunca registres credenciales.

## Rúbrica

- Dos clones con identidad local y origin válido
- Fetch cambia origin/main sin mover HEAD
- Pull --ff-only iguala los SHA de ambas copias
- README contiene ambos aportes y el estado final está limpio

Entrega los comandos, salidas, SHA y justificación. [Rúbrica JSON](../rubrica.json).
