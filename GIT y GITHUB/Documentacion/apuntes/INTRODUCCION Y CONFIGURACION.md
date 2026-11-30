# 01. Introducción y Configuración — Git y GitHub

> **Nivel:** Fundamentos (Módulo 01 de 13)  
> **Duración estimada:** 45–60 min  
> **Prerrequisitos:** Saber abrir una terminal (**Windows PowerShell** o **Git Bash**), moverte entre carpetas (`Set-Location` / `cd`), ver la ruta actual (`Get-Location` / `pwd`) y crear una carpeta temporal de práctica.

---

## 1. Objetivos de aprendizaje

Al terminar este módulo serás capaz de:
1. Explicar con claridad qué es un **sistema de control de versiones distribuido**, qué es **Git** y en qué se diferencia de **GitHub**.
2. Instalar y verificar Git en tu equipo tanto en **PowerShell** como en **Git Bash**, diagnosticando problemas de `PATH`.
3. Distinguir los **niveles de configuración** de Git (`--system`, `--global`, `--local`, `--worktree` y `-c`) e inspeccionar qué archivo define el valor efectivo con `--show-scope --show-origin`.
4. Configurar tu identidad (`user.name`, `user.email`), la rama inicial (`init.defaultBranch main`), el editor (`core.editor`) y los saltos de línea (`core.autocrlf` / `.gitattributes`).
5. Comprender cómo autenticar con GitHub mediante **HTTPS (Git Credential Manager / Token)** y **SSH (Ed25519)** sin exponer contraseñas ni llaves privadas.

---

## 2. ¿Por qué existe el control de versiones?

Cuando trabajas en un proyecto de software sin control de versiones terminas creando copias como `proyecto_final.zip`, `proyecto_final_v2.zip` o `proyecto_este_si.zip`:
- No sabes exactamente qué líneas cambiaron entre una copia y otra.
- Si algo se rompe, volver atrás de forma selectiva es lento y propenso a errores.
- Trabajar en equipo pisándose archivos compartidos se vuelve caótico.

Un **Sistema de Control de Versiones (VCS)** resuelve esto guardando un historial ordenado de quién cambió qué, cuándo y por qué, permitiéndote viajar en el tiempo y trabajar en paralelo sin perder código.

### Git como sistema distribuido y de snapshots

A diferencia de los sistemas centralizados antiguos (que dependen de un servidor central para registrar cada cambio), **Git es distribuido**: cada clon completo en tu computadora contiene **todo el historial del proyecto**, por lo que puedes consultar cambios, crear ramas y confirmar trabajo **100% sin conexión a internet**.

Internamente, Git no piensa en simples listas de diferencias sueltas, sino en **snapshots** (instantáneas):
- Cada confirmación (*commit*) apunta a un árbol completo del proyecto en ese momento.
- Si un archivo no cambió desde la instantánea anterior, Git reutiliza el mismo objeto (*blob*) sin duplicar espacio.

> **Analogía:** Piensa en un álbum de fotografías del mismo escritorio: cada foto muestra cómo está todo el proyecto en ese instante, y las piezas que no moviste simplemente se referencian en lugar de volverse a fabricar.

---

## 3. Git no es lo mismo que GitHub

Es la confusión más común al empezar. **Git** es la herramienta que corre en tu equipo; **GitHub** es un servicio en la nube que aloja repositorios Git y añade colaboración.

| Aspecto | Git | GitHub |
|---|---|---|
| **Dónde vive** | Local en tu PC (terminal / VS Code) | En la nube (`github.com`) |
| **Función principal** | Rastrear historial, ramas y commits | Alojar repositorios, Pull Requests, Issues y Actions |
| **Alternativas** | Mercurial, SVN (histórico) | GitLab, Bitbucket, Gitea |
| **Requiere internet** | No (100% funcional *offline*) | Sí (para subir, clonar o colaborar en línea) |

---

## 4. Instalación y diagnóstico en la terminal

