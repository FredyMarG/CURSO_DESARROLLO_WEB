# 01. Introducción y Configuración — Git y GitHub

> **Nivel:** Fundamentos (Módulo 01 de 13)  
> **Duración estimada:** 45–60 min  
> **Prerrequisitos:** Ninguno de terminal: aprenderás a abrir Git Bash, orientarte y crear una carpeta temporal en la sección 3B. **No requiere conocimientos previos de HTML, CSS ni JavaScript.**

---

## 1. Objetivos de aprendizaje y mapa de alcance

Al terminar este módulo serás capaz de:
1. Explicar qué es un **sistema de control de versiones distribuido**, qué es **Git** y en qué se diferencia de **GitHub**.
2. Instalar y verificar Git en **Git Bash**, diagnosticando problemas de `PATH`.
3. Distinguir los niveles de configuración (`--system`, `--global`, `--local` y `-c` puntual) e inspeccionar qué archivo define el valor efectivo con `git config --show-scope --show-origin --list`.
4. Configurar una identidad ficticia en una carpeta temporal y predecir qué repositorios usan `init.defaultBranch`.
5. Distinguir autoría de autenticación. El editor, la conversión de saltos de línea y el alta de credenciales se presentan como contexto. La práctica obligatoria es local.

### Clasificación de alcance del módulo

| Categoría | Conceptos en este módulo |
|---|---|
| **Obligatorio** | Control de versiones vs copias manuales, Git vs GitHub, instalación y `git --version`, diagnóstico de `PATH`, `user.name`, `user.email`, `init.defaultBranch main`, `--global` vs `--local`, `git config --show-scope --show-origin --list` |
| **Introducción conceptual** | Sistema distribuido y *snapshots*, `core.editor`, HTTPS (`GCM` / `PAT`) vs SSH (`Ed25519`), `core.autocrlf` y `.gitattributes`, diferencia básica entre `git diff` (qué cambió) y `git blame` (quién tocó cada línea) |
| **Ampliación opcional** | Personalización avanzada de terminal o editor; el visor técnico HTML/JS opcional de la lección (requiere cursos posteriores) |
| **Contenido de módulos posteriores** | Flujo completo de `add`/`commit` (Módulo 02), conexión y `push`/`pull` con GitHub (Módulo 03), ramas y `merge` (Módulo 04), `git blame` en profundidad (Módulos avanzados), `worktree`, objetos internos (`blob`/`tree`), alias y firma criptográfica de commits |

---

## 2. ¿Por qué existe el control de versiones?

Sin control de versiones, un proyecto termina lleno de copias como `proyecto_final.zip` o `proyecto_final_v2.zip`: no sabes qué líneas cambiaron entre versiones, volver atrás es lento y trabajar en equipo se vuelve caótico.

Un **Sistema de Control de Versiones (VCS)** guarda un historial ordenado de cambios:
- Para ver **qué líneas cambiaron** entre dos versiones existe `git diff`.
- Para investigar **qué autor y commit modificaron cada línea** existe `git blame` (que estudiarás más adelante).

### Git como sistema distribuido y de *snapshots*

- **Distribuido (local, red interna e internet):** En un sistema centralizado dependes de un servidor central para confirmar cada cambio. En Git puedes trabajar **localmente** sin conexión (commits, historial, `git diff`) e incluso sincronizar con **repositorios remotos locales** (otra carpeta en tu mismo equipo o un servidor de red local/intranet) **sin internet**. Solo cuando sincronizas con servicios alojados en internet (como GitHub) necesitas conexión a internet. *Nota técnica:* un `git clone` estándar copia el historial completo, pero existen clones superficiales (`--depth`) y parciales (`--filter`) que no descargan todo el historial ni todos los objetos de inmediato.
- **Snapshots (instantáneas):** Cada confirmación (*commit*) registra una instantánea del estado del proyecto; los archivos que no cambiaron no se duplican innecesariamente.

> **Analogía:** Es como un álbum de fotos de tu escritorio: cada foto muestra cómo estaba todo en ese momento, sin volver a fabricar las piezas que no moviste.

---

## 3. Git no es lo mismo que GitHub

