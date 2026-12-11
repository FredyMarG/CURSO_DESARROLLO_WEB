# 03. Repositorios Remotos y GitHub — Git y GitHub

> **Nivel:** Fundamentos (Módulo 03 de 13)  
> **Duración estimada:** 60–75 min  
> **Prerrequisitos:** Haber completado los **Módulos 01 y 02** (identidad local, `git init -b main`, `git add`, `git commit`, `git status -s` y `git log --oneline`). **No requiere conocimientos previos de HTML, CSS ni JavaScript.**

---

## 1. Objetivos de aprendizaje y mapa de alcance

Al terminar este módulo serás capaz de:
1. Distinguir claramente entre tu **rama local** (`main`), el **nombre del remoto configurado** (`origin`) y la **referencia local de seguimiento** (`origin/main`), sin confundirlas con la rama `main` almacenada en el repositorio remoto.
2. Conectar un repositorio local existente con un remoto (`git remote add origin <url>`), inspeccionar remotos (`git remote -v`) y clonar repositorios existentes (`git clone`).
3. Diferenciar **`git fetch`** (descarga y actualiza referencias de seguimiento), **`git merge origin/main`** (integra lo que ya descargaste), **`git pull`** (descarga y aplica la política de integración) y **`git push`** (publica si la actualización respeta el historial y las reglas del remoto).
4. Diagnosticar por qué Git rechaza un `push` (*non-fast-forward*) usando `git log --oneline --left-right HEAD...origin/main` y decidir si es posible un avance rápido o si debes conservar ambas puntas hasta estudiar la integración en el módulo 04.
5. Practicar todo el ciclo remoto **100% offline** usando un repositorio `--bare` en carpeta temporal segura.

### Clasificación de alcance del módulo

| Categoría | Conceptos en este módulo |
|---|---|
| **Obligatorio** | Qué es un remoto y `origin`, `git remote -v`, `git remote add`, `git clone`, `origin/main` como referencia local de lectura, `git fetch`, `git pull`, `git push -u origin main`, rechazo *non-fast-forward* y comparación `HEAD...origin/main` |
| **Introducción conceptual** | *Clone* vs *Fork*, autenticación HTTPS (GCM/PAT) vs SSH al hacer `push`/`clone`, estructura básica de un `README.md` |
| **Ampliación opcional** | `git remote set-url` para corregir una dirección; las publicaciones forzadas quedan fuera de la práctica de Fundamentos |
| **Contenido de módulos posteriores** | Ramas paralelas y `merge` de dos padres (Módulo 04), resolución de conflictos línea por línea (Módulo 05), Pull Requests y revisión en equipo (Módulo 08) |

---

## 2. Cuatro entornos distintos que debes diferenciar

| Entorno | Dónde se ejecuta | ¿Requiere internet? | Para qué sirve |
|---|---|---|---|
| **1. Git real local** | Tu terminal (Git Bash) | No | Commits, historial, ramas y `merge` en tu carpeta |
| **2. Remoto local (`--bare`) *offline*** | Otra carpeta de tu mismo equipo | No | Practicar `clone`, `fetch`, `pull` y `push` reales sin conexión |
| **3. Simulador educativo del navegador** | Páginas del curso (`index.html`) | No | Visualizar punteros y practicar decisiones en un entorno controlado; **no sustituye a GitHub real** |
| **4. GitHub real en línea** | `github.com` conectado desde tu terminal | **Sí** | Alojar repositorios reales, autenticar, colaborar con Issues, PRs, Actions y Releases |

### Tres ubicaciones en un flujo con remoto

Muchos errores con GitHub ocurren porque se confunde **`origin`** (que es solo el **nombre por convención** que `git clone` asigna al remoto por defecto; puedes tener remotos llamados `upstream`, `respaldo`, etc.), **`main`** (que es una **rama**, nunca un repositorio) y la referencia de seguimiento descargada:

| Ubicación | Qué es | Cómo se actualiza |
|---|---|---|
| **1. `main` (rama local)** | Tu rama de trabajo actual en tu equipo | Con tus propios `git commit` o al integrar con `git merge` / `git pull` |
| **2. `origin/main` (referencia local de seguimiento)** | La última fotografía que tu Git descargó del remoto llamado `origin` | Al ejecutar `git fetch` (o `git pull` / `git push`) |
| **3. `main` en el remoto (GitHub o carpeta `--bare`)** | La rama almacenada en el servidor remoto | Cuando tú u otra persona ejecutan `git push` |