Puedes usar Git desde **Windows PowerShell**, **Git Bash** (incluido con Git for Windows) o la terminal integrada de VS Code. Ambas terminales ejecutan exactamente el mismo binario `git`, aunque cambian los comandos propios del shell (como variables, comillas o listados de archivos).

### Instalación recomendada
- **Windows (PowerShell):** `winget install --id Git.Git -e --source winget` (o instalador oficial de `git-scm.com`).
- **Linux (Debian/Ubuntu):** `sudo apt update && sudo apt install git`
- **macOS:** `xcode-select --install` (o `brew install git`)

### Verificación y diagnóstico de `PATH`

```powershell
# En Windows PowerShell: comprobar qué ejecutable de git se está usando y su versión
Get-Command git -All
git --version
```

```bash
# En Git Bash / Linux / macOS: comprobar ruta del binario y versión
command -v git
git --version
```

**Resultado esperado:** una salida similar a `git version 2.4x.x` (o superior). Si la terminal responde que no reconoce el comando `git`, cierra y vuelve a abrir la terminal tras instalar o revisa la variable de entorno `PATH`.

---

## 5. Niveles de configuración y prioridad

Git guarda sus ajustes en archivos de texto plano organizados en niveles. Cuando dos niveles definen la misma clave, **gana el nivel más específico**:

1. **`--system` (menor prioridad):** aplica a todos los usuarios del sistema operativo.
2. **`--global`:** aplica a tu usuario en tu computadora (`~/.gitconfig`). Es el lugar habitual para tu nombre, correo y editor.
3. **`--local`:** aplica **solo al repositorio actual** (`.git/config`). Úsalo si en un proyecto específico necesitas otro correo (por ejemplo, trabajo vs personal).
4. **`--worktree`:** aplica solo a un árbol de trabajo enlazado cuando `extensions.worktreeConfig` está habilitado.
5. **`-c clave=valor` en ejecución (mayor prioridad):** sobrescribe temporalmente un ajuste **solo para ese comando**, sin modificar ningún archivo.

### Inspeccionar el origen real de cada ajuste

Cuando un valor no coincide con lo que esperas, ejecuta:

```bash
git config --show-scope --show-origin --list
```

Este comando muestra **qué alcance** (`system`, `global`, `local`) y **qué ruta exacta de archivo** está definiendo cada variable.

---

## 6. Configuración esencial paso a paso

Cada commit lleva tu firma (`user.name` y `user.email`). En GitHub, usa el **mismo correo** de tu cuenta (o el correo *noreply* que ofrece GitHub en tus ajustes de privacidad) para que tus contribuciones aparezcan vinculadas a tu perfil.

```bash
# 1. Identidad obligatoria para firmar commits
git config --global user.name "Tu Nombre"
git config --global user.email "tu@correo.com"

# 2. Usar 'main' como nombre de la rama inicial al crear repositorios
git config --global init.defaultBranch main

# 3. Usar VS Code como editor por defecto cuando Git pida redactar mensajes
git config --global core.editor "code --wait"

# 4. Manejo recomendado de saltos de línea en Windows (CRLF <-> LF)
git config --global core.autocrlf true
```

> **Criterio profesional sobre saltos de línea:** en proyectos compartidos entre Windows, Linux y macOS, el estándar más sólido es incluir un archivo `.gitattributes` en la raíz del repositorio (por ejemplo `* text=auto` y `*.sh text eol=lf`), de modo que todo el equipo normalice igual sin depender de la configuración individual de cada máquina. Puedes inspeccionar el estado de finales de línea con `git ls-files --eol`.

---

## 7. Autenticación con GitHub: HTTPS vs SSH

GitHub ya no acepta la contraseña normal de tu cuenta web desde la terminal. Tienes dos métodos seguros:

