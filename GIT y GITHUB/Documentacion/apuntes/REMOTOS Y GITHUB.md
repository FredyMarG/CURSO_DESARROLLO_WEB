# GUÍA DE ESTUDIO — Módulo 03: Repositorios Remotos y GitHub

**Curso:** CURSO_DESARROLLO_WEB  
**Bloque:** 0 · Git y GitHub Profesional  
**Modalidad:** Autodidacta y práctica  
**Objetivo:** Conecta tu proyecto local con GitHub: crea repositorios, clona proyectos, gestiona origin y domina push, pull y fetch.

> Esta guía acompaña al módulo interactivo `GIT y GITHUB/Fundamentos/03-repositorios-remotos-y-github/index.html`. Practica cada comando directamente en tu terminal o en los simuladores del curso.

## Qué debes poder hacer

- **Nivel y dificultad** · Intermedio.
- **Prerrequisitos** · Crear y revisar commits locales.
- **Objetivo y competencia** · Distinguir el estado de tu rama local del último estado descargado del remoto.
- **Evidencia de aprendizaje** · Después de `git fetch origin`, compara `HEAD` con `origin/main` usando `git log --oneline --left-right HEAD...origin/main`. `<` identifica commits exclusivos de `HEAD` y `>` identifica commits exclusivos de `origin/main`.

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
flowchart TD
    A[Otro clon publica] --> B[La rama del remoto avanza]
    B --> C[git fetch actualiza origin/main]
    C --> D[Compara origin/main con main local]
    D --> E[Integra según la política]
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

## Referencias y divergencia

`origin/main` es una referencia local actualizada por fetch; un remoto bare conserva historial y referencias sin árbol de trabajo. Un árbol limpio describe tus archivos e índice, mientras que estar al día exige comparar referencias tras fetch.

### Operaciones y diagnóstico

Crea `origin` con `remote add`; cambia la URL con `remote set-url`, el nombre con `remote rename` y elimina el vínculo con `remote remove`. `push -u` registra el upstream. `pull --ff-only` descarga e integra solo si la rama puede avanzar sin divergencia.

### Criterio profesional

`remote origin already exists` pide inspeccionar `remote -v`; `src refspec does not match any` suele indicar rama inexistente o sin commit; `repository not found` también puede indicar falta de permisos en un repositorio privado; ante fallo de autenticación inspecciona el protocolo y la cuenta. Un fork es una copia en el proveedor; `upstream` es el nombre convencional del remoto original. `--force-with-lease` comprueba la referencia esperada, pero un fetch en segundo plano puede actualizar la expectativa implícita; para historial privado coordinado usa una expectativa explícita y verifica antes.

### Laboratorio y comprobación

Crea `origin.git` con `git init --bare -b main origin.git` y clónalo como `dev-a`. Configura identidad local, confirma un archivo y sube main al remoto local. Clona `dev-b`, confirma otro archivo y haz push. En `dev-a` crea un commit distinto antes de descargar: verifica el rechazo, usa fetch, revisa `git log --left-right HEAD...origin/main` e integra por merge. Verifica ambos archivos después del push local.

### Reto

¿Qué desaparece si borras origin localmente?

### Solucionario del reto

La configuración de esa conexión y sus referencias de seguimiento locales; el repositorio del servidor queda intacto.

### Referencias oficiales

- [Referencia principal](https://git-scm.com/docs/git-remote)
- [Referencia complementaria](https://git-scm.com/docs/git-push)
