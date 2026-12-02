/**
 * ============================================================================
 * TRANSFORMADOR DE INTERFAZ UNIFICADA ESTILO JUNIOR LEVEL (ARRAYS)
 * Convierte automáticamente los módulos de HTML/CSS, JS Mid y JS Master
 * al formato: .jr-top-nav -> .jr-hero -> #jrDocSlides -> .jr-main-grid -> .jr-console-panel
 * Documentación línea por línea en español.
 * ============================================================================
 */
(function () {
    'use strict'; // Activa el modo estricto de JavaScript

    // Detecta curso y tema actual desde la URL (soporta subcarpetas y archivos .html directos)
    const parts = decodeURIComponent(window.location.pathname).split('/').filter(Boolean); // Declara e inicializa variable local
    const fileName = parts[parts.length - 1] || 'index.html'; // Declara e inicializa variable local
    const rawFolder = document.body.dataset.gitModule || (parts.length >= 2 ? parts[parts.length - 2] : 'Módulo'); // Declara e inicializa variable local
    const fileBase = fileName.replace(/\.html?$/i, ''); // Declara e inicializa variable local
    const brandTitleText = document.querySelector('.brand-title')?.textContent.trim(); // Declara e inicializa variable local
    const topicFolder = /^index\.html?$/i.test(fileName) ? rawFolder : (brandTitleText || fileBase); // Declara e inicializa variable local
    const knownCourses = ['GIT y GITHUB', 'HTML', 'CSS', 'HTML y CSS', 'JAVASCRIPT MID LEVEL', 'JAVASCRIPT MASTER LEVEL', 'NODE']; // Declara e inicializa variable local
    const courseIdx = parts.findIndex(p => knownCourses.includes(p)); // Declara e inicializa variable local
    const courseFolder = courseIdx !== -1 ? parts[courseIdx] : (parts.length >= 3 ? parts[parts.length - 3] : 'Curso'); // Declara e inicializa variable local
    const depthInCourse = courseIdx !== -1 ? Math.max(1, parts.length - 2 - courseIdx) : 1; // Declara e inicializa variable local
    const toCourseRoot = '../'.repeat(depthInCourse); // Declara e inicializa variable local
    const portalIdx = parts.findIndex(p => p === 'GIT y GITHUB' || p === 'HTML' || p === 'CSS' || p === 'HTML y CSS' || p === 'JAVASCRIPT' || p === 'NODE'); // Ubica la carpeta raíz del bloque respecto al portal
    const depthToPortal = portalIdx !== -1 ? Math.max(1, parts.length - 1 - portalIdx) : depthInCourse + 1; // Calcula niveles hasta la raíz del repositorio
    const toPortalRoot = '../'.repeat(depthToPortal); // Declara e inicializa variable local

    // Mapa que vincula cada carpeta de módulo Node.js con su guía Markdown exacta
    const nodeDocMap = {
        '01. Introduccion': 'INTRODUCCION.md',
        '02. Fundamentos': 'FUNDAMENTOS.md',
        '03. Instalacion': 'INSTALACION.md',
        '05. JavaScriptModerno': 'JAVASCRIPT MODERNO.md',
        '09. Asincronia': 'ARQUITECTURA INTERNA ASINCRONIA.md',
        '10. ArchivosNativos': 'ARCHIVOS NATIVOS.md',
        '12. EventosStreams': 'EVENTOS Y STREAMS.md',
        '13. CryptoSeguridad': 'CRYPTO Y SEGURIDAD.md',
        '04. REPL': 'REPL.md',
        '06. Modulos': 'MODULOS.md',
        '07. NPM': 'NPM.md',
        '08. JSON': 'JSON.md',
        '11. Process': 'PROCESS.md',
        '15. Testing': 'TESTING.md',
        '14. HttpApi': 'HTTP Y APIS.md',
        '16. AutenticacionJWT': 'AUTENTICACION Y JWT.md',
        '17. DespliegueProduccion': 'DESPLIEGUE Y PRODUCCION.md'
    };
    // Mapa que vincula cada carpeta de módulo Git y GitHub con su guía Markdown exacta
    const gitDocMap = {
        '01. Introduccion y Configuracion': 'INTRODUCCION Y CONFIGURACION.md',
        '02. Primer Repositorio y Commits': 'PRIMER REPOSITORIO.md',
        '03. Repositorios Remotos y GitHub': 'REMOTOS Y GITHUB.md',
        '04. Ramas y Merge': 'RAMAS Y MERGE.md',
        '05. Resolucion de Conflictos': 'RESOLUCION DE CONFLICTOS.md',
        '06. Deshacer Cambios y Stash': 'DESHACER Y STASH.md',
        '07. Rebase e Historial Limpio': 'REBASE E HISTORIAL.md',
        '08. Pull Requests y Colaboracion': 'PULL REQUESTS.md',
        '09. Flujos de Trabajo y Versionado': 'FLUJOS Y VERSIONADO.md'
    };
    const gitModuleRoutes = {
        '01. Introduccion y Configuracion': 'Fundamentos/01-introduccion-y-configuracion/index.html',
        '02. Primer Repositorio y Commits': 'Fundamentos/02-primer-repositorio-y-commits/index.html',
        '03. Repositorios Remotos y GitHub': 'Fundamentos/03-repositorios-remotos-y-github/index.html',
        '04. Ramas y Merge': 'Fundamentos/04-ramas-y-merge/index.html',
        '05. Resolucion de Conflictos': 'Intermedio/05-resolucion-de-conflictos/index.html',
        '06. Deshacer Cambios y Stash': 'Intermedio/06-deshacer-cambios-y-stash/index.html',
        '07. Rebase e Historial Limpio': 'Intermedio/07-rebase-e-historial-limpio/index.html',
        '08. Pull Requests y Colaboracion': 'Intermedio/08-pull-requests-y-colaboracion/index.html',
        '09. Flujos de Trabajo y Versionado': 'Intermedio/09-flujos-de-trabajo-y-versionado/index.html',
        '10. Git Avanzado': 'Avanzado/10-git-avanzado/index.html',
        '11. Seguridad y Buenas Practicas': 'Avanzado/11-seguridad-y-buenas-practicas/index.html',
        '12. GitHub Actions y CI': 'Avanzado/12-github-actions-y-ci/index.html',
        '13. Funcionamiento Interno': 'Avanzado/13-funcionamiento-interno/index.html'
    };
    const gitDocQuery = (courseFolder === 'GIT y GITHUB' && gitDocMap[rawFolder]) ? `?doc=${encodeURIComponent(gitDocMap[rawFolder])}` : ''; // Declara e inicializa variable local
    // Si estamos dentro de NODE/, añadimos ?doc= para abrir directamente el apunte del módulo actual
    const nodeDocQuery = (courseFolder === 'NODE' && nodeDocMap[rawFolder]) ? `?doc=${encodeURIComponent(nodeDocMap[rawFolder])}` : ''; // Declara e inicializa variable local

    const courseMeta = {
        'GIT y GITHUB': { badge: '🔀 GIT & GITHUB', levelLabel: '🔀 Git y GitHub', filter: 'git', docsHref: `${toCourseRoot}Documentacion/index.html${gitDocQuery}`, portalHref: `${toPortalRoot}index.html` },
        'HTML': { badge: '🟧 HTML5', levelLabel: '🟧 HTML', filter: 'html', docsHref: `${toCourseRoot}Documentacion/index.html`, portalHref: `${toPortalRoot}index.html` },
        'CSS': { badge: '🎨 CSS3', levelLabel: '🎨 CSS', filter: 'css', docsHref: `${toCourseRoot}Documentacion/index.html`, portalHref: `${toPortalRoot}index.html` },
        'HTML y CSS': { badge: '🎨 HTML5 & CSS3', levelLabel: '🎨 HTML y CSS', filter: 'htmlcss', docsHref: `${toCourseRoot}Documentacion/index.html`, portalHref: `${toPortalRoot}index.html` },
        'JAVASCRIPT MID LEVEL': { badge: '⚡ JS MID LEVEL', levelLabel: '⚡ JS Mid Level', filter: 'mid', docsHref: `${toCourseRoot}DOCUMENTACION/index.html`, portalHref: `${toPortalRoot}index.html` },
        'JAVASCRIPT MASTER LEVEL': { badge: '🚀 JS MASTER LEVEL', levelLabel: '🚀 JS Master Level', filter: 'master', docsHref: `${toCourseRoot}DOCUMENTACION/index.html`, portalHref: `${toPortalRoot}index.html` },
        'NODE': { badge: '🟢 NODE.JS', levelLabel: '🟢 Node.js', filter: 'node', docsHref: `${toCourseRoot}Documentacion/index.html${nodeDocQuery}`, portalHref: `${toPortalRoot}index.html` }
    };
    const meta = courseMeta[courseFolder] || { badge: '📘 CURSO WEB', levelLabel: '📘 Curso', filter: 'all', docsHref: `${toPortalRoot}index.html`, portalHref: `${toPortalRoot}index.html` }; // Declara e inicializa variable local

    // Comparte los iconos sólidos de Flaticon del portal con las pestañas de los módulos.
    (function setTopicTabIcon() {
        const key = `${topicFolder} ${fileBase} ${document.title}`.toLowerCase(); // Identifica el tema de la página.
        let icon = 'js'; // Los niveles de JavaScript comparten la misma marca.
        if (courseFolder === 'GIT y GITHUB') icon = /remotos|pull request|colaboraci|github actions/.test(key) ? 'github' : 'git'; // Distingue Git de GitHub.
        else if (courseFolder === 'NODE') icon = 'node'; // Usa el hexágono de Node.js.
        else if (courseFolder === 'HTML') icon = 'html5'; // Usa el escudo de HTML5.
        else if (courseFolder === 'CSS') icon = 'css3'; // Usa el escudo de CSS3.
        else if (courseFolder === 'HTML y CSS') icon = /html/.test(key) && !/css/.test(key) ? 'html5' : 'css3'; // Distingue los escudos HTML y CSS.
        const link = document.querySelector('link[rel~="icon"]') || Object.assign(document.head.appendChild(document.createElement('link')), { rel: 'icon' }); // Reutiliza el enlace existente.
        const iconIds = {"git":"4494/4494740","github":"733/733553","html5":"528/528257","css3":"528/528255","js":"10868/10868443","node":"5968/5968322"}; // Identificadores de las imágenes Flaticon usadas en el portal.
        const localIcon = encodeURI(`${toPortalRoot}RESOURCES COURSE/assets/icons/${icon}.svg`); // Alternativa local.
        link.addEventListener('error', () => { link.type = 'image/svg+xml'; link.href = localIcon; }, { once: true }); // Respaldo si la imagen no carga.
        link.type = 'image/png'; // Las imágenes de Flaticon son PNG.
        // Git, HTML, CSS y JS usan logos sólidos locales, iguales dentro y fuera de línea.
        if (['git','html5','css3','js'].includes(icon)) { link.type = 'image/svg+xml'; link.href = localIcon; }
        else link.href = 'https://cdn-icons-png.flaticon.com/512/' + iconIds[icon] + '.png'; // Misma marca que en el portal.
    })();

    // Asigna un tema de color distinto por módulo (como en Junior Level)
    const fixedGitTheme = courseFolder === 'GIT y GITHUB'; // Git usa una identidad única, sin paletas arbitrarias por lección.
    if (fixedGitTheme) {
        document.body.dataset.tech = 'git'; // Activa los tokens compartidos de la tecnología.
        document.body.dataset.theme = 'git'; // Evita que el algoritmo de hash elija otro color.
    }
    const THEMES = fixedGitTheme ? [] : ['cyan', 'purple', 'emerald', 'amber', 'rose']; // Declara e inicializa variable local
    if (!document.body.dataset.theme) { // Evalúa condición lógica
        let hash = 0; // Declara e inicializa variable local
        for (let i = 0; i < topicFolder.length; i++) hash += topicFolder.charCodeAt(i);
        document.body.dataset.theme = THEMES[hash % THEMES.length];
    }

    // Banco de retos prácticos específicos por tema
    const CHALLENGES = {
        // Retos específicos para los 9 módulos de Git y GitHub
        '01. Introduccion y Configuracion': {
            title: 'Reto Git 01: Identidad Global y Rama Inicial',
            desc: 'Escribe los comandos para configurar user.name, user.email y init.defaultBranch en main.',
            placeholder: 'git config --global user.name "Tu Nombre"\ngit config --global user.email "tu@correo.com"\ngit config --global init.defaultBranch main',
            hint: 'Usa git config --global con user.name, user.email e init.defaultBranch main.',
            solution: 'git config --global user.name "Ana García"\ngit config --global user.email "ana@correo.com"\ngit config --global init.defaultBranch main',
            test: v => /user\.name/.test(v) && /user\.email/.test(v) && /--global/.test(v)
        },
        '02. Primer Repositorio y Commits': {
            title: 'Reto Git 02: Inicializar, Preparar y Confirmar',
            desc: 'Escribe la secuencia para iniciar un repo, pasar cambios a Staging y crear un commit.',
            placeholder: 'git init\ngit add .\ngit commit -m "feat: estructura inicial"',
            hint: 'Incluye git init, git add y git commit -m "...".',
            solution: 'git init\ngit add .\ngit commit -m "feat: estructura inicial"',
            test: v => /git\s+init/.test(v) && /git\s+add/.test(v) && /git\s+commit\s+-m/.test(v)
        },
        '03. Repositorios Remotos y GitHub': {
            title: 'Reto Git 03: Conectar Origin y Primer Push',
            desc: 'Agrega el remoto origin y sube la rama main vinculando el upstream (-u).',
            placeholder: 'git remote add origin https://github.com/user/repo.git\ngit push -u origin main',
            hint: 'Usa git remote add origin ... y git push -u origin main.',
            solution: 'git remote add origin https://github.com/usuario/mi-repo.git\ngit push -u origin main',
            test: v => /git\s+remote\s+add\s+origin/.test(v) && /git\s+push/.test(v)
        },
        '04. Ramas y Merge': {
            title: 'Reto Git 04: Crear Rama y Fusionar en Main',
            desc: 'Crea una rama con git switch -c, vuelve a main y fusiónala con git merge.',
            placeholder: 'git switch -c feat/login\ngit switch main\ngit merge feat/login',
            hint: 'Incluye switch -c (o checkout -b) y git merge.',
            solution: 'git switch -c feat/login\ngit switch main\ngit merge feat/login',
            test: v => /(switch\s+-c|checkout\s+-b)/.test(v) && /git\s+merge/.test(v)
        },
        '05. Resolucion de Conflictos': {
            title: 'Reto Git 05: Cerrar un Conflicto Resuelto',
            desc: 'Escribe los 2 comandos finales tras limpiar los marcadores <<<<<<< ======= >>>>>>>.',
            placeholder: 'git add app.js\ngit commit',
            hint: 'Primero marca como resuelto con git add y luego confirma con git commit.',
            solution: 'git add app.js\ngit commit',
            test: v => /git\s+add/.test(v) && /git\s+commit/.test(v)
        },
        '06. Deshacer Cambios y Stash': {
            title: 'Reto Git 06: Stash Temporal vs Revert Seguro',
            desc: 'Escribe el comando para guardar cambios temporales (stash) y el comando seguro para deshacer un commit ya subido (revert).',
            placeholder: 'git stash\ngit revert <hash>',
            hint: 'Incluye git stash y git revert.',
            solution: 'git stash push -m "wip"\ngit revert a1b2c3d',
            test: v => /git\s+stash/.test(v) && /git\s+revert/.test(v)
        },
        '07. Rebase e Historial Limpio': {
            title: 'Reto Git 07: Rebase Interactivo',
            desc: 'Escribe el comando para abrir el rebase interactivo de los últimos 3 commits.',
            placeholder: 'git rebase -i HEAD~3',
            hint: 'Usa git rebase -i HEAD~3.',
            solution: 'git rebase -i HEAD~3',
            test: v => /git\s+rebase\s+-i/.test(v) && /HEAD~\d+/.test(v)
        },
        '08. Pull Requests y Colaboracion': {
            title: 'Reto Git 08: Fork + Upstream + Cierre de Issue',
            desc: 'Registra el remoto upstream y escribe la sintaxis de PR para cerrar el issue #12.',
            placeholder: 'git remote add upstream https://github.com/autor/repo.git\nCloses #12',
            hint: 'Incluye git remote add upstream y Closes #12.',
            solution: 'git remote add upstream https://github.com/autor/repo.git\nCloses #12',
            test: v => /remote\s+add\s+upstream/.test(v) && /(closes|fixes|resolves)\s+#\d+/i.test(v)
        },
        '09. Flujos de Trabajo y Versionado': {
            title: 'Reto Git 09: Crear y Subir Tag SemVer',
            desc: 'Crea un tag anotado v1.0.0 y súbelo a origin.',
            placeholder: 'git tag -a v1.0.0 -m "Primera versión"\ngit push origin v1.0.0',
            hint: 'Usa git tag -a v1.0.0 -m "..." y git push origin v1.0.0.',
            solution: 'git tag -a v1.0.0 -m "Primera versión"\ngit push origin v1.0.0',
            test: v => /git\s+tag\s+-a\s+v\d+\.\d+\.\d+/.test(v) && /git\s+push/.test(v)
        },
        // Reto práctico específico para el módulo Instalación y Entorno de Node.js
        '03. Instalacion': {
            title: 'Reto Node.js Instalación: Script de Recarga con --watch', // Título del reto
            desc: 'Escribe el bloque "scripts" de package.json incluyendo "start" y "dev" usando node --watch.', // Consigna
            placeholder: '"scripts": {\n  "start": "node index.js",\n  "dev": "node --watch index.js"\n}', // Código guía
            hint: 'Incluye "scripts", "start" y "node --watch".', // Pista
            solution: '{\n  "name": "mi-proyecto",\n  "scripts": {\n    "start": "node index.js",\n    "dev": "node --watch index.js"\n  }\n}', // Solución
            test: v => /"scripts"\s*:/.test(v) && /node\s+--watch/.test(v) // Validación
        },
        // Reto práctico específico para el módulo Módulos en Node.js
        '06. Modulos': {
            title: 'Reto Node.js Módulos: Exportar e Importar', // Título del reto
            desc: 'Exporta una función saludar con module.exports (CommonJS) o export (ESM) e impórtala desde otro archivo.', // Consigna
            placeholder: "// saludo.js\nmodule.exports = { saludar: nombre => `Hola ${nombre}` };\n// app.js\nconst { saludar } = require('./saludo.js');", // Código guía
            hint: "Usa module.exports + require('./...') o export + import ... from './...'.", // Pista
            solution: "module.exports = { saludar: nombre => `Hola ${nombre}` };\nconst { saludar } = require('./saludo.js');\nconsole.log(saludar('Heidy'));", // Solución
            test: v => (/(module\.exports|exports\.)/.test(v) && /require\s*\(/.test(v)) || (/export\s+/.test(v) && /import\s+/.test(v)) // Validación
        },
        // Reto práctico específico para el módulo REPL de Node.js
        '04. REPL': {
            title: 'Reto Node.js REPL: Función de Avance Segura', // Título del reto
            desc: 'Crea una función flecha calcularAvance(completados, total) que devuelva 0 si total === 0 y el porcentaje en caso contrario.', // Consigna
            placeholder: "const calcularAvance = (completados, total) =>\n  total === 0 ? 0 : (completados / total) * 100;", // Código guía
            hint: "Usa total === 0 ? 0 : (completados / total) * 100.", // Pista
            solution: "const calcularAvance = (completados, total) =>\n  total === 0 ? 0 : Math.round((completados / total) * 100);", // Solución
            test: v => /=>/.test(v) && /total\s*===\s*0/.test(v) && /100/.test(v) // Validación
        },
        // Reto práctico específico para el módulo Fundamentos de Node.js
        '02. Fundamentos': {
            title: 'Reto Node.js Fundamentos: Servidor HTTP Básico', // Título del reto
            desc: 'Importa node:http con require y crea un servidor usando http.createServer que responda con res.end().', // Consigna
            placeholder: "const http = require('node:http');\nconst server = http.createServer((req, res) => {\n  res.end('Hola Node.js');\n});", // Código guía
            hint: "Usa require('node:http'), http.createServer(...) y res.end(...).", // Pista para el estudiante
            solution: "const http = require('node:http');\nconst server = http.createServer((req, res) => {\n  res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });\n  res.end(JSON.stringify({ ok: true }));\n});\nserver.listen(3000);", // Solución de referencia
            test: v => /require\(['"](node:)?http['"]\)/.test(v) && /createServer\s*\(/.test(v) && /res\.end\s*\(/.test(v) // Validación por expresión regular
        },
        'HTML BASICO': {
            title: 'Reto HTML Básico: Imagen Accesible + Enlace Seguro',
            desc: 'Escribe una etiqueta <img> con alt="..." y un enlace <a> con target="_blank".',
            placeholder: '<img src="logo.png" alt="Logo">\n<a href="https://web.dev" target="_blank">Visitar</a>',
            hint: 'Incluye <img ... alt="..."> y <a ... target="_blank">.',
            solution: '<img src="logo.png" alt="Logo">\n<a href="https://web.dev" target="_blank" rel="noopener">Visitar</a>',
            test: v => /<img[^>]*alt=/i.test(v) && /<a[^>]*target=["']_blank["']/i.test(v)
        },
        'HTML avanzado': {
            title: 'Reto HTML Avanzado: Acordeón Nativo',
            desc: 'Construye un acordeón semántico usando <details> y <summary> sin JavaScript.',
            placeholder: '<details>\n  <summary>Pregunta</summary>\n  <p>Respuesta</p>\n</details>',
            hint: 'Usa <details> con <summary> dentro.',
            solution: '<details>\n  <summary>¿Qué es ARIA?</summary>\n  <p>Atributos para accesibilidad web.</p>\n</details>',
            test: v => /<details[\s>][\s\S]*<summary[\s>]/i.test(v)
        },
        'CSS BASICO': {
            title: 'Reto CSS Básico: Box Model Moderno',
            desc: 'Estiliza .caja con box-sizing: border-box y padding.',
            placeholder: '.caja {\n  box-sizing: border-box;\n  padding: 20px;\n}',
            hint: 'Incluye box-sizing: border-box; y padding.',
            solution: '.caja {\n  box-sizing: border-box;\n  width: 300px;\n  padding: 20px;\n}',
            test: v => /box-sizing\s*:\s*border-box/i.test(v) && /padding\s*:/i.test(v)
        },
        'Tarjeta de presentacion': {
            title: 'Reto Tarjeta de Presentación: Perfil Estilizado',
            desc: 'Crea la clase .card con border-radius, padding y box-shadow para dar profundidad.',
            placeholder: '.card {\n  border-radius: 16px;\n  padding: 24px;\n  box-shadow: 0 10px 30px rgba(0,0,0,0.3);\n}',
            hint: 'Incluye border-radius, padding y box-shadow.',
            solution: '.card {\n  max-width: 340px;\n  border-radius: 16px;\n  padding: 24px;\n  box-shadow: 0 12px 32px rgba(0,0,0,0.35);\n}',
            test: v => /border-radius\s*:/i.test(v) && /padding\s*:/i.test(v) && /box-shadow\s*:/i.test(v)
        },
        'CSS avanzado': {
            title: 'Reto CSS Avanzado: Badge Posicionado',
            desc: 'Posiciona .badge en una esquina usando position: absolute, top y right.',
            placeholder: '.badge {\n  position: absolute;\n  top: 10px;\n  right: 10px;\n}',
            hint: 'Usa position: absolute; con top y right.',
            solution: '.badge {\n  position: absolute;\n  top: 8px;\n  right: 12px;\n}',
            test: v => /position\s*:\s*absolute/i.test(v) && /top\s*:/i.test(v) && /right\s*:/i.test(v)
        },
        'Flexbox': {
            title: 'Reto Flexbox: Centrado Perfecto',
            desc: 'Centra en ambos ejes un contenedor con display: flex, justify-content y align-items.',
            placeholder: '.box {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}',
            hint: 'Usa display: flex, justify-content: center y align-items: center.',
            solution: '.box {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 16px;\n}',
            test: v => /display\s*:\s*flex/i.test(v) && /justify-content\s*:\s*center/i.test(v) && /align-items\s*:\s*center/i.test(v)
        },
        'Grid': {
            title: 'Reto CSS Grid: Columnas Auto-Responsivas',
            desc: 'Usa display: grid y grid-template-columns con repeat(auto-fit, minmax(...)).',
            placeholder: '.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n}',
            hint: 'Combina display: grid, repeat(auto-fit, minmax(...)).',
            solution: '.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: 16px;\n}',
            test: v => /display\s*:\s*grid/i.test(v) && /repeat\(\s*auto-fit/i.test(v) && /minmax\(/i.test(v)
        },
        'Animaciones': {
            title: 'Reto Animaciones: Keyframes GPU 60 FPS',
            desc: 'Define @keyframes animando transform y conéctalo con animation.',
            placeholder: '@keyframes pulso {\n  50% { transform: scale(1.1); }\n}\n.btn { animation: pulso 1.5s infinite; }',
            hint: 'Usa @keyframes, transform y animation.',
            solution: '@keyframes flotar {\n  50% { transform: translateY(-10px); }\n}\n.card { animation: flotar 2s ease-in-out infinite; }',
            test: v => /@keyframes/i.test(v) && /transform\s*:/i.test(v) && /animation\s*:/i.test(v)
        },
        'Funciones Avanzadas': {
            title: 'Reto CSS Moderno: clamp() + Variable',
            desc: 'Combina clamp(min, ideal, max) con una variable CSS var(--...).',
            placeholder: 'h1 {\n  font-size: clamp(1.5rem, 4vw, 3rem);\n  color: var(--accent);\n}',
            hint: 'Usa clamp(...) y var(--...).',
            solution: 'h1 {\n  font-size: clamp(1.5rem, 4vw, 3rem);\n  color: var(--accent, #00f0ff);\n}',
            test: v => /clamp\(/i.test(v) && /var\(--/i.test(v)
        },
        'Responsive Design': {
            title: 'Reto Responsive: Mobile First',
            desc: 'Escribe una Media Query @media (min-width: 768px) para pantallas medianas.',
            placeholder: '@media (min-width: 768px) {\n  .grid { grid-template-columns: 1fr 1fr; }\n}',
            hint: 'Usa @media (min-width: ...).',
            solution: '@media (min-width: 768px) {\n  .grid { grid-template-columns: repeat(2, 1fr); }\n}',
            test: v => /@media\s*\(\s*min-width\s*:/i.test(v)
        },
        'PROYECTOS': {
            title: 'Reto Proyectos: Flipper Card 3D en CSS Puro',
            desc: 'Configura la perspectiva 3D y preserva el espacio 3D para girar una tarjeta al hacer :hover.',
            placeholder: '.scene { perspective: 1000px; }\n.card { transform-style: preserve-3d; }\n.scene:hover .card { transform: rotateY(180deg); }',
            hint: 'Incluye perspective:, transform-style: preserve-3d y rotateY(180deg).',
            solution: '.scene { perspective: 1000px; }\n.card { transform-style: preserve-3d; transition: transform 0.6s; }\n.scene:hover .card { transform: rotateY(180deg); }',
            test: v => /perspective\s*:/i.test(v) && /preserve-3d/i.test(v) && /rotateY\(/i.test(v)
        },
        'Cookies': {
            title: 'Reto Cookies: Escritura Segura',
            desc: 'Guarda una cookie usando document.cookie, encodeURIComponent() y max-age.',
            placeholder: 'document.cookie = `tema=${encodeURIComponent("oscuro")}; max-age=3600; path=/`;',
            hint: 'Incluye document.cookie = ..., encodeURIComponent( y max-age.',
            solution: 'document.cookie = `usuario=${encodeURIComponent("Ana; Pro")}; max-age=3600; path=/; SameSite=Lax`;',
            test: v => /document\.cookie\s*=/.test(v) && /encodeURIComponent\s*\(/.test(v) && /max-age/i.test(v)
        },
        'Canvas': { // Reto práctico de HTML5 Canvas 2D
            title: 'Reto Canvas 2D: Contexto + Rectángulo Neón',
            desc: 'Obtén el contexto "2d" del canvas, asigna fillStyle y dibuja un rectángulo con fillRect().',
            placeholder: 'const ctx = canvas.getContext("2d");\nctx.fillStyle = "#00f0ff";\nctx.fillRect(20, 20, 120, 80);',
            hint: 'Incluye getContext("2d"), fillStyle y fillRect(...).',
            solution: 'const ctx = canvas.getContext("2d");\nctx.fillStyle = "#00f0ff";\nctx.fillRect(20, 20, 140, 80);',
            test: v => /getContext\s*\(\s*["']2d["']\s*\)/.test(v) && /fillStyle\s*=/.test(v) && /fillRect\s*\(/.test(v)
        },
        'Objeto Screen': {
            title: 'Reto Screen: Medir Barra del Sistema',
            desc: 'Calcula el alto ocupado por la barra del sistema restando screen.availHeight a screen.height.',
            placeholder: 'const barra = screen.height - screen.availHeight;',
            hint: 'Usa screen.height y screen.availHeight.',
            solution: 'const altoBarra = screen.height - screen.availHeight;\nconsole.log(altoBarra);',
            test: v => /screen\.height/.test(v) && /screen\.availHeight/.test(v)
        },
        'Fetch': {
            title: 'Reto Fetch: Petición Validada',
            desc: 'Usa await fetch(...), verifica res.ok y parsea con res.json().',
            placeholder: 'const res = await fetch("/api");\nif (!res.ok) throw new Error(res.status);\nconst data = await res.json();',
            hint: 'Incluye fetch(, .ok y .json().',
            solution: 'async function cargar() {\n  const res = await fetch("/api");\n  if (!res.ok) throw new Error("Error");\n  return await res.json();\n}',
            test: v => /fetch\s*\(/i.test(v) && /\.ok\b/.test(v) && /\.json\s*\(\)/.test(v)
        },
        'Cache': {
            title: 'Reto Cache API: Precarga de Recursos',
            desc: 'Abre un almacén con caches.open() y guarda archivos con cache.add() o cache.put().',
            placeholder: 'const cache = await caches.open("v1");\nawait cache.add("/index.html");',
            hint: 'Usa caches.open( y .add( / .put(.',
            solution: 'const cache = await caches.open("app-v1");\nawait cache.addAll(["/", "/index.html"]);',
            test: v => /caches\.open\s*\(/.test(v) && /\.(add|addAll|put)\s*\(/.test(v)
        }
    };

    const slides = Array.from(document.querySelectorAll('.presentation-wrapper .slide')); // Declara e inicializa variable local
    if (slides.length === 0) return; // Evalúa condición lógica

    // Extrae datos de la portada (Slide 1)
    const heroSlide = slides[0]; // Declara e inicializa variable local
    const heroTitle = heroSlide.querySelector('h1')?.textContent.trim() || topicFolder; // Declara e inicializa variable local
    const heroDesc = (fixedGitTheme
        ? (heroSlide.querySelector('.hero-subtitle, .lead-text') || [...heroSlide.querySelectorAll('p')].find(p => !p.closest('.course-learning-guide')))
        : heroSlide.querySelector('.hero-subtitle, .lead-text, p'))?.textContent.trim() || ''; // Prioriza la descripción real y evita duplicar los requisitos plegables. // Declara e inicializa variable local
    const heroBadgeText = document.querySelector('.brand-badge')?.textContent.trim() || meta.badge; // Declara e inicializa variable local

    // Separa diapositivas de teoría vs Lab y Quiz
    const labSlides = []; // Declara e inicializa variable local
    const quizSlides = []; // Declara e inicializa variable local
    const theorySlides = []; // Declara e inicializa variable local

    slides.slice(1).forEach(s => {
        const isLab = s.dataset.lab === 'true' || Boolean(s.querySelector('#labEditor, .lab-panel, #ckConsole, #screenConsole')); // Declara e inicializa variable local
        const isQuiz = Boolean(s.querySelector('.quiz-container, .quiz-box')); // Declara e inicializa variable local
        if (isLab) labSlides.push(s); // Evalúa condición lógica
        else if (isQuiz) quizSlides.push(s); // Evalúa condición alternativa
        else theorySlides.push(s); // Rama alternativa
    });

    // Construye el contenedor principal .jr-app-shell
    const shell = document.createElement('div'); // Declara e inicializa variable local
    shell.className = 'jr-app-shell';

    // 1. Barra superior
    const topNav = document.createElement('nav'); // Declara e inicializa variable local
    topNav.className = 'jr-top-nav';
    topNav.innerHTML = `
        <span class="jr-nav-badge">${meta.badge} · ${topicFolder}</span>
        <div class="jr-nav-right">
            ${fixedGitTheme ? '' : '<div class="theme-dots" title="Cambiar color del módulo"></div>'}
            <a class="jr-nav-link" href="${meta.portalHref}?filter=${meta.filter}" title="Volver a ${meta.levelLabel}">${meta.levelLabel}</a>
            <a class="jr-nav-link" href="${meta.docsHref}">📘 Apuntes</a>
            <a class="jr-nav-link" href="${meta.portalHref}?filter=proyectos">🚀 Proyectos</a>
            <a class="jr-nav-link primary" href="${meta.portalHref}">🏠 Portal Principal</a>
        </div>
    `;
    const dotsWrap = topNav.querySelector('.theme-dots'); // Declara e inicializa variable local
    THEMES.forEach(t => {
        const b = document.createElement('button'); // Declara e inicializa variable local
        b.type = 'button';
        b.className = 'theme-dot' + (document.body.dataset.theme === t ? ' active' : '');
        b.dataset.setTheme = t;
        b.addEventListener('click', () => { // Registra escuchador de evento en el DOM
            document.body.dataset.theme = t;
            dotsWrap.querySelectorAll('.theme-dot').forEach(d => d.classList.remove('active'));
            b.classList.add('active');
            logConsole(`🎨 Tema cambiado a "${t}"`, 'ok');
        });
        dotsWrap.appendChild(b);
    });
    shell.appendChild(topNav);

    // 2. Cabecera .jr-hero (usa textContent para no interpretar etiquetas literales como <iframe> o <form>)
    const hero = document.createElement('header'); // Declara e inicializa variable local
    hero.className = 'jr-hero';
    const badgeEl = document.createElement('span'); // Declara e inicializa variable local
    badgeEl.className = 'jr-hero-badge';
    badgeEl.textContent = heroBadgeText; // Actualiza texto plano en el DOM
    const h1El = document.createElement('h1'); // Declara e inicializa variable local
    h1El.textContent = heroTitle; // Actualiza texto plano en el DOM
    const pEl = document.createElement('p'); // Declara e inicializa variable local
    pEl.textContent = heroDesc; // Actualiza texto plano en el DOM
    if (fixedGitTheme) pEl.className = 'jr-hero-description'; // Permite distinguir la introducción de los requisitos del módulo.
    hero.append(badgeEl, h1El, pEl);
    shell.appendChild(hero);
    if (fixedGitTheme) {
        // Conserva los requisitos de la portada dentro de la interfaz reconstruida.
        const readingGuide = heroSlide.querySelector('.course-learning-guide');
        if (readingGuide) hero.appendChild(readingGuide);
    }

    // 3. Carrusel de teoría (#jrDocSlides)
    if (theorySlides.length > 0) { // Evalúa condición lógica
        const docBox = document.createElement('section'); // Declara e inicializa variable local
        docBox.className = 'jr-doc-slides';
        docBox.innerHTML = `
            <div class="jr-slides-bar">
                <div>
                    <div class="jr-slides-kicker">📘 TEORÍA INTERACTIVA — ${topicFolder.toUpperCase()}</div>
                    <div class="jr-slides-ind" id="jrSlideInd">Diapositiva 1 / ${theorySlides.length}</div>
                </div>
                <div class="jr-slides-btns">
                    <button type="button" class="jr-slide-btn" id="jrPrevBtn">⬅ Anterior</button>
                    <button type="button" class="jr-slide-btn" id="jrNextBtn">Siguiente ➡</button>
                    <button type="button" class="jr-slide-btn" id="jrMdToggleBtn" title="Leer la guía teórica completa sin salir de las diapositivas">📖 Guía</button>
                    <a class="jr-slides-apuntes" href="${meta.docsHref}">Apuntes ↗</a>
                </div>
            </div>
            <div id="jrSlidesBody"></div>
            <div class="jr-md-panel" id="jrMdPanel" aria-live="polite">
                <div class="jr-md-toc" id="jrMdToc"></div>
                <div class="jr-md-body" id="jrMdBody"><p>Cargando guía teórica...</p></div>
            </div>
        `;

        const slidesBody = docBox.querySelector('#jrSlidesBody'); // Declara e inicializa variable local
        theorySlides.forEach((s, idx) => {
            const pane = document.createElement('div'); // Declara e inicializa variable local
            pane.className = 'jr-doc-slide' + (idx === 0 ? ' active' : '');
            const content = s.querySelector('.slide-content') || s; // Declara e inicializa variable local
            while (content.firstChild) pane.appendChild(content.firstChild);
            // Sincroniza el número de DIAPOSITIVA N del kicker con la posición real en el carrusel (1..N)
            pane.querySelectorAll('.slide-kicker').forEach(k => {
                if (/DIAPOSITIVA\s+\d+/i.test(k.textContent)) {
                    k.textContent = k.textContent.replace(/DIAPOSITIVA\s+\d+/i, `DIAPOSITIVA ${idx + 1}`);
                }
            });
            slidesBody.appendChild(pane);
        });

        const panes = Array.from(slidesBody.querySelectorAll('.jr-doc-slide')); // Declara e inicializa variable local
        const ind = docBox.querySelector('#jrSlideInd'); // Declara e inicializa variable local
        const prevBtn = docBox.querySelector('#jrPrevBtn'); // Declara e inicializa variable local
        const nextBtn = docBox.querySelector('#jrNextBtn'); // Declara e inicializa variable local
        const gitFinish = courseFolder === 'GIT y GITHUB' ? document.createElement('button') : null;
        if (gitFinish) {
            // El final del carrusel ofrece registrar lectura, sin modificar el resultado de evaluación.
            gitFinish.type = 'button';
            gitFinish.className = 'jr-slide-btn';
            gitFinish.textContent = 'Completar lectura';
            nextBtn.after(gitFinish);
            gitFinish.addEventListener('click', () => {
                if (recordGitReading(true)) gitFinish.textContent = 'Lectura completada';
            });
        }
        let cur = 0; // Declara e inicializa variable local

        function showSlide(idx) { // Define función reutilizable
            cur = Math.max(0, Math.min(panes.length - 1, idx));
            panes.forEach((p, i) => p.classList.toggle('active', i === cur));
            ind.textContent = `Diapositiva ${cur + 1} / ${panes.length}`; // Actualiza contenido en el DOM
            prevBtn.disabled = cur === 0;
            nextBtn.disabled = cur === panes.length - 1;
            if (gitFinish) gitFinish.hidden = cur !== panes.length - 1;
        }
        /** Registra que el estudiante navegó por la teoría en el mismo historial que usa el cuestionario. */
        function recordGitReading(complete = false) {
            if (courseFolder !== 'GIT y GITHUB') return false;
            try {
                // El motor anterior ya usa la ruta corta. Conservarla permite leer también el puntaje existente.
                const reports = JSON.parse(localStorage.getItem('curso_web_progress') || '{}');
                if (!reports || typeof reports !== 'object' || Array.isArray(reports)) return false;
                const key = rawFolder + '/index.html';
                reports[key] = { ...reports[key], readingVisited: true };
                if (complete) reports[key].readingCompleted = true;
                localStorage.setItem('curso_web_progress', JSON.stringify(reports));
                return true;
            } catch {
                // El bloqueo de almacenamiento deja disponibles los controles de lectura.
                return false;
            }
        }
        prevBtn.addEventListener('click', () => { showSlide(cur - 1); recordGitReading(); logConsole(`⬅ Diapositiva ${cur + 1}/${panes.length}`); });
        nextBtn.addEventListener('click', () => { showSlide(cur + 1); recordGitReading(); logConsole(`➡ Diapositiva ${cur + 1}/${panes.length}`); });
        showSlide(0);

        // Visor integrado de la guía Markdown (.md) del módulo dentro de las diapositivas
        const mdToggleBtn = docBox.querySelector('#jrMdToggleBtn'); // Botón "📖 Guía"
        const mdPanel = docBox.querySelector('#jrMdPanel');         // Panel colapsable del lector
        const mdToc = docBox.querySelector('#jrMdToc');             // Barra superior de saltos a secciones ##
        const mdBody = docBox.querySelector('#jrMdBody');           // Contenedor HTML renderizado del .md
        let mdLoaded = false;                                       // Evita recargar docs-data.js si ya se abrió antes

        // Normaliza textos (sin tildes, minúsculas, sin extensión .md) para emparejar carpeta -> archivo .md
        const normText = (s) => String(s || '')
            .toLowerCase()
            .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
            .replace(/\.md$/i, '')
            .replace(/[^a-z0-9]+/g, ' ')
            .trim();

        // Escapa caracteres HTML peligrosos antes de convertir sintaxis Markdown
        const escHtml = (s) => String(s)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');

        // Convierte formato Markdown en línea (`código`, **negrita**, *cursiva*)
        const inlineMd = (s) => escHtml(s)
            .replace(/`([^`]+)`/g, '<code>$1</code>')
            .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
            .replace(/\*([^*]+)\*/g, '<em>$1</em>');

        // Convierte texto Markdown completo (encabezados, tablas, bloques de código, listas y citas) a HTML seguro
        function renderMarkdownSimple(md) {
            const lines = md.replace(/\r\n/g, '\n').split('\n');
            const out = [];
            let inCode = false;
            let codeBuf = [];
            let inList = false;
            let inTable = false;
            let tableHeaderDone = false;

            const closeList = () => { if (inList) { out.push('</ul>'); inList = false; } };
            const closeTable = () => { if (inTable) { out.push('</tbody></table>'); inTable = false; tableHeaderDone = false; } };

            for (const line of lines) {
                if (line.trim().startsWith('```')) {
                    closeList(); closeTable();
                    if (!inCode) { inCode = true; codeBuf = []; }
                    else { out.push(`<pre><code>${escHtml(codeBuf.join('\n'))}</code></pre>`); inCode = false; }
                    continue;
                }
                if (inCode) { codeBuf.push(line); continue; }

                const t = line.trim(); // Declara e inicializa variable local
                if (!t) { closeList(); closeTable(); continue; }
                if (/^---+$/.test(t)) { closeList(); closeTable(); out.push('<hr style="border:none;border-top:1px solid rgba(255,255,255,0.1);margin:12px 0;">'); continue; }

                if (t.startsWith('|') && t.endsWith('|')) { // Evalúa condición lógica
                    closeList();
                    const cells = t.slice(1, -1).split('|').map(c => c.trim()); // Declara e inicializa variable local
                    if (cells.every(c => /^:?-{2,}:?$/.test(c))) { tableHeaderDone = true; continue; }
                    if (!inTable) { // Evalúa condición lógica
                        inTable = true;
                        out.push('<table><thead><tr>' + cells.map(c => `<th>${inlineMd(c)}</th>`).join('') + '</tr></thead><tbody>');
                        continue;
                    }
                    out.push('<tr>' + cells.map(c => `<td>${inlineMd(c)}</td>`).join('') + '</tr>');
                    continue;
                } else {
                    closeTable();
                }

                const hMatch = t.match(/^(#{1,3})\s+(.+)$/); // Declara e inicializa variable local
                if (hMatch) { // Evalúa condición lógica
                    closeList();
                    const lvl = hMatch[1].length; // Declara e inicializa variable local
                    const idAttr = lvl === 2 ? ` data-md-sec="${out.length}"` : ''; // Declara e inicializa variable local
                    out.push(`<h${lvl}${idAttr}>${inlineMd(hMatch[2])}</h${lvl}>`);
                    continue;
                }
                if (t.startsWith('> ')) { closeList(); out.push(`<blockquote>${inlineMd(t.slice(2))}</blockquote>`); continue; }
                if (/^[-*]\s+/.test(t) || /^\d+\.\s+/.test(t)) { // Evalúa condición lógica
                    if (!inList) { out.push('<ul>'); inList = true; }
                    out.push(`<li>${inlineMd(t.replace(/^([-*]|\d+\.)\s+/, ''))}</li>`);
                    continue;
                }
                closeList();
                out.push(`<p>${inlineMd(t)}</p>`);
            }
            closeList(); closeTable();
            return out.join('\n'); // Retorna el resultado de la función
        }

        function resolveDocKey(docsMap) { // Define función reutilizable
            const keys = Object.keys(docsMap || {}); // Declara e inicializa variable local
            if (keys.length === 0) return null; // Evalúa condición lógica
            if (courseFolder === 'GIT y GITHUB' && gitDocMap[rawFolder] && docsMap[gitDocMap[rawFolder]]) { // Evalúa condición lógica
                return gitDocMap[rawFolder]; // Retorna el resultado de la función
            }
            if (courseFolder === 'NODE' && nodeDocMap[rawFolder] && docsMap[nodeDocMap[rawFolder]]) { // Evalúa condición lógica
                return nodeDocMap[rawFolder]; // Retorna el resultado de la función
            }
            const targets = [normText(topicFolder), normText(rawFolder), normText(fileBase)].filter(Boolean); // Declara e inicializa variable local
            for (const target of targets) { // Itera sobre elementos o rango
                const exact = keys.find(k => normText(k) === target); // Declara e inicializa variable local
                if (exact) return exact; // Evalúa condición lógica
            }
            for (const target of targets) { // Itera sobre elementos o rango
                const partial = keys.find(k => {
                    const nk = normText(k); // Declara e inicializa variable local
                    return nk.includes(target) || target.includes(nk); // Retorna el resultado de la función
                });
                if (partial) return partial; // Evalúa condición lógica
            }
            return keys[0]; // Retorna el resultado de la función
        }

        function loadDocsScript(src) { // Define función reutilizable
            return new Promise((resolve, reject) => {
                if (window.DOCS_CONTENT) return resolve(window.DOCS_CONTENT); // Evalúa condición lógica
                const s = document.createElement('script'); // Declara e inicializa variable local
                s.src = src;
                s.onload = () => resolve(window.DOCS_CONTENT || {});
                s.onerror = () => reject(new Error('No se pudo cargar docs-data.js'));
                document.head.appendChild(s);
            });
        }

        mdToggleBtn?.addEventListener('click', async () => { // Registra escuchador de evento en el DOM
            const willOpen = !mdPanel.classList.contains('open'); // Declara e inicializa variable local
            mdPanel.classList.toggle('open', willOpen);
            mdToggleBtn.classList.toggle('active', willOpen);
            if (!willOpen || mdLoaded) return; // Evalúa condición lógica

            const docsDataSrc = meta.docsHref.split('#')[0].split('?')[0].replace(/index\.html$/i, 'docs-data.js'); // Declara e inicializa variable local
            try {
                const docsMap = await loadDocsScript(docsDataSrc); // Declara e inicializa variable local
                const key = resolveDocKey(docsMap); // Declara e inicializa variable local
                if (!key || !docsMap[key]) { // Evalúa condición lógica
                    mdBody.innerHTML = `<p>No se encontró una guía .md asociada. Puedes abrir <a href="${meta.docsHref}" style="color:#38bdf8;">Apuntes ↗</a>.</p>`; // Actualiza estructura HTML interna
                    return; // Retorna el resultado de la función
                }
                mdBody.innerHTML = renderMarkdownSimple(docsMap[key]); // Actualiza estructura HTML interna
                const h2s = Array.from(mdBody.querySelectorAll('h2')); // Declara e inicializa variable local
                mdToc.innerHTML = ''; // Actualiza estructura HTML interna
                h2s.forEach(h2 => {
                    const btn = document.createElement('button'); // Declara e inicializa variable local
                    btn.type = 'button';
                    btn.textContent = h2.textContent.slice(0, 34); // Actualiza texto plano en el DOM
                    btn.addEventListener('click', () => h2.scrollIntoView({ behavior: 'smooth', block: 'start' }));
                    mdToc.appendChild(btn);
                });
                mdLoaded = true;
                logConsole(`📖 Guía teórica "${key}" cargada dentro de las diapositivas`, 'ok');
            } catch {
                const link = document.createElement('a');
                link.href = meta.docsHref;
                link.textContent = 'Apuntes ↗';
                const message = document.createElement('p');
                message.append('No se pudo cargar la guía en línea. Abre ', link, '.');
                mdBody.replaceChildren(message);
            }
        });

        shell.appendChild(docBox);
    }

    // 4. Rejilla principal (.jr-main-grid): Lab + Reto Práctico + Quiz
    const mainGrid = document.createElement('main'); // Declara e inicializa variable local
    mainGrid.className = 'jr-main-grid';

    labSlides.forEach(s => {
        const card = document.createElement('section'); // Declara e inicializa variable local
        card.className = 'jr-card full-span';
        const content = s.querySelector('.slide-content') || s; // Declara e inicializa variable local
        while (content.firstChild) card.appendChild(content.firstChild);
        card.querySelectorAll('.slide-kicker').forEach(k => {
            k.textContent = k.textContent.replace(/^DIAPOSITIVA\s+\d+\s*[·\-–]\s*/i, '');
        });
        mainGrid.appendChild(card);
    });

    // Reto Práctico inventado por módulo
    const ch = CHALLENGES[topicFolder] || CHALLENGES[topicFolder.replace(/^\d+\.\s*/, "")] || {
        title: `Reto Práctico: ${topicFolder}`,
        desc: `Escribe un fragmento de código aplicando lo visto en "${topicFolder}" (mínimo 15 caracteres) y verifícalo.`,
        placeholder: `// Escribe aquí tu práctica de ${topicFolder}\n`,
        hint: `Usa la sintaxis principal mostrada en las diapositivas de ${topicFolder}.`,
        solution: `// Solución ejemplo de ${topicFolder}\nconsole.log("Práctica completada: ${topicFolder}");`,
        test: v => v.trim().length >= 15
    };

    const challengeCard = document.createElement('section'); // Declara e inicializa variable local
    challengeCard.className = 'challenge-panel';
    challengeCard.innerHTML = `
        <span class="challenge-badge">🏆 RETO PRÁCTICO DEL MÓDULO</span>
        <h2 class="challenge-title">${ch.title}</h2>
        <p class="challenge-desc">${ch.desc}</p>
        <textarea class="challenge-editor" spellcheck="false" placeholder="${ch.placeholder.replace(/"/g, '&quot;')}"></textarea>
        <div class="challenge-actions">
            <button type="button" class="challenge-btn primary" data-act="check">✅ Verificar Solución</button>
            <button type="button" class="challenge-btn" data-act="hint">💡 Pista</button>
            <button type="button" class="challenge-btn" data-act="solve">✨ Ver Solución</button>
        </div>
        <div class="challenge-feedback" aria-live="polite"></div>
    `;
    const chEditor = challengeCard.querySelector('.challenge-editor'); // Declara e inicializa variable local
    const chFeedback = challengeCard.querySelector('.challenge-feedback'); // Declara e inicializa variable local
    challengeCard.querySelector('[data-act="check"]').addEventListener('click', () => { // Registra escuchador de evento en el DOM
        if (ch.test(chEditor.value || '')) { // Evalúa condición lógica
            chFeedback.textContent = '✅ ¡Correcto! Dominaste el reto práctico del módulo.'; // Actualiza contenido en el DOM
            chFeedback.className = 'challenge-feedback show ok';
            logConsole(`✅ Reto "${topicFolder}" superado`, 'ok');
        } else {
            chFeedback.textContent = '❌ Aún falta algún detalle clave. Revisa la pista e inténtalo de nuevo.'; // Actualiza contenido en el DOM
            chFeedback.className = 'challenge-feedback show err';
            logConsole(`❌ Reto "${topicFolder}" incompleto`, 'err');
        }
    });
    challengeCard.querySelector('[data-act="hint"]').addEventListener('click', () => { // Registra escuchador de evento en el DOM
        chFeedback.textContent = `💡 Pista: ${ch.hint}`; // Actualiza contenido en el DOM
        chFeedback.className = 'challenge-feedback show ok';
    });
    challengeCard.querySelector('[data-act="solve"]').addEventListener('click', () => { // Registra escuchador de evento en el DOM
        chEditor.value = ch.solution;
        chFeedback.textContent = '✨ Solución cargada. Pulsa "Verificar Solución" o personalízala.'; // Actualiza contenido en el DOM
        chFeedback.className = 'challenge-feedback show ok';
        logConsole(`✨ Solución ejemplo cargada para "${topicFolder}"`);
    });
    mainGrid.appendChild(challengeCard);

    quizSlides.forEach(s => {
        const card = document.createElement('section'); // Declara e inicializa variable local
        card.className = 'jr-card';
        const content = s.querySelector('.slide-content') || s; // Declara e inicializa variable local
        while (content.firstChild) card.appendChild(content.firstChild);
        card.querySelectorAll('.slide-kicker').forEach(k => {
            k.textContent = k.textContent.replace(/^DIAPOSITIVA\s+\d+\s*[·\-–]\s*/i, '');
        });
        mainGrid.appendChild(card);
    });

    shell.appendChild(mainGrid);
    if (courseFolder === 'GIT y GITHUB') {
        // La decisión guiada reemplaza el reto de coincidencia de texto en los módulos que ya la incorporan.
        const practice = document.querySelector('[data-git-lesson]');
        if (practice) challengeCard.replaceWith(practice);
    }

    // 5. Consola en Vivo (.jr-console-panel)
    const consolePanel = document.createElement('section'); // Declara e inicializa variable local
    consolePanel.className = 'jr-console-panel';
    consolePanel.innerHTML = `
        <div class="jr-console-header">
            <h2>Registro de Consola en Vivo (también en DevTools)</h2>
            <button type="button" class="jr-slide-btn" id="jrClearLog">Limpiar</button>
        </div>
        <div class="jr-console-log" id="jrConsoleLog"></div>
    `;
    shell.appendChild(consolePanel);

    const logBox = consolePanel.querySelector('#jrConsoleLog'); // Declara e inicializa variable local
    function logConsole(msg, type = '') { // Define función reutilizable
        if (!logBox) return; // Evalúa condición lógica
        const line = document.createElement('div'); // Declara e inicializa variable local
        line.className = `jr-log-line ${type}`.trim();
        const hora = new Date().toLocaleTimeString(); // Declara e inicializa variable local
        line.textContent = `[${hora}] ${msg}`; // Actualiza contenido en el DOM
        logBox.appendChild(line);
        logBox.scrollTop = logBox.scrollHeight;
    }
    consolePanel.querySelector('#jrClearLog').addEventListener('click', () => { // Registra escuchador de evento en el DOM
        logBox.innerHTML = ''; // Actualiza contenido en el DOM
    });

    // 6. Navegación directa entre módulos del mismo nivel (⬅ Anterior / Siguiente ➡)
    const COURSE_MODULES = { // Mapa ordenado de carpetas de módulos por nivel
        'GIT y GITHUB': ['01. Introduccion y Configuracion', '02. Primer Repositorio y Commits', '03. Repositorios Remotos y GitHub', '04. Ramas y Merge', '05. Resolucion de Conflictos', '06. Deshacer Cambios y Stash', '07. Rebase e Historial Limpio', '08. Pull Requests y Colaboracion', '09. Flujos de Trabajo y Versionado', '10. Git Avanzado', '11. Seguridad y Buenas Practicas', '12. GitHub Actions y CI', '13. Funcionamiento Interno'],
        'HTML': ['01. HTML BASICO', '02. HTML avanzado', '05. Formularios'],
        'CSS': ['03. CSS BASICO', '04. CSS avanzado', '06. Flexbox', '07. Grid', '08. Animaciones', '09. Funciones Avanzadas', '10. Responsive Design'],
        'HTML y CSS': ['01. HTML BASICO', '02. HTML avanzado', '03. CSS BASICO', '04. CSS avanzado', '05. Formularios', '06. Flexbox', '07. Grid', '08. Animaciones', '09. Funciones Avanzadas', '10. Responsive Design'],
        'JAVASCRIPT MID LEVEL': ['01. Window', '02. Objetos Barprop', '03. Location', '04. Screen y Scroll', '05. Resize y Move', '06. Eventos', '07. Switch', '08. Try-Catch', '09. Temporizadores', '10. Callbacks', '11. Promesas', '12. Async y Await', '13. Datos Estructurados (JSON)', '14. Expresiones Regulares', '15. Peticiones HTTP', '16. Ajax', '17. Fetch', '18. Libreria Axios', '19. Codigo Obsoleto', '20. Pestañas DevTools'],
        'JAVASCRIPT MASTER LEVEL': ['01. Modo Estricto', '02. Operador Ternario', '03. Funciones Flecha', '04. Prototipos', '05. Memoization', '06. Objeto Date', '07. Objeto Screen', '08. Navigator', '09. Matchmedia', '10. Visibility Change', '11. Historial', '12. Geolocalization', '13. Drag & Drop', '14. File Reader', '15. Canvas', '16. Local Storage', '17. Cookies', '18. IndexedDB', '19. Intersection Observer', '20. Apis', '21. Cache', '22. Notifications', '23. Web Workers', '24. Service Workers'],
        'NODE': ['01. Introduccion', '02. Fundamentos', '03. Instalacion', '04. REPL', '05. JavaScriptModerno', '06. Modulos', '07. NPM', '08. JSON', '09. Asincronia', '10. ArchivosNativos', '11. Process', '12. EventosStreams', '13. CryptoSeguridad', '14. HttpApi', '15. Testing', '16. AutenticacionJWT', '17. DespliegueProduccion']
    };
    const SUBMODULE_GROUPS = { // Listas de submódulos con navegación Anterior/Siguiente propia
        'Eventos': ['Handlers', 'Event Flow', 'Eventos de Mouse', 'Eventos de Teclado', 'Eventos de Interfaz'],
        'Ajax': ['Ajax Editor', 'Ajax Htdocs'],
        'Libreria Axios': ['Axios Editor', 'Axios-Fetch-Htdocs']
    };
    // Mapa agrupado de submódulos HTML y CSS: evita repetir el nombre del módulo padre en cada entrada
    const HTML_CSS_GROUPS = {
        '01. HTML BASICO': [
            ['01. Titulos y Parrafos/Titulos y parrafos.html', 'Títulos y Párrafos'],
            ['02. Listas/listas.html', 'Listas'],
            ['03. Enlaces/enlaces.html', 'Enlaces'],
            ['04. Imagenes/img.html', 'Imágenes'],
            ['05. Formularios/formularios.html', 'Formularios Básicos']
        ],
        '02. HTML avanzado': [
            ['01. HTML Semantico/HTML semantico.html', 'HTML Semántico'],
            ['02. Accesibilidad/accesibilidad.html', 'Accesibilidad'],
            ['03. Tablas/tablas.html', 'Tablas'],
            ['04. audio y video/audio y video.html', 'Audio y Video'],
            ['05. Lazy load/lazy.html', 'Lazy Load'],
            ['06. Select Datalist y Option/selec,datalist y option.html', 'Select y Datalist'],
            ['07. Fieldset y Legend/fieldset y legend.html', 'Fieldset y Legend'],
            ['08. Textarea y Labels/text-area y labels.html', 'Textarea y Labels'],
            ['09. Details y Summary/details y summary.html', 'Details y Summary'],
            ['10. Enlaces avanzados/enlaces avanzado.html', 'Enlaces Avanzados'],
            ['11. Comentarios Metatags Iconos/comentarios-metatags-iconos.html', 'Metatags e Iconos'],
            ['12. Emmet/emmet.html', 'Emmet'],
            ['13. HTML Obsoleto/HTML obsoleto.html', 'HTML Obsoleto']
        ],
        '03. CSS BASICO': [
            ['01. Inicio/index.html', 'Inicio'],
            ['02. Colores/index.html', 'Colores'],
            ['03. medidas/index.html', 'Medidas'],
            ['04. width y heigth/index.html', 'Width y Height'],
            ['05. padding y margin/index.html', 'Padding y Margin'],
            ['06. Box Sizing/index.html', 'Box Sizing'],
            ['07. Bordes/index.html', 'Bordes'],
            ['08. Fondo y gradiente/index.html', 'Fondos y Gradientes'],
            ['09. Propiedades de texto/index.html', 'Propiedades de Texto'],
            ['10. sombras/index.html', 'Sombras']
        ],
        '04. CSS avanzado': [
            ['01. selectores/selectores.html', 'Selectores'],
            ['02. Herencia/herencia.html', 'Herencia'],
            ['03. Display/display.html', 'Display'],
            ['04. Position/position_html/position-relative.html', 'Position Relative'],
            ['04. Position/position_html/position-absolute.html', 'Position Absolute'],
            ['04. Position/position_html/position-fixed.html', 'Position Fixed'],
            ['04. Position/position_html/position-sticky.html', 'Position Sticky'],
            ['05. Pseudoclases/pseudoclases.html', 'Pseudoclases'],
            ['06. Pseudoelementos/pseudoelementos.html', 'Pseudoelementos'],
            ['07. BEM/bem.html', 'Metodología BEM'],
            ['08. Object Fit_Position/fit_position.html', 'Object Fit y Position'],
            ['09. Overflow/overflow.html', 'Overflow'],
            ['10. Outline/outline.html', 'Outline'],
            ['11. Control_flujo_texto/control_texto.html', 'Control de Texto'],
            ['12. Transition/transition.html', 'Transition'],
            ['13. Especificidad y Casacada/especificidad.html', 'Especificidad y Cascada']
        ],
        '06. Flexbox': [
            ['01. Flex_Direction/direction.html', 'Flex Direction'],
            ['02. Alineacion/alineacion.html', 'Alineación Flex'],
            ['03. Wrap y Flow/wrap_flow.html', 'Wrap y Flow'],
            ['04. Grow,Shrink y Basis/grow.html', 'Grow, Shrink y Basis'],
            ['05. Order/order.html', 'Order'],
            ['06. Align Self/align.html', 'Align Self'],
            ['07. Layout/layout.html', 'Layout Flexbox']
        ],
        '07. Grid': [
            ['01. Principios/grid.html', 'Principios de Grid'],
            ['02. Auto y FR/auto.html', 'Auto y FR'],
            ['03. Repeat/repeat.html', 'Repeat'],
            ['04. Gap/gap.html', 'Gap'],
            ['05. Row-Column/row-column.html', 'Row y Column'],
            ['06. Area/area.html', 'Grid Area'],
            ['07. Alineacion/alineacion.html', 'Alineación Grid'],
            ['08. Grid Explicito e Implicito/exp-imp.html', 'Explícito e Implícito'],
            ['09. Dense/dense.html', 'Grid Dense'],
            ['10. Dinamico(Responsive)/dinamico.html', 'Grid Dinámico'],
            ['11. Subgrid/subgrid.html', 'Subgrid']
        ],
        '08. Animaciones': [
            ['01. Animaciones/animaciones.html', 'Keyframes Base'],
            ['02. Botones Animados/botones.html', 'Botones Animados'],
            ['03. Texto/texto.html', 'Texto Animado'],
            ['04. Transiciones (Repaso)/transiciones.html', 'Transiciones'],
            ['05. Scroll/Scroll Container/scroll.html', 'Scroll Container'],
            ['05. Scroll/View/view.html', 'Scroll View']
        ],
        '09. Funciones Avanzadas': [
            ['01. Variables/variables.html', 'Variables CSS'],
            ['02. Calc/calc.html', 'Calc()'],
            ['03. Max Min Clamp/max-min.html', 'Max, Min y Clamp'],
            ['04. Unidades del Viewport/unidades.html', 'Unidades Viewport'],
            ['05. Color MIx/color.html', 'Color-Mix()'],
            ['06. Filter y Backdrop/filter.html', 'Filter y Backdrop'],
            ['07. Clip Path/clip.html', 'Clip-Path'],
            ['08. Transform/transform.html', 'Transform'],
            ['09. Initial Letter/initial.html', 'Initial Letter'],
            ['10. Scroll/scroll.html', 'Scroll Snap']
        ],
        '10. Responsive Design': [
            ['01. Mobile Design/mobile.html', 'Mobile-First'],
            ['02. Media Queries/mediaq.html', 'Media Queries'],
            ['03. Container Queries/container.html', 'Container Queries'],
            ['04. Feature Queries/features.html', 'Feature Queries'],
            ['05. Bloques Flexibles/bloques_flexibles.html', 'Bloques Flexibles'],
            ['06. Multimedia Flexible/multimedia.html', 'Multimedia Flexible'],
            ['07. Picture,Source,Media/picture.html', 'Picture y Source'],
            ['08. Srcset y Sizes/src-szs.html', 'Srcset y Sizes']
        ]
    };
    // Aplana los grupos anteriores a la secuencia ordenada de submódulos de HTML y CSS
    const HTML_CSS_SUBMODULES = Object.entries(HTML_CSS_GROUPS).flatMap(([parent, items]) =>
        items.map(([subPath, label]) => ({ path: `${parent}/${subPath}`, label, parent }))
    );
    const relFromCourse = courseIdx !== -1 ? parts.slice(courseIdx + 1).join('/') : ''; // Declara e inicializa variable local
    const htmlSubIdx = (courseFolder === 'HTML' || courseFolder === 'CSS' || courseFolder === 'HTML y CSS') ? HTML_CSS_SUBMODULES.findIndex(s => s.path.toLowerCase() === relFromCourse.toLowerCase()) : -1; // Declara e inicializa variable local
    const subGroupKey = Object.keys(SUBMODULE_GROUPS).find(k => parts.includes(k) && SUBMODULE_GROUPS[k].includes(topicFolder)); // Declara e inicializa variable local
    const levelList = subGroupKey ? SUBMODULE_GROUPS[subGroupKey] : (COURSE_MODULES[courseFolder] || []); // Obtiene la lista ordenada del nivel o submódulo actual
    const modIdx = levelList.indexOf(topicFolder); // Ubica el índice del módulo actual
    if (htmlSubIdx !== -1 || (/^index\.html?$/i.test(fileName) && modIdx !== -1)) { // Aplica a módulos principales y submódulos de HTML y CSS
        let prevTarget = null; // Declara e inicializa variable local
        let nextTarget = null; // Declara e inicializa variable local
        let parentLink = subGroupKey ? { href: '../index.html', label: subGroupKey } : null; // Declara e inicializa variable local

        if (htmlSubIdx !== -1) { // Evalúa condición lógica
            const curSub = HTML_CSS_SUBMODULES[htmlSubIdx]; // Declara e inicializa variable local
            parentLink = { href: encodeURI(`${toCourseRoot}${curSub.parent}/index.html`), label: curSub.parent };
            if (htmlSubIdx > 0) { // Evalúa condición lógica
                const p = HTML_CSS_SUBMODULES[htmlSubIdx - 1]; // Declara e inicializa variable local
                prevTarget = { href: encodeURI(`${toCourseRoot}${p.path}`), label: p.label };
            } else {
                prevTarget = { href: encodeURI(`${toCourseRoot}10. Responsive Design/index.html`), label: 'Responsive Design' };
            }
            if (htmlSubIdx < HTML_CSS_SUBMODULES.length - 1) { // Evalúa condición lógica
                const n = HTML_CSS_SUBMODULES[htmlSubIdx + 1]; // Declara e inicializa variable local
                nextTarget = { href: encodeURI(`${toCourseRoot}${n.path}`), label: n.label };
            } else {
                nextTarget = { href: encodeURI(`${toPortalRoot}JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/Fundamentos/01. Variables/index.html`), label: 'JS Junior: Variables' };
            }
        } else {
            const prevMod = modIdx > 0 ? levelList[modIdx - 1] : null; // Módulo anterior si existe
            const nextMod = modIdx < levelList.length - 1 ? levelList[modIdx + 1] : null; // Módulo siguiente si existe

            // Conexión entre cursos cuando estamos en el primer o último módulo de un nivel
            const CROSS_COURSE = !subGroupKey ? {
                'GIT y GITHUB': { next: { href: `${toPortalRoot}HTML/Fundamentos/01. HTML BASICO/index.html`, label: 'HTML: HTML Básico' } },
                'HTML': {
                    prev: { href: `${toPortalRoot}GIT y GITHUB/09. Flujos de Trabajo y Versionado/index.html`, label: 'Git y GitHub: Flujos y Versionado' },
                    next: { href: `${toPortalRoot}CSS/Fundamentos/03. CSS BASICO/index.html`, label: 'CSS: CSS Básico' }
                },
                'CSS': {
                    prev: { href: `${toPortalRoot}HTML/Intermedio/05. Formularios/index.html`, label: 'HTML: Formularios' },
                    next: { href: `${toCourseRoot}${HTML_CSS_SUBMODULES[0].path}`, label: HTML_CSS_SUBMODULES[0].label }
                },
                'HTML y CSS': {
                    prev: { href: `${toPortalRoot}GIT y GITHUB/09. Flujos de Trabajo y Versionado/index.html`, label: 'Git y GitHub: Flujos y Versionado' },
                    next: { href: `${toCourseRoot}${HTML_CSS_SUBMODULES[0].path}`, label: HTML_CSS_SUBMODULES[0].label }
                },
                'JAVASCRIPT MID LEVEL': {
                    prev: { href: `${toPortalRoot}JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/Fundamentos/13. Dom/index.html`, label: 'JS Junior: Dom' },
                    next: { href: `${toPortalRoot}JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Avanzado/01. Modo Estricto/index.html`, label: 'JS Master: Modo Estricto' }
                },
                'JAVASCRIPT MASTER LEVEL': {
                    prev: { href: `${toPortalRoot}JAVASCRIPT/JAVASCRIPT MID LEVEL/Intermedio/20. Pestañas DevTools/index.html`, label: 'JS Mid: DevTools' },
                    next: { href: `${toPortalRoot}NODE/01. Introduccion/index.html`, label: 'Node.js: Introduccion' }
                },
                'NODE': { prev: { href: `${toPortalRoot}JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Avanzado/24. Service Workers/index.html`, label: 'JS Master: Service Workers' } }
            }[courseFolder] : null;

            // Git agrupa módulos por nivel y navega desde la raíz del curso.
            const moduleHref = folder => encodeURI(courseFolder === 'GIT y GITHUB'
                ? toCourseRoot + gitModuleRoutes[folder]
                : `../${folder}/index.html`);
            prevTarget = prevMod ? { href: moduleHref(prevMod), label: prevMod } : (CROSS_COURSE?.prev ? { href: encodeURI(CROSS_COURSE.prev.href), label: CROSS_COURSE.prev.label } : null);
            nextTarget = nextMod ? { href: moduleHref(nextMod), label: nextMod } : (CROSS_COURSE?.next ? { href: encodeURI(CROSS_COURSE.next.href), label: CROSS_COURSE.next.label } : null);
        }

        // Helper reutilizable para crear enlaces de navegación uniformes en barra superior e inferior
        const makeNavLink = (href, text) => {
            const a = document.createElement('a'); // Crea elemento <a>
            a.className = 'jr-nav-link'; // Aplica clase unificada de navegación
            a.href = href; // Asigna URL de destino
            a.textContent = text; // Inserta texto seguro sin interpretar HTML
            return a; // Retorna el enlace construido
        };

        const navRightEl = topNav.querySelector('.jr-nav-right'); // Contenedor derecho de la barra superior
        const firstNavLink = navRightEl?.querySelector('.jr-nav-link') || null; // Punto de inserción antes de los botones globales
        if (parentLink && navRightEl) navRightEl.insertBefore(makeNavLink(parentLink.href, `↩ ${parentLink.label}`), firstNavLink); // Acceso al módulo padre
        if (prevTarget && navRightEl) navRightEl.insertBefore(makeNavLink(prevTarget.href, `⬅ ${prevTarget.label}`), navRightEl.querySelector('.jr-nav-link')); // Acceso al módulo anterior
        if (nextTarget && navRightEl) navRightEl.appendChild(makeNavLink(nextTarget.href, `${nextTarget.label} ➡`)); // Acceso al módulo siguiente
        // Creamos también una barra inferior cómoda al terminar la lección
        const bottomModNav = document.createElement('nav'); // Crea barra inferior de módulos
        bottomModNav.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-top:20px;padding:14px 18px;background:rgba(15,23,42,0.75);border:1px solid rgba(255,255,255,0.1);border-radius:14px;'; // Estilos en línea
        bottomModNav.innerHTML = `
            ${prevTarget ? `<a class="jr-nav-link" href="${prevTarget.href}">⬅ Anterior: ${prevTarget.label}</a>` : '<span></span>'}
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
                ${parentLink ? `<a class="jr-nav-link" href="${parentLink.href}">↩ ${parentLink.label}</a>` : ''}
                <a class="jr-nav-link" href="${meta.portalHref}?filter=${meta.filter}">${meta.levelLabel}</a>
                <a class="jr-nav-link" href="${meta.docsHref}">📘 Ver Apuntes</a>
            </div>
            ${nextTarget ? `<a class="jr-nav-link primary" href="${nextTarget.href}">Siguiente: ${nextTarget.label} ➡</a>` : '<span></span>'}
        `; // Inserta enlaces inferior anterior, nivel, apuntes y siguiente
        shell.appendChild(bottomModNav); // Añade la barra al final del contenedor principal
    }

    document.body.classList.add('jr-unified');
    document.body.prepend(shell);
    logConsole(`🚀 Módulo "${topicFolder}" cargado con estructura unificada Junior Level.`, 'ok');
})();

