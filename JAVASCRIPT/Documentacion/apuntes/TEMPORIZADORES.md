# Temporizadores del navegador

## Objetivo
Programar acciones diferidas y periódicas sin bloquear el navegador. Requiere funciones y eventos.

```js
// Programa una acción para después de al menos un segundo.
const aviso = setTimeout(() => console.log('Listo'), 1000);
// Cancela el aviso si ya no se necesita.
clearTimeout(aviso);
// Inicializa el contador.
let segundos = 0;
// Programa un incremento aproximadamente cada segundo.
const reloj = setInterval(() => {
  // Aumenta el contador.
  segundos += 1;
  // Muestra el valor actual.
  console.log(segundos);
  // Detiene el intervalo al llegar a tres.
  if (segundos === 3) clearInterval(reloj);
}, 1000);
```

## Práctica
Ejecuta el código en la consola. Cambia el límite a cinco y observa la salida. Un retraso es un mínimo aproximado, no una garantía de precisión; el hilo principal puede estar ocupado.

## Comprobación
El aviso cancelado no aparece y el intervalo termina al alcanzar el límite. Cancela los temporizadores cuando ya no sean necesarios para evitar trabajo innecesario.
