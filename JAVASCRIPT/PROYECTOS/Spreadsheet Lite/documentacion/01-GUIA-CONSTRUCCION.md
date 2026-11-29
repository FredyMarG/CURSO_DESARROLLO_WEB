# Guía de Construcción — Proyectos JavaScript Master

## 1. Principios de ingeniería Master
- **Sin `eval()` ni `new Function()`:** `Spreadsheet Lite` evalúa rangos (`SUM`, `AVERAGE`, `MIN`, `MAX`, `COUNT`) y aritmética mediante parser dedicado, detectando `#CICLO!` y propagando `#DIV/0!`.
- **Parser CSV robusto:** `Data Analytics Studio` soporta comillas dobles, comillas escapadas `""`, saltos de línea internos y distingue celdas vacías de `0`.
- **Service Worker aislado:** `Offline Productivity PWA` usa prefijo exclusivo `curso-pwa-` y alcance `./` para no interferir con otros módulos ni con Node.js.
- **Almacenamiento seguro:** `Notes Workspace` persiste en `IndexedDB` con respaldo en `localStorage` y renderizado mediante `textContent`.
