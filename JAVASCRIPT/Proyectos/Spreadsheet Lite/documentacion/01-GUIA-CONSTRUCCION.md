# Guía de Construcción — Proyectos JavaScript Master

## 1. Principios de ingeniería Master
- **Sin `eval()` ni `new Function()`:** `Spreadsheet Lite` evalúa rangos (`SUM`, `AVERAGE`, `MIN`, `MAX`, `COUNT`) y aritmética mediante parser dedicado, detectando `#CICLO!` y propagando `#DIV/0!`.
- **Parser CSV robusto:** `Data Analytics Studio` soporta comillas dobles, comillas escapadas `""`, saltos de línea internos y distingue celdas vacías de `0`.
- **Service Worker aislado:** `Offline Productivity PWA` usa prefijo exclusivo `curso-pwa-` y alcance `./` para no interferir con otros módulos ni con Node.js.
- **Almacenamiento seguro:** `Notes Workspace` persiste en `IndexedDB` con respaldo en `localStorage` y renderizado mediante `textContent`.

## Modalidades de desarrollo (V1.0)

1. **Modalidad guiada (paso a paso):** sigue el orden del proyecto reproduciendo la estructura base, verificando cada módulo o función en consola y comprobando los casos normales documentados.
2. **Modalidad semiguiada (requisitos y pistas):** parte de una carpeta vacía en Git Bash (`mkdir`, `touch`) implementando únicamente los requisitos funcionales y la validación de entradas sin copiar el código completo; consulta la guía solo para desbloquearte.
3. **Modalidad autónoma (reto profesional):** reconstruye **15. Spreadsheet Lite** desde cero añadiendo pruebas de casos límite y error, persistencia o estado limpio, y verifica manualmente cada criterio de `rubrica.json`.
