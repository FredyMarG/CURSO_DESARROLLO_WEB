# GUÍA DE ESTUDIO — Módulo 01: Introducción y Configuración

**Curso:** CURSO_DESARROLLO_WEB  
**Bloque:** 0 · Git y GitHub Profesional  
**Modalidad:** Autodidacta y práctica  
**Objetivo:** Comprende qué es un sistema de control de versiones, diferencia Git de GitHub y configura tu identidad y llaves SSH desde el primer día.

> Esta guía acompaña al módulo interactivo `GIT y GITHUB/Fundamentos/01-introduccion-y-configuracion/index.html`. Practica cada comando directamente en tu terminal o en los simuladores del curso.

## Qué debes poder hacer

- **Nivel y dificultad** · Inicial · básica.
- **Prerrequisitos** · Saber abrir el explorador de archivos. La primera práctica enseña a ubicarse en una terminal.
- **Objetivo y competencia** · Identificar la configuración efectiva de Git y distinguir identidad de autor y autenticación.
- **Evidencia de aprendizaje** · Usar `git config --show-origin --get user.name` para explicar de dónde viene el nombre de autor. El origen puede ser un archivo global o la configuración del repositorio. La salida no demuestra que tengas acceso a GitHub.

## Antes de Git: terminal y directorio de trabajo

Abre PowerShell o Bash. La terminal ejecuta cada comando desde una carpeta concreta. Un comando de Git puede afectar el repositorio que contiene esa carpeta. Verifica la ubicación antes de preparar archivos o cambiar configuración.

| Tarea | PowerShell | Bash |
| --- | --- | --- |
| Mostrar la carpeta actual | `Get-Location` | `pwd` |
| Listar archivos | `Get-ChildItem` | `ls` |
| Entrar en una carpeta con espacios | `Set-Location "Mi práctica"` | `cd "Mi práctica"` |
| Subir un nivel | `Set-Location ..` | `cd ..` |

Abre el menú de terminal del editor, entra en una carpeta personal de práctica y vuelve a imprimir su ruta. Escribe `git --version` al final. Si la terminal no encuentra el comando después de instalarlo, abre una sesión nueva para actualizar el entorno.

## 1. ¿Qué es Git y por qué lo necesitas?

**Git** es un **sistema de control de versiones distribuido** creado por Linus Torvalds en 2005. Un commit registra una instantánea del contenido preparado. El historial de esas instantáneas permite comparar versiones y coordinar trabajo en equipo.
        
| Sin Git (carpetas manuales) | Con Git (profesional) |
| --- | --- |
| proyecto_final_v2_real.zip | Historial limpio con mensajes claros |
| Difícil localizar qué línea cambió ayer | `git diff` compara líneas. `git log` muestra los metadatos de las revisiones |
| Si algo se rompe, pierdes horas | Vuelves a un estado funcional en segundos |
| Copiar archivos por USB o correo | Colaboración ordenada con ramas y PRs |

## 2. Git no es lo mismo que GitHub

Es la confusión más común al empezar: **Git** funciona en tu computadora aunque no tengas internet; **GitHub** es un servicio en la nube que aloja repositorios Git y añade herramientas sociales y de equipo.
        
| Aspecto | Git | GitHub |
| --- | --- | --- |
| Dónde vive | Local en tu PC (terminal / VS Code) | Nube (github.com) |
| Función principal | Rastrear historial, ramas y commits | Alojar repos, Pull Requests, Issues, Actions |
| Alternativas | Mercurial, SVN (histórico) | GitLab, Bitbucket, Gitea |
| Requiere internet | No (100% offline) | Sí (para subir, clonar o revisar PRs) |

## 3. Instalar Git y comprobar la terminal

Antes de crear tu primer repositorio, verifica que Git esté instalado y conoce los 3 niveles de configuración que maneja.
        
```bash
# 1. Comprobar versión instalada
git --version

# 2. Niveles de configuración (de menor a mayor prioridad)
# --system : todo el sistema operativo
# --global : tu usuario (~/.gitconfig) -> el más usado
# --local  : solo el repositorio actual (.git/config)

git config --list --show-origin
```

## 4. Configurar nombre, correo y rama inicial

Cada commit lleva tu firma (nombre y correo). En GitHub, usa el **mismo correo** de tu cuenta para que tus contribuciones aparezcan en tu perfil.
        
```bash
git config --global user.name "Tu Nombre"
git config --global user.email "tu@correo.com"

# Establecer 'main' como nombre de la rama por defecto
git config --global init.defaultBranch main

# Usar VS Code como editor por defecto para mensajes de commit
git config --global core.editor "code --wait"
```

## 5. HTTPS vs SSH para conectar con GitHub

GitHub ya no acepta tu contraseña normal de cuenta en la terminal. Tienes dos vías seguras:
        
