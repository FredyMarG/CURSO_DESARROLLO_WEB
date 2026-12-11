# Guía de Construcción — Proyectos JavaScript Mid

## 1. Principios de arquitectura Mid
- **Asincronía segura:** usar `AbortController` para cancelar solicitudes previas y evitar condiciones de carrera (`CineSearch`, `GitHub Profile Explorer`).
- **Separación de responsabilidades:** lógica temporal (`SchedulerLogic`) y cálculos financieros separados de la manipulación del DOM.
- **Seguridad:** renderizar entradas externas y de usuario con `textContent` y neutralizar fórmulas CSV (`Finanzas APP`).

## Modalidades de desarrollo (V1.0)

1. **Modalidad guiada (paso a paso):** sigue el orden del proyecto reproduciendo la estructura base, verificando cada módulo o función en consola y comprobando los casos normales documentados.
2. **Modalidad semiguiada (requisitos y pistas):** parte de una carpeta vacía en Git Bash (`mkdir`, `touch`) implementando únicamente los requisitos funcionales y la validación de entradas sin copiar el código completo; consulta la guía solo para desbloquearte.
3. **Modalidad autónoma (reto profesional):** reconstruye **06. Appointment Scheduler** desde cero añadiendo pruebas de casos límite y error, persistencia o estado limpio, y verifica manualmente cada criterio de `rubrica.json`.
