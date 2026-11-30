# 🚀 Curso Completo de Desarrollo Web (Git, HTML5, CSS3, JavaScript & Node.js)

Repositorio integral e interactivo de aprendizaje y práctica progresiva de desarrollo web Full Stack. Combina **documentación técnica en Markdown**, **diapositivas interactivas**, **laboratorios en vivo**, **retos prácticos**, **quizzes**, **consola integrada en el navegador** y **ejemplos ejecutables en Node.js**, organizados en un portal unificado con temas acordes a cada tecnología.

---

## ✨ Características Principales

- **Portal central (`index.html`)**: Catálogo con buscador (`/` o `Ctrl+K`), filtros por nivel, ruta de aprendizaje paso a paso, progreso en `localStorage` y acceso directo al último módulo visitado.
- **Navegación Directa entre Módulos (`RESOURCES COURSE/`)**:
  - **5 temas de color dinámicos** (*Cyan, Purple, Emerald, Amber, Rose*) intercambiables en tiempo real.
  - Botones automáticos de **⬅ Anterior**, **Siguiente ➡**, **📘 Apuntes**, **🚀 Proyectos** y **🏠 Portal** en todos los niveles.
  - **Carrusel de teoría interactiva + Laboratorio en vivo + Reto Práctico + Quiz + Consola integrada**.
- **Visores de documentación**: Git y GitHub, HTML y CSS, JavaScript Junior, Mid y Master, y Node.js.
- **4 Exhibiciones de Proyectos conectadas entre sí**:
  - `GIT y GITHUB/Proyectos/` (**6 proyectos oficiales** y **1 centro de laboratorios con Git real**)
  - `HTML y CSS/PROYECTOS/` (**12 entradas**, incluidas dos variantes del acordeón)
  - `JAVASCRIPT/PROYECTOS/` (**16 proyectos integradores**)
  - `NODE/Proyectos/` (**1 proyecto full-stack**)

---

## 📂 Estructura del Proyecto

```text
CURSO_DESARROLLO_WEB/
├── index.html                    # Portal principal con catálogo, iconos locales y navegación global
├── README.md                     # Documentación general del repositorio
├── AGENTS.md                     # Normas permanentes de colaboración (ChatGPT y Antigravity)
├── Documentacion/Gestion/        # Estado, estándares, decisiones, auditorías y backlog por fases
├── RESOURCES COURSE/             # Motor visual, catálogo, temas neón, iconos locales y navegación
│   ├── assets/icons/             # Iconos SVG locales para soporte offline (Git, HTML, CSS, JS, Node)
│   ├── portal/                   # app.js y style.css del portal principal
│   ├── academy/                  # Inventario educativo, prerrequisitos, rúbricas y progreso
│   ├── plantilla/                # Motor de lecciones y plantillas reutilizables
│   └── exercises/                # ejercicios-neon.js/.css para ejercicios y proyectos JS
├── GIT y GITHUB/                 # 13 módulos, 13 guías, 19 ejercicios, 6 proyectos, laboratorios y 3 evaluaciones
├── HTML y CSS/                   # 10 módulos + 9 guías .md + 9 ejercicios + 12 proyectos
├── JAVASCRIPT/
│   ├── JAVASCRIPT JUNIOR LEVEL/  # 13 módulos + 15 guías + 12 ejercicios
│   ├── JAVASCRIPT MID LEVEL/     # 20 módulos + 28 guías + 10 ejercicios
│   ├── JAVASCRIPT MASTER LEVEL/  # 24 módulos + 25 guías + 9 ejercicios
│   └── PROYECTOS/                # 16 proyectos integradores de JavaScript
└── NODE/                         # 17 módulos, 17 guías .md, scripts CLI y gestor de tareas
    ├── 02. Fundamentos/          # Presentación e index.js (CLI)
    ├── 04. REPL/                 # Presentación y catalogo.js
    ├── 06. Modulos/              # Presentación, saludo.js y app.js
    ├── Proyectos/Tareas/         # Gestor de tareas con CLI, API HTTP segura y pruebas aisladas
    └── Documentacion/            # Visor de apuntes + apuntes/*.md + docs-data.js
```

---

## 📚 Contenido por Nivel

### 0. [Git y GitHub](./GIT%20y%20GITHUB/index.html)
- **Documentación:** 13 guías técnicas, incluidas las de Git interno, seguridad y CI.
- **Práctica:** 13 módulos, 19 ejercicios y evaluaciones por nivel (`Fundamentos`, `Intermedio`, `Avanzado`). La [galería](./GIT%20y%20GITHUB/Proyectos/index.html) reúne los seis proyectos oficiales (`01`–`06`) separados del Centro de Laboratorios. Los retos de eliminación preparada, remotos, detached HEAD, reflog y worktree se integran en ejercicios existentes.
- **Verificaciones del bloque:** `node --test scripts/git-course.test.cjs` comprueba los modelos simulados, `node --test scripts/git-labs.test.cjs` ejecuta Git real en repositorios temporales y `node scripts/browser-smoke.cjs --git` comprueba los recorridos en el navegador.

### 1. [HTML y CSS](./HTML%20y%20CSS/index.html)
- **Documentación (`HTML y CSS/Documentacion/`):** 9 guías técnicas (`HTML.md`, `CSS.md`, `FLEXBOX.md`, `GRID.md`, `FORMULARIOS.md`, `RESPONSIVE.md`, `ANIMACIONES.md`, `FUNCIONES_AVANZADAS.md`, `HOSTING.md`).
- **Práctica:** 10 módulos interactivos, **9 ejercicios** (`01` al `09`, incluyendo `@container` y `:has()`) y **12 proyectos** en [HTML y CSS/PROYECTOS/index.html](./HTML%20y%20CSS/PROYECTOS/index.html).

