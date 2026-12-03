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
