# Academia personal de desarrollo web

Academia autodidacta progresiva de desarrollo web, con Git y GitHub como referencia pedagógica y una infraestructura compartida por los cinco cursos. El inventario indica recursos publicados, no certificaciones de dominio. Consulta el [estado vigente](Documentacion/Gestion/ESTADO.md) para las aprobaciones y pendientes del Estándar V1.0.

## Cursos activos

[Portal principal](index.html).

| Curso | Módulos | Guías | Ejercicios | Laboratorios | Proyectos | Evaluaciones | Documentación |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| [Git y GitHub](GIT%20y%20GITHUB/index.html) | 13 | 13 | 38 | 12 | 14 | 3 | [Apuntes](GIT%20y%20GITHUB/Documentacion/index.html) |
| [HTML](HTML/index.html) | 15 | 15 | 15 | 15 | 9 | 3 | [Apuntes](HTML/Documentacion/index.html) |
| [CSS](CSS/index.html) | 24 | 31 | 13 | 24 | 20 | 3 | [Apuntes](CSS/Documentacion/index.html) |
| [JavaScript](JAVASCRIPT/index.html) | 60 | 70 | 37 | 12 | 16 | 3 | [Apuntes](JAVASCRIPT/Documentacion/index.html) |
| [Node.js](NODE/index.html) | 17 | 17 | 4 | 3 | 3 | 3 | [Apuntes](NODE/Documentacion/index.html) |
| **Total** | **129** | **146** | **107** | **66** | **62** | **15** | |

Recuento de módulos y actividades independientes del [registro curricular](RESOURCES%20COURSE/config/courses.js), sin contar centros de navegación ni las evaluaciones como ejercicios. Las guías incluyen los apuntes complementarios. Las prácticas integradas en presentaciones y guías no se suman como actividades independientes.

## Estructura activa

```text
GIT y GITHUB/       Curso modelo
HTML/              HTML
CSS/               CSS
JAVASCRIPT/        JavaScript
NODE/              Node.js (Principiante, Intermedio, Avanzado)
RESOURCES COURSE/  Infraestructura compartida
Documentacion/     Gestión y evidencias
scripts/           Validadores internos
.github/           Integración continua
index.html         Portal
AGENTS.md          Normas de colaboración
```

## Estudiar en local

Clona el repositorio y abre index.html en el navegador. Utiliza Git Bash para las prácticas de Git y un servidor local cuando la actividad lo indique. Las herramientas internas de validación no son prerrequisitos pedagógicos.

## Validación interna

```bash
node scripts/check-links.cjs
node scripts/validate-catalog.cjs
node scripts/check-frontend-syntax.cjs
node scripts/check-template-contract.cjs
node --test scripts/validators.test.cjs
node --test scripts/academy.test.cjs
node --test scripts/progress.test.cjs
node --test scripts/git-course.test.cjs
node --test scripts/html-course.test.cjs
node --test scripts/git-labs.test.cjs
node --test scripts/html-labs.test.cjs
node scripts/browser-smoke.cjs --git
node scripts/browser-smoke.cjs --html
node scripts/browser-smoke.cjs --js
node scripts/browser-smoke.cjs --compatibility
```

Node.js tiene un doble papel: herramienta interna de validación y curso activo. Las prácticas que ejecutan servicios o usan paquetes requieren el entorno local indicado en su guía; GitHub Pages sirve el material estático, no los servidores de práctica.

## Gestión

- [Normas](AGENTS.md)
- [Estándares](Documentacion/Gestion/ESTANDARES.md)
- [Estado vigente](Documentacion/Gestion/ESTADO.md)
- [Tareas vigentes](Documentacion/Gestion/TAREAS.md)
- [Decisiones](Documentacion/Gestion/DECISIONES.md)
- [Auditorías](Documentacion/Gestion/AUDITORIAS.md)
- [Infraestructura universal e inventario](Documentacion/Gestion/INFRAESTRUCTURA_UNIVERSAL.md)
- [Guía de arquitectura y plantillas (`RESOURCES COURSE/README.md`)](RESOURCES%20COURSE/README.md)