| Método | Cómo autentica | Cuándo elegirlo |
|---|---|---|
| **HTTPS + Git Credential Manager (GCM) / PAT** | Inicio de sesión seguro en el navegador mediante GCM o un *Personal Access Token* de alcance mínimo | Muy rápido de empezar en Windows (viene incluido con Git for Windows) |
| **SSH (`Ed25519`)** | Par de llaves criptográficas: llave **pública** (`.pub`) en GitHub y llave **privada** protegida con frase de paso en tu PC | Estándar profesional diario; evita iniciar sesión cada vez |

### Crear y probar una llave SSH moderna (`Ed25519`)

```bash
# 1. Generar el par de llaves (puedes asignar una frase de paso segura)
ssh-keygen -t ed25519 -C "tu@correo.com"

# 2. Ver tu llave PÚBLICA para copiarla en GitHub (Settings -> SSH and GPG keys)
cat ~/.ssh/id_ed25519.pub

# 3. Probar la conexión (verifica la huella oficial de GitHub antes de escribir 'yes')
ssh -T git@github.com
```

> **Seguridad:** jamás pegues ni subas el archivo privado (`id_ed25519` sin extensión) ni incrustes tokens dentro de URLs de repositorios.

---

## 8. Flujo de decisión de configuración (Diagrama)

```mermaid
flowchart TD
    A["Instalar Git y verificar git --version"] --> B["Configurar --global user.name y user.email"]
    B --> C["Definir init.defaultBranch main y core.editor"]
    C --> D{"¿Necesitas otro correo en este proyecto?"}
    D -- "Sí" --> E["Usar git config --local en ese repo"]
    D -- "No" --> F["Mantener configuración --global"]
    E --> G["Elegir HTTPS (GCM/PAT) o SSH (Ed25519)"]
    F --> G
    G --> H["Verificar origen con git config --show-scope --show-origin --list"]
```

---

## 9. Errores frecuentes y buenas prácticas

### Errores frecuentes
1. **Usar un correo distinto al de GitHub:** los commits funcionan y se suben, pero no aparecen vinculados a tu usuario ni en tu gráfica de contribuciones.
2. **Compartir o subir la llave privada (`id_ed25519`):** a GitHub solo se sube la llave pública (`id_ed25519.pub`).
3. **Probar cambios destruyendo tu configuración global:** si solo estás practicando, usa `--local` dentro de una carpeta de prueba desechable para no alterar tu configuración real.
4. **Olvidar `--wait` en `core.editor "code --wait"`:** sin `--wait`, Git cree que cerraste el editor al instante y cancela la edición del mensaje.

### Buenas prácticas
- Crea alias cómodos cuando domines los comandos completos, por ejemplo: `git config --global alias.st "status -sb"`.
- Diagnostica siempre conflictos de identidad con `git config --show-scope --show-origin --list`.
- Protege tus llaves SSH con una frase de paso y verifica la huella oficial de GitHub al primer `ssh -T git@github.com`.

---

## 10. Laboratorio real paso a paso (carpeta temporal segura)

Ejecuta esta práctica en una **carpeta temporal nueva** para comprobar la jerarquía de configuración sin modificar tus ajustes globales reales:

### En Windows PowerShell
```powershell
mkdir "$env:TEMP\lab-git-config"
Set-Location "$env:TEMP\lab-git-config"
git init -b main
git config --local user.name "Perfil Practica"
git config --local user.email "practica@ejemplo.local"
git config --show-scope --show-origin user.name
git config --show-scope --show-origin user.email
```

### En Git Bash / Linux / macOS
```bash
mkdir -p /tmp/lab-git-config
cd /tmp/lab-git-config
git init -b main
git config --local user.name "Perfil Practica"
git config --local user.email "practica@ejemplo.local"
git config --show-scope --show-origin user.name
git config --show-scope --show-origin user.email
```

**Resultado esperado:** ambos comandos muestran alcance `local` y archivo `.git/config` dentro de la carpeta temporal. Si sales de esa carpeta y consultas `git config --global user.name`, tu configuración global seguirá intacta.

---

## 11. Reto práctico y autoevaluación

