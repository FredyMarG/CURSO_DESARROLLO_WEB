# GUÍA DE ESTUDIO — Módulo 03: Repositorios Remotos y GitHub

**Curso:** CURSO_DESARROLLO_WEB  
**Bloque:** 0 · Git y GitHub Profesional  
**Modalidad:** Autodidacta y práctica  
**Objetivo:** Conecta tu proyecto local con GitHub: crea repositorios, clona proyectos, gestiona origin y domina push, pull y fetch.

> Esta guía acompaña al módulo interactivo `GIT y GITHUB/03. Repositorios Remotos y GitHub/index.html`. Practica cada comando directamente en tu terminal o en los simuladores del curso.

## 1. Conectar un repositorio local con GitHub

Cuando ya empezaste un proyecto en tu PC y creas un repositorio vacío en GitHub, los conectas con `git remote add origin`:
        
```bash
# 1. Ver remotos actuales
git remote -v

# 2. Enlazar con GitHub (HTTPS o SSH)
git remote add origin https://github.com/usuario/mi-curso.git

# 3. Subir la rama main por primera vez (-u guarda el tracking)
git push -u origin main
```

## 2. Descargar proyectos existentes con git clone

Si el repositorio ya existe en GitHub (por ejemplo, al cambiar de computadora o empezar en un equipo), usa `git clone`:
        
```bash
git clone https://github.com/usuario/proyecto.git
cd proyecto
npm install   # Recuerda: node_modules NO se sube a GitHub
```

        `git clone` descarga el código, todo el historial `.git` y configura automáticamente `origin`.

## 3. Diferencia entre fetch, pull y push

| Comando | Qué hace exactamente | ¿Modifica tus archivos actuales? |
| --- | --- | --- |
| git fetch | Descarga información de commits nuevos del remoto | No (solo actualiza referencias origin/main) |
| git pull | Equivale a git fetch + git merge | Sí (integra los cambios en tu rama) |
| git push | Sube tus commits locales a GitHub | Actualiza el remoto si no está adelantado |

## 4. ¿Por qué GitHub rechaza mi push ("non-fast-forward")?

Si alguien más (o tú desde otra PC / desde la web de GitHub) hizo un commit en `main`, GitHub rechaza tu `git push` para no borrar historia ajena.
        
```bash
# Solución segura: trae e integra primero lo remoto
git pull origin main
# Resuelve conflictos si los hubiera, luego sube:
git push origin main
```

        **Evita `git push --force`** en ramas compartidas como `main`.

## 5. El poder de un buen README.md

GitHub muestra automáticamente el archivo `README.md` en la portada de tu repositorio. Todo proyecto del curso debería incluir:
        
          - Título y descripción breve de qué resuelve el proyecto.

          - Requisitos e instalación (`git clone`, `npm install`).

          - Cómo ejecutarlo (`npm start`, `npm test`).

          - Capturas o tecnologías usadas.

## 6. Checklist antes de hacer push

- Ejecuta `git status` para comprobar que no subes archivos no deseados.

          - Revisa que `.env` y `node_modules` estén ignorados.

          - Haz `git pull` antes de empezar a trabajar cada día.

          - Sube avances frecuentes con commits claros, no un megacommit al mes.

## 7. Diagrama de flujo del módulo

```mermaid
flowchart LR
    A[Editar en Working Tree] --> B[git add al Staging Area]
    B --> C[git commit al Repositorio]
    C --> D[git push hacia GitHub]
    D --> E[Pull Request y Merge en main]
```

## 8. Práctica guiada paso a paso

1. Abre la terminal integrada de VS Code dentro de una carpeta de práctica.
2. Ejecuta `git status` antes y después de cada comando para observar cómo cambia el estado.
3. Prueba los ejemplos de este módulo en una rama temporal antes de aplicarlos a tu repositorio principal.
4. Verifica los resultados en el **Simulador Interactivo** y en el **Quiz** del módulo.

## 9. Autoevaluación rápida

- **1. ¿Qué comando descarga cambios del remoto sin modificar tus archivos actuales?**
  - Respuesta correcta: **git fetch** — Correcto: git fetch actualiza las referencias remotas sin tocar tu working tree.
- **2. ¿Para qué sirve la bandera -u en git push -u origin main?**
  - Respuesta correcta: **Para vincular la rama local con la remota (upstream)** — Exacto: así en el futuro solo escribes git push o git pull.
- **3. Si git push es rechazado porque hay commits nuevos en GitHub, ¿qué debes hacer primero?**
  - Respuesta correcta: **git pull** — Correcto: traes e integras los cambios remotos antes de volver a hacer push.

## 10. Checklist de finalización

- [ ] Comprendí los conceptos clave de **Repositorios Remotos y GitHub**.
- [ ] Ejecuté los comandos en terminal sin errores.
- [ ] Completé el Quiz y el Laboratorio interactivo del módulo.
- [ ] Estoy listo para avanzar al siguiente módulo del bloque Git y GitHub.
