# Proyecto 05 · Centro de diagnóstico de remotos

**Prerrequisitos:** Módulos 01–03. **Terminal:** Git Bash. **Modalidad:** offline. Sin programación.

## Objetivo y preparación

Resuelve fallos de configuración y detecta divergencia sin sobrescribir. Usa datos ficticios y una carpeta temporal nueva. Ejecuta cada línea por separado; detente ante fallos no previstos. Se esperan dos fallos controlados: fetch con la URL incorrecta y el último push por divergencia. Registra ambos y continúa únicamente tras comprobar que son los errores previstos.

## Modalidad guiada

```bash
base=$(mktemp -d) && cd "$base" && git init --bare -b main remoto.git && git init -b main trabajo && cd trabajo
git config --local user.name "Estudiante"
git config --local user.email "estudiante@example.invalid"
printf 'Base\n' > README.md
git add -- README.md
git commit -m "docs: base"
git remote add origin ../incorrecto.git
git remote -v
git rev-parse HEAD
# Fallo esperado: la ruta incorrecta no existe.
git fetch origin
git remote set-url origin ../remoto.git
git remote -v
git rev-parse HEAD
git push -u origin main
git branch -vv
cd ..
git clone remoto.git equipo
cd equipo
git config --local user.name "Equipo"
git config --local user.email "equipo@example.invalid"
printf 'Equipo\n' > equipo.txt
git add -- equipo.txt
git commit -m "docs: equipo"
git push origin main
cd ../trabajo
printf 'Local\n' > local.txt
git add -- local.txt
git commit -m "docs: local"
git push origin main
git fetch origin
git rev-list --left-right --count HEAD...origin/main
```

## Modalidad semiguiada

Reproduce el escenario, pero elige los nombres de carpeta, mensajes y archivos. Comprueba cada referencia antes de publicar o integrar.

## Modalidad autónoma

El último push debe fallar: registra su salida y continúa con fetch, sin forzar. Explica cómo distinguir URL incorrecta, falta de permisos y credencial caducada. La integración pertenece al módulo 04.

## Pistas progresivas

1. Distingue las tres ubicaciones de main.
2. Inspecciona remote -v, branch -vv y rev-parse antes de fetch.
3. Compara las referencias descargadas antes de decidir si un avance rápido es posible.

## Solucionario razonado

La primera consulta fetch falla porque incorrecto.git no existe. Los SHA de HEAD antes y después de corregir la URL coinciden. La publicación inicial establece el seguimiento. Tras crear los aportes exclusivos, el último push falla y fetch permite comprobar el recuento 1 1. Conserva ambos commits sin integrar ni forzar. Explica cómo distinguir URL incorrecta, falta de permisos y credencial caducada. La integración pertenece al módulo 04. Nunca uses push forzado en esta práctica. La autenticación real es opcional, requiere conexión y permiso; nunca registres credenciales.

## Rúbrica

- URL corregida sin alterar el commit inicial
- Publicación inicial y seguimiento comprobados
- Rechazo registrado y conteo 1 1 tras fetch
- Ambas puntas conservadas; diagnóstico ficticio de permisos y autenticación sin secretos

Entrega los comandos, salidas, SHA y justificación. [Rúbrica JSON](../rubrica.json).
