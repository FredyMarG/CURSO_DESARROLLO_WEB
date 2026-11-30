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

## 5. Escenarios de diagnóstico y recuperación

Realiza cada escenario en una copia independiente. Los comandos de inspección se ejecutan uno por uno en PowerShell o Git Bash; los puntos y coma de las listas separan comandos, no indican ejecución condicional. Registra predicción, fallo, diagnóstico, corrección y comprobación. La verificación es manual y complementa la rúbrica anterior.

### Predecir el índice

**Planteamiento:** Después de confirmar un README inicial, modifica una línea, prepara el archivo y modifica otra. Predice el estado, confirma la versión preparada y conserva la edición posterior.

**Herramientas:** `git status -s; git diff; git diff --staged`

**Solución razonada:** MM antes de confirmar si el archivo rastreado tiene ambas modificaciones. El commit registra el índice y la edición posterior permanece en disco.

**Evidencia de aprobación:** Compara git show HEAD:README.md con el archivo físico; explica las diferencias.

### Configuración temporal

**Planteamiento:** Establece una identidad local ficticia y ejecuta una consulta usando -c con otro nombre. Provoca una consulta de clave inexistente y examina su salida.

**Herramientas:** `git config --local --get user.name; git -c user.name=Temporal config --get user.name`

**Solución razonada:** La consulta temporal muestra Temporal sin alterar la identidad local. Una clave inexistente no devuelve valor y la consulta --get falla.

**Evidencia de aprobación:** Comprueba el valor original, el origen y alcance; no alteres la identidad global.

### Referencia inexistente

**Planteamiento:** En un repositorio con dos commits intenta consultar HEAD~2, que no existe. Explica el error y encuentra una referencia válida.

**Herramientas:** `git log --oneline; git rev-parse --verify HEAD~1`

**Solución razonada:** La referencia inválida falla; HEAD~1 existe si hay dos commits lineales. No se cambia el historial.

**Evidencia de aprobación:** Registra el hash válido y compara los dos commits con git diff HEAD~1 HEAD.

### Seguimiento ausente

**Planteamiento:** Crea un remoto bare temporal y publica main sin -u. Comprueba si se configuró upstream; si no, configúralo explícitamente.

**Herramientas:** `git branch -vv; git branch --set-upstream-to=origin/main main`

**Solución razonada:** Si no hay seguimiento configurado, branch -vv no muestra upstream. La segunda orden lo establece cuando existe origin/main.

**Evidencia de aprobación:** Repite git branch -vv y explica la diferencia entre rama local y referencia remota. Algunas configuraciones modernas pueden establecer upstream automáticamente.

### Avance rápido imposible

**Planteamiento:** Crea dos ramas divergentes desde una base, con cambios en archivos distintos. Intenta merge --ff-only y registra el rechazo. Integra mediante la estrategia adecuada.

**Herramientas:** `git merge --ff-only feature; git log --graph --oneline --all`

**Solución razonada:** El intento falla sin mover la rama. Merge normal conserva ambos cambios y crea un commit de dos padres.

**Evidencia de aprobación:** Comprueba el contenido y git show -s --format=%P HEAD; no fuerces el avance rápido.

### Cancelar antes de resolver

**Planteamiento:** Crea un conflicto add/add en una copia limpia. Inspecciona etapas y cancela el merge. Repite y resuelve conservando ambas contribuciones.

**Herramientas:** `git ls-files -u; git merge --abort`

**Solución razonada:** Antes de resolver hay etapas no fusionadas. Abort recupera el estado previo si empezaste con el árbol limpio. La resolución posterior elimina las etapas no fusionadas.

**Evidencia de aprobación:** Entrega status antes y después y contenido final; ejecuta add y commit solo cuando el resultado sea correcto.

### Preservar una punta perdida

**Planteamiento:** En una copia desechable con dos commits guarda una rama respaldo, ejecuta reset --soft HEAD~1 y recupera el commit. Identifica su hash en reflog.

**Herramientas:** `git reflog; git reset --soft respaldo`

**Solución razonada:** El reset mueve la rama, pero conserva índice y disco. La referencia respaldo permite recuperar B. Reflog registra movimientos locales.

**Evidencia de aprobación:** Compara log y status antes y después. No uses reset destructivo sobre el curso.

### Publicación rechazada

**Planteamiento:** En dos clones locales confirma cambios diferentes desde una base. Publica uno e intenta publicar el otro. Diagnostica la divergencia e integra sin fuerza.

**Herramientas:** `git fetch origin; git log --oneline --graph --all`

**Solución razonada:** El push no fast-forward se rechaza. Fetch descarga referencias; merge permite integrar si la política lo admite y se resuelven conflictos.

**Evidencia de aprobación:** Entrega el grafo y el contenido de ambos aportes en un clon de comprobación.

### Archivo ignorado pero rastreado

**Planteamiento:** Confirma un archivo .env con un marcador ficticio, añade la regla de exclusión y comprueba que sigue rastreado. Retíralo conservando el archivo local.

**Herramientas:** `git ls-files -- .env; git rm --cached -- .env`

**Solución razonada:** La regla no desindexa archivos rastreados. Tras confirmar la retirada, .env permanece en disco e ignorado; el historial anterior conserva el marcador.

**Evidencia de aprobación:** Comprueba git check-ignore -v .env. Ante exposición real, rota o revoca primero; nunca emplees credenciales reales.

### Diagnóstico de salida

**Planteamiento:** En la copia temporal del validador preparado, introduce un enlace inexistente. Registra su código de salida, corrige la ruta y repite.

**Herramientas:** `node scripts/check-links.cjs`

**Solución razonada:** La comprobación de enlaces debe fallar ante el destino inexistente y volver a pasar tras corregirlo. PowerShell: $LASTEXITCODE; Bash: echo $? inmediatamente después.

**Evidencia de aprobación:** Conserva la primera salida fallida y la salida posterior. No necesitas entender ni modificar la implementación del validador.

### Objeto inexistente

**Planteamiento:** En un repositorio de práctica consulta un identificador inválido mediante git cat-file -t. Después identifica un blob real desde git ls-tree HEAD y consulta su tipo.

**Herramientas:** `git ls-tree HEAD; git cat-file -t HEAD`

**Solución razonada:** Una referencia u objeto inexistente falla; HEAD es commit. El identificador de un archivo regular normalmente corresponde a un blob.

**Evidencia de aprobación:** Consulta el blob válido con cat-file -t y -p. Nunca edites .git para provocar corrupción.

### Etiqueta en revisión incorrecta

**Planteamiento:** En una copia local con dos commits crea una etiqueta de práctica sobre el primero e inspecciona su destino. Si aún no se ha publicado, corrige la etiqueta de ensayo para apuntar al segundo.

**Herramientas:** `git show v1.0.0; git rev-list -n 1 v1.0.0`

**Solución razonada:** La etiqueta no sigue automáticamente a la rama. Si es estrictamente local puedes borrar y recrear la etiqueta de ensayo; una etiqueta publicada no debe moverse para ocultar un error.

**Evidencia de aprobación:** Verifica el SHA antes y después. Si la entrega ya fue publicada, crea una nueva versión con trazabilidad.