| Aspecto | Git | GitHub |
|---|---|---|
| **Dónde vive** | Local en tu PC (terminal / VS Code) | Servicio web en la nube (`github.com`) |
| **Función principal** | Rastrear historial, ramas y commits locales | Alojar repositorios remotos, Pull Requests, Issues y Actions |
| **Alternativas** | Mercurial, SVN | GitLab, Bitbucket, Gitea |
| **Requiere internet** | No para trabajo local ni con remotos en tu equipo o red interna; sí al conectar con servidores en internet | Sí |

---

## 3B. Primeros pasos en la terminal (Git Bash)

Antes de ejecutar comandos de Git, necesitas orientarte en la **terminal** (ventana de texto donde escribes órdenes al sistema operativo):

- **Prompt:** texto inicial que muestra tu usuario y la carpeta actual donde se ejecutarán los comandos.
- **Comandos básicos de orientación (no modifican tus repositorios):**
  - Ver carpeta actual: `pwd`.
  - Listar archivos y carpetas: `ls -la`.
  - Entrar o subir de carpeta: `cd carpeta`, y `cd ..` para subir un nivel.
  - Crear una carpeta nueva: `mkdir nombre`.
- **Reglas prácticas para principiantes:**
  - Si una ruta tiene espacios, enciérrala entre comillas (`"C:\Proyectos\mi curso"`).
  - Pulsa `Tab` para autocompletar nombres de carpetas y `Ctrl + C` si necesitas cancelar una orden bloqueada.
- **Anatomía progresiva de un comando Git:**
  - `git` (programa principal) + `config` (subcomando) + `--global` (bandera larga con doble guion que indica alcance) + `user.name "Tu Nombre"` (clave y valor).
  - Las banderas cortas usan un guion (`-b main` para indicar rama inicial, `-c clave=valor` para ajuste puntual de un comando).

---

## 4. Instalación y diagnóstico en la terminal

**Git Bash** es la terminal oficial del curso. Si existen varias instalaciones de Git, comprueba cuál se ejecuta mediante `command -v git` y `type -a git`.

