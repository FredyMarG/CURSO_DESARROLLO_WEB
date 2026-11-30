# Construye el Centro de Laboratorios Git

El centro presenta comandos y resultados comprobables. Las operaciones Git se ejecutan en una terminal de práctica, y el navegador solo presenta y copia texto.

## Estructura, interfaz y pruebas

1. Crea `index.html` y carga `git-practice.css`. Usa una sección por laboratorio con tres partes: preparación, comandos y resultado esperado.
2. Presenta cada comando en <code>code</code> y su acción en un botón adyacente. Añade <code>&lt;p id="copy-state" role="status"&gt;&lt;/p&gt;</code> para anunciar el resultado de la copia.
3. Conecta el botón a <code>navigator.clipboard.writeText(code.textContent)</code>. Si la API falla, selecciona el texto sin alterar el contenido; anuncia que puede copiarse con teclado.
4. Define el alcance de cada orden con <code>git -C ruta</code> en las pruebas. Asigna identidad ficticia de forma local y usa remotos bare dentro de la carpeta temporal.
5. Ejecuta `node --test scripts/git-labs.test.cjs`. Contrasta salidas observables como etapas del índice, grafo de padres y referencias guardadas. En navegador comprueba la selección y copia con teclado.

Si falla un comando, registra el subcomando y su directorio de trabajo antes de continuar. Prueba cada bloque partiendo del estado que exige; algunos ejemplos presuponen un primer commit.

## 1. Requisitos previos
- Git instalado (`git --version`) y configuración local dentro de carpeta temporal (`$env:TEMP`).
- Nunca ejecutar pruebas destructivas sobre `CURSO_DESARROLLO_WEB`.

## 2. Etapas de construcción (Git Rescue Center)
1. **Inventario y respaldo:** antes de tocar nada, copia la carpeta temporal o crea una rama de respaldo (`git branch backup-rescate`).
2. **Diagnóstico no destructivo:** ejecuta `git status`, `git diff --cached --name-status`, `git branch -a`, `git remote -v` y `git reflog`.
3. **Recuperación selectiva:**
   - Para eliminación preparada (`D`): `git restore --staged -- <archivo>`.
   - Para commits perdidos tras `reset`: `git switch -c rescate <hash-del-reflog>`.
   - Para remoto equivocado: `git remote set-url origin <url-correcta>`.
4. **Verificación:** confirma que los archivos y pruebas pasan antes de fusionar.

## 3. Etapas del Proyecto Integrador (Git Professional Workflow)
1. Inicializa una web estática en carpeta temporal con `README.md` y `.gitignore`.
2. Crea versión `v1.0.0` (tag anotado `-a`), luego dos ramas de funcionalidad (`feat/header`, `feat/footer`).
3. Genera un conflicto controlado en `index.html`, resuélvelo y verifica que ambas funcionalidades sobreviven.
4. Etiqueta `v1.1.0`, simula un `hotfix` desde `v1.1.0` y publica `v1.1.1` con su entrada en `CHANGELOG.md`.
5. Ejecuta `python scripts/check-links.py` (o equivalente local) como paso de CI antes de finalizar.
