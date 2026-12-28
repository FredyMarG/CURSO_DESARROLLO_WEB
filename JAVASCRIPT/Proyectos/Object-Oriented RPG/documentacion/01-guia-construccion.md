# Guía de construcción — 02. Object-Oriented RPG

**Tecnología:** JavaScript · **Nivel:** Fundamentos · **Proyecto de Programación Orientada a Objetos**

## 1. Objetivos y prerrequisitos
Modela dos personajes con vida, ataque y pociones; ejecuta un combate por turnos con límites de vida y estado terminal. Aprenderás a crear instancias independientes, encerrar reglas en métodos, predecir transiciones, manejar errores y justificar decisiones. Prerrequisitos: arreglos, funciones y objetos/clases (M09, M12, M16; [POO](../../../Documentacion/apuntes/Fundamentos/POO.md)). DOM/eventos pertenecen a módulos posteriores: la interfaz es un adaptador preparado, no prerrequisito implícito. No requiere Node, frameworks ni almacenamiento persistente. El uso de Math.min/max corresponde a M15 y se explica abajo; el bloque try/catch de diagnóstico y la exportación dual se suministran como ayuda. No se exige escribir infraestructura o DOM antes de esos temas.

## 2. Arquitectura y modelo
[logic.js](../logic.js) define la clase Personaje, cuyos atributos contienen estado y métodos implementan acciones. [app.js](../app.js) coordina el turno, prepara instancias y muestra datos en progreso nativo y mensajes; [index.html](../index.html) usa los controles y navegación centralizados. [rubrica.json](../rubrica.json) orienta la evaluación. La clase no accede al DOM y un combate no se persiste. Reiniciar crea dos objetos nuevos.

```text
new Personaje(nombre, vidaMax, ataque)
          | vida === vidaMax; pociones = 2
          v
  atacar(objetivo) --------> objetivo.recibirDanio(ataque)
  curar() -----------------> vida = min(vidaMax, vida + 25)
  estaVivo() --------------> vida > 0
          v
  si alguno tiene vida 0 -> fin, no hay nuevas acciones
```

Analogía: la clase es un molde; cada personaje es una figura con su propia vida. El molde no comparte las pociones entre instancias. El adaptador de interfaz llama los métodos y recibe mensajes. La regla de vida pertenece al modelo, no a una barra CSS. Una invariancia establece que `0 <= vida <= vidaMax`; el constructor exige vidaMax finita y positiva, ataque finito no negativo y nombre válido. Daño no negativo se limita en cero; curar consume una poción (incluso con vida completa, según la regla de este juego), recupera como máximo 25 y nunca revive a un derrotado. El mensaje describe el cambio efectivo, no los puntos nominales.

## 3. Modalidad guiada — práctica
En una copia temporal con la misma estructura de recursos, Git Bash:

```bash
mkdir -p "JAVASCRIPT/Proyectos/Object-Oriented RPG/documentacion"
cd "JAVASCRIPT/Proyectos/Object-Oriented RPG"
touch index.html logic.js app.js rubrica.json documentacion/01-guia-construccion.md
```

Puedes usar la demostración local con file://; no depende de una red o servidor. No sobrescribas archivos de la solución original.

1. Crea una clase con constructor de nombre, vida máxima y ataque; usa `this` para el estado de cada instancia. Recorta nombre, comprueba valores finitos y límites, inicia vida y pociones.
2. Implementa `estaVivo()`: retorna booleano de vida positiva. Implementa recibirDanio: valida cantidad y aplica `Math.max(0, vida-cantidad)`. Comprueba manualmente un golpe mayor que la vida restante.
3. Implementa atacar: valida que el objetivo sea otra instancia de Personaje; bloquea si alguno está derrotado, toma la vida anterior, aplica daño y devuelve un mensaje con diferencia de vida. Define por qué no se afirma que un golpe nominal de 22 quita 22 cuando quedan 2.
4. Implementa curar: bloquea derrotado y ausencia de pociones, consume una, aplica `Math.min` y comunica recuperación efectiva. Prueba vida completa, déficit de 5 y déficit mayor que 25.
5. Construye un turno reproducible: Heroína vida 100, ataque 22; Bug Ancestral vida 90, ataque 16. Una acción válida del jugador recibe respuesta enemiga solo si ambos siguen vivos. Ataca cinco veces: el quinto golpe vence al enemigo y no hay contraataque. Registra fin de partida. Reinicia creando nuevas instancias; las anteriores no se deben reutilizar.
6. Usa el adaptador DOM preparado para verificar las reglas. Los controles Ataque y Curar quedan inhabilitados al terminar, el botón Reiniciar sigue disponible. La barra progress nativa muestra máximos y valores; el estado y registro accesibles anuncian la acción. Como ampliación tras DOM/eventos (M18/M19), reconstruye la interfaz sin reglas duplicadas.

