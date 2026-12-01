# 10. Git Avanzado (`bisect`, `worktree`, `blame`, `grep`, `cherry-pick` y submódulos)

> **Nivel:** Avanzado (Módulo 10 de 13)  
> **Duración estimada:** 75–90 min  
> **Prerrequisitos:** Haber completado **Fundamentos e Intermedio (Módulos 01–09)**: ramas, `merge`, `rebase`, `reflog` y lectura del grafo de commits. **No requiere conocimientos previos de HTML, CSS ni JavaScript.**

---

## 1. Objetivos de aprendizaje y mapa de alcance

Al terminar este módulo serás capaz de:
1. Aislar regresiones en tiempo logarítmico ($O(\log_2 n)$) mediante **búsqueda binaria con `git bisect`** (`start`, `bad`, `good`, `skip`, `run`, `reset`).
2. Trianguiar evidencia antes de atribuir fallos usando `git grep -n`, `git blame -w -L`, `git show` y `git log -S` / `-G` / `--follow`.
3. Trabajar dos ramas simultáneamente en carpetas separadas con **`git worktree`**, y copiar commits puntuales entre ramas con **`git cherry-pick`**.
4. Integrar dependencias fijadas a una revisión exacta mediante **submódulos** (`git submodule add`, `git submodule update --init --recursive`) y limpiar un historial privado con `git rebase -i HEAD~3`.

### Clasificación de alcance del módulo

| Categoría | Conceptos en este módulo |
|---|---|
| **Obligatorio** | `git bisect` (`start`, `bad`, `good`, `skip`, `reset`), `git worktree` (`add`, `list`, `remove`), `git grep -n`, `git blame` (sin confundir última edición con causa), `git cherry-pick` |
| **Introducción conceptual** | `git bisect run` (código `0` bueno, `125` no evaluable), `git log -S` vs `-G`, `git clean -n`, `git submodule` (`gitlink` modo `160000` y `.gitmodules`), `sparse-checkout` y clones `shallow` |
| **Ampliación opcional** | `git format-patch`, `git am`, `git archive` |
| **Contenido de módulos posteriores** | Seguridad y secretos en historial (Módulo 11), CI con GitHub Actions (Módulo 12), objetos internos `blob`/`tree`/`commit` (Módulo 13) |

---

## 2. `git bisect`: búsqueda binaria para localizar regresiones

Si un fallo apareció en algún punto entre hace 64 commits y hoy, revisar uno por uno toma hasta 64 intentos; `git bisect` divide el rango por la mitad en cada paso (**~6 pruebas**):

```bash
git bisect start
git bisect bad                 # El estado actual falla
git bisect good <hash-bueno>   # Revisión antigua donde la prueba pasaba
# Prueba cada punto medio sugerido y responde:
git bisect good                # o: git bisect bad  (o: git bisect skip si no es evaluable)
# Al terminar, vuelve siempre a tu rama original:
git bisect reset
```

- Con **`git bisect run <comando>`**, Git automatiza el proceso. El código `0` indica *good* y `125` indica *skip* (revisión no evaluable). Las salidas `1–124`, `126` y `127` están en el intervalo documentado de *bad*. Una salida fuera de `0–127` aborta la automatización. En tu script reserva `1` para un defecto detectado y comprueba que puedes ejecutar sus dependencias antes de empezar. La consola puede devolver `126` o `127` si no consigue ejecutar o encontrar un comando.
- **Precaución:** si usas `skip` en varias revisiones seguidas, Git puede devolver un conjunto de candidatos en lugar de un único culpable.

---

## 3. Triangulación: `grep`, `blame` y `log -S` / `-G`

- **`git grep -n "TEXTO"`:** busca texto exacto con número de línea en archivos rastreados (ignora archivos no rastreados/ignorados).
- **`git blame -w -L 10,35 app.txt`:** muestra qué commit y autor editaron por última vez cada línea. **No demuestra quién causó el defecto**; es solo un punto de partida para leer el parche completo con `git show <hash>`.
- **`git log -S "texto"`** busca commits donde cambió el número de apariciones de `"texto"`; **`git log -G "regex"`** busca commits cuyo diff contenga líneas coincidentes con `"regex"`.
- **`git log --follow -- ruta`** sigue el historial incluso si el archivo fue renombrado.

---

