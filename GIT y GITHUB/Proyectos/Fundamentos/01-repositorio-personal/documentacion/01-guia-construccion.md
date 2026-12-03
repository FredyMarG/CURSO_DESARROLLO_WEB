# Proyecto 01 · Repositorio Personal (Guía Completa)

> **Nivel:** Fundamentos (inicio tras M01, cierre tras M04)  
> **Duración estimada:** 45–60 min  
> **Modalidad:** Autónomo y **100 % offline** (usa remoto local `--bare` en carpeta temporal; **no requiere HTML, CSS ni JavaScript**).

---

## 1. Objetivos y prerrequisitos
- **Objetivos:** Inicializar un repositorio limpio con `main`, configurar identidad exclusivamente `--local`, excluir archivos temporales con `.gitignore`, trabajar en una rama de documentación, integrar con `git merge --ff-only`, publicar en un remoto local `--bare` y verificar el historial en un segundo clon.
- **Prerrequisitos:** Módulos `01`–`04` (configuración local, staging area, remotos locales, ramas y merge) y Git `>= 2.28` (para `git init -b main`).

## 2. Escenario real y herramientas necesarias
- **Escenario real:** Vas a gestionar la documentación de tu portafolio personal en tu equipo antes de subirlo a la nube, asegurando que borradores (`notas.tmp`) nunca entren al historial y que todo cambio pase por una rama de trabajo y un respaldo remoto local.
- **Herramientas:** Git instalado (`git --version`), terminal **Git Bash**, y editor de texto plano.

## 3. Preparación segura del entorno — M01

Ejecuta exclusivamente en Git Bash. Crea una carpeta nueva; detente si falla la preparación. Conserva la ruta para retomar el proyecto después de cada módulo.

```bash
base=$(mktemp -d -t proj01-XXXXXX) &&
cd "$base" &&
git init -b main portafolio &&
cd portafolio &&
git config --local user.name "Estudiante Portafolio" &&
git config --local user.email "portafolio@example.invalid"
```

Comprueba `pwd`, `git symbolic-ref --short HEAD` y `git config --local --get user.name`. Debes estar dentro de `portafolio` y ver `main` y `Estudiante Portafolio`. Eso completa la preparación de M01. Guarda la ruta de trabajo en tus apuntes. En otra sesión de Git Bash, vuelve a esa carpeta con `cd "ruta-anotada"`; no repitas la inicialización. Retoma el resto del proyecto desde M02.

## 4. Estructura esperada al finalizar M04
```text
proj01-<id>/
├── remoto.git/          # Remoto bare local (sin working tree)
├── portafolio/          # Repositorio principal de trabajo
│   ├── .gitignore       # Contiene: *.tmp
│   ├── README.md        # Portada del portafolio
│   └── notas.tmp        # Borrador local NO rastreado
└── clon-verificacion/   # Segundo clon para auditar publicación
```

## 5. Desarrollo detallado por etapas y explicación de comandos

### Etapa 1 — Base inicial y `.gitignore` (M02)
- `git init -b main portafolio`: `-b main` fija la rama inicial en `main`.
- `git config --local ...`: guarda identidad solo en `.git/config` sin alterar tu `--global`.

**Git Bash:**
```bash
printf "*.tmp\n" > .gitignore
printf "# Mi Portafolio\n" > README.md
printf "borrador privado\n" > notas.tmp
git status -s
git add -- .gitignore README.md
git diff --staged
git commit -m "chore: agrega README e ignore de temporales"
```

### Punto de control M02 — entrega parcial

Comprueba que `git log --oneline` muestra el primer commit, `git ls-files -- notas.tmp` no muestra ninguna ruta y `git status --short --ignored` muestra `!! notas.tmp`. Conserva estas salidas y verifica el README con `git show HEAD:README.md`. No necesitas crear un remoto todavía. Esta evidencia acredita la fase local, no el proyecto completo.

### Etapa 2 — Preparar remoto local (M03)

Desde la carpeta portafolio, crea el remoto como carpeta hermana y vincula su dirección:

```bash
git init --bare --initial-branch=main ../remoto.git
git remote add origin ../remoto.git
git remote -v
```

El repositorio bare no tiene directorio de trabajo; recibe publicaciones. Comprueba la dirección de origin. La publicación final se reserva para después de integrar la mejora de M04.

### Etapa 3 — Rama de documentación e integración `--ff-only` (M04)
- `git switch -c docs/bio`: crea y cambia a la rama `docs/bio` (Git `>= 2.23`).
- `git merge --ff-only docs/bio`: avanza `main` solo si es avance rápido limpio (sin crear merge commit innecesario).

**Git Bash**

```bash
git switch -c docs/bio
printf "Bio del portafolio\n" >> README.md
git add -- README.md
git commit -m "docs: agrega biografía en README"
git switch main
git merge --ff-only docs/bio
```

### Etapa 4 — Publicación en remoto local y segundo clon (M04)

Usa Git Bash. Ejecuta una línea a la vez y detente si Git devuelve un error.
- `git push -u origin main`: publica `main` y configura seguimiento (`-u`).

```bash
git push -u origin main
git branch -vv
cd ..
git clone remoto.git clon-verificacion
git -C clon-verificacion log --oneline
git -C clon-verificacion branch --show-current
git -C clon-verificacion ls-files -- notas.tmp
```

## 6. Diagrama del flujo del proyecto
```mermaid
flowchart LR
    A["M01: identidad local y portafolio"] --> B["M02: commit inicial y exclusión"]
    B --> R["M03: crear y vincular remoto bare"]
    R --> C["M04: rama docs/bio + commit"]
    C --> D["4. git switch main + merge --ff-only"]
    D --> E["5. git push -u origin main + verificar en segundo clon"]
```