### Ejemplo ejecutable en consola de la demostración

```javascript
const Personaje = RpgLogic.Personaje;
const a = new Personaje("A", 100, 22);
const b = new Personaje("B", 30, 16);
console.log(a.atacar(b)); // daño 22; b queda en 8
console.log(a.atacar(b)); // daño efectivo 8; b queda en 0
console.log(b.estaVivo()); // false
try { b.curar(); } catch (error) { console.log(error.message); }
a.recibirDanio(5); // 95
console.log(a.curar()); // +5 HP; vuelve a 100; queda una poción
console.log(a.curar()); // 0 HP recuperados; queda cero
```

Varía el daño, crea otro objeto independiente y verifica cómo cambian los atributos. Comprueba el resultado antes de mirar la solución.

| Caso | Resultado observable |
| --- | --- |
| Nombre vacío, vida 0, ataque negativo | Error sin personaje inválido |
| Daño negativo o infinito | Error sin modificar vida |
| Daño mayor que vida | Vida 0, nunca negativa |
| Curación con 5 faltantes | +5 HP real, no +25 |
| Curación en vida máxima | +0 HP, consume una poción |
| Tercera poción y curación tras derrota | Error, no cambia estado |
| Atacar objeto sin clase o después de derrotar | Error de objetivo o combate terminado |
| Cinco ataques desde reinicio | Victoria, sin respuesta enemiga después del último golpe |
| Reiniciar | Valores iniciales y acciones habilitadas, foco en Reiniciar |

## 4. Modalidad semiguiada
Parte de un archivo vacío con las reglas anteriores. No escribas DOM si aún no lo has estudiado.

- Conceptual: qué propiedades pertenecen a cada instancia y qué se comparte (métodos).
- Herramienta: class, constructor, this, Math.max, Math.min, Number.isFinite, throw.
- Procedimiento: valida al construir; antes de una acción comprueba invariantes; aplica límite, devuelve el cambio efectivo y decide si hay respuesta enemiga.
- Solución razonada: consulta [logic.js](../logic.js) y [adaptador](../app.js) una vez realizadas las predicciones. Una alternativa válida conserva personajes como objetos y funciones que reciben el estado, comparando encapsulación y claridad; para practicar POO, acredita también la solución con clase.

## 5. Modalidad autónoma y rúbrica
Diseña un combate con dos personajes nuevos y una expectativa de victoria o derrota justificable. Sin copiar el ejemplo, crea instancias, prueba daño, curación y estado terminal; demuestra que una instancia no comparte estado con otra. Entrega predicción, estado antes/después, errores y dos escenarios inéditos. El criterio de 35 puntos se centra en invariantes y turnos; 25 en separación del modelo y uso de interfaz/foco; 20 en errores y mensajes efectivos; 20 en legibilidad, reconstrucción y comprobación de anchos. En Fundamentos no se exige programar el DOM; la reconstrucción de interfaz es una extensión tras M18/M19. Verifica teclado, foco, anuncio de resultado, consola y 320, 375, 390, 768, 1024, 1366 y 1920 px mediante la vista preparada.

## 6. Resumen, hoja de referencia y lecturas opcionales
`new Personaje` crea una instancia; `this` se refiere a esa instancia, `estaVivo` devuelve booleano, `recibirDanio` devuelve la vida restante, `atacar` y `curar` devuelven mensajes de cambio efectivo. Math.min/max limitan vida; throw detiene una acción no válida. No expongas datos internos como HTML ni deduzcas dominio de la apertura de la demostración.

Referencias: [MDN clases](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes), [Math.max](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/max), [Math.min](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/min). Opcionales en línea; los archivos y explicaciones locales bastan para practicar.