## 4. `git worktree`, `git cherry-pick` y submódulos

### `git worktree`: dos ramas abiertas sin `stash`
```bash
git worktree add -b hotfix/practica ../curso-hotfix main
git worktree list
git worktree remove ../curso-hotfix
```

### `git cherry-pick <hash>`: copiar un commit puntual
Aplica el parche de un commit específico sobre la rama actual creando un commit nuevo. Si produce conflicto, resuélvelo igual que en un merge, ejecuta `git add` y termina con `git cherry-pick --continue` (o cancela con `--abort`).

### Submódulos (dependencias fijadas a un commit exacto)
Un submódulo enlaza otro repositorio registrando una entrada `gitlink` (modo `160000`) en el árbol y su origen en `.gitmodules`. Para inicializarlo en otro clon se usa `git submodule update --init --recursive`.

---

## 5. Diagrama de flujo de diagnóstico con `bisect`

```mermaid
flowchart TD
    A["Regresión detectada en HEAD"] --> B["git bisect start -> bad HEAD + good <base>"]
    B --> C["Git sitúa HEAD en el punto medio"]
    C --> D{"¿Pasa la prueba reproducible?"}
    D -- "Sí (salida 0)" --> E["git bisect good"]
    D -- "No evaluable (125)" --> F["git bisect skip"]
    D -- "Falla" --> G["git bisect bad"]
    E --> H{"¿Intervalo reducido a 1?"}
    F --> H
    G --> H
    H -- "No" --> C
    H -- "Sí" --> I["Inspeccionar commit con git show y cerrar con git bisect reset"]
```

---

## 6. Errores frecuentes y buenas prácticas

### Errores frecuentes
1. **Olvidar `git bisect reset`:** te deja en *Detached HEAD* tras encontrar el culpable.
2. **Culpar directamente al autor mostrado por `git blame`:** una refactorización de formato o movimiento de línea cambia el autor visible sin introducir el bug.
3. **Ejecutar `git clean -fd` sin vista previa (`git clean -n`):** borra archivos no rastreados de forma permanente.

### Buenas prácticas
- Define primero una prueba reproducible antes de iniciar `git bisect`.
- Usa `git worktree` en lugar de clonar todo el repositorio cuando necesites comparar o corregir dos ramas en paralelo.

---

## 7. Laboratorio real seguro paso a paso (*offline*)

### Opción A — Windows PowerShell 5.1
```powershell
$ErrorActionPreference = 'Stop'
$lab = Join-Path $env:TEMP ("lab-git-avanzado-" + [guid]::NewGuid().ToString("N"))
New-Item -ItemType Directory -Path $lab | Out-Null
Set-Location $lab

git init -b main
git config --local user.name "Estudiante"
git config --local user.email "estudiante@ejemplo.local"

# Crea 5 commits: 1..3 buenos ("OK"), 4..5 malos ("ERROR"). El primer fallo esperado es el paso 4.
foreach ($i in 1..5) {
    $contenido = if ($i -le 3) { "estado=OK paso=$i" } else { "estado=ERROR paso=$i" }
    Set-Content -Path "sistema.txt" -Value $contenido -Encoding utf8
    git add sistema.txt
    git commit -m "chore: paso $i"
}

$bueno = (git rev-list --max-parents=0 HEAD)
git bisect start
git bisect bad HEAD
git bisect good $bueno
# Devuelve 125 si el archivo de la prueba no se puede leer.
git bisect run powershell -NoProfile -Command "try { if ((Get-Content sistema.txt -Raw -ErrorAction Stop) -cmatch '(?m)^estado=OK\r?$') { exit 0 } else { exit 1 } } catch { exit 125 }"
git bisect reset

# Worktree temporal y limpieza
git worktree add -b hotfix/aislado (Join-Path $lab "wt-hotfix") main
git worktree list
git worktree remove (Join-Path $lab "wt-hotfix")
```

