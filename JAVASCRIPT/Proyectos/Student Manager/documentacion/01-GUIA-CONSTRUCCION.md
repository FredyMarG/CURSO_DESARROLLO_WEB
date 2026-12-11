# Guía de Construcción — Proyectos JavaScript Junior

## 1. Arquitectura común (sin frameworks ni almacenamiento obligatorio)
Cada proyecto Junior separa:
- `logic.js`: funciones puras o clases con validaciones explícitas e invariantes (ejecutables en navegador y en Node.js para pruebas).
- `index.html`: interfaz DOM segura usando `textContent` y delegación de eventos.

## 2. Reglas verificadas en pruebas
- **Student Manager:** `calcularPromedio([]) === 0`, rechaza notas fuera de `[0, 10]`.
- **Inventory Manager:** impide stock negativo, SKUs duplicados y lanza error si `ajustarStock()` recibe un SKU inexistente.
- **Object-Oriented RPG:** `Personaje` valida `vidaMax > 0`, `ataque >= 0`, impide superar `vidaMax` y bloquea acciones tras derrota.
- **Calculator Pro:** usa `operar(a, op, b)` sin `eval()` y captura división por cero.

## Modalidades de desarrollo (V1.0)

1. **Modalidad guiada (paso a paso):** sigue el orden del proyecto reproduciendo la estructura base, verificando cada módulo o función en consola y comprobando los casos normales documentados.
2. **Modalidad semiguiada (requisitos y pistas):** parte de una carpeta vacía en Git Bash (`mkdir`, `touch`) implementando únicamente los requisitos funcionales y la validación de entradas sin copiar el código completo; consulta la guía solo para desbloquearte.
3. **Modalidad autónoma (reto profesional):** reconstruye **03. Student Manager** desde cero añadiendo pruebas de casos límite y error, persistencia o estado limpio, y verifica manualmente cada criterio de `rubrica.json`.