### Instalación recomendada
- **Windows:** instala Git for Windows desde [git-scm.com](https://git-scm.com/download/win), abre Git Bash desde el menú Inicio y verifica la instalación.
- **Linux (Debian/Ubuntu):** `sudo apt update && sudo apt install git`
- **macOS:** `xcode-select --install` (o `brew install git`)

### Diagnóstico de `PATH` y versión

`PATH` es una lista de directorios que Bash consulta para encontrar programas. `command -v git` muestra qué ejecutable se resolverá; `type -a git` enumera las coincidencias disponibles. En Windows, abre Git Bash desde Inicio después de instalar Git. Si `command -v git` no imprime una ruta, vuelve a abrir la terminal y verifica la instalación.

```bash
# En Git Bash / Linux / macOS: muestra la ruta activa del binario y su versión
command -v git
git --version
```

**Resultado esperado:** una versión como `git version 2.4x.x`. Si no lo reconoce, cierra y vuelve a abrir la terminal o verifica la variable `PATH`.

---

## 5. Niveles de configuración y prioridad

Git guarda ajustes en archivos de texto organizados por alcance. Si dos niveles definen la misma clave, **gana el más específico**:

1. **`--system` (menor prioridad):** aplica a todos los usuarios del sistema operativo (por ejemplo `etc/gitconfig` dentro de la instalación de Git).
2. **`--global`:** aplica a tu usuario (`~/.gitconfig` o, si existe según XDG, `~/.config/git/config`). Es el lugar habitual para tu identidad personal.
3. **`--local`:** aplica **solo al repositorio actual** (`.git/config`). Ideal para prácticas o proyectos con otro correo.
4. **`-c clave=valor` en ejecución (mayor prioridad):** sobrescribe temporalmente **solo ese comando**, sin modificar ningún archivo.

> **Nota sobre identidad:** `user.name` y `user.email` son metadatos de autoría editables libremente por quien configura Git; no prueban criptográficamente la identidad del autor. Si dos archivos en distintos niveles definen la misma clave, prevalece el de mayor prioridad (en lectura multi-valor como listas puede haber acumulación, pero para `user.name`/`user.email` gana la última definición).

### Inspeccionar el origen real

```bash
git config --show-scope --show-origin --list
```

Muestra el **alcance** y el **origen** de cada entrada leída. Una clave puede aparecer varias veces en el listado. Para consultar el valor efectivo de `user.name` y su procedencia usa `git config --show-scope --show-origin --get user.name`. Un valor dado con `git -c` aparece con alcance `command` y un origen de línea de comandos.

---

## 6. Configuración esencial paso a paso

`user.name` y `user.email` registran tu **identidad de autoría** en los metadatos del commit (**no** son una firma criptográfica; la firma de commits con GPG o SSH es un tema posterior de seguridad).

```bash
# 1. Identidad de autoría (no sobrescribas tu --global si solo estás practicando; usa --local en un repo temporal)
git config --global user.name "Tu Nombre"
git config --global user.email "tu@correo.com"

# 2. Definir 'main' como rama inicial al crear repositorios nuevos
git config --global init.defaultBranch main

```

### Personalización opcional (no necesaria para aprobar)

Ejecuta estas órdenes por separado únicamente si necesitas el ajuste y has comprobado la política de tu equipo.

```bash
# 3. Solo si code --version funciona: usar VS Code como editor (--wait)
git config --global core.editor "code --wait"

# 4. Ejemplo de política habitual de Windows; consulta primero las reglas del proyecto
git config --global core.autocrlf true
```

### Aclaraciones técnicas clave
- **Gráfica de contribuciones en GitHub:** usar un correo verificado en tu cuenta de GitHub es **necesario** para asociar tus commits, pero **no garantiza por sí solo** que todos aparezcan en la gráfica (GitHub exige además condiciones como que el commit esté en la rama por defecto o en `gh-pages` y en un repositorio elegible). Puedes usar el correo privado *noreply* que ofrece GitHub.
- **Editor:** Comprueba con `code --version` que el lanzador de VS Code está en el `PATH` antes de configurar `core.editor`. `--wait` mantiene el proceso abierto hasta que cierres los archivos que Git pidió editar, para que Git pueda leer lo que guardaste. Si el comando no está disponible, conserva el editor predeterminado o configura uno que tu terminal pueda abrir. `git var GIT_EDITOR` muestra el editor efectivo; si falla en una terminal sin editor disponible, registra el diagnóstico y selecciona un editor instalado. Por ejemplo, si `command -v vi` devuelve una ruta, puedes configurar `git config --local core.editor vi` dentro del repositorio temporal y repetir la consulta.
- **Rama inicial:** `main` es una convención. `init.defaultBranch` solo elige el nombre al crear un repositorio nuevo con `git init` sin `-b`. El ajuste no renombra ramas ni cambia la rama actual de repositorios existentes. Por ejemplo, si la carpeta A ya usa `master` y luego eliges `main` como valor predeterminado, A sigue en `master` y una nueva carpeta B inicializada sin `-b` empieza en `main`. En la práctica usa `git init -b main` y verifica el nombre con `git symbolic-ref --short HEAD`. Verás `main` incluso antes del primer commit.
- **Saltos de línea:** `LF` y `CRLF` son dos maneras de marcar dónde acaba una línea. Cuando la política de Git trata un archivo como texto, `core.autocrlf=true` normaliza a LF al preparar el contenido con `git add` y escribe CRLF al volver a materializarlo en el directorio de trabajo. Con `input` solo se aplica la conversión de entrada. El sistema operativo por sí solo no determina cómo se guardó un archivo.
- **Política del equipo:** `.gitattributes` permite versionar reglas por ruta. `* text=auto` activa la detección de texto y su normalización, pero no fija por sí solo el formato que se verá en el disco de todos. Si el equipo requiere LF también en los archivos de trabajo para un tipo concreto, puede declarar, por ejemplo, `*.sh text eol=lf`. Si un cambio parece modificar todo el archivo sin alterar sus palabras, consulta `git ls-files --eol -- ruta.txt` para comparar el índice (`i/`), el archivo de trabajo (`w/`) y los atributos efectivos. Revisa la política del repositorio antes de cambiar la configuración. [Atributos y finales de línea en Git](https://git-scm.com/docs/gitattributes)

---

## 7. Autenticación con GitHub: HTTPS vs SSH (Introducción conceptual)

GitHub no acepta tu contraseña normal de cuenta en la terminal. Sus dos mecanismos principales (que usarás al conectar remotos en el Módulo 03) son:

| Método | Cómo autentica | Cuándo elegirlo |
|---|---|---|
| **HTTPS + Git Credential Manager (GCM) / PAT** | **GCM** abre el navegador para autenticarte por OAuth y guarda el acceso en el almacén seguro del sistema; un **Personal Access Token (PAT)** reemplaza a la contraseña con permisos acotados (útil en automatización o sin GCM) | Muy directo al empezar en Windows (GCM viene con Git for Windows) |
| **SSH (`Ed25519`)** | Par de llaves criptográficas: la **pública** (`.pub`) se registra en GitHub y la **privada** (sin extensión) permanece protegida con frase de paso en tu equipo | Uso frecuente sin repetir inicio web |

### Precaución obligatoria antes de crear llaves SSH

Antes de ejecutar `ssh-keygen`, **comprueba si ya tienes llaves** para no sobrescribir una existente:

```bash
# Git Bash / Linux / macOS: listar llaves previas en ~/.ssh
ls -la ~/.ssh
```

Si no existe `id_ed25519` ni `id_ed25519.pub`, puedes generar el par con `ssh-keygen -t ed25519 -C "tu@correo.com"`, copiar **solo** la pública (`.pub`) a GitHub y comprobar con `ssh -T git@github.com` comparando la huella oficial del servidor antes de confiar en ella. **Jamás** compartas la llave privada ni incrustes tokens en URLs.

---

## 8. Flujo de decisión de configuración (Diagrama)

```mermaid
flowchart TD
    A["1. Verificar git --version y PATH"] --> B{"2. ¿Práctica temporal o uso real?"}
    B -- "Práctica temporal" --> C["Usar carpeta temporal única + --local"]
    B -- "Uso real en mi PC" --> D["Configurar --global user.name, user.email e init.defaultBranch main"]
    C --> E["Auditar con git config --show-scope --show-origin --list"]
    D --> E
    E --> F["Preparar autenticación (HTTPS GCM/PAT o SSH Ed25519 revisando ~/.ssh antes)"]
```

---

## 9. Laboratorio real seguro paso a paso (carpeta temporal única)

Este laboratorio crea una **carpeta temporal nueva y única** cada vez y usa únicamente `--local` para **no modificar tu configuración `--global` real**.

### Git Bash
```bash
# 1. mktemp -d crea un directorio temporal único y devuelve su ruta
lab=$(mktemp -d -t lab-git-config-XXXXXX)

# 2. Verifica que el directorio exista (-d) antes de entrar e inicializar Git
if [ -n "$lab" ] && [ -d "$lab" ] &&
    cd "$lab" &&
    git init -b main &&
    git config --local user.name "Perfil Practica" &&
    git config --local user.email "practica@ejemplo.local"; then
    # Comprueba alcance, archivo exacto y valor leído.
    git config --show-scope --show-origin --get user.name
    git config --show-scope --show-origin --get user.email
else
    # Detiene la práctica sin cerrar Git Bash.
    printf '%s\n' "Preparación fallida: revisa el error antes de continuar."
fi
```

**Resultado esperado:** ambas consultas imprimen `local`, la ruta `.git/config` dentro de la carpeta temporal y los valores `"Perfil Practica"` y `"practica@ejemplo.local"`. Si abres otra carpeta fuera del laboratorio y ejecutas `git config --global user.name`, tu configuración real seguirá intacta.

---

## 10. Evaluación del módulo (más allá del quiz)

> **Niveles de aprendizaje (`H-025`):**
> 1. **Lectura:** recorrer la guía o las diapositivas del módulo.
> 2. **Práctica:** usar el simulador y ejecutar el laboratorio real en carpeta temporal.
> 3. **Aprobación del quiz:** responder las preguntas rápidas de repaso (comprobación inicial, no dominio).
> 4. **Dominio demostrado:** superar con evidencia verificable las **cuatro partes** siguientes y el ejercicio [01. Configuración de Git](../../Ejercicios/Fundamentos/01-configuracion-de-git/index.html).

### Parte A — Aplicación práctica (Prioridad de ámbitos)
En tu equipo tienes `user.name = "Ana"` en `--global`. Dentro de un repositorio `repo-empresa`, configuras `user.name = "Ana Empresa"` con `--local`.
1. ¿Qué nombre quedará registrado si haces un commit dentro de `repo-empresa`?
2. ¿Qué nombre quedará si creas otro repositorio distinto en tu Escritorio sin tocar `--local`?
- **Criterio verificable de aprobación (Parte A):** respondes correctamente ambos casos justificando el alcance (`local` vs `global`) antes de consultar el solucionario.

### Parte B — Interpretación de resultados
Observas la siguiente salida al ejecutar `git config --show-scope --show-origin --list`:
```text
global  file:C:/Users/Ana/.gitconfig           user.email=ana.personal@correo.com
local   file:.git/config                       user.email=ana.trabajo@empresa.com
```
¿Cuál es el valor efectivo que usará Git en este directorio y por qué aparecen dos líneas?
- **Criterio verificable de aprobación (Parte B):** identificas el valor ganador (`ana.trabajo@empresa.com`), su archivo de origen (`.git/config`) y explicas por qué `--list` muestra ambos niveles.

### Parte C — Diagnóstico de errores
Diagnostica cada situación indicando causa probable y solución:
1. Instalas Git en Windows, pero al escribir `git --version` en una terminal que ya estaba abierta dice que el comando no existe.
2. Subiste tus commits a GitHub, pero no aparecen asociados a tu perfil ni suman en tu gráfica de contribuciones.
3. Quieres configurar SSH, pero no sabes si ya tienes una llave previa en tu equipo.
- **Criterio verificable de aprobación (Parte C):** propones la causa técnica y el comando concreto de diagnóstico para los **3** casos (`command -v git`, verificación de correo y reglas de gráfica, listado previo de `~/.ssh`).

### Parte D — Evidencia de ejecución del laboratorio real
Completa el **Laboratorio real seguro** (Sección 9) en tu carpeta temporal única y ejecuta dentro de ella:
```bash
git config --show-scope --show-origin --list
git -c user.name="Prueba Puntual" config --get user.name
git config --local --get user.name
```
- **Criterio verificable de aprobación (Parte D):** conservas la salida real de tu terminal mostrando alcance `local` apuntando a `.git/config` dentro de la carpeta temporal, `Prueba Puntual` en la lectura temporal con `-c`, `"Perfil Practica"` intacto en `--local`, y confirmas que tu `--global` real no fue alterado.

### Pistas progresivas
- **Pista 1 (Parte A y B):** En `git config --list`, el alcance más específico (`local`) prevalece sobre `global`, y `global` sobre `system`.
- **Pista 2 (Parte C1):** Los procesos ya abiertos no recargan automáticamente cambios hechos al `PATH` del sistema.
- **Pista 3 (Parte C2 y C3):** Revisa si el correo de `user.email` coincide con un correo verificado en GitHub (y la rama del repositorio), y lista `~/.ssh` antes de crear llaves nuevas.
- **Pista 4 (Parte D):** La bandera `-c` vive solo durante la ejecución de ese comando.

### Checklist de dominio demostrado del Módulo 01
- [ ] **Lectura y Práctica:** distingo Git (local), remotos locales/red interna (sin internet) y plataformas en la nube (internet), y ejecuté el laboratorio en carpeta temporal única.
- [ ] **Diagnóstico:** interpreto `git config --show-scope --show-origin --list` y resolví las Partes A, B, C y D con evidencia real.
- [ ] **Ejercicio interactivo:** completé [01. Configuración de Git](../../Ejercicios/Fundamentos/01-configuracion-de-git/index.html) sin depender del solucionario.

---

## 11. Solucionario separado

- **Parte A:** 1) `"Ana Empresa"`, porque `--local` sobrescribe a `--global` dentro de `repo-empresa`. 2) `"Ana"`, porque `--local` solo afecta al repositorio donde se configuró.
- **Parte B:** El valor efectivo es `ana.trabajo@empresa.com`. `--list` muestra todas las definiciones encontradas en orden de menor a mayor prioridad; la última (`local`, en `.git/config`) es la que gana.
- **Parte C:**
  1. La terminal abierta conserva el `PATH` anterior a la instalación; cierra y abre una terminal nueva y confirma con `command -v git`.
  2. Probablemente `user.email` no coincide con un correo **verificado** en tu cuenta de GitHub (o los commits están en una rama/repositorio que no cumple las reglas de la gráfica de contribuciones).
  3. Lista primero `~/.ssh` (`ls -la ~/.ssh`) antes de ejecutar `ssh-keygen`.
