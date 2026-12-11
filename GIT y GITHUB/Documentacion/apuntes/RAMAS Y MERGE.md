# 04. Ramas y Merge — Git y GitHub

> **Nivel:** Fundamentos (Módulo 04 de 13)  
> **Duración estimada:** 60–75 min  
> **Prerrequisitos:** Haber completado los **Módulos 01, 02 y 03** (commits, historial `git log`, `HEAD` y sincronización básica). **No requiere conocimientos previos de HTML, CSS ni JavaScript.**

---

## 1. Objetivos de aprendizaje y mapa de alcance

Al terminar este módulo serás capaz de:
1. Explicar qué es una **rama** en Git (un puntero ligero y móvil hacia un commit) y cómo se relaciona con `HEAD`.
2. Crear, listar, cambiar y eliminar ramas de forma segura usando `git branch`, `git switch` y `git switch -c`.
3. Integrar cambios entre ramas distinguiendo **Fast-Forward** (`--ff-only`) de un **commit de fusión explícito** (`--no-ff`, con dos padres cuando hay cambios por integrar).
4. Inspeccionar la base común (`git merge-base`) y verificar el número de padres de un commit con `git show -s --format=%P HEAD`.

### Clasificación de alcance del módulo

| Categoría | Conceptos en este módulo |
|---|---|
| **Obligatorio** | Qué es una rama y `HEAD`, `git branch`, `git switch <rama>`, `git switch -c <rama>`, `git merge <rama>`, diferencia entre *Fast-Forward* y *3-Way Merge* (`--no-ff` vs `--ff-only`), eliminar ramas integradas (`git branch -d`) |
| **Introducción conceptual** | `git merge-base`, `git merge --squash` (una sola instantánea sin conservar dos padres), `git show -s --format=%P HEAD`, grafo ASCII con `git log --graph --oneline --all` |
| **Ampliación opcional** | `git checkout -b` como sintaxis heredada equivalente a `git switch -c` |
| **Contenido del módulos posteriores** | Resolución de conflictos cuando dos ramas editan la misma línea (Módulo 05), `stash` y `reset` (Módulo 06), `rebase` (Módulo 07) |

---

## 2. ¿Qué es una rama en Git?

Una **rama** no es una copia física de toda tu carpeta: es simplemente un **puntero (una etiqueta móvil) que apunta a un commit específico**.

- **`HEAD`** es el puntero que indica en qué rama (o commit directo en *Detached HEAD*) estás trabajando ahora.
- Al hacer un nuevo `git commit`, **solo avanza el puntero de la rama activa**; las demás ramas conservan intacto su commit anterior.

> **Analogía:** Las ramas son marcadores de página en un libro editable. Crear una rama es poner un nuevo separador para probar un capítulo alternativo sin arrancar ni rayar las páginas de la versión principal (`main`).

---

## 3. Comandos esenciales para crear y cambiar de rama

```bash
# 1. Listar ramas locales (el asterisco * marca la rama activa)
git branch

# 2. Crear una rama y cambiar a ella en un solo paso (forma moderna)
git switch -c feat/portada

# 3. Cambiar entre ramas existentes (exige árbol compatible/limpio)
git switch main

# 4. Antes de eliminar, verifica que main contiene los commits de la rama
# Código 0 = ancestro; 1 = no es ancestro; otros códigos indican error
git merge-base --is-ancestor feat/portada main
# Solo si la comprobación anterior devuelve 0:
git branch -d feat/portada
```

---

## 4. Tres estrategias de integración: Fast-Forward, `--no-ff` y `--squash`

Cuando regresas a `main` y ejecutas `git merge feat/portada`, el resultado depende de si `main` recibió commits nuevos mientras trabajabas en `feat/portada`:

