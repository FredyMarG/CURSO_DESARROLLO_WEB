# GUÍA DE ESTUDIO — Módulo 04: Ramas y Merge

**Curso:** CURSO_DESARROLLO_WEB  
**Bloque:** 0 · Git y GitHub Profesional  
**Modalidad:** Autodidacta y práctica  
**Objetivo:** Trabaja en nuevas funcionalidades sin romper main: domina branch, switch, checkout -b, fast-forward y merge de 3 vías.

> Esta guía acompaña al módulo interactivo `GIT y GITHUB/Fundamentos/04-ramas-y-merge/index.html`. Practica cada comando directamente en tu terminal o en los simuladores del curso.

## Qué debes poder hacer

- **Nivel y dificultad** · Intermedio.
- **Prerrequisitos** · Primer repositorio y lectura de historial.
- **Objetivo y competencia** · Reconocer un avance rápido y una fusión de ramas divergentes en el grafo.
- **Evidencia de aprendizaje** · Tras fusionar en una rama de práctica, usa `git log --graph --oneline --all`. En un avance rápido, la rama de destino se mueve al commit que ya existía. Un commit de fusión ordinario tiene dos padres.

## 1. ¿Por qué usar ramas en lugar de programar directo en main?

Una **rama (branch)** es simplemente un puntero móvil hacia un commit. Crear ramas en Git es instantáneo y te permite aislar cada funcionalidad o corrección sin dañar `main` (la rama estable).
        
          - `main`: siempre debe compilar y funcionar.

          - `feature/login`: desarrollas el login con libertad.

          - `fix/navbar-movil`: corriges un bug puntual sin mezclar trabajo a medias.

## 2. Crear, listar y cambiar de rama (switch)

```bash
# Listar ramas locales (* indica en cuál estás)
git branch

# Crear y cambiar a una nueva rama (forma moderna recomendada)
git switch -c feature/contacto

# Cambiar entre ramas existentes
git switch main

# Borrar una rama ya fusionada
git branch -d feature/contacto
```

## 3. Merge Fast-Forward

Ocurre cuando `main` no recibió nuevos commits mientras trabajabas en tu rama. Git simplemente adelanta el puntero `main` hasta el último commit de la rama.
        
```bash
git switch main
git merge feature/contacto
# Resultado: Fast-forward (sin commit extra de merge)
```

## 4. Merge de 3 vías (3-Way Merge)

Si `main` avanzó con otros commits mientras tu rama también avanzaba, los historiales divergen. Git compara el ancestro común + punta de `main` + punta de `feature` y crea un **merge commit** nuevo.
        
```bash
git switch main
git merge feature/carrito
# Si quieres forzar merge commit aunque sea lineal:
git merge --no-ff feature/carrito
```

## 5. ¿Qué es HEAD y qué significa Detached HEAD?

`HEAD` es el puntero que indica **dónde estás parado ahora mismo**. Normalmente apunta al nombre de una rama (ej. `HEAD -> main`).
        Si haces `git checkout <hash-antiguo>`, entras en **Detached HEAD** (estás mirando un commit del pasado sin rama). Si quieres trabajar desde ahí, crea una rama: `git switch -c rescate`.

## 6. Convenciones para nombrar ramas

| Prefijo | Uso | Ejemplo |
| --- | --- | --- |
| feature/ o feat/ | Nueva funcionalidad | feat/carrito-compras |
| fix/ | Corrección de error | fix/error-404-rutas |
| docs/ | Documentación | docs/guia-instalacion |
| refactor/ | Mejora interna sin cambiar conducta | refactor/servicio-tareas |

## 7. Diagrama de flujo del módulo

```mermaid
flowchart TD
    A[Inspecciona la rama destino] --> B{¿Es ancestro de la rama entrante?}
    B -- Sí --> C[Avance rápido de la referencia]
    B -- No --> D[Busca una base común para integrar]
```

## 8. Práctica guiada paso a paso

1. Abre la terminal integrada de VS Code dentro de una carpeta de práctica.
2. Ejecuta `git status` antes y después de cada comando para observar cómo cambia el estado.
3. Prueba los ejemplos de este módulo en una rama temporal antes de aplicarlos a tu repositorio principal.
4. Verifica los resultados en el **Simulador Interactivo** y en el **Quiz** del módulo.

## 9. Autoevaluación rápida

- **1. ¿Qué comando moderno crea una rama nueva y te cambia a ella en un solo paso?**
  - Respuesta correcta: **git switch -c nombre** — Correcto: git switch -c crea y cambia de rama.
- **2. ¿Cuándo ocurre un Merge Fast-Forward?**
  - Respuesta correcta: **Cuando la rama destino no tiene commits nuevos desde que creaste tu rama** — Exacto: Git solo mueve el puntero hacia adelante.
- **3. ¿Qué es HEAD en Git?**
  - Respuesta correcta: **El puntero que indica la rama o commit actual** — Correcto: HEAD señala dónde estás trabajando ahora.

## 10. Checklist de finalización

- [ ] Comprendí los conceptos clave de **Ramas y Merge**.
- [ ] Ejecuté los comandos en terminal sin errores.
- [ ] Completé el Quiz y el Laboratorio interactivo del módulo.
- [ ] Estoy listo para avanzar al siguiente módulo del bloque Git y GitHub.

## Mover una referencia o crear un commit

Una rama es un nombre para un commit. HEAD normalmente apunta al nombre; en detached HEAD apunta al commit directamente. `git branch nombre <commit>` fija un punto de partida; `git switch nombre` cambia el contexto. `git checkout` también puede cambiar ramas o restaurar archivos, según sus argumentos.

### Operaciones y diagnóstico

`git merge-base main feature` encuentra un ancestro para comparar. `merge --ff-only` mueve la referencia si es posible; `--no-ff` registra explícitamente el punto de integración. `--squash` prepara el resultado combinado sin agregar un padre de merge al commit posterior.

### Criterio profesional

Usa `branch -d` para una rama integrada cuando ya no haga falta. Tras un trabajo en detached HEAD, crea primero una rama con `git switch -c rescate` antes de moverte. Los nombres feature y hotfix expresan intención; la topología depende de cómo se integran.

### Laboratorio y comprobación

En un repo de práctica con base común crea tres ramas destino desde el mismo commit. Integra la misma rama feature en cada una con `--ff-only`, `--no-ff` y `--squash` más commit. Mira `git log --graph --all --oneline` y compara `git show -s --format=%P HEAD` en cada destino.

### Reto

¿Qué comprobación distingue merge commit de squash?

### Solucionario del reto

El número de padres. Un merge ordinario de dos ramas tiene dos; el commit de squash tiene uno.

### Referencias oficiales

- [Referencia principal](https://git-scm.com/docs/git-merge)
- [Referencia complementaria](https://git-scm.com/docs/git-merge-base)