### Opción B — Git Bash / Linux / macOS
```bash
set -e
lab="$(mktemp -d)"
cd "$lab"

git init -b main
git config --local user.name "Estudiante"
git config --local user.email "estudiante@ejemplo.local"

for i in 1 2 3 4 5; do
    if [ "$i" -le 3 ]; then
        printf "estado=OK paso=%s\n" "$i" > sistema.txt
    else
        printf "estado=ERROR paso=%s\n" "$i" > sistema.txt
    fi
    git add sistema.txt
    git commit -m "chore: paso $i"
done

bueno="$(git rev-list --max-parents=0 HEAD)"
git bisect start
git bisect bad HEAD
git bisect good "$bueno"
git bisect run sh -c 'grep -q "^estado=OK$" sistema.txt; case $? in 0) exit 0 ;; 1) exit 1 ;; *) exit 125 ;; esac'
git bisect reset

git worktree add -b hotfix/aislado "$lab/wt-hotfix" main
git worktree list
git worktree remove "$lab/wt-hotfix"
```

---

## 8. Ejercicios, retos y autoevaluación

1. **Análisis:** Durante un `git bisect`, usas `git bisect skip` en dos commits que no compilaban y al final no queda un único culpable sino dos candidatos. ¿Cómo procedes?
2. **Reto práctico:** En un repositorio temporal con `main` limpio y un commit base, crea `parche`. Confirma primero `notas.txt` y después el archivo independiente `arreglo.txt`, preparando cada ruta por separado. Anota el SHA del segundo commit con `git rev-parse HEAD`. Vuelve a `main`, aplica solo ese SHA y comprueba qué archivo aparece. Para el caso dependiente, crea otra rama desde ese `main`. Añade `dependencia.txt` en un commit y modifícalo en el siguiente. Antes de aplicar solo el segundo SHA en `main`, inspecciona ambos commits con `git show` y guarda la punta de `main`. Si la operación se detiene, diagnostica el estado y cancela con `git cherry-pick --abort`.
3. **Autoevaluación:**
   - ¿Qué código de salida debe devolver un script de `git bisect run` para indicar que un commit no es evaluable (*skip*)?
   - ¿Qué ventaja ofrece `git worktree` frente a `git stash`?

---

## 9. Solucionario separado

- **Pregunta 1:** Documentas el intervalo de candidatos restantes (`#a..#b`), revisas manualmente con `git show` qué cambió en cada uno o ajustas el script de prueba para evaluar solo el módulo afectado.
- **Reto 2:** En el caso independiente, `git show --name-only --format= HEAD` muestra solo `arreglo.txt`. En el dependiente, el parche intenta modificar un archivo ausente. `git status --short` permite diagnosticar el conflicto y `git cherry-pick --abort` restaura la punta y el árbol limpio. Una dependencia también puede causar un fallo de comportamiento aunque Git aplique el parche. Examina el contenido y decide si corresponde integrar los dos cambios en orden o resolver y verificar la adaptación.
- **Autoevaluación 3:** El código **`125`** indica *skip*. `git worktree` permite tener dos ramas abiertas simultáneamente en carpetas distintas sin interrumpir tu editor ni guardar borradores en el stash.

---

## 10. Resumen, hoja de referencia y referencias oficiales

| Comando | Uso |
|---|---|
| `git bisect start / bad / good / reset` | Búsqueda binaria de regresiones |
| `git worktree add / list / remove` | Múltiples directorios de trabajo en un mismo repo |
| `git grep -n` / `git blame -w -L` | Búsqueda rápida y trazado por línea |
| `git cherry-pick <hash>` | Reaplica un commit específico en la rama actual |
| `git submodule update --init --recursive` | Inicializa dependencias fijadas como `gitlink` |

