# GUÍA DE ESTUDIO — Módulo 06: Deshacer Cambios y Stash

**Curso:** CURSO_DESARROLLO_WEB  
**Bloque:** 0 · Git y GitHub Profesional  
**Modalidad:** Autodidacta y práctica  
**Objetivo:** Aprende a guardar trabajo a medias con git stash y a deshacer errores de forma segura con restore, reset (--soft, --mixed, --hard) y revert.

> Esta guía acompaña al módulo interactivo `GIT y GITHUB/06. Deshacer Cambios y Stash/index.html`. Practica cada comando directamente en tu terminal o en los simuladores del curso.

## 1. Guardar trabajo sin terminar con git stash

Si estás a mitad de una tarea y necesitas cambiar urgente a otra rama sin hacer un commit sucio, usa `git stash`:
        
```bash
git stash push -m "wip: estilos del modal"
git stash list          # Ver pila de stashes
git stash pop           # Recupera el último y lo borra de la pila
git stash apply         # Recupera el último pero lo conserva
```

## 2. git restore para Staging y Working Tree

```bash
# Sacar un archivo del Staging Area (sin perder tus ediciones)
git restore --staged index.html

# Descartar cambios locales no guardados (¡cuidado, irreversible!)
git restore index.html
```

## 3. git commit --amend

¿Olvidaste un archivo o escribiste mal el mensaje del último commit (que aún no has subido)?
        
```bash
git add archivo-olvidado.js
git commit --amend -m "feat: mensaje corregido"
```

## 4. Los 3 modos de git reset

| Comando | Mueve HEAD | Limpia Staging | Borra archivos locales |
| --- | --- | --- | --- |
| git reset --soft HEAD~1 | Sí | No (quedan listos para commit) | No |
| git reset --mixed HEAD~1 | Sí | Sí (vuelven a Working Tree) | No |
| git reset --hard HEAD~1 | Sí | Sí | Sí (¡se pierden!) |

## 5. git revert: la forma segura en main

Si el commit erróneo **ya fue subido a GitHub** y otras personas lo tienen, **no uses reset** (reescribe historia). Usa `git revert`, que crea un **nuevo commit** haciendo exactamente lo opuesto:
        
```bash
git revert <hash-del-commit>
git push origin main
```

## 6. git reflog: el salvavidas final

Incluso después de un `reset --hard`, Git recuerda dónde estuvo `HEAD` durante unos días en el `reflog`:
        
```bash
git reflog
# Localiza el hash previo y recupera:
git switch -c rescate <hash>
```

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

- **1. ¿Qué comando guarda tus cambios temporales sin hacer commit para poder cambiar de rama?**
  - Respuesta correcta: **git stash** — Correcto: git stash guarda tus cambios en una pila temporal.
- **2. ¿Qué comando debes usar para deshacer un commit que YA subiste a una rama compartida en GitHub?**
  - Respuesta correcta: **git revert** — Exacto: git revert crea un commit inverso sin reescribir el historial público.
- **3. ¿Cuál modo de git reset conserva tus archivos editados y los deja en Staging?**
  - Respuesta correcta: **--soft** — Correcto: --soft solo mueve HEAD y mantiene Staging intacto.

## 10. Checklist de finalización

- [ ] Comprendí los conceptos clave de **Deshacer Cambios y Stash**.
- [ ] Ejecuté los comandos en terminal sin errores.
- [ ] Completé el Quiz y el Laboratorio interactivo del módulo.
- [ ] Estoy listo para avanzar al siguiente módulo del bloque Git y GitHub.

## 11. Práctica interactiva recomendada
- Pon a prueba estas emergencias en **Ejercicio 18 — Rescate con Stash y Reset** (`GIT y GITHUB/Ejercicios/03. Rescate con Stash y Reset/index.html`).
