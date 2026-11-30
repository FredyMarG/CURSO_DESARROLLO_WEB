# GUÍA DE ESTUDIO — Módulo 09: Flujos de Trabajo y Versionado

**Curso:** CURSO_DESARROLLO_WEB  
**Bloque:** 0 · Git y GitHub Profesional  
**Modalidad:** Autodidacta y práctica  
**Objetivo:** Organiza proyectos reales con GitHub Flow vs Git Flow, aplica Conventional Commits y publica versiones profesionales con Tags y SemVer.

> Esta guía acompaña al módulo interactivo `GIT y GITHUB/Intermedio/09-flujos-de-trabajo-y-versionado/index.html`. Practica cada comando directamente en tu terminal o en los simuladores del curso.

## Qué debes poder hacer

- **Nivel y dificultad** · Intermedio · alta.
- **Prerrequisitos** · Ramas, pull requests y actualización desde el remoto.
- **Objetivo y competencia** · Elegir un flujo según el ritmo de entrega y etiquetar un commit reproducible.
- **Evidencia de aprendizaje** · Después de crear una etiqueta anotada en el laboratorio, contrasta `git cat-file -t v1.0.0` con `git rev-parse 'v1.0.0^{commit}'`. El primero devuelve `tag` y el segundo identifica el commit que debe coincidir con la entrega.

## 1. GitHub Flow (ideal para web y despliegue continuo)

Es el flujo más usado hoy en desarrollo web moderno por su simplicidad:
        
          - `main` siempre está lista para producción.

          - Cada tarea parte de `main` en una rama descriptiva.

          - Se abre Pull Request, se revisa y se ejecutan tests.

          - Se fusiona a `main` y se despliega.

## 2. Git Flow (entregas planificadas)

| Rama | Propósito en Git Flow |
| --- | --- |
| main | Código en producción (cada merge lleva un tag de versión) |
| develop | Integración de nuevas funcionalidades |
| feature/* | Nuevas características (salen de develop) |
| release/* | Preparación y QA antes de pasar a main |
| hotfix/* | Urgencias en producción (salen de main y vuelven a main + develop) |

## 3. Versionado Semántico (SemVer): MAJOR.MINOR.PATCH

Todo proyecto serio (y todo paquete en `npm`) usa el formato `X.Y.Z`:
        
          - **MAJOR (1.0.0 → 2.0.0):** cambios incompatibles (*breaking changes*).

          - **MINOR (1.0.0 → 1.1.0):** nueva funcionalidad compatible hacia atrás.

          - **PATCH (1.0.0 → 1.0.1):** corrección de errores compatible.

## 4. Publicar versiones con git tag

```bash
# Crear tag anotado para marcar una versión
git tag -a v1.0.0 -m "Primera versión estable"

# Listar tags
git tag

# Publicar un tag en el remoto del laboratorio
git push origin v1.0.0
```

El tag publicado identifica la revisión. Para crear un GitHub Release, selecciona ese tag y publica por separado sus notas y, si corresponde, sus artefactos.

## 5. Conectar Conventional Commits con SemVer

| Prefijo de commit | Impacto SemVer |
| --- | --- |
| fix: ... | Incrementa PATCH |
| feat: ... | Incrementa MINOR |
| feat!: ... / BREAKING CHANGE: | Incrementa MAJOR |

## 6. Tu flujo desde hoy en el curso

Ya tienes la base completa de Git y GitHub. Aplícala mientras avanzas por **HTML y CSS, JavaScript y Node.js**:
        
          - Crea un repositorio por proyecto integrador.

          - Usa `.gitignore` y mensajes claros en cada avance.

          - Practica ramas para nuevas pantallas o endpoints.

## 7. Diagrama de flujo del módulo

```mermaid
flowchart TD
    A[Identifica el contrato anterior] --> B[Clasifica el cambio]
    B --> C[Decide MAJOR, MINOR o PATCH]
    C --> D[Etiqueta la revisión verificada]
    D --> E[Publica las notas de la entrega]
```

## 8. Práctica guiada paso a paso

1. Abre la terminal integrada de VS Code dentro de una carpeta de práctica.
2. Ejecuta `git status` antes y después de cada comando para observar cómo cambia el estado.
3. Prueba los ejemplos de este módulo en una rama temporal antes de aplicarlos a tu repositorio principal.
4. Verifica los resultados en el **Simulador Interactivo** y en el **Quiz** del módulo.

## 9. Autoevaluación rápida

- **1. Si estás en v1.2.3 y lanzas una nueva funcionalidad sin romper compatibilidad, ¿qué versión sigue?**
  - Respuesta correcta: **v1.3.0** — Correcto: nueva funcionalidad compatible sube MINOR y reinicia PATCH a 0.
- **2. ¿En qué flujo de trabajo todas las ramas salen directamente de main y se integran vía Pull Request?**
  - Respuesta correcta: **GitHub Flow** — Exacto: GitHub Flow usa main + ramas cortas + Pull Requests.
- **3. ¿Qué comando sube un tag específico llamado v1.0.0 a GitHub?**
  - Respuesta correcta: **git push origin v1.0.0** — Correcto: git push no sube tags automáticamente; debes indicarlo explícitamente o usar --tags.

## 10. Checklist de finalización

- [ ] Comprendí los conceptos clave de **Flujos de Trabajo y Versionado**.
- [ ] Ejecuté los comandos en terminal sin errores.
- [ ] Completé el Quiz y el Laboratorio interactivo del módulo.
- [ ] Estoy listo para avanzar al siguiente módulo del bloque Git y GitHub.

## 11. Proyecto integrador del bloque
- Practica el ciclo completo (rama, commit, PR, merge y tag SemVer) y genera tu `.gitignore` + `README.md` en **Proyecto 32 — Flujo GitHub Completo (Studio)** (`GIT y GITHUB/Proyectos/Avanzado/05-flujo-github-completo/index.html`).

## Entregar y saber volver

GitHub Flow favorece ramas cortas y revisión; Git Flow separa desarrollo, estabilización y correcciones según el calendario; Trunk-Based Development reduce el tiempo fuera de trunk, apoyándose en CI rápida y cambios pequeños. Elige según frecuencia de entrega, mantenimiento paralelo y coste de integración.

### Operaciones y diagnóstico

SemVer depende del contrato público: MAJOR rompe compatibilidad, MINOR agrega capacidad compatible, PATCH corrige sin romper. `1.2.0-rc.1` precede a `1.2.0`; `+build.8` no cambia precedencia. Una etiqueta ligera es una referencia; una anotada crea un objeto y puede firmarse con `git tag -s`. Publicar el tag y crear un GitHub Release son acciones separadas.

### Criterio profesional

Un CHANGELOG explica impacto para usuarios. Conserva los artefactos de versiones anteriores. Para rollback operativo puedes volver a desplegar un artefacto anterior o integrar un revert, según el incidente y la compatibilidad de los datos.

### Laboratorio y comprobación

En un repositorio de práctica crea una versión inicial y la etiqueta anotada `v1.0.0`. Añade una funcionalidad compatible y etiqueta `v1.1.0`. Corrige un fallo preservando la interfaz y etiqueta `v1.1.1`. Verifica destinos con `git show` y escribe notas para cada versión.

### Reto

Una corrección cambia un comportamiento previamente garantizado. ¿PATCH?

### Solucionario del reto

Si rompe el contrato público, es MAJOR aunque su motivación sea corregir un error.

### Referencias oficiales

- [Referencia principal](https://semver.org/spec/v2.0.0.html)
- [Referencia complementaria](https://git-scm.com/docs/git-tag)
