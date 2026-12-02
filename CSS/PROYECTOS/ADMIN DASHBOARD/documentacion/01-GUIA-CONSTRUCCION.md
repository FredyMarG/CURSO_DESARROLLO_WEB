# Guía de Construcción — Admin Dashboard & Magazine Editorial (HTML y CSS)

## 1. Objetivo
Maquetar interfaces complejas (panel administrativo con KPIs y revista editorial fluida) utilizando exclusivamente HTML5 semántico, CSS Grid y Flexbox.

## 2. Etapas incrementales
1. **Estructura semántica:** separa `<aside>` (navegación), `<header>`, `<main>` y `<section aria-label="...">`.
2. **Layout Grid:** usa `grid-template-columns: 230px 1fr` en escritorio y `@media (max-width: 780px)` para pasar a 1 columna.
3. **Tipografía fluida:** aplica `clamp()` en títulos principales para escalar entre `320px` y `1440px`.
4. **Contención de desbordes:** aplica `min-width: 0` en columnas Grid/Flex que contengan tablas con `overflow-x: auto`.
