# Academia personal de desarrollo web

Curso autodidacta progresivo. Actualmente cuenta con dos cursos completos y aprobados: **Git y GitHub** y **HTML5**. Los demás cursos (`CSS`, `JavaScript`, `Node.js`) se construirán en fases posteriores tras autorización.

## Cursos activos

- [Portal principal](index.html).
- [Git y GitHub](GIT%20y%20GITHUB/index.html): 13 módulos, 13 guías, 22 ejercicios, 8 proyectos, 12 laboratorios y 3 evaluaciones de nivel.
- [HTML5 Semántico y Accesible](HTML/index.html): 15 módulos, 15 guías, 15 ejercicios, 15 laboratorios, 4 proyectos (incluido Proyecto Integrador Final) y 3 evaluaciones de nivel.
- [Documentación Git](GIT%20y%20GITHUB/Documentacion/index.html) · [Documentación HTML5](HTML/Documentacion/index.html).

## Estructura activa

```text
GIT y GITHUB/       Curso modelo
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
node --test scripts/validators.test.cjs
node --test scripts/academy.test.cjs
node --test scripts/progress.test.cjs
node --test scripts/git-course.test.cjs
node --test scripts/git-labs.test.cjs
node scripts/browser-smoke.cjs --git
```

Node.js se utiliza exclusivamente como herramienta interna de pruebas en esta etapa; no hay curso activo de Node.js.

## Gestión

- [Normas](AGENTS.md)
- [Estándares](Documentacion/Gestion/ESTANDARES.md)
- [Estado vigente](Documentacion/Gestion/ESTADO.md)
- [Tareas vigentes](Documentacion/Gestion/TAREAS.md)
- [Decisiones](Documentacion/Gestion/DECISIONES.md)
- [Auditorías](Documentacion/Gestion/AUDITORIAS.md)
- [Infraestructura universal e inventario](Documentacion/Gestion/INFRAESTRUCTURA_UNIVERSAL.md)
- [Guía de arquitectura y plantillas (`RESOURCES COURSE/README.md`)](RESOURCES%20COURSE/README.md)