## 7. Resultados esperados y puntos de verificación
1. Después de crear `.gitignore`, `git status -s` no muestra `notas.tmp` como `??`; `git ls-files -- notas.tmp` queda vacío y `git status --short --ignored` muestra `!! notas.tmp`.
2. `git branch -vv` muestra `main ... [origin/main]`.
3. `git -C clon-verificacion log --oneline` lista exactamente los **2** commits creados y `clon-verificacion` **no** contiene `notas.tmp`.

## 8. Errores frecuentes y pistas progresivas
- **Error:** ejecutar `git add .` antes de crear `.gitignore` → `notas.tmp` queda rastreado. *Pista:* usa `git rm --cached notas.tmp`.
- **Error:** olvidar `--bare` en `remoto.git` → `git push` falla al intentar escribir en una rama activa.
- **Pista 1:** lee la regla `*.tmp` y compara `git status -s` con los archivos que ves en la carpeta. El diagnóstico por número de línea con `git check-ignore -v` se desarrolla más adelante.

## 9. Solucionario separado
- **Verificación clave:** `git -C portafolio status -s` queda limpio (el archivo `notas.tmp` sigue en disco gracias a `*.tmp`), `git -C portafolio log --oneline` muestra `docs: agrega biografía en README` y `chore: agrega README e ignore de temporales`, y `clon-verificacion` reproduce ambos commits sin `notas.tmp`.

## 10. Rúbrica objetiva y evidencias de aprendizaje
| Criterio | Evidencia requerida |
|---|---|
| Identidad local aislada | `git config --show-scope user.name` devuelve `local` |
| Exclusión efectiva | `notas.tmp` está en el árbol del autor, `git status -s` no lo ofrece para preparar y el segundo clon no lo contiene |
| Integración lineal | `git log --oneline --graph` muestra historial lineal tras `--ff-only` |
| Sincronización offline | `git -C clon-verificacion log --oneline` coincide con `portafolio` |

## 11. Retos adicionales y referencias oficiales
- **Reto:** crea una segunda rama `docs/contacto`, añade otro commit y comprueba qué ocurre si `main` avanza antes de integrar (`--ff-only` rechazará el merge).
- [git-init](https://git-scm.com/docs/git-init) · [gitignore](https://git-scm.com/docs/gitignore) · [git-merge](https://git-scm.com/docs/git-merge)

**Aprobación:** cumple los 4 criterios del [archivo de evaluación](../rubrica.json). Entrega las salidas de Git indicadas y explica qué prueban. El simulador sirve para ensayar las decisiones de Git. Su implementación web es una ampliación voluntaria.

## Modalidades semiguiada y autónoma — Portafolio de documentación

**Prerrequisitos:** Módulos 01–04. Sin HTML, CSS ni JS.

**Contexto profesional:** Un equipo necesita versionar su manual de bienvenida. Crea un repositorio local con README.md, bienvenida.txt y un borrador notas.tmp que no debe publicarse. Integra una mejora de documentación desde una rama y entrega una copia verificable en un segundo clon.

### Modalidad guiada

Completa las etapas anteriores y conserva la evidencia exigida por la rúbrica original.

### Modalidad semiguiada

Inicializa el repositorio de trabajo con identidad local; después del primer commit crea el remoto bare con rama main. Decide qué preparar antes de confirmar. Crea una rama docs/bienvenida, añade una mejora y fusiona mediante avance rápido. Publica hacia el remoto local y clona para comprobar.

### Pistas progresivas

1. **Conceptual.** Separa borradores de los cambios que integrarás. Cada mejora independiente puede asociarse a un commit.
2. **Herramienta.** Usa `git status -s`, `git ls-files`, `git branch -vv` y `git log --graph --oneline --all`.
3. **Procedimiento.** Comprueba la exclusión antes de preparar. Tras integrar y publicar en el remoto local, contrasta el SHA y el contenido del segundo clon.

### Modalidad autónoma

Un equipo nuevo recibe un manual incompleto y dos solicitudes independientes: actualizar bienvenida y añadir contactos. Entrega ambas mejoras con commits separados, un archivo temporal excluido, historial legible, integración verificable y segundo clon actualizado. Elige tú las ramas y mensajes.

Utiliza carpetas temporales desechables y datos ficticios. Ejecuta los comandos Git individualmente en Git Bash. Para crear o modificar archivos, utiliza tu editor; no necesitas aprender scripts de terminal avanzados.

### Entregables y rúbrica complementaria de dominio

Entrega el repositorio de práctica, las salidas de verificación, un informe de decisiones y los resultados finales. Excluye credenciales, datos personales y archivos innecesarios.

La identidad es local; notas.tmp existe solo en la copia de trabajo y no está rastreado; el segundo clon contiene el manual y los commits requeridos; el historial muestra la integración y no contiene archivos temporales.

Cada requisito debe demostrarse mediante evidencia reproducible; si falta una evidencia, corrige y vuelve a comprobar. Esta valoración es manual y no sustituye la rúbrica original ni la nota del simulador.

### Solucionario de referencia (consulta después del intento)

Crea .gitignore antes de preparar notas.tmp. Si se preparó accidentalmente antes del primer commit, retíralo del índice sin borrar el archivo mediante git rm --cached cuando corresponda. Si un borrador ya fue confirmado, excluirlo no lo elimina del historial. Trabaja con git add explícito. Usa git init --bare -b main, git init -b main, switch -c, merge --ff-only y push -u hacia el remoto local. Verifica que el clon reproduce el contenido. Si --ff-only falla en la variante autónoma, inspecciona el grafo y elige merge normal si las puntas divergen y no hay conflicto.

Se admiten alternativas técnicamente válidas que satisfagan los requisitos y preserven la información.