- [Documentación oficial de `git-bisect`](https://git-scm.com/docs/git-bisect)
- [Documentación oficial de `git-worktree`](https://git-scm.com/docs/git-worktree)
- [Documentación oficial de `gitsubmodules`](https://git-scm.com/docs/gitsubmodules)
- Práctica interactiva asociada: [Ejercicio 17 — Cherry-pick y Git Bisect](../../Ejercicios/Avanzado/15-cherry-pick-y-git-bisect/index.html)

## Ampliación de dominio: Investigación de regresiones

Bisect reduce el conjunto de revisiones candidatas usando una prueba repetible. Marca good si la prueba pasa y bad si falla; skip significa que no puedes clasificar esa revisión. Blame identifica la última modificación registrada de una línea, no demuestra quién causó un defecto.

```bash
git bisect start
```

**Reto autónomo:** En un repositorio temporal crea cinco commits que cambien un archivo de texto estado.txt; los dos primeros contienen OK y los tres restantes ERROR. Inicia bisect con el último commit malo y el primero bueno, inspecciona el archivo en cada revisión y clasifícala.

Utiliza un entorno temporal, nunca el repositorio del curso. Los comandos Git se ejecutan uno por uno en PowerShell o Git Bash; detente ante errores inesperados.

### Pistas progresivas

1. **Conceptual.** Una revisión no clasificable se deja como indeterminada y puede mantener varios candidatos.
2. **Herramienta.** Usa `git bisect good`, `git bisect bad`, `git bisect skip` y termina con `git bisect reset`.
3. **Procedimiento.** Registra SHA y salida reproducible antes de marcar cada revisión. Si quedan candidatos explica qué prueba faltó.

### Solución razonada y criterio de aprobación

Ejecuta git bisect start, git bisect bad HEAD, git bisect good con el hash del primer commit. En cada revisión lee estado.txt y marca good o bad. La primera revisión mala debe ser la tercera. Guarda el hash y ejecuta git bisect reset para volver al punto inicial. Si automatizas mediante bisect run, usa una prueba ya preparada cuyo código de salida sea 0 para bueno, 1 para malo o 125 para saltar.

Entrega evidencias y explica cada decisión. [Referencia oficial](https://git-scm.com/docs/git-bisect).

### Variante semiguiada: diagnostica una interrupción

Después de restablecer la rama en el repositorio desechable del reto anterior, vuelve a iniciar bisect con el último commit como malo y el primero como bueno. Antes de ejecutar la prueba, predice qué pasará si el programa encargado de clasificar las revisiones devuelve `128` al iniciar. Compara ese resultado con el de una revisión que tu prueba marca con `125`.

1. **Pista conceptual.** Una interrupción del programa de prueba afecta a toda la búsqueda. Una revisión indeterminada solo afecta a ese punto del historial.
2. **Pista de herramienta.** Usa `git bisect run`, `git bisect log` y `git bisect reset`. Un comando que termina con `128` simula el problema sin modificar archivos.
3. **Pista de procedimiento.** Registra el mensaje y revisa el log antes de restablecer la rama. Comprueba si la revisión que estaba bajo prueba quedó etiquetada como mala.

#### Solución razonada de la variante

En Git Bash, ejecuta `git bisect run sh -c 'exit 128'`. En Windows PowerShell, ejecuta `git bisect run powershell -NoProfile -Command 'exit 128'`. Git informa un error en la automatización. `git bisect log` conserva los límites iniciales y la revisión actual sigue sin clasificar. Una salida de `125` sí registra una omisión y continúa cuando puede. Termina la sesión con `git bisect reset` y verifica con `git status -sb` que volviste a la rama de partida.

## Ampliación de dominio: Trabajo simultáneo y rescate selectivo

Worktree añade otro directorio de trabajo al mismo repositorio; cada árbol tiene su propio índice y HEAD, pero comparte objetos y muchas referencias. Cherry-pick reaplica un cambio seleccionado y crea normalmente otro commit.

```bash
git worktree add ../hotfix-practica hotfix
```

**Reto autónomo:** Crea una rama hotfix en un repositorio desechable, añade un worktree y confirma allí una corrección. Comprueba que main no ha cambiado. Integra únicamente esa corrección cuando corresponda.

Utiliza un entorno temporal, nunca el repositorio del curso. Los comandos Git se ejecutan uno por uno en PowerShell o Git Bash; detente ante errores inesperados.

### Pistas progresivas

1. **Conceptual.** Un worktree adicional permite mantener dos ramas activas en directorios distintos.
2. **Herramienta.** Consulta `git worktree list` y `git cherry-pick <sha>` con el SHA creado en hotfix.
3. **Procedimiento.** Contrasta las puntas y verifica que el árbol adicional está limpio antes de retirarlo.

### Solución razonada y criterio de aprobación

Consulta git worktree list y git status en cada árbol. Tras confirmar en hotfix copia su hash, vuelve a main y usa git cherry-pick con ese hash. Si hay conflicto inspecciona status, resuelve y añade antes de --continue; --abort cancela la operación. Elimina el worktree limpio mediante git worktree remove ../hotfix-practica.

Entrega evidencias y explica cada decisión. [Referencia oficial](https://git-scm.com/docs/git-worktree).