> **Analogía:** El remoto (`origin` u otro nombre) es la sucursal del banco en la nube; `origin/main` es el último estado de cuenta impreso que guardaste en tu carpeta. Si otro compañero deposita dinero hoy, tu estado de cuenta impreso **no cambia** hasta que vas al cajero a actualizarlo (`git fetch`).

---

## 3. Conectar, clonar y distinguir `fetch`, `pull` y `push`

### Enlazar un repositorio local existente con un remoto
```bash
# 1. Consultar remotos configurados (-v muestra URL de descarga y publicación)
git remote -v

# 2. Registrar el remoto llamado 'origin'
git remote add origin https://github.com/usuario/mi-proyecto.git

# 3. Publicar main por primera vez y guardar su relación de seguimiento (-u / --set-upstream)
git push -u origin main
```

### Descargar un repositorio que ya existe (`clone` vs `fork`)
- **`git clone <url>`:** Crea una carpeta nueva, descarga normalmente el historial y los objetos accesibles (salvo opciones como clones superficiales o parciales), configura `origin` apuntando a esa `<url>` y deja tu copia lista para trabajar.
- **Fork (en GitHub):** Crea un repositorio asociado al original en tu cuenta de GitHub cuando no tienes permisos de escritura en el repositorio original. Luego clonas **tu fork** (`origin` apunta a tu cuenta).

### Comparativa operativa: `fetch` vs `merge` vs `pull` vs `push`

| Comando | ¿Contacta al remoto? | ¿Cambia `origin/main`? | ¿Modifica tu rama `main` o tus archivos? |
|---|---|---|---|
| `git fetch origin` | Sí (solo lectura en remoto) | Sí | **No** (solo actualiza referencias remotas de seguimiento; permite inspeccionar antes de integrar) |
| `git merge origin/main` | **No** (usa lo ya descargado) | No | **Sí** (integra `origin/main` dentro de tu rama actual) |
| `git pull` | Sí | Sí | **Sí** (ejecuta `git fetch` + integración: la estrategia indicada por las opciones o la configuración. Si hay divergencia y falta una política aplicable, Git puede detenerse) |
| `git push origin main` | Sí | Sí (si tiene éxito) | No toca tus archivos locales; actualiza la rama `main` del remoto si la actualización cumple las reglas del remoto (normalmente avance rápido para ramas) |

---

## 4. ¿Por qué Git rechaza un `push` (*non-fast-forward*)?

Si el remoto avanzó con un commit `C` que tú todavía no tienes en tu copia local y tú creaste otro commit `B`, las puntas **divergieron**. Git rechaza `git push` para impedir que borres el commit `C`.

### Diagnóstico antes de integrar
```bash
# 1. Descarga el estado real del remoto sin tocar tu rama
git fetch origin

# 2. Compara commits exclusivos de tu rama (<) y del remoto (>)
git log --oneline --left-right HEAD...origin/main
```

- **`<` (izquierda):** commits que solo existen en tu `HEAD` local.
- **`>` (derecha):** commits que existen en `origin/main` y aún no integraste.
- **Solución segura:** después de descargar, compara con `git log --oneline --left-right HEAD...origin/main`. Las marcas `<` y `>` identifican commits exclusivos de cada lado. Si solo estás por detrás, `git merge --ff-only origin/main` adelanta tu rama. Si ambos lados avanzaron, detente: conserva las dos puntas y continúa en módulo 04 para aprender la integración, y en módulo 05 si aparecen conflictos. En este módulo no fuerces ni reescribas el remoto.

---

## 5. Diagrama de flujo del módulo

```mermaid
flowchart TD
    A["Otro clon publica commit C en origin"] --> B["Tu main local tiene commit B (divergencia)"]
    B --> C["git push origin main -> Rechazado (non-fast-forward)"]
    C --> D["git fetch origin -> Actualiza origin/main sin tocar tus archivos"]
    D --> E["git log --left-right HEAD...origin/main -> Inspecciona < y >"]
    E --> F{"¿Hay commits exclusivos de ambos lados?"}
    F -- "Sí" --> G["Conserva las puntas; estudia integración en el módulo 04"]
    F -- "No; solo detrás" --> H["git merge --ff-only origin/main -> Avance rápido"]
```