- **Parte D:** El primer comando lista los ajustes leídos y sus orígenes. El segundo imprime `Prueba Puntual` (sobrescritura temporal con `-c` en ese único proceso). El tercero imprime `Perfil Practica`, demostrando que `-c` no modifica `.git/config`.

---

## 12. Hoja de referencia rápida (Cheat Sheet)

| Comando | Propósito |
|---|---|
| `git --version` | Comprueba la versión instalada de Git |
| `command -v git` | Verifica la ruta del ejecutable en `PATH` (Git Bash) |
| `git config --global user.name "Nombre"` | Define tu nombre de autoría para tu usuario |
| `git config --global user.email "correo"` | Define tu correo de autoría para tu usuario |
| `git config --global init.defaultBranch main` | Establece `main` como rama inicial |
| `git config --global core.editor "code --wait"` | Configura VS Code esperando cierre de pestaña |
| `git config --local clave "valor"` | Fija un ajuste solo en el repositorio actual |
| `git config --show-scope --show-origin --list` | Audita alcance, archivo y valor de cada ajuste |

---

## 13. Práctica guiada y recursos del módulo

- **Presentación interactiva y simulador:** [Módulo 01 — Introducción y configuración](../../Fundamentos/01-introduccion-y-configuracion/index.html)
- **Ejercicio práctico del módulo:** [01. Configuración de Git](../../Ejercicios/Fundamentos/01-configuracion-de-git/index.html)
- **Laboratorio de M01:** [Lab 02 · Configuración](../../Laboratorios/Fundamentos/02-lab-configuracion/index.html). El Lab 01 del centro prepara y confirma cambios y corresponde a M02.
- **Proyecto 01:** realiza solo la [preparación del repositorio personal](../../Proyectos/Fundamentos/01-repositorio-personal/documentacion/01-guia-construccion.md). Los commits, remoto e integración se completan al estudiar M02–M04.