### 2. [JavaScript Junior Level](./index.html?filter=junior)
- **Documentación:** 15 guías, incluida la de objetos y desestructuración.
- **Práctica:** 13 módulos y 12 ejercicios de fundamentos, incluido La Llave Correcta.

### 3. [JavaScript Mid Level](./index.html?filter=mid)
- **Documentación:** 28 guías, incluidas las de módulos ES y pruebas.
- **Práctica:** 20 módulos y 10 ejercicios de eventos, asincronía, HTTP y manipulación de datos.

### 4. [JavaScript Master Level](./index.html?filter=master)
- **Documentación:** 25 guías de JavaScript avanzado y API del navegador.
- **Práctica:** 24 módulos, 9 ejercicios avanzados y acceso a los [16 proyectos integradores de JavaScript](./JAVASCRIPT/PROYECTOS/index.html).

### 5. [Node.js](./index.html?filter=node)
- **Documentación:** [17 guías de Node.js](./NODE/Documentacion/index.html).
- **Módulos (17 lecciones con simulador, quiz y laboratorio):**
  - `01. Introducción` a `15. Testing Nativo (node:test)`
  - `16. Autenticación, Sesiones y JWT`: `scrypt` + sal, cookies `HttpOnly` vs JWT, middleware y códigos `401`/`403`.
  - `17. Despliegue, .env y Producción`: `PORT` dinámico, `0.0.0.0`, `/health`, *Graceful Shutdown* (`SIGTERM`), Docker y checklist de producción.

---

## 🛠️ Cómo Ejecutar en Local

1. Clona o descarga este repositorio.
2. Para explorar los módulos y documentación basta con abrir [index.html](./index.html) en tu navegador (los datos en `docs-data.js` e iconos SVG locales permiten estudiar sin servidor).
3. **Recomendado (para módulos con `Fetch`, `Ajax`, `Cache`, `Cookies` o `Service Workers`):** inicia un servidor HTTP local desde la carpeta raíz:
   - Con **VS Code**: extensión **Live Server** → *Open with Live Server* sobre `index.html`.
   - Con **Node.js**:
     ```powershell
     npx serve .
     ```
   - Con **Python**:
     ```powershell
     python -m http.server 8080
     ```
4. **Para ejecutar prácticas de Node.js en terminal:**
   ```powershell
   node "NODE/02. Fundamentos/index.js"
   node "NODE/04. REPL/catalogo.js"
   node "NODE/06. Modulos/app.js"
   ```

### Gestor de Tareas (`NODE/Proyectos/Tareas`)

El [demo del portal](./NODE/Proyectos/Tareas/public/index.html) guarda sus datos en el navegador cuando se abre sin backend. Para usar la API REST y persistir en `NODE/Proyectos/Tareas/data/` o correr las pruebas aisladas en directorio temporal:

```powershell
cd "NODE/Proyectos/Tareas"
npm run web
npm test
```

Abre [el gestor local](http://127.0.0.1:3000/). Desde esa pantalla, **Portal** abre el índice del curso en el mismo servidor.

## Validaciones frontend

Ejecuta estos comandos desde la raíz con Python 3.12 o superior y Node.js 22 o superior.

```powershell
python -B scripts/check-links.py
python -B scripts/validate-catalog.py
python -B scripts/check-frontend-syntax.py
python -B -m unittest discover -s scripts
node --test scripts/progress.test.cjs
```

El verificador admite `--base-path /nombre-del-sitio/` para rutas absolutas en publicaciones bajo un prefijo. Las referencias externas y los ejemplos dinámicos se registran como omitidos. Los destinos locales rotos generan un código de salida distinto de cero.

El catálogo de Academia (`RESOURCES COURSE/academy/catalog.json`) se verifica en vivo ejecutando `python -B scripts/validate-catalog.py` (en la línea base `b82a582`: `90` guías, `60` prácticas y `34` proyectos). Las lecciones y demostraciones se enlazan desde el portal y los módulos. `offline` indica que la actividad principal puede funcionar sin internet con una copia local servida por HTTP cuando corresponda. Las fuentes, iconos externos y APIs de terceros pueden requerir conexión.

GitHub Actions ejecuta estas cinco comprobaciones frontend en un trabajo independiente. El trabajo existente de Node.js conserva su configuración.

### Prueba funcional en navegador

Desde la raíz, ejecuta la prueba con Chrome, Chromium o Edge instalado.

```powershell
node scripts/browser-smoke.cjs
```

La prueba busca el navegador en `PATH` y en ubicaciones de instalación habituales. Si necesitas elegir otro ejecutable, configura `BROWSER_BIN` con su ruta o con un nombre que esté en `PATH`.

```powershell
$env:BROWSER_BIN = 'C:/ruta/al/navegador.exe'
node scripts/browser-smoke.cjs
```

En Bash puedes usar `BROWSER_BIN=chromium node scripts/browser-smoke.cjs`. La prueba inicia un servidor local y un perfil temporal, bloquea las dependencias de internet y verifica el recorrido frontend bajo `/curso/`. Comprueba el portal a 320, 375, 768, 1024 y 1440 px. Los fallos de interacción, los errores de consola y los recursos locales faltantes producen un código de salida distinto de cero. Si falta el navegador, la prueba informa cómo configurarlo.