---

## 6. Errores frecuentes y buenas prácticas

### Errores frecuentes
1. **Forzar una publicación tras un rechazo:** puede dejar commits del equipo fuera de la historia de la rama remota. No lo hagas en Fundamentos; inspecciona primero y conserva el trabajo.
2. **Olvidar `git fetch` antes de diagnosticar:** sin `fetch`, `git status` y `origin/main` muestran información desactualizada.
3. **Subir archivos generados o credenciales:** revisa también los commits que publicarás, no solo el estado actual. `.gitignore` no elimina secretos del historial.

### Buenas prácticas
- Ejecuta `git fetch` y `git log --oneline --left-right HEAD...origin/main` antes de integrar cambios remotos importantes.
- Usa `git push -u origin main` la primera vez para simplificar futuros `git status` (verás cuántos commits estás `ahead`/`behind`).
- Mantén un `README.md` claro con propósito del proyecto, requisitos y pasos de verificación.

---

## 7. Laboratorio real seguro paso a paso (*offline* con remoto `--bare`)

Simularás un servidor remoto **sin internet** usando un repositorio desnudo inicializado explícitamente con `--initial-branch=main` (`remoto.git`) y **dos clones locales** (`clon-a` y `clon-b`) dentro de una carpeta temporal única, sin depender de tu configuración `--global`.

### Git Bash
Ejecuta el bloque dentro de una subshell: los paréntesis aíslan `set -e` y el directorio actual de tu terminal. Detente si alguna orden falla.

```bash
(
set -e
lab="$(mktemp -d)"

# 1. Remoto bare offline con rama inicial explícita main
git init --bare --initial-branch=main "$lab/remoto.git"

# 2. Clon A publica base
git clone "$lab/remoto.git" "$lab/clon-a"
cd "$lab/clon-a"
git config --local user.name "Estudiante A"
git config --local user.email "a@ejemplo.local"
printf "# Proyecto Remoto\n" > README.md
git add -- README.md
git commit -m "docs: portada inicial"
git push -u origin main

# 3. Clon B hereda main del remoto bare y publica avance
git clone "$lab/remoto.git" "$lab/clon-b"
cd "$lab/clon-b"
git config --local user.name "Estudiante B"
git config --local user.email "b@ejemplo.local"
printf "Cambio desde clon B\n" >> README.md
git add README.md
git commit -m "docs: agrega nota de B"
git push origin main

# 4. Clon A observa primero con fetch e integra con ff-only
cd "$lab/clon-a"
git fetch origin
git log --oneline --left-right HEAD...origin/main
git merge --ff-only origin/main
git --no-pager log --oneline
printf 'Carpeta de práctica: %s\n' "$lab"
)
```

Anota la ruta impresa. Para retomar el reto 2, sustituye la ruta de ejemplo en `cd "ruta-anotada/clon-a"` o `cd "ruta-anotada/clon-b"`.

---

## 7B. Práctica guiada con GitHub real (requiere internet y cuenta en GitHub)

Cuando quieras dar el salto del remoto local `--bare` a **GitHub real** (no requiere conocimientos de HTML, CSS ni JavaScript):

1. **Crea un repositorio de práctica privado y vacío en GitHub:** entra a `github.com` → **New repository**, asigna un nombre (ej. `practica-remoto-git`) y créalo **sin** `README` ni `.gitignore` inicial.
2. **Autenticación:** para repositorios privados o publicaciones por HTTPS, **Git Credential Manager (GCM)** puede solicitar autorización mediante el navegador si está instalado y configurado. También existen tokens de acceso con permisos mínimos y SSH (se estudia con mayor profundidad posteriormente). No uses la contraseña de tu cuenta como contraseña Git ni pegues tokens en URLs, comandos, capturas o evidencias.
3. **Conecta y publica desde una copia local nueva de práctica, que ya tenga un commit y no tenga origin:**
   ```bash
   git remote add origin https://github.com/TU-USUARIO/practica-remoto-git.git
   git push -u origin main
   ```