## 14. Referencias oficiales

- [Documentación oficial de `git-config`](https://git-scm.com/docs/git-config)
- [Documentación oficial de `git-init` e `init.defaultBranch`](https://git-scm.com/docs/git-init)
- [Huellas oficiales SSH de GitHub](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/githubs-ssh-key-fingerprints)
- [Configurando Git por primera vez en Pro Git](https://git-scm.com/book/es/v2/Inicio---Configurando-Git-por-primera-vez)

## Ampliación de dominio: Precedencia de configuración

Git lee configuración de sistema, usuario, repositorio y opciones de invocación. Para una clave escalar como user.name gana el valor de mayor precedencia; algunas claves admiten múltiples valores.

```bash
git config --show-origin --show-scope --get user.name
```

**Reto autónomo:** En un repositorio temporal configura user.name local como Equipo A. Predice qué devuelve git -c user.name=Temporal config --get user.name y luego git config --get user.name.

Utiliza el entorno temporal descrito en esta guía. Registra la predicción, comandos y salidas.

### Pistas progresivas

1. **Conceptual.** Identifica el valor guardado y el de una sola invocación.
2. **Herramienta.** Consulta `git config --show-origin --show-scope --get user.name`.
3. **Procedimiento.** Registra el valor local, repite con `git -c user.name=Temporal` y vuelve a consultar sin `-c`.

### Solución razonada y criterio de aprobación

Temporal y Equipo A. -c solo afecta esa invocación. Comprueba ámbito y origen. Si Git no puede inferir una identidad al confirmar, configura nombre y correo locales, no credenciales.

Entrega evidencias equivalentes y justifica tu decisión. [Referencia oficial](https://git-scm.com/docs/git-config).

---

## 15. Reto integrador del Módulo 01: Preparación y auditoría de dos entornos Git independientes

**Objetivo:** demostrar dominio de instalación, `PATH`, ámbitos, identidad, rama inicial, sobrescritura temporal `-c` y diagnóstico con Git real, en carpetas temporales.

**Escenario:** debes preparar dos carpetas temporales independientes (`entorno-personal` y `entorno-equipo`) en tu equipo, auditar qué archivo define cada ajuste y comprobar cómo reacciona Git ante una consulta puntual y una clave inexistente.

### Requisitos verificables
1. Verifica `git --version` y la ruta del ejecutable (`command -v git`).
2. Crea dos carpetas temporales únicas (`entorno-personal` y `entorno-equipo`), inicializa ambas con rama inicial `main` (`git init -b main`) y comprueba `git symbolic-ref --short HEAD` en cada una.
3. Configura identidades `--local` distintas en cada repositorio (`user.name` y `user.email` ficticios) sin modificar `--global`.
4. Audita ambos entornos con `git config --show-scope --show-origin --list`. Para tu entrega conserva solo las líneas de identidad local ficticia.
5. Ejecuta en `entorno-equipo` una consulta puntual con `git -c user.name="Invitado" config --show-scope --show-origin --get user.name`, verifica después que `git config --local --get user.name` sigue intacto y comprueba qué ocurre al consultar una clave inexistente (`git config --get user.inexistente`). Consulta inmediatamente `echo $?`: el valor esperado es `1` si la clave no existe.
6. **Introducción opcional:** consulta el editor efectivo con `git var GIT_EDITOR` y, si quieres reconocer la carpeta de SSH, enumera sus archivos con `ls -la ~/.ssh`. Si no existe, puedes seguir con el reto. La creación de llaves se estudia en M03.
7. Antes y después de la práctica, compara la configuración global sin divulgarla. Ejecuta esta función en Git Bash; si Git no puede leer la configuración global, informa el error y no declares la comprobación aprobada. Una configuración global inexistente puede explicar el error: comprueba el diagnóstico de Git sin crear archivos globales para esta práctica.

```bash
huella_global() {
    # Captura el listado sin imprimirlo; conserva el estado de Git.
    local listado
    listado=$(git config --global --list) || return 1
    # Calcula la huella únicamente si la lectura fue satisfactoria.
    printf '%s' "$listado" | sha256sum
}
# Antes de crear los repositorios:
antes=$(huella_global) || antes=
# Después de completar los repositorios, en la misma sesión:
despues=$(huella_global) || despues=
if [ -n "$antes" ] && [ -n "$despues" ]; then
    if [ "$antes" = "$despues" ]; then
        echo "Configuración global intacta"
    else
        echo "La configuración global cambió: investiga antes de aprobar."
    fi
else
    echo "No se pudo verificar la configuración global; registra el diagnóstico."
fi
```

No publiques el listado completo ni credenciales. Si no existe configuración global, registra esa circunstancia y comprueba que sigue ausente al finalizar, sin crearla.

### Pistas progresivas (4 niveles)
1. **Nivel 1 · Pista conceptual:** Cada carpeta inicializada con Git tiene su propio archivo `.git/config`; lo que configuras con `--local` en una no afecta a la otra ni a tu usuario global.
2. **Nivel 2 · Pista de herramienta:** Usa `git init -b main`, `git symbolic-ref --short HEAD`, `git config --local`, `git config --show-scope --show-origin --get`, `git var GIT_EDITOR` y `git -c`.
3. **Nivel 3 · Pista de procedimiento:** Entra a `entorno-personal`, inicializa y fija identidad local; sal a `entorno-equipo`, repite con otro nombre/correo, lanza `-c` y vuelve a consultar `--local`.
4. **Nivel 4 · Solución razonada y criterios de aprobación:**
   - **Git Bash:** crea ambas carpetas con `mktemp -d`, repite la inicialización, configuración `--local` y auditoría.
   - **Resultados esperados:** `git symbolic-ref --short HEAD` devuelve `main`; `git -c` muestra alcance `command` con `"Invitado"` solo en esa ejecución; `git config --local --get user.name` mantiene la identidad del entorno; consultar una clave inexistente termina con código de salida distinto de `0` sin imprimir valor; y tu `--global` real permanece intacto.
   - **Relación progresiva:** esta base de configuración prepara el terreno para el [Proyecto 01 · Repositorio personal](../../Proyectos/Fundamentos/01-repositorio-personal/index.html), cuya ejecución completa con `add`, `commit`, ramas y remoto local realizarás al cierre del **Módulo 04**.
