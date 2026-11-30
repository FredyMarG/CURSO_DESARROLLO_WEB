# AGENTS.md — Normas Permanentes de Colaboración

## 1. Propósito del repositorio
`CURSO_DESARROLLO_WEB` es una academia personal de aprendizaje autodidacta alojada en `https://github.com/FredyMarG/CURSO_DESARROLLO_WEB`.
La prioridad absoluta es la comprensión técnica, la progresión pedagógica (`Fundamentos` → `Intermedio` → `Avanzado`) y la capacidad de reconstruir cada proyecto sin depender de una IA.

## 2. Curso piloto y alcance
- **Curso oficial de referencia:** `GIT y GITHUB`. Sus estándares de organización, documentación, comentarios y pruebas sirven de modelo antes de intervenir otros cursos.
- **Exclusión obligatoria:** no modificar `NODE/` salvo autorización explícita del propietario.
- **Tecnologías permitidas:** HTML5, CSS3, JavaScript Vanilla, Node.js, Git y GitHub.

## 3. Estándares de código y documentación
- **HTML:** estructura semántica, accesibilidad, atributos explicados y enlaces relativos verificados.
- **CSS:** comentado línea por línea explicando qué hace, por qué se usa y cómo interactúa con el layout.
- **JavaScript:** cabecera con propósito/dependencias y comentarios claros sobre flujo, manejo de errores, DOM y decisiones técnicas; nunca cambiar comportamiento solo para comentar.
- **Markdown:** formato autodidacta completo con ejemplos ejecutables, errores frecuentes, evaluación y referencias.
- **Offline:** evitar dependencias externas obligatorias (CDN/fuentes remotas) para el contenido esencial.

## 4. Seguridad y Git
- Nunca incluir credenciales reales, tokens o datos personales.
- No ejecutar comandos destructivos sobre el repositorio principal ni hacer `push` directo a `main` sin autorización.
- Ejecutar pruebas destructivas de Git exclusivamente en carpetas temporales desechables (`os.tmpdir()`).

## 5. Protocolo de verificación y entrega
- Toda intervención debe verificar el estado real de Git (`git branch`, `git status`), ejecutar las pruebas pertinentes (`scripts/git-course.test.cjs`, `scripts/git-labs.test.cjs`, `scripts/check-links.py`) y entregar informe con hallazgos, evidencia real y pendientes sin inventar resultados.