| Estrategia | Cuándo ocurre | Qué hace sobre el grafo | Padres del commit resultante |
|---|---|---|---|
| **Fast-Forward** (`--ff-only`) | `main` es ancestro de `feat/portada` (y la rama entrante contiene commits todavía no integrados) | Mueve el puntero `main` hacia adelante sin crear commit nuevo | Conserva los padres del commit existente; no crea otro |
| **Merge explícito** (`--no-ff` o ramas divergentes) | Ambas ramas divergieron o se fuerza con `--no-ff` | Crea un **nuevo commit de mezcla** que une ambas historias cuando hay cambios por integrar | **`2` padres** (punta previa de `main` + punta de `feat/portada`) |
| **Squash** (`--squash`) | Cuando quieres compactar varios commits experimentales en uno | Aplica los cambios en el índice de `main` para que hagas un commit ordinario | **`1` padre** (no registra `feat/portada` como segundo padre) |

### Verificar padres y base común
```bash
# Ver el ancestro común entre main y feat/portada
git merge-base main feat/portada

# Contar hashes padres: 0 en el inicial, 1 en un commit ordinario, 2 en una fusión de dos ramas
git show -s --format=%P HEAD

# Visualizar el árbol de ramas completo en consola
git log --oneline --graph --decorate --all
```

---

## 5. Diagrama de flujo: Fast-Forward vs Merge explícito

```mermaid
flowchart TD
    A["main y feat/ui contienen commits"] --> B{"¿feat/ui ya está integrada en main?"}
    B -- "Sí" --> F["No hay cambios que integrar"]
    B -- "No" --> G{"¿main es ancestro de feat/ui?"}
    G -- "Sí" --> C["git merge --ff-only feat/ui -> Adelanta main"]
    G -- "No" --> D["git merge --no-ff feat/ui -> Integra si no hay conflictos"]
    C --> E["Verifica ascendencia antes de git branch -d"]
    D --> E
    F --> E
```

---

## 6. Errores frecuentes y buenas prácticas

### Errores frecuentes
1. **Crear commits directamente en `main` para cambios experimentales:** dificulta aislar pruebas y revertir.
2. **Cambiar de rama con archivos modificados que colisionan:** Git detendrá `git switch` para proteger tu trabajo; confirma o usa `stash` (Módulo 06).
3. **Borrar una rama no integrada con `git branch -D` sin revisar:** `-D` fuerza el borrado incluso si sus commits no están en `main`. Prefiere `-d`.

### Buenas prácticas
- Usa nombres descriptivos con prefijo: `feat/login`, `fix/enlace-roto`, `docs/guia-ramas`.
- Verifica en qué rama estás con `git status --short --branch`, `git branch --show-current` o `git branch` antes de confirmar.
- Mantén ramas cortas y enfocadas en una sola tarea.

---

## 7. Laboratorio real seguro paso a paso (*offline*)

### Git Bash
Ejecuta el bloque en una subshell para aislar el directorio y la opción de detenerse ante errores.

```bash
(
set -e
lab="$(mktemp -d)"
cd "$lab"

git init -b main
git config --local user.name "Estudiante"
git config --local user.email "estudiante@ejemplo.local"

printf "base v1\n" > app.txt
git add app.txt
git commit -m "chore: base v1"

# 1. Fast-Forward
git switch -c feat/rapida
printf "cambio lineal\n" > rapida.txt
git add rapida.txt
git commit -m "feat: agrega rapida.txt"
git switch main
git merge --ff-only feat/rapida
git show -s --format=%P HEAD
git branch -d feat/rapida

# 2. Merge explícito (--no-ff)
git switch -c feat/integrada
printf "modulo ui\n" > ui.txt
git add ui.txt
git commit -m "feat: agrega ui.txt"
git switch main
git merge --no-ff feat/integrada -m "merge: integra feat/integrada"
git show -s --format=%P HEAD
git --no-pager log --oneline --graph --decorate --all
printf 'Carpeta: %s\n' "$lab"
)
```

---

## 8. Ejercicios, retos y autoevaluación