| Método | Cómo autentica | Cuándo elegirlo |
| --- | --- | --- |
| HTTPS + Credential Manager / Token | Inicio de sesión web o Personal Access Token (PAT) | Rápido al empezar en Windows |
| SSH (Ed25519) | Par de llaves criptográficas (pública en GitHub, privada en tu PC) | Estándar profesional diario sin pedir clave cada vez |

        
```bash
# Generar llave SSH moderna (Ed25519)
ssh-keygen -t ed25519 -C "tu@correo.com"

# Probar conexión con GitHub
ssh -T git@github.com
```

## 6. Errores comunes al configurar Git

- **Correo distinto al de GitHub:** tus commits se suben pero no suman en tu gráfica de contribuciones.

          - **Subir la llave privada `id_ed25519`:** nunca la compartas; a GitHub solo se pega la pública (`id_ed25519.pub`).

          - **Saltos de línea Windows vs Linux:** en Windows usa `git config --global core.autocrlf true` para evitar falsos cambios.

          - **Alias útiles:** `git config --global alias.st status` ahorra tiempo todos los días.

## 7. Diagrama de flujo del módulo

```mermaid
flowchart TD
    A[Abre terminal] --> B[Comprueba la carpeta]
    B --> C[Comprueba la instalación]
    C --> D[Identifica el alcance de configuración]
    D --> E[Verifica el origen del valor]
```

## 8. Práctica guiada paso a paso

1. Abre la terminal integrada de VS Code dentro de una carpeta de práctica.
2. Ejecuta `git status` antes y después de cada comando para observar cómo cambia el estado.
3. Prueba los ejemplos de este módulo en una rama temporal antes de aplicarlos a tu repositorio principal.
4. Verifica los resultados en el **Simulador Interactivo** y en el **Quiz** del módulo.

## 9. Autoevaluación rápida

- **1. ¿Cuál es la diferencia principal entre Git y GitHub?**
  - Respuesta correcta: **Git es la herramienta local de control de versiones; GitHub aloja repositorios en la nube** — Correcto: Git corre en tu equipo y GitHub es la plataforma remota.
- **2. ¿Qué comando configura tu correo para todos tus proyectos en tu usuario?**
  - Respuesta correcta: **git config --global user.email "..."** — Exacto: --global guarda la identidad en tu usuario (~/.gitconfig).
- **3. ¿Qué archivo debes pegar en tu cuenta de GitHub al configurar SSH?**
  - Respuesta correcta: **id_ed25519.pub (llave pública)** — Correcto: solo la llave pública (.pub) se comparte; la privada jamás sale de tu equipo.

## 10. Checklist de finalización

- [ ] Comprendí los conceptos clave de **Introducción y Configuración**.
- [ ] Ejecuté los comandos en terminal sin errores.
- [ ] Completé el Quiz y el Laboratorio interactivo del módulo.
- [ ] Estoy listo para avanzar al siguiente módulo del bloque Git y GitHub.

## Git distribuido

Un historial local vive en una máquina; uno centralizado depende de un servidor para confirmar cambios; en Git cada clon habitual tiene historial y puede confirmar sin red. Un snapshot identifica el contenido completo del proyecto mediante un árbol. Los blobs sin cambios se reutilizan. Imagina fotografías que comparten las piezas idénticas.

### Operaciones y diagnóstico

Instala Git con el instalador oficial en Windows, con el gestor de paquetes de tu distribución en Linux (por ejemplo, apt o dnf) o con las herramientas de línea de comandos de Apple en macOS. PowerShell y Git Bash ejecutan el mismo binario; cambian las variables, las comillas y los comandos de archivos. Diagnostica PATH con `Get-Command git -All` o `command -v git` y confirma con `git --version`.

### Criterio profesional

La configuración pasa de system a global, local y worktree cuando se habilita `extensions.worktreeConfig`. `git config --show-scope --show-origin --list` explica valores inesperados. `user.email` forma parte del commit; puedes usar el correo noreply que muestra GitHub. HTTPS puede usar GCM o un token de alcance mínimo; SSH usa una llave privada protegida con frase de paso. Compara la huella del servidor con la referencia oficial antes de confiar en ella. No guardes tokens en URLs. `.gitattributes` con `* text=auto` y, para scripts Unix, `*.sh text eol=lf`, define la normalización del proyecto; inspecciona `git ls-files --eol`.

### Laboratorio y comprobación

En una carpeta vacía de práctica ejecuta `git init -b main`, configura localmente `user.name` y `user.email`, y comprueba el origen de ambos valores. Configura `core.editor` localmente si quieres probar otro editor. Cierra la terminal y repite la lectura desde esa carpeta.

### Reto

Cambia el mismo nombre solo con `git -c user.name=Temporal config --get user.name`. ¿Qué cambia en el archivo local?

### Solucionario del reto

Solo la lectura en ese proceso; `git config --local --get user.name` conserva el valor guardado.

### Referencias oficiales

- [Referencia principal](https://git-scm.com/docs/git-config)
- [Referencia complementaria](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/githubs-ssh-key-fingerprints)
