# Guía de Construcción — Git Rescue Center & Git Professional Workflow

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