1. **Predicción:** Tienes `main` en el commit `A` y una rama `feat/api` con commits `A–B–C`. ¿Cuántos padres tendrá `HEAD` en `main` si ejecutas `git merge --ff-only feat/api` vs `git merge --no-ff feat/api`?
2. **Reto práctico:** Repite el laboratorio creando además un commit en `main` (`docs.txt`) mientras existe `feat/api` (`api.txt`). Comprueba con `git merge-base main feat/api` cuál es el ancestro común y por qué `--ff-only` falla en ese escenario.
3. **Autoevaluación:**
   - ¿Qué diferencia hay entre `git branch nueva` y `git switch -c nueva`?
   - ¿Por qué `git branch -d` es más seguro que `git branch -D`?

---

## 9. Solucionario separado

- **Pregunta 1:** Con `--ff-only`, `main` apunta directamente a `C` y `HEAD` tiene **1 padre** (`B`). Con `--no-ff`, se crea un commit de fusión nuevo con **2 padres** (`A` y `C`).
- **Reto 2:** `git merge-base main feat/api` devuelve el commit inicial común (`chore: base v1`). Como `main` avanzó con `docs.txt`, ya no es ancestro directo de `feat/api` y `--ff-only` aborta sin alterar `main`.
- **Autoevaluación 3:** `git branch nueva` solo crea el puntero sin cambiar `HEAD`; `git switch -c nueva` crea la rama y cambia a ella inmediatamente. `git branch -d` exige que la rama esté integrada en su upstream configurado o, si no tiene upstream, en HEAD. Antes de eliminar, verifica que main contiene los commits deseados. `-D` omite esa protección.

## Práctica guiada: continuar el reto del módulo 03

Retoma `clon-a` del [reto de remotos](REMOTOS%20Y%20GITHUB.md). Comprueba con `git status --short --branch` que estás en `main` y que el árbol está limpio. `git remote -v` debe apuntar al remoto local desechable. El log del módulo 03 debe mostrar un commit exclusivo de cada lado. Predice cuántos padres tendrá el resultado y qué archivos conservará.

Ejecuta estos comandos uno por uno. Si la fusión se detiene, mira `git status` y consulta el módulo 05 antes de publicar.

```bash
git merge --no-edit origin/main
git show -s --format=%P HEAD
git ls-tree --name-only HEAD
git status --short --branch
```

`--no-edit` conserva el mensaje de integración generado. Si observas dos padres y las rutas `local.txt` y `equipo.txt`, y el estado está limpio, ejecuta `git push origin main`. Compara `git rev-parse HEAD` con el SHA de `git ls-remote origin refs/heads/main`. Entrega el log previo, los dos padres, el listado de archivos y la coincidencia de las puntas.

---

## 10. Resumen, hoja de referencia y referencias oficiales

| Comando | Acción |
|---|---|
| `git branch` | Lista las ramas locales |
| `git switch -c <rama>` | Crea una rama nueva y se mueve a ella |
| `git switch <rama>` | Cambia a una rama existente |
| `git merge --ff-only <rama>` | Integra solo si es posible un avance rápido |
| `git merge --no-ff <rama>` | Crea un commit de fusión si hay cambios por integrar, incluso si bastaría un avance rápido |
| `git merge --squash <rama>` | Prepara el resultado sin registrar un segundo padre; requiere commit posterior |
| `git branch --show-current` | Muestra la rama activa; vacío en Detached HEAD |
| `git switch --detach HEAD~1` | Inspecciona el primer padre del commit actual sin activar una rama |
| `git branch -d <rama>` | Elimina una rama si está integrada en su upstream o, sin upstream, en HEAD; verifica antes su ascendencia respecto a main |
| `git merge-base <r1> <r2>` | Muestra el ancestro común entre dos ramas |
| `git show -s --format=%P HEAD` | Lista los padres del commit actual |

