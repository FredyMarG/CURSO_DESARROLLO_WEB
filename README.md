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
  - `GIT y GITHUB/Proyectos/` (**3 proyectos**)
  - `HTML y CSS/PROYECTOS/` (**12 proyectos**)
  - `JAVASCRIPT/PROYECTOS/` (**18 proyectos**)
  - `NODE/Proyectos/` (**1 proyecto full-stack**)

---

## 📂 Estructura del Proyecto

```text
CURSO_DESARROLLO_WEB/
├── index.html                    # Portal principal con catálogo, iconos locales y navegación global
├── README.md                     # Documentación general del repositorio
├── RESOURCES COURSE/             # Motor visual, catálogo, temas neón, iconos locales y navegación
│   ├── assets/icons/             # Iconos SVG locales para soporte offline (Git, HTML, CSS, JS, Node)
│   ├── portal/                   # app.js y style.css del portal principal
│   ├── plantilla/                # Motor de lecciones y plantillas reutilizables
│   └── exercises/                # ejercicios-neon.js/.css para ejercicios y proyectos JS
├── GIT y GITHUB/                 # 9 módulos + 9 guías .md + 5 ejercicios + 3 proyectos
├── HTML y CSS/                   # 10 módulos + 9 guías .md + 9 ejercicios + 12 proyectos
├── JAVASCRIPT/
│   ├── JAVASCRIPT JUNIOR LEVEL/  # 13 módulos + 14 guías .md + 11 ejercicios + 1 proyecto
│   ├── JAVASCRIPT MID LEVEL/     # 20 módulos + 26 guías .md + 7 ejercicios + 3 proyectos
│   ├── JAVASCRIPT MASTER LEVEL/  # 24 módulos + 24 guías .md + 9 proyectos
│   └── PROYECTOS/                # Exhibición de 18 proyectos JS + 5 apps completas
└── NODE/                         # 17 módulos, 17 guías .md, scripts CLI y gestor de tareas
    ├── 02. Fundamentos/          # Presentación e index.js (CLI)
    ├── 04. REPL/                 # Presentación y catalogo.js
    ├── 06. Modulos/              # Presentación, saludo.js y app.js
    ├── Proyectos/Tareas/         # Gestor de tareas con CLI, API HTTP segura y pruebas aisladas
    └── Documentacion/            # Visor de apuntes + apuntes/*.md + docs-data.js
```

---

## 📚 Contenido por Nivel

### 0. [Git y GitHub](./GIT%20y%20GITHUB/Documentacion/index.html)
- **Documentación (`GIT y GITHUB/Documentacion/`):** 9 guías técnicas (`PRIMER REPOSITORIO.md` → `REBASE E HISTORIAL.md`).
- **Práctica:** 9 módulos interactivos, **5 ejercicios** (`Terminal Git`, `Resuelve el Conflicto`, `Stash y Reset`, `Rebase y PR`, `Cherry-Pick y Git Bisect`) y **3 proyectos** en [GIT y GITHUB/Proyectos/index.html](./GIT%20y%20GITHUB/Proyectos/index.html).

### 1. [HTML y CSS](./HTML%20y%20CSS/index.html)
- **Documentación (`HTML y CSS/Documentacion/`):** 9 guías técnicas (`HTML.md`, `CSS.md`, `FLEXBOX.md`, `GRID.md`, `FORMULARIOS.md`, `RESPONSIVE.md`, `ANIMACIONES.md`, `FUNCIONES_AVANZADAS.md`, `HOSTING.md`).
- **Práctica:** 10 módulos interactivos, **9 ejercicios** (`01` al `09`, incluyendo `@container` y `:has()`) y **12 proyectos** en [HTML y CSS/PROYECTOS/index.html](./HTML%20y%20CSS/PROYECTOS/index.html).

### 2. [JavaScript Junior Level](./index.html?filter=junior)
- **Documentación (`JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/DOCUMENTACION/`):** 14 guías progresivas (`VARIABLES.md` → `DOM.md`).
- **Práctica:** 13 laboratorios interactivos, 11 ejercicios (`01` al `11`) y proyecto `01. La Llave Correcta`.

### 3. [JavaScript Mid Level](./index.html?filter=mid)
- **Documentación (`JAVASCRIPT/JAVASCRIPT MID LEVEL/DOCUMENTACION/`):** 26 guías técnicas (`WINDOW.md`, `LOCATION.md` → `PESTAÑA APPLICATION.md`), con soporte de tablas Markdown.
- **Práctica:** 20 módulos interactivos, 7 ejercicios (`12` al `18`, incluyendo Arrays inmutables, Delegación de eventos y Fetch + UI) y 3 proyectos (`02` al `04`).

### 4. [JavaScript Master Level](./index.html?filter=master)
- **Documentación (`JAVASCRIPT/JAVASCRIPT MASTER LEVEL/DOCUMENTACION/`):** 24 guías avanzadas (`MODO ESTRICTO.md` → `SERVICE WORKERS.md`).
- **Práctica:** 24 módulos interactivos, 9 proyectos avanzados (`05` al `13`) y 5 aplicaciones integradoras (`14` al `18`: Finanzas APP, Buscador de Películas, Tablero Kanban, Mini E-Commerce y Quiz Técnico) en [JAVASCRIPT/PROYECTOS/index.html](./JAVASCRIPT/PROYECTOS/index.html).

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
