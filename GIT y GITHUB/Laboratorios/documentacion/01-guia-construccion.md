# Guía del Centro de Laboratorios Git

> **Propósito:** Practicar operaciones reales de Git en una terminal (**Windows PowerShell** o **Git Bash**) sobre carpetas temporales desechables, sin riesgo para el repositorio `CURSO_DESARROLLO_WEB` ni para tu configuración `--global`.  
> **Prerrequisitos:** Terminal instalada con Git (`git --version`). **No requiere conocimientos de HTML, CSS ni JavaScript.**

---

## 1. Reglas de seguridad para todas las prácticas

1. **Carpeta temporal única:** crea siempre una carpeta nueva dentro de `$env:TEMP` (PowerShell con `[guid]::NewGuid()`) o `/tmp` (`mktemp -d` en Bash) y verifica que exista antes de ejecutar `git init`.
2. **Identidad local:** define `user.name` y `user.email` exclusivamente con `git config --local` dentro de la carpeta temporal.
3. **Remotos locales (`--bare`):** para practicar `clone`, `fetch`, `pull` y `push` sin internet, usa un repositorio remoto local creado con `git init --bare` en otra carpeta temporal.
4. **Prohibido ejecutar comandos destructivos** (`reset --hard`, `clean -fd`, `rm -rf`) dentro de `CURSO_DESARROLLO_WEB`.

---

## 2. Flujo recomendado de práctica

1. Abre el laboratorio correspondiente en `Laboratorios/index.html`.
2. Lee la preparación y copia el bloque de comandos para tu terminal.
3. Ejecuta los comandos paso a paso y compara la salida real de tu terminal con el resultado esperado (`git status -s`, `git diff --staged`, `git log --oneline --graph`, `git reflog`).
4. Si un comando falla, revisa primero en qué carpeta estás (`Get-Location` / `pwd`) y qué rama o estado muestra `git status`.

---

## 3. Verificación automatizada en el repositorio

Las pruebas de los laboratorios reales en carpeta temporal del sistema (`os.tmpdir()`) se validan mediante:
- `node --test scripts/git-labs.test.cjs` *(fuera de sandbox en Windows)*

## 4. Evidencias de terminal

| Práctica | Entrega verificable |
|---|---|
| Fundamentos, configuración e historial | `status` y `diff --cached` que distingan disco e índice, origen de identidad y número de padres. |
| Remotos, ramas y colaboración | `branch -vv`, conteo de commits exclusivos y grafo antes y después de integrar. |
| Conflictos y recuperación | `ls-files -u` antes y después, `status` sin marcadores y comprobación del archivo conservado. |
| Seguridad | Regla que coincide con el archivo ficticio e índice sin la ruta. |
| Automatización | Salida 1 para un enlace roto y 0 para el mismo caso reparado en una carpeta temporal. |
| Internos y entrega | Hash del blob compartido, árbol publicado y etiqueta en el remoto de práctica. |

Contrasta las evidencias con la [rúbrica](../rubrica.json). Explica qué cambió y por qué. Las pruebas automatizadas son herramientas auxiliares de mantenimiento.
