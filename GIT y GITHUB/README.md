# Git y GitHub

Aprende a explicar qué cambia en disco, índice, historial y remoto antes de ejecutar una operación. Practica primero en el navegador y después con Git real en una carpeta temporal. La construcción de los simuladores es una ampliación para quien ya conoce HTML, CSS y JavaScript.

## Comienza aquí

Abre el [índice del curso](index.html). Para las prácticas reales instala Git y ejecuta `git --version` en PowerShell o Bash. En cada laboratorio, verifica la carpeta antes de crear o cambiar un repositorio. Consulta [Instalación y configuración](Documentacion/index.html?doc=INTRODUCCION%20Y%20CONFIGURACION.md) si es tu primer uso.

| Tramo | Requisitos de entrada | Resultado |
| --- | --- | --- |
| Fundamentos, 01–04 | Editor y Git instalado para el laboratorio | Registrar cambios, comparar revisiones, integrar una rama y publicar en un remoto de práctica |
| Intermedio, 05–09 | Haber confirmado, comparado e integrado ramas | Resolver conflictos, recuperar borradores, revisar un PR y preparar una versión |
| Avanzado, 10–13 | Haber colaborado y leído el grafo | Diagnosticar regresiones, explicar objetos y configurar controles de calidad |

Cada módulo tiene una presentación y una guía técnica. La presentación orienta. El [visor de apuntes](Documentacion/index.html) explica detalles y conserva ejemplos, diagramas y solucionarios. Los [ejercicios](Ejercicios/index.html) permiten repetir una competencia. Los [proyectos](Proyectos/index.html) integran varias en un caso y tienen guía y rúbrica. El [centro de laboratorios](Laboratorios/index.html) contiene las instrucciones para Git real.

Termina cada nivel con su [evaluación](Evaluaciones/index.html) y reúne evidencia del proyecto. Leer un módulo registra avance de lectura. Aprobar las preguntas registra el resultado de la evaluación. Para acreditar dominio, contrasta también tus resultados de Git real con los criterios del proyecto.

## Estructura

```text
GIT y GITHUB/
├── index.html
├── Fundamentos/
├── Intermedio/
├── Avanzado/
├── Documentacion/apuntes/
├── Ejercicios/
├── Proyectos/
├── Evaluaciones/
├── Laboratorios/
└── Recursos/
    ├── CSS/
    ├── JS/
    └── Datos/
```

Los nombres nuevos de actividades usan dos dígitos y palabras en minúsculas separadas por guiones. Los niveles dan contexto al navegar por los archivos. Las antiguas `39` rutas de transición ya fueron retiradas; las claves de progreso y los identificadores del catálogo conservan compatibilidad automática mediante el mapa centralizado `LEGACY_TO_CANONICAL` en `Recursos/JS/git-recorrido.js` y `data-course-progress`.

## Responsabilidades del código

- `Recursos/CSS/git-portal.css` estiliza el índice principal del curso. `Recursos/CSS/git-slides-extras.css` centraliza los estilos de diapositivas y laboratorios de los módulos. `Recursos/CSS/git-practice.css` conecta las actividades con el diseño común. `git-hud.css` organiza la barra flotante inferior.
- `Recursos/JS/git-hud.js` enlaza ejercicios, proyectos y apuntes (`01`–`08` en proyectos, `01`–`22` + `Evaluaciones/avanzado.html` en ejercicios). `Recursos/JS/git-recorrido.js` registra el avance y migra claves históricas de `localStorage`.
- `Recursos/JS/git-simulator.js` calcula el estado del repositorio de práctica. `git-module-demos.js`, `git-workflow.js` y `git-rescue.js` usan ese estado en demostraciones, proyectos y diagnósticos.
- `Recursos/JS/git-lesson.js` verifica decisiones por módulo. `git-exercises.js` construye y corrige fichas y evaluaciones. `Recursos/Datos/evaluaciones.js` describe las preguntas por nivel.
- `Recursos/JS/git-inspector.js` analiza el subconjunto de patrones documentado y genera mensajes y resultados SemVer. `git-diagramas.js` muestra las relaciones de los diagramas locales.
- `Documentacion/docs-data.js` se genera automáticamente desde `Documentacion/apuntes/` mediante `RESOURCES COURSE/plantilla/docs-data-generator.js`. Para editar una guía, cambia primero el Markdown y regenera el paquete.

## Estudiar sin conexión

Con una copia local puedes abrir el curso, leer las guías, resolver ejercicios y usar simuladores. El visor ofrece iconos y diagramas locales y las páginas tienen tipografías de respaldo del sistema. Para acceder al portapapeles y reproducir el comportamiento de una publicación, sirve la raíz por HTTP local.

Un remoto local permite practicar `fetch`, `pull` y `push` sin cuenta. Los PR, reglas, Actions, Releases y la publicación remota real en GitHub requieren conexión y permisos en un repositorio propio. Los simuladores representan esas operaciones en memoria. La práctica opcional de firmado o LFS requiere instalar y configurar sus herramientas correspondientes.

## Verificar cambios

Desde la raíz del repositorio, ejecuta:

```powershell
node "RESOURCES COURSE/plantilla/docs-data-generator.js" "GIT y GITHUB/Documentacion"
node --test scripts/git-course.test.cjs scripts/git-labs.test.cjs scripts/progress.test.cjs
node scripts/browser-smoke.cjs --git
```

La prueba de navegador usa un perfil temporal y sirve la plataforma bajo un prefijo local. El modelo de rebase de recuperación reproduce un commit privado a la vez. Practica rebase interactivo con Git real. El inspector documenta el subconjunto de reglas que admite.

## Estándar y gestión compartida

Las normas permanentes de colaboración y calidad ya están activas en [AGENTS.md](../AGENTS.md) y en el sistema centralizado de gestión en [Documentacion/Gestion/](../Documentacion/Gestion/ESTADO.md) (`ESTANDARES.md`, `ESTADO.md`, `DECISIONES.md`, `AUDITORIAS.md`, `TAREAS.md`).

Ejecuta los validadores compartidos desde la raíz del repositorio con Node.js 22 o superior. Los scripts son `scripts/check-links.cjs`, `scripts/validate-catalog.cjs` y `scripts/check-frontend-syntax.cjs`. Ejecuta `node --test scripts/validators.test.cjs` para comprobar los casos de regresión de los validadores.

## Proyectos avanzados adicionales

- [07. Auditoría de integración continua](Proyectos/Avanzado/07-auditoria-de-integracion-continua/index.html)
- [08. Mantenimiento de múltiples versiones](Proyectos/Avanzado/08-mantenimiento-de-multiples-versiones/index.html)
