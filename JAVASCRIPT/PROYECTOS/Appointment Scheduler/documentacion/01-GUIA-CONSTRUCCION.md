# Guía de Construcción — Proyectos JavaScript Mid

## 1. Principios de arquitectura Mid
- **Asincronía segura:** usar `AbortController` para cancelar solicitudes previas y evitar condiciones de carrera (`CineSearch`, `GitHub Profile Explorer`).
- **Separación de responsabilidades:** lógica temporal (`SchedulerLogic`) y cálculos financieros separados de la manipulación del DOM.
- **Seguridad:** renderizar entradas externas y de usuario con `textContent` y neutralizar fórmulas CSV (`Finanzas APP`).
