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
- [ESTADO.md](Documentacion/Gestion/ESTADO.md): estado real del repositorio, rama activa, métricas, línea base y resultados posteriores por separado.
- [DECISIONES.md](Documentacion/Gestion/DECISIONES.md): registro de decisiones técnicas, pedagógicas e inventario individual de rutas de compatibilidad.
- [AUDITORIAS.md](Documentacion/Gestion/AUDITORIAS.md): historial de auditorías independientes y seguimiento de hallazgos (`H-001`..`H-012`).
- [TAREAS.md](Documentacion/Gestion/TAREAS.md): backlog por fases (`Fase inmediata`, `Fundamentos`, `Intermedio`, `Avanzado`).

**Roles:** `IA ejecutora`, `IA auditora`, `IA pedagógica`, `IA técnica`, `IA de experiencia de usuario`. Toda intervención debe indicar el rol asumido y respaldar cada afirmación con evidencia real.

## 4. Estándares obligatorios de código, documentación y pedagogía
- **HTML:** explicar detalladamente etiquetas, atributos, semántica, estructura, jerarquía, accesibilidad, formularios, componentes, identificadores, clases, dependencias y vinculación con CSS/JS. Verificar siempre enlaces relativos.
- **CSS:** todo CSS propio debe estar **comentado línea por línea** explicando qué hace, por qué se usa, qué significa su valor, cómo afecta al elemento y cómo interactúa con el layout.
- **JavaScript:** cabecera con propósito, responsabilidades y dependencias, y **comentarios línea por línea** explicando variables, constantes, funciones, parámetros, objetos, arrays, condicionales, bucles, eventos, DOM, retornos, manejo de errores, almacenamiento, flujo y decisiones técnicas. Prohibido modificar el comportamiento solo para comentar.
- **Markdown:** formato autodidacta completo (título, nivel, objetivos, prerrequisitos, definición, explicación detallada, sintaxis, ejemplos ejecutables, analogías, diagramas, casos reales, buenas prácticas, errores frecuentes, laboratorio paso a paso, ejercicios, retos, evaluación, solucionario separado, resumen, hoja de referencia y referencias oficiales).
- **Pedagogía y evaluación:** progresión estricta `Fundamentos` → `Intermedio` → `Avanzado`, sin exigir conceptos no enseñados, diferenciando contenido estudiado, comprendido, practicado, evaluado y dominado, con soluciones separadas.
- **Offline:** evitar dependencias externas obligatorias (CDN/fuentes remotas) para el contenido esencial y documentar qué requiere HTTP o conexión.

## 5. Seguridad y flujo de trabajo Git
- Nunca incluir credenciales reales, tokens o datos personales.
- No ejecutar comandos destructivos sobre el repositorio principal; las pruebas destructivas de Git se ejecutan exclusivamente en carpetas temporales desechables (`os.tmpdir()`).
- Trabajar en rama independiente salvo autorización explícita del propietario para trabajar directamente en `main` (`D-001`).
- No eliminar archivos ni rutas antiguas sin verificar sus dependencias y referencias (`scripts/check-links.py`, `scripts/validate-catalog.py`).

## 6. Protocolo de validación y entrega
Antes de cerrar una fase o solicitar auditoría independiente, ejecutar y registrar resultados reales por separado (sin marcar como resueltas las pruebas no ejecutadas):
- `python -B scripts/check-links.py`
- `python -B scripts/validate-catalog.py`
- `python -B scripts/check-frontend-syntax.py`
- `python -B -m unittest discover -s scripts`
- `node --test scripts/progress.test.cjs`
- `node --test scripts/git-course.test.cjs`
- `node --test scripts/git-labs.test.cjs` (fuera de sandbox si aplica)
- `node scripts/browser-smoke.cjs --git` (fuera de sandbox con navegador accesible)

## 7. Regla permanente de registro de auditorías
- Toda auditoría de ChatGPT debe registrarse íntegramente en `Documentacion/Gestion/AUDITORIAS.md` y `TAREAS.md` con identificador, descripción, evidencia, corrección, pruebas y estado, sin omitir hallazgos ni sustituir requisitos por resúmenes parciales.
