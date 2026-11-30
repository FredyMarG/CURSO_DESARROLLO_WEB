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

Los nombres nuevos de actividades usan dos dígitos y palabras en minúsculas separadas por guiones. Los niveles dan contexto al navegar por los archivos. Las rutas anteriores tienen una entrada de transición. Las claves de progreso y los identificadores del catálogo conservan su valor histórico.

## Responsabilidades del código

- `Recursos/CSS/git-practice.css` conecta las actividades con el diseño común. `git-hud.css` organiza sus enlaces anteriores y siguientes.
- `Recursos/JS/git-hud.js` enlaza las actividades y sus apuntes. `git-route.js` conserva las rutas antiguas y sus parámetros.
- `Recursos/JS/git-simulator.js` calcula el estado del repositorio de práctica. `git-module-demos.js`, `git-workflow.js` y `git-rescue.js` usan ese estado en demostraciones, proyectos y diagnósticos.
- `Recursos/JS/git-lesson.js` verifica decisiones por módulo. `git-exercises.js` construye y corrige fichas y evaluaciones. `Recursos/Datos/evaluaciones.js` describe las preguntas por nivel.
- `Recursos/JS/git-inspector.js` analiza el subconjunto de patrones documentado y genera mensajes y resultados SemVer. `git-diagramas.js` muestra las relaciones de los diagramas locales.
- `Documentacion/docs-data.js` se genera desde `Documentacion/apuntes/`. Para editar una guía, cambia primero el Markdown y regenera el paquete.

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

## Propuesta para el estándar de la academia

Un futuro `AGENTS.md` raíz debería exigir rutas estables, organización por nivel y pruebas de navegación antes de reorganizar. Cada tema incluye requisitos previos, una explicación guiada y práctica verificable. HTML, CSS y JavaScript explican las decisiones del código. Las soluciones se mantienen separadas, el progreso de lectura y evaluación se distingue, la navegación funciona con teclado y las actividades indican qué requieren conexión.

Las herramientas Python globales siguen siendo `scripts/check-links.py`, `scripts/validate-catalog.py`, `scripts/check-frontend-syntax.py` y sus pruebas. La futura migración a Node.js debe comparar enlaces, advertencias, JSON, módulos JavaScript, códigos de salida y casos de regresión antes de sustituirlas. El esquema anterior clasifica el centro y la evaluación avanzada con sus rutas históricas. El verificador señala como no registrados los accesos de compatibilidad que ocupan el lugar de antiguos ejercicios y proyectos.