4. **Clona en otra carpeta temporal y verifica:** ejecuta `git clone https://github.com/TU-USUARIO/practica-remoto-git.git` en otra ruta temporal y confirma con `git remote -v` y `git log --oneline` que el historial coincide con el publicado en la web.

---

## 8. Ejercicios, retos y autoevaluación

1. **Predicción:** Si `git log --oneline --left-right HEAD...origin/main` imprime dos líneas con `<` y una línea con `>`, ¿cuántos commits exclusivos tiene tu rama local y cuántos tiene el remoto?
2. **Reto práctico:** En `clon-a` crea un archivo `local.txt` y confírmalo sin hacer `push`; en `clon-b` crea `equipo.txt`, confírmalo y haz `push`. Vuelve a `clon-a`, intenta `git push origin main` y registra el rechazo. Ejecuta `git fetch origin` y `git log --oneline --left-right HEAD...origin/main`. Identifica un commit exclusivo de cada lado y conserva los clones en ese estado. La integración continúa en el [apunte del módulo 04](RAMAS%20Y%20MERGE.md).
3. **Autoevaluación rápida:**
   - ¿Qué comando actualiza `origin/main` sin tocar tu directorio de trabajo ni tus commits?
   - ¿Qué opción de `git push` registra la rama remota por defecto para futuros `push`/`pull`?

---

## 9. Solucionario separado

- **Pregunta 1:** `<` indica **2 commits exclusivos en tu `HEAD` local** y `>` indica **1 commit exclusivo en `origin/main`**. Como ambos lados avanzaron, no es posible un *fast-forward*; debes integrar con `merge` (o coordinar `rebase` en ramas privadas).
- **Reto 2:** El remoto rechaza la publicación porque `clon-a` no contiene el commit de `clon-b`. Después de `fetch`, el log muestra `<` para el commit de `local.txt` y `>` para el de `equipo.txt`. `HEAD` sigue en la punta local. Ese es el estado inicial de la integración del módulo 04.
- **Autoevaluación 3:** `git fetch` (o `git fetch origin`); la opción de seguimiento es `-u` (`--set-upstream`).

---

## 10. Resumen, hoja de referencia y referencias oficiales

| Comando | Finalidad |
|---|---|
| `git remote -v` | Lista los remotos configurados y sus URLs |
| `git remote add origin <url>` | Enlaza un remoto llamado `origin` |
| `git clone <url>` | Descarga un repositorio completo y configura `origin` |
| `git fetch origin` | Descarga referencias del remoto sin modificar tu rama |
| `git log --oneline --left-right HEAD...origin/main` | Compara commits exclusivos locales (`<`) vs remotos (`>`) |
| `git push -u origin main` | Publica `main` y guarda su seguimiento |
| `git branch -vv` | Inspecciona ramas locales y seguimiento configurado |
| `git rev-parse --abbrev-ref --symbolic-full-name @{u}` | Consulta el upstream de la rama actual si existe |
| `git pull --ff-only` | Descarga e integra únicamente mediante avance rápido; rechaza divergencias |
| `git merge --ff-only origin/main` | Integra la referencia ya descargada solo si es posible un avance rápido |