- [Documentación oficial de `git-branch`](https://git-scm.com/docs/git-branch)
- [Documentación oficial de `git-switch`](https://git-scm.com/docs/git-switch)
- [Documentación oficial de `git-merge`](https://git-scm.com/docs/git-merge)
- Práctica de este módulo: [Ejercicio 06 — Comparación de versiones](../../Ejercicios/Fundamentos/06-comparacion-de-versiones/index.html). Tras el Módulo 05, retoma el tema en [Ejercicio 07 — Estrategias de Merge](../../Ejercicios/Intermedio/07-estrategias-de-merge/index.html).

## Ampliación de dominio: Predicción de grafos

Una rama apunta a un commit; HEAD normalmente apunta a una rama. Fast-forward mueve una referencia si su punta es antepasado de la otra. Un merge de tres vías considera la base común y las dos puntas.

```bash
git log --oneline --graph --all
```

**Reto autónomo:** Desde A crea B en main y C en feature cambiando archivos distintos. Predice git merge --ff-only feature y luego ejecuta git merge feature.

Utiliza el entorno temporal descrito en esta guía. Registra la predicción, comandos y salidas.

### Pistas progresivas

1. **Conceptual.** El avance rápido exige que la punta destino esté en el historial de la rama entrante.
2. **Herramienta.** Usa `git log --graph --oneline --all` y `git show -s --format=%P HEAD`.
3. **Procedimiento.** Dibuja A, B y C y compara el SHA tras el intento rechazado. Cuenta los padres tras el merge normal.

### Solución razonada y criterio de aprobación

Fast-forward falla sin mover main. El merge normal crea un commit con dos padres si no hay conflictos. Comprueba con git show -s --format=%P HEAD. Dibuja el grafo antes y después.

Entrega evidencias equivalentes y justifica tu decisión. [Referencia oficial](https://git-scm.com/docs/git-merge).


## 11. Prácticas de precisión y seguridad

- `git branch nueva` crea una referencia sin cambiar la rama activa; `git switch -c nueva` crea y activa la rama. Usa `git branch --show-current` para comprobarlo.
- `git switch --detach HEAD~1` consulta un commit anterior sin activar una rama. Si necesitas conservar commits nuevos desde ese estado, crea una rama antes de salir. Practica solo con dos commits previos en una carpeta temporal.
- `git merge-base --is-ancestor main feature` devuelve código 0 si main es ancestro de feature, 1 si no lo es. Consulta inmediatamente `echo $?`. Otros códigos indican un error.
- Un merge normal puede crear un commit de dos padres cuando divergen dos ramas; --no-ff también puede forzar un commit de integración cuando el avance rápido sería posible. Si ya está todo integrado, no crea otro commit.
- Squash prepara el resultado combinado, pero no confirma ni registra un segundo padre; después de revisar el índice, confirma explícitamente. No confundas contenido equivalente con ascendencia equivalente.

### Práctica de eliminación segura

En un repositorio temporal crea una rama sin upstream con un commit propio. Regresa a main y comprueba que `git branch -d feature` rechaza eliminarla. Integra la rama con avance rápido y repite la eliminación; verifica el historial. No uses -D. Si aparecen conflictos, conserva el estado para el módulo 05.


## 12. Prácticas complementarias del módulo 04

- [06A. Creación y administración de ramas](../../Ejercicios/Fundamentos/06a-administracion-de-ramas/index.html)
- [06B. Inspector de HEAD](../../Ejercicios/Fundamentos/06b-inspector-de-head/index.html)
- [06C. Predicción de grafos](../../Ejercicios/Fundamentos/06c-prediccion-de-grafos/index.html)
- [06D. Integración Fast-Forward](../../Ejercicios/Fundamentos/06d-integracion-fast-forward/index.html)
- [06E. Integración de ramas divergentes](../../Ejercicios/Fundamentos/06e-integracion-divergente/index.html)
- [06F. Eliminación segura de ramas](../../Ejercicios/Fundamentos/06f-eliminacion-segura-de-ramas/index.html)

- [Proyecto 06 · Gestor de ramas de desarrollo](../../Proyectos/Fundamentos/13-gestor-de-ramas/index.html)
- [Proyecto 07 · Laboratorio de integración de versiones](../../Proyectos/Fundamentos/14-integracion-de-versiones/index.html)
