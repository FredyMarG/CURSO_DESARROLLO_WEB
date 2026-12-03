/*
 * Módulo compartido: git-hud.js
 * Propósito: inyectar la barra flotante inferior de navegación (HUD) en ejercicios, evaluaciones
 *   y proyectos de Git y GitHub, conectando Anterior, Apuntes, Índice, Portal y Siguiente.
 * Responsabilidades:
 *   1. Mantener la secuencia de ocho proyectos y el itinerario de 22 ejercicios con una evaluación al final de cada nivel.
 *   2. Calcular dinámicamente las rutas relativas hacia GIT y GITHUB/ y la raíz de la academia.
 *   3. Construir el HUD de forma segura con createElement/textContent sin innerHTML.
 * Dependencias: window.location.pathname, sessionStorage (cursoProjectScope opcional) y git-hud.css.
 */
(function () {
    // Activa el modo estricto para evitar asignaciones globales implícitas.
    'use strict';

    // Catálogo ordenado de los 8 proyectos oficiales del curso y su guía Markdown asociada.
    const GIT_PROJECTS = [
        { path: 'Proyectos/Fundamentos/01-repositorio-personal/index.html', label: '01. Repositorio personal', doc: 'PRIMER REPOSITORIO.md' },
        { path: 'Proyectos/Intermedio/02-inspector-de-gitignore-y-conventional-commits/index.html', label: '02. Inspector de .gitignore y Conventional Commits', doc: 'FLUJOS Y VERSIONADO.md' },
        { path: 'Proyectos/Intermedio/03-simulador-de-git-flow/index.html', label: '03. Simulador de Git Flow', doc: 'FLUJOS Y VERSIONADO.md' },
        { path: 'Proyectos/Intermedio/04-github-team-collaboration-studio/index.html', label: '04. GitHub Team Collaboration Studio', doc: 'PULL REQUESTS.md' },
        { path: 'Proyectos/Avanzado/05-git-rescue-center/index.html', label: '05. Git Rescue Center', doc: 'DESHACER Y STASH.md' },
        { path: 'Proyectos/Avanzado/06-flujo-github-completo/index.html', label: '06. Flujo GitHub Completo', doc: 'GITHUB ACTIONS Y CI.md' },
        // Proyecto avanzado con evidencias manuales de Git real.
        { path: 'Proyectos/Avanzado/07-auditoria-de-integracion-continua/index.html', label: '07. Auditoría de integración continua', doc: 'GITHUB ACTIONS Y CI.md' },
        // Proyecto avanzado con evidencias manuales de Git real.
        { path: 'Proyectos/Avanzado/08-mantenimiento-de-multiples-versiones/index.html', label: '08. Mantenimiento de múltiples versiones', doc: 'GIT AVANZADO.md' },
    ];

    // Orden pedagógico: cada reto autónomo cierra la práctica de su nivel antes de la evaluación.
    const GIT_ACTIVITIES = [
        { path: 'Ejercicios/Fundamentos/01-configuracion-de-git/index.html', label: '01. Configuración de Git', doc: 'INTRODUCCION Y CONFIGURACION.md', desc: 'Diagnostica la configuración efectiva de Git, sus ámbitos y el origen de cada ajuste.' },
        { path: 'Ejercicios/Fundamentos/02-dominio-del-staging-area/index.html', label: '02. Dominio del staging area', doc: 'PRIMER REPOSITORIO.md', desc: 'Distingue el directorio de trabajo, el índice y HEAD para preparar cambios de forma selectiva.' },
        { path: 'Ejercicios/Fundamentos/03-simulador-terminal-git/index.html', label: '03. Simulador Terminal Git', doc: 'PRIMER REPOSITORIO.md', desc: 'Practica commits, ramas y estados del repositorio en una terminal Git simulada.' },
        { path: 'Ejercicios/Fundamentos/04-archivos-ignorados-y-rastreados/index.html', label: '04. Archivos ignorados y rastreados', doc: 'PRIMER REPOSITORIO.md', desc: 'Diferencia archivos rastreados, ignorados y pendientes de seguimiento.' },
        { path: 'Ejercicios/Fundamentos/05-fetch-pull-y-push/index.html', label: '05. Fetch, pull y push', doc: 'REMOTOS Y GITHUB.md', desc: 'Compara las operaciones fetch, pull y push para sincronizar repositorios.' },
        { path: 'Ejercicios/Fundamentos/06-comparacion-de-versiones/index.html', label: '06. Comparación de versiones', doc: 'RAMAS Y MERGE.md', desc: 'Compara estados y referencias para identificar qué cambios contiene cada versión.' },
        { path: 'Ejercicios/Fundamentos/20-seleccion-de-fragmentos/index.html', label: '07. Selección de fragmentos con Git', doc: 'PRIMER REPOSITORIO.md', desc: 'Separa modificaciones de un archivo mediante selección interactiva de fragmentos.' },
        { path: 'Evaluaciones/fundamentos.html', label: '01. Evaluación de Fundamentos', doc: 'INTRODUCCION Y CONFIGURACION.md' },
        { path: 'Ejercicios/Intermedio/07-estrategias-de-merge/index.html', label: '08. Estrategias de merge', doc: 'RAMAS Y MERGE.md', desc: 'Selecciona una estrategia de integración según el historial de las ramas.' },
        { path: 'Ejercicios/Intermedio/08-ramas-divergentes/index.html', label: '09. Ramas divergentes', doc: 'RAMAS Y MERGE.md', desc: 'Interpreta ramas divergentes y decide cómo integrar cambios sin perder trabajo.' },
        { path: 'Ejercicios/Intermedio/09-resolucion-de-conflictos/index.html', label: '10. Resolución de conflictos', doc: 'RESOLUCION DE CONFLICTOS.md', desc: 'Compara versiones, resuelve conflictos de integración y verifica el resultado.' },
        { path: 'Ejercicios/Intermedio/10-rechazo-de-push/index.html', label: '11. Rechazo de push', doc: 'REMOTOS Y GITHUB.md', desc: 'Diagnostica rechazos de push y sincroniza cambios sin sobrescribir trabajo ajeno.' },
        { path: 'Ejercicios/Intermedio/11-recuperacion-con-stash-reset-y-reflog/index.html', label: '12. Recuperación con stash, reset y reflog', doc: 'DESHACER Y STASH.md', desc: 'Recupera cambios y referencias mediante stash, restore, reset y reflog.' },
        { path: 'Ejercicios/Intermedio/12-rebase-y-preparacion-de-pull-requests/index.html', label: '13. Rebase y preparación de pull requests', doc: 'REBASE E HISTORIAL.md', desc: 'Organiza el historial de una rama privada y prepara una revisión de cambios.' },
        { path: 'Ejercicios/Intermedio/13-conventional-commits-y-semver/index.html', label: '14. Conventional Commits y SemVer', doc: 'FLUJOS Y VERSIONADO.md', desc: 'Aplica Conventional Commits y determina versiones mediante SemVer.' },
        { path: 'Ejercicios/Intermedio/21-revision-de-pull-request/index.html', label: '15. Revisión de cambios y Pull Request', doc: 'PULL REQUESTS.md', desc: 'Revisa cambios de una rama y prepara observaciones justificadas para un pull request.' },
        { path: 'Evaluaciones/intermedio.html', label: '02. Evaluación de Intermedio', doc: 'RESOLUCION DE CONFLICTOS.md' },
        { path: 'Ejercicios/Avanzado/14-investigacion-con-blame-y-grep/index.html', label: '16. Investigación con blame y grep', doc: 'GIT AVANZADO.md', desc: 'Investiga el origen de cambios y localiza contenido con blame y grep.' },
        { path: 'Ejercicios/Avanzado/15-cherry-pick-y-git-bisect/index.html', label: '17. Cherry-pick y Git bisect', doc: 'GIT AVANZADO.md', desc: 'Selecciona commits y localiza regresiones mediante búsqueda binaria.' },
        { path: 'Ejercicios/Avanzado/16-proteccion-de-secretos/index.html', label: '18. Protección de secretos', doc: 'SEGURIDAD Y BUENAS PRACTICAS.md', desc: 'Identifica secretos y decide cómo proteger el historial y las credenciales.' },
        { path: 'Ejercicios/Avanzado/17-diagnostico-de-github-actions/index.html', label: '19. Diagnóstico de GitHub Actions', doc: 'GITHUB ACTIONS Y CI.md', desc: 'Diagnostica fallos de integración continua y distingue sus posibles causas.' },
        { path: 'Ejercicios/Avanzado/18-objetos-internos-de-git/index.html', label: '20. Objetos internos de Git', doc: 'FUNCIONAMIENTO INTERNO.md', desc: 'Inspecciona objetos, referencias e índice para entender el funcionamiento interno de Git.' },
        { path: 'Ejercicios/Avanzado/19-diagnostico-de-staging-remoto-y-worktree/index.html', label: '21. Diagnóstico de staging, remoto y worktree', doc: 'FUNCIONAMIENTO INTERNO.md', desc: 'Diagnostica incidentes de staging, remotos y worktree sin perder cambios.' },
        { path: 'Ejercicios/Avanzado/22-investigacion-de-regresiones-no-clasificables/index.html', label: '22. Bisect con revisiones no clasificables', doc: 'GIT AVANZADO.md', desc: 'Investiga regresiones cuando algunas revisiones no pueden clasificarse.' },
        { path: 'Evaluaciones/avanzado.html', label: '03. Evaluación integradora', doc: 'GIT AVANZADO.md' },
    ];

    // Divide la ruta URL decodificada en segmentos no vacíos para localizar la carpeta del curso.
    const parts = decodeURIComponent(window.location.pathname).split('/').filter(Boolean);
    // Busca el índice del segmento "GIT y GITHUB" dentro de la ruta actual.
    const gitIdx = parts.findIndex(p => p === 'GIT y GITHUB');
    // Reconstruye la ruta relativa interna a partir de la carpeta del curso.
    const relFromGit = gitIdx !== -1 ? parts.slice(gitIdx + 1).join('/') : '';
    // Calcula cuántos niveles '../' hacen falta para regresar a GIT y GITHUB/.
    const toGitRoot = gitIdx !== -1 ? '../'.repeat(Math.max(1, parts.length - 2 - gitIdx)) : '../../';
    // Calcula la ruta relativa hacia la raíz general de la academia.
    const toPortalRoot = `${toGitRoot}../`;

    // Determina si la vista actual pertenece a ejercicios/evaluaciones o a proyectos.
    const isExercise = /^(ejercicios|evaluaciones)\//i.test(relFromGit);
    // Selecciona la lista de navegación correspondiente al tipo de vista.
    const isAssessment = /^Evaluaciones\//i.test(relFromGit); // Distingue el recorrido de las evaluaciones.
    const list = isExercise ? GIT_ACTIVITIES : GIT_PROJECTS; // Las evaluaciones enlazan el cierre de un nivel con el siguiente.
    // Busca la posición exacta de la página actual comparando sin distinguir mayúsculas/minúsculas.
    const curIdx = list.findIndex(item => item.path.toLowerCase() === relFromGit.toLowerCase());
    // Obtiene el descriptor del elemento actual o null si no figura en la lista.
    const current = curIdx !== -1 ? list[curIdx] : null;

    // Usa la estructura visual de Inscripción de Materias (JS Junior 09) en los ejercicios Git.
    if (/^Ejercicios\//i.test(relFromGit)) {
        // El selector acota todos los estilos nuevos a las fichas de ejercicios.
        document.body.classList.add('academy-practice-ui');
        // Mantiene el coral Git como única variación cromática de identidad.
        document.body.dataset.tech = 'git';
        const main = document.querySelector('main'); // Conserva el contenedor original de la actividad.
        const heading = main?.querySelector('h1'); // Reutiliza el título real, sin duplicarlo.
        // Si la ficha ya declara la cabecera estándar, no la duplica ni mueve sus nodos.
        if (main && heading && !main.querySelector('.academy-practice-header')) {
            const level = relFromGit.split('/')[1] || 'Práctica'; // Obtiene el nivel de la carpeta.
            const header = document.createElement('header'); // Cabecera independiente como en JS 09.
            header.className = 'academy-practice-header'; // Identifica el componente visual común.
            const badge = document.createElement('span'); // Crea la insignia de contexto.
            badge.className = 'academy-exercise-badge'; // Reutiliza la forma de píldora del curso.
            // El número y nivel proceden del catálogo, no de textos particulares de cada simulador.
            const number = current?.label.match(/^\d{2}/)?.[0];
            // Construye una etiqueta de contexto uniendo número, tecnología y nivel; no cambia el título original.
            badge.textContent = [number ? 'EJERCICIO ' + number : 'EJERCICIO', 'GIT Y GITHUB', level.toUpperCase()].join(' · ');
            // Oculta exclusivamente la insignia original contigua para evitar duplicados.
            const oldBadge = heading.previousElementSibling;
            if (oldBadge?.matches('.hero-badge, .badge, .academy-exercise-badge')) oldBadge.hidden = true;
            // Conserva el h1 original y añade la descripción específica del catálogo como texto seguro.
            const description = document.createElement('p');
            // Vincula el párrafo con la tipografía y el espaciado de la descripción común.
            description.className = 'academy-practice-description';
            // current?.desc devuelve undefined si no hay descriptor; || sustituye ese valor por texto vacío antes de escribir en el DOM.
            description.textContent = current?.desc || '';
            // Inserta primero la etiqueta; el título y descripción se añaden según la estructura original.
            header.append(badge);
            // Mueve solo el título cuando es hijo directo de main; los simuladores con título interno conservan su DOM.
            if (heading.parentElement === main) {
                header.append(heading, description); // Conserva título y descripción en la misma cabecera.
                main.prepend(header); // La cabecera queda fuera de las tarjetas, como en JS 09.
                const introduction = document.createElement('section'); // Tarjeta equivalente a .enunciado.
                introduction.className = 'git-exercise-intro'; // Aplica el mismo lenguaje visual.
                // Agrupa únicamente los párrafos introductorios consecutivos, sin tocar formularios ni simuladores.
                const paragraphs = [];
                for (const child of main.children) {
                    // Salta la cabecera nueva, la navegación y elementos ocultos sin trasladarlos a la introducción.
                    if (child === header || child.matches('nav, [hidden]')) continue;
                    // Detiene la búsqueda al primer elemento que no sea párrafo para preservar el orden de las actividades.
                    if (child.tagName !== 'P') break;
                    // Guarda referencias a los nodos existentes antes de alterar main.children, que es una colección viva.
                    paragraphs.push(child);
                }
                if (paragraphs.length) {
                    main.insertBefore(introduction, paragraphs[0]); // Mantiene la posición original de la introducción.
                    introduction.append(...paragraphs); // Conserva texto, enlaces y nodos originales.
                }
            } else {
                // El diagnóstico avanzado tiene el título dentro de una tarjeta con otros controles.
                // Traslada solo el título a la cabecera para igualar JS 09; deja el resto de la tarjeta intacto.
                header.append(heading, description); // Iguala la jerarquía de la cabecera en paneles especiales.
                // Coloca la cabecera al comienzo de main sin reemplazar los controles del panel.
                main.prepend(header);
                // El panel original sigue conteniendo sus instrucciones, identificadores y controles.
            }
        }
    }

    // Lee la preferencia del expositor de proyectos para elegir el destino del último proyecto; no modifica el progreso académico.
    let isGitOnly = false;
    // sessionStorage puede estar bloqueado en file:// o por políticas de privacidad; en ese caso se conserva el recorrido general.
    try { isGitOnly = sessionStorage.getItem('cursoProjectScope') === 'git'; } catch (_) {}

    // Calcula el elemento anterior y el siguiente dentro de la secuencia elegida.
    let prevItem = curIdx > 0 ? list[curIdx - 1] : null;
    // Solo ofrece Siguiente si la página actual pertenece al catálogo y existe otro elemento después.
    let nextItem = curIdx !== -1 && curIdx < list.length - 1 ? list[curIdx + 1] : null;

    // Al cerrar el recorrido de ejercicios/evaluaciones, enlaza con la galería de proyectos integradores de Git.
    if (isExercise && curIdx === list.length - 1) {
        nextItem = { path: 'Proyectos/index.html', label: 'Proyectos Git' };
    }

    // Construye un enlace seguro del HUD usando textContent para evitar interpretación HTML.
    // Sustituye únicamente los emojis de navegación por SVG locales, manteniendo las etiquetas textuales.
    const navIcons = {'📘':'book','🏠':'home','🧪':'lab','🚀':'folder','📋':'clipboard','⬅':'left','➡':'right'};
    const addNavLabel = (element, label) => {
        // Object.keys obtiene los símbolos admitidos y find devuelve el primero situado al inicio o final de la etiqueta, o undefined si no existe.
        const symbol = Object.keys(navIcons).find(key => label.startsWith(key + ' ') || label.endsWith(' ' + key));
        if (!symbol) { element.textContent = label; return; } // Conserva etiquetas que no tienen símbolo.
        const clean = label.replace(symbol, '').trim(); // Conserva el nombre de destino.
        if (symbol === '🚀' || symbol === '🧪') {
            // Usa máscara CSS para que tanto Proyectos como Laboratorios hereden el color llamativo del tema en la barra inferior.
            const mark = document.createElement('span');
            mark.className = 'academy-lab-mark';
            mark.setAttribute('aria-hidden', 'true');
            if (mark.style && typeof mark.style.setProperty === 'function') {
                const baseHref = (typeof window !== 'undefined' && window.location && window.location.href) ? window.location.href : 'http://localhost/curso/';
                const iconUrl = new URL('RESOURCES%20COURSE/assets/icons/ui-' + navIcons[symbol] + '.svg', new URL(toPortalRoot, baseHref)).href;
                mark.style.setProperty('--academy-lab-mask', `url("${iconUrl}")`);
            }
            element.append(mark, document.createTextNode(clean));
            return;
        }
        const icon = document.createElement('img'); // Crea un icono decorativo sin HTML dinámico.
        // Reutiliza el tamaño y alineación de los iconos definidos por la hoja de navegación.
        icon.className = 'course-nav-icon';
        icon.src = encodeURI(toPortalRoot + 'RESOURCES COURSE/assets/icons/ui-' + navIcons[symbol] + '.svg'); // Archivo local compatible con offline.
        icon.alt = ''; // La etiqueta visible ya comunica el propósito del enlace.
        // Excluye la imagen decorativa del árbol accesible: el texto contiguo ya nombra el destino.
        icon.setAttribute('aria-hidden', 'true');
        if (symbol === '➡') element.append(document.createTextNode(clean), icon); // Flecha siguiente al final.
        else element.append(icon, document.createTextNode(clean)); // Resto de iconos antes del texto.
    };
    const makeBtn = (href, text, titleAttr = '') => {
        // Crea el elemento <a>.
        const a = document.createElement('a');
        // Asigna la clase de presentación al enlace nativo; conserva su navegación y su comportamiento por teclado.
        a.className = 'ej-hud-btn';
        // Asigna el destino ya codificado.
        a.href = href;
        // Inserta el texto visible de forma segura.
        addNavLabel(a, text); // Conserva texto accesible y usa iconos SVG locales.
        // Añade atributo title solo cuando se proporciona texto descriptivo.
        if (titleAttr) a.title = titleAttr;
        // Devuelve el nodo listo para insertar en el contenedor HUD.
        return a;
    };

    // Usa una región de navegación semántica para que el lector de pantalla pueda identificar los accesos.
    const hud = document.createElement('nav');
    // La clase conserva el aspecto flotante definido en git-hud.css.
    hud.className = 'ej-hud';
    // El nombre accesible diferencia esta región de la navegación principal de la página.
    hud.setAttribute('aria-label', 'Navegación de actividades de Git');

    // Crea la etiqueta con el título del ejercicio o proyecto actual.
    const titleEl = document.createElement('span');
    // La clase separa visualmente el nombre de la actividad de los enlaces de navegación.
    titleEl.className = 'ej-hud-title';
    // Conserva el favicon contextual, independiente del título de la barra.
    const tabIconName = /github|pull.requests?/i.test(current?.label || '') ? 'github' : 'git';
    const localIcon = encodeURI(toPortalRoot + 'RESOURCES COURSE/assets/icons/' + tabIconName + '.svg'); // Resuelve el recurso local.
    const tabLink = document.querySelector('link[rel~="icon"]') || Object.assign(document.head.appendChild(document.createElement('link')), { rel: 'icon' }); // Recupera o crea el favicon.
    tabLink.type = 'image/svg+xml'; // Identifica el formato del recurso.
    tabLink.href = localIcon; // Conserva la marca en la pestaña del navegador.
    titleEl.textContent = current ? current.label : document.title; // Muestra únicamente el nombre de la actividad.
    // Coloca primero el nombre de la actividad para dar contexto a los enlaces siguientes.
    hud.appendChild(titleEl);

    // Conserva el contrato de apuntes específicos para la navegación superior.
    const docQuery = current?.doc ? `?doc=${encodeURIComponent(current.doc)}` : '';
    if (!isExercise) { // Los proyectos comparten la estructura compacta de HTML.
        hud.classList.add('academy-hud'); // Aplica la cápsula universal de proyectos.
        titleEl.classList.add('academy-hud-title'); // Conserva el título original de Git.
        if (prevItem) hud.appendChild(makeBtn(encodeURI(toGitRoot + prevItem.path), '⬅ Anterior: ' + prevItem.label, 'Anterior: ' + prevItem.label)); // Abre el proyecto previo.
        hud.appendChild(makeBtn(encodeURI(toGitRoot + 'Proyectos/index.html'), '🚀 Índice de proyectos')); // Regresa al índice de entregas.
        if (nextItem) hud.appendChild(makeBtn(encodeURI(toGitRoot + nextItem.path), 'Siguiente: ' + nextItem.label + ' ➡', 'Siguiente: ' + nextItem.label)); // Abre el proyecto siguiente.
        for (const link of hud.querySelectorAll('a')) link.classList.add('academy-hud-btn'); // Homologa los controles con HTML.
    } else {
        // Inserta el botón "Anterior" si existe un elemento previo en la secuencia.
        if (prevItem) hud.appendChild(makeBtn(encodeURI(toGitRoot + prevItem.path), `⬅ ${prevItem.label}`, `Anterior: ${prevItem.label}`));
        // Construye el parámetro ?doc=... para abrir directamente la guía asociada en el visor de apuntes.
        // Añade el enlace directo a los apuntes del curso.
        hud.appendChild(makeBtn(encodeURI(`${toGitRoot}Documentacion/index.html`) + docQuery, '📘 Apuntes'));
        // Añade el enlace al índice de Ejercicios o de Proyectos según corresponda.
        if (isAssessment) {
            // Las evaluaciones regresan a su índice y conservan acceso a los ejercicios.
            hud.appendChild(makeBtn(encodeURI(`${toGitRoot}Evaluaciones/index.html`), '📋 Evaluaciones'));
            hud.appendChild(makeBtn(encodeURI(`${toGitRoot}Ejercicios/index.html`), '🧪 Ejercicios'));
        } else if (isExercise) {
            // El índice de ejercicios incluye las prácticas y las evaluaciones del curso.
            hud.appendChild(makeBtn(encodeURI(`${toGitRoot}Ejercicios/index.html`), '🧪 Ejercicios'));
        } else {
            // El índice de proyectos permite regresar al conjunto de entregas sin perder la ruta actual.
            hud.appendChild(makeBtn(encodeURI(`${toGitRoot}Proyectos/index.html`), '🚀 Proyectos'));
        }
        // Añade el enlace de retorno al portal principal de la academia.
        hud.appendChild(makeBtn(encodeURI(`${toPortalRoot}index.html`), '🏠 Portal'));
        // Inserta el botón "Siguiente" si existe un paso posterior.
        if (nextItem) hud.appendChild(makeBtn(encodeURI(toGitRoot + nextItem.path), `${nextItem.label} ➡`, `Siguiente: ${nextItem.label}`));

    }

    // Delega la barra superior al motor universal sin modificar el itinerario de Git.
    window.AcademyPracticeNavigation?.mount({ // Las páginas históricas siguen funcionando sin el motor nuevo.
        coursePrefix: toGitRoot, // Prefijo relativo del curso.
        repoPrefix: toPortalRoot, // Prefijo relativo del portal.
        previous: prevItem?.path, // Incluye las evaluaciones intercaladas del catálogo.
        following: nextItem?.path, // Respeta el siguiente paso pedagógico existente.
        documentation: 'Documentacion/index.html' + docQuery // Conserva la guía específica de la actividad.
    }); // Monta solo los consumidores que declaran la barra universal.

    // Reutiliza los mismos enlaces y componentes visuales de la barra de módulos HTML.
    const sharedMenu = document.querySelector('[data-academy-practice-nav][data-mounted="true"]'); // Obtiene la navegación universal ya montada.
    if (sharedMenu) { // Mantiene la barra histórica como respaldo de páginas antiguas.
        const legacyLinks = [...hud.querySelectorAll('a')]; // Conserva los destinos contextuales que no figuran en el menú común.
        const group = document.createElement('div'); // Replica la agrupación de enlaces del módulo HTML.
        group.className = 'jr-nav-right'; // Comparte la distribución responsive de la barra de módulos.
        for (const source of sharedMenu.querySelectorAll('a')) { // Reutiliza orden, iconos y destinos del menú universal.
            const link = source.cloneNode(true); // Copia el enlace nativo, sin duplicar controladores.
            link.className = 'jr-nav-link academy-hud-btn'; // Aplica únicamente los estilos de botón del modelo HTML.
            const legacy = legacyLinks.find(item => item.href === link.href && /^(Anterior|Siguiente):/.test(item.title)); // Recupera el nombre del destino anterior o siguiente.
            if (legacy) link.title = legacy.title; // Conserva la información accesible y el contrato de navegación existente.
            group.appendChild(link); // Mantiene el mismo orden que en los módulos.
        }
        // Conserva el acceso al índice específico cuando no existe en el menú universal.
        const contextualIndex = isAssessment ? 'Evaluaciones/index.html' : !isExercise ? 'Proyectos/index.html' : null;
        if (contextualIndex) { // No añade controles redundantes en ejercicios.
            const indexHref = new URL(toGitRoot + contextualIndex, location.href).href;
            const existing = legacyLinks.find(item => item.href === indexHref);
            if (existing && ![...group.querySelectorAll('a')].some(item => item.href === indexHref)) {
                existing.className = 'jr-nav-link academy-hud-btn'; // Conserva la ruta contextual con el diseño común.
                const nextLink = [...group.querySelectorAll('a')].find(item => item.title.startsWith('Siguiente:'));
                group.insertBefore(existing, nextLink || null); // Mantiene Siguiente en el extremo derecho.
            }
        }
        hud.classList.add('academy-module-dock'); // Usa la misma cápsula que muestra HTML.
        titleEl.classList.add('academy-hud-title'); // Conserva el título sin iconos.
        hud.replaceChildren(titleEl, group); // Elimina la botonera duplicada y conserva una sola barra inferior.
    }

    // Inserta el HUD al final del cuerpo del documento.
    document.body.appendChild(hud);
})();
