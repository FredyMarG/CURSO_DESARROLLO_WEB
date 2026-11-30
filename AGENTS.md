# AGENTS.md — Normas Permanentes de Colaboración (ChatGPT & Antigravity)

## 1. Propósito del repositorio
`CURSO_DESARROLLO_WEB` (`https://github.com/FredyMarG/CURSO_DESARROLLO_WEB`) es una academia personal de aprendizaje autodidacta.
La prioridad absoluta es la comprensión técnica, la progresión pedagógica (`Fundamentos` → `Intermedio` → `Avanzado`) y la capacidad de reconstruir cada proyecto sin depender de una IA.

## 2. Curso piloto y alcance autorizado
- **Curso oficial de referencia:** `GIT y GITHUB`. Ningún cambio estructural debe imponerse sobre otros cursos hasta que `GIT y GITHUB` sea validado y aprobado por fases.
- **Exclusión obligatoria:** no modificar `NODE/` ni sus documentos, pruebas o aplicaciones.
- **Tecnologías permitidas:** HTML5, CSS3, JavaScript Vanilla, Node.js, Git y GitHub. No introducir frameworks ni dependencias innecesarias.

## 3. Sistema centralizado de gestión y roles entre IAs
Toda coordinación entre **ChatGPT** y **Antigravity** se registra en `Documentacion/Gestion/`:
- [ESTANDARES.md](Documentacion/Gestion/ESTANDARES.md): criterios técnicos y pedagógicos aprobados.
- [ESTADO.md](Documentacion/Gestion/ESTADO.md): estado real del repositorio, rama activa, métricas y línea base de pruebas.
- [DECISIONES.md](Documentacion/Gestion/DECISIONES.md): registro de decisiones técnicas, pedagógicas y justificación de rutas de compatibilidad.
- [AUDITORIAS.md](Documentacion/Gestion/AUDITORIAS.md): historial de auditorías independientes y seguimiento de hallazgos (`H-001`..`H-012`).
- [TAREAS.md](Documentacion/Gestion/TAREAS.md): backlog por fases (`Fase inmediata`, `Fundamentos`, `Intermedio`, `Avanzado`).

**Roles:** `IA ejecutora`, `IA auditora`, `IA pedagógica`, `IA técnica`, `IA de experiencia de usuario`. Toda intervención debe indicar el rol asumido y respaldar cada afirmación con evidencia real.

## 4. Estándares de código, documentación y modo offline
- **HTML:** estructura semántica, accesibilidad, atributos explicados y enlaces relativos verificados.
- **CSS:** comentado línea por línea explicando qué hace, por qué se usa y cómo interactúa con el layout.
- **JavaScript:** cabecera de propósito/dependencias y comentarios claros sobre flujo, manejo de errores, DOM y decisiones técnicas; prohibido alterar comportamiento solo para comentar.
- **Markdown:** formato autodidacta completo con ejemplos ejecutables, errores frecuentes, evaluación y referencias.
- **Offline:** evitar dependencias externas obligatorias (CDN/fuentes remotas) para el contenido esencial.

## 5. Seguridad y flujo de trabajo Git
- Nunca incluir credenciales reales, tokens o datos personales.
- No ejecutar comandos destructivos sobre el repositorio principal; las pruebas destructivas de Git se ejecutan exclusivamente en carpetas temporales desechables (`os.tmpdir()`).
- Trabajar en rama independiente salvo autorización explícita del propietario para trabajar directamente en `main` (como quedó autorizado en la fase inmediata).
- No eliminar archivos ni rutas antiguas sin verificar sus dependencias y referencias (`scripts/check-links.py`, `scripts/validate-catalog.py`).

## 6. Protocolo de validación y entrega
Antes de cerrar una fase o solicitar auditoría independiente, ejecutar y registrar resultados reales de:
- `python -B scripts/check-links.py`
- `python -B scripts/validate-catalog.py`
- `python -B scripts/check-frontend-syntax.py`
- `python -B -m unittest discover -s scripts`
- `node --test scripts/progress.test.cjs`
- `node --test scripts/git-course.test.cjs`
- `node --test scripts/git-labs.test.cjs` (fuera de sandbox si aplica) y `node scripts/browser-smoke.cjs --git` (cuando exista navegador accesible).