### Reto
Dentro de la carpeta temporal del laboratorio, ejecuta:
```bash
git -c user.name="Temporal" config --get user.name
```
Después ejecuta `git config --local --get user.name`. ¿Qué valor devuelve cada comando y por qué?

### Autoevaluación rápida
1. **¿Cuál es la diferencia principal entre Git y GitHub?**
   - a) Git es el control de versiones local; GitHub es la plataforma en la nube para alojar repositorios.
   - b) GitHub funciona sin internet y Git solo en navegador.
   - c) Son exactamente el mismo programa.
2. **¿Qué alcance gana si `user.name` está definido tanto en `--global` como en `--local`?**
   - a) `--system`
   - b) `--global`
   - c) `--local`
3. **¿Qué archivo debes copiar en GitHub al configurar SSH?**
   - a) `id_ed25519` (llave privada)
   - b) `id_ed25519.pub` (llave pública)
   - c) `.gitconfig`

---

## 12. Solucionario separado

- **Solución del reto:** El primer comando (`git -c user.name="Temporal" ...`) imprime `Temporal` porque `-c` aplica una sobrescritura temporal solo para ese proceso. El segundo comando (`git config --local --get user.name`) sigue devolviendo `Perfil Practica`, demostrando que `-c` **no modifica** `.git/config`.
- **Respuestas de la autoevaluación:**
  1. **a)** Git corre localmente en tu equipo (incluso *offline*); GitHub aloja repositorios en la nube y suma herramientas colaborativas.
  2. **c)** `--local` (`.git/config`) tiene prioridad sobre `--global` (`~/.gitconfig`) y `--system`.
  3. **b)** `id_ed25519.pub`: solo la llave pública se comparte; la llave privada jamás sale de tu equipo.

---

## 13. Hoja de referencia rápida (Cheat Sheet)

| Comando | Propósito |
|---|---|
| `git --version` | Verifica la versión instalada de Git |
| `git config --global user.name "Nombre"` | Define tu nombre para todos tus repositorios |
| `git config --global user.email "correo"` | Define tu correo de autoría en commits |
| `git config --global init.defaultBranch main` | Establece `main` como rama inicial |
| `git config --global core.editor "code --wait"` | Usa VS Code esperando a que cierres la pestaña |
| `git config --local clave "valor"` | Sobrescribe un ajuste solo en el repositorio actual |
| `git config --show-scope --show-origin --list` | Muestra qué archivo y alcance define cada ajuste |
| `ssh-keygen -t ed25519 -C "correo"` | Genera un par de llaves SSH moderno (Ed25519) |
| `ssh -T git@github.com` | Verifica la autenticación SSH con GitHub |

---

## 14. Práctica guiada y recursos del módulo

- **Presentación interactiva y simulador:** [Módulo 01 — Introducción y configuración](../../Fundamentos/01-introduccion-y-configuracion/index.html)
- **Ejercicio práctico del módulo:** [01. Configuración de Git](../../Ejercicios/Fundamentos/01-configuracion-de-git/index.html)
- **Centro de laboratorios Git:** [Laboratorios reales de Git](../../Laboratorios/index.html)

## 15. Checklist de finalización

- [ ] Comprobé `git --version` y la ruta del binario en mi terminal.
- [ ] Entiendo la diferencia entre Git (local) y GitHub (remoto).
- [ ] Probé `--local` frente a `--global` en una carpeta temporal y verifiqué `--show-scope --show-origin`.
- [ ] Completé el Quiz, el Laboratorio interactivo de la lección y el ejercicio **01. Configuración de Git**.

---

## 16. Referencias oficiales

- [Documentación oficial de `git-config`](https://git-scm.com/docs/git-config)
- [Huellas oficiales SSH de GitHub](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/githubs-ssh-key-fingerprints)
- [Primeros pasos y configuración inicial en Pro Git](https://git-scm.com/book/es/v2/Inicio---Configurando-Git-por-primera-vez)