- [Documentación oficial de `git-remote`](https://git-scm.com/docs/git-remote)
- [Documentación oficial de `git-fetch`](https://git-scm.com/docs/git-fetch)
- [Documentación oficial de `git-push`](https://git-scm.com/docs/git-push)
- Práctica interactiva asociada: [Ejercicio 05 — Fetch, Pull y Push](../../Ejercicios/Fundamentos/05-fetch-pull-y-push/index.html)

## Ampliación de dominio: Seguimiento y divergencia

`origin/main` es la referencia local de seguimiento de la rama remota; `main` es una rama local. `origin` es el nombre configurado del remoto. `git fetch` actualiza las referencias descargadas sin integrar cambios. El upstream es la rama configurada para el seguimiento habitual de una rama local.

```bash
# Inspeccionar las ramas locales y su seguimiento configurado
git branch -vv
# Consultar el upstream de la rama actual, si existe
git rev-parse --abbrev-ref --symbolic-full-name @{u}
```

Por ejemplo, `[origin/main: ahead 1, behind 2]` indica un commit exclusivo de la rama local y dos exclusivos de la referencia descargada. Ejecuta `git fetch origin` antes de interpretar esa distancia. Si no hay upstream, la segunda consulta falla; esto no significa que hayas perdido commits. `git pull --ff-only` rechaza una divergencia. La integración mediante merge o rebase se estudia en módulos posteriores.

**Reto autónomo:** Con dos clones de un remoto bare de práctica, confirma un cambio diferente en cada clon desde una base común, publica el primero y ejecuta fetch en el segundo. Predice `git merge --ff-only origin/main`. Esta opción solo mueve la rama si su punta actual es antepasado de `origin/main`. Si ambas ramas avanzaron por separado, se detiene. El grafo y otras estrategias se estudian en el módulo 04.

Utiliza el entorno temporal descrito en esta guía. Registra la predicción, comandos y salidas.

### Pistas progresivas

1. **Conceptual.** Las puntas local y descargada pueden separarse aunque compartan un commit base.
2. **Herramienta.** Usa `git fetch origin`, `git log --oneline --all` y `git merge --ff-only origin/main`.
3. **Procedimiento.** Guarda el SHA local antes de fetch y comprueba que la negativa de avance rápido no lo cambia.

### Solución razonada y criterio de aprobación

El avance rápido falla porque ambas puntas tienen commits exclusivos. Fetch no mueve main. Conserva el trabajo y estudia integración divergente en los módulos siguientes; nunca fuerces la publicación para resolverlo.

Entrega evidencias equivalentes y justifica tu decisión. [Referencia oficial](https://git-scm.com/docs/git-fetch).


## 11. Diagnóstico reproducible de remotos y seguimiento

| Síntoma | Primera comprobación | Decisión segura |
|---|---|---|
| origin ya existe | git remote -v | No vuelvas a añadirlo; comprueba si es la dirección deseada. |
| Repository not found | git remote -v | Comprueba URL, existencia y permisos. No compartas credenciales. |
| main sin upstream | git branch -vv | Tras publicar correctamente, usa git push -u origin main o configura seguimiento existente. |
| src refspec main does not match any | git status; git log --oneline | Verifica el nombre de rama y que exista un primer commit. |
| non-fast-forward | git fetch origin; git log --oneline --left-right HEAD...origin/main | Si hay divergencia, detente y continúa en módulo 04. |

### Reto de inspección sin integración

Desde clon-a, antes de fetch, anota el SHA con `git rev-parse HEAD` y la referencia con `git rev-parse origin/main`. Haz que clon-b publique un cambio. Comprueba que origin/main de A sigue desactualizada hasta fetch. Después de fetch, demuestra que HEAD y README.md no cambiaron. Si A no tiene commits propios nuevos y su árbol está limpio, usa `git pull --ff-only` para sincronizar. Anota los SHA y compara ambos clones. No se necesitan ramas adicionales ni credenciales reales.

**Criterio:** distinguir las tres ubicaciones, demostrar la diferencia entre descarga e integración y explicar por qué un rechazo protege el historial. En una variante divergente, conserva ambas puntas y aplaza la integración hasta módulo 04.


## 12. Prácticas complementarias

- [05A. Configuración y diagnóstico de remotos](../../Ejercicios/Fundamentos/05a-configuracion-de-remotos/index.html)
- [05B. Clonación y seguimiento](../../Ejercicios/Fundamentos/05b-clonacion-y-seguimiento/index.html)
- [05C. Inspector de sincronización](../../Ejercicios/Fundamentos/05c-inspector-de-sincronizacion/index.html)
- [05D. Diagnóstico de publicaciones rechazadas](../../Ejercicios/Fundamentos/05d-diagnostico-de-push-rechazado/index.html)
- [05E. Autenticación y publicación segura](../../Ejercicios/Fundamentos/05e-autenticacion-y-publicacion-segura/index.html)

- [Proyecto 04 · Sincronización entre colaboradores](../../Proyectos/Fundamentos/11-sincronizacion-colaboradores/index.html)
- [Proyecto 05 · Centro de diagnóstico de remotos](../../Proyectos/Fundamentos/12-diagnostico-de-remotos/index.html)
