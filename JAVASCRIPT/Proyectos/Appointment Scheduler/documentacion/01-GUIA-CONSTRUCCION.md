# Guía de construcción — 06. Appointment Scheduler

**Tecnología:** JavaScript · **Nivel:** Intermedio

## Objetivos y prerrequisitos

Construye una agenda local que represente citas por título, día, hora de inicio, hora de fin y categoría; que rechace fechas imposibles, intervalos invertidos y solapamientos, ordene cronológicamente y permita cancelar un registro.

Prerrequisitos: [arreglos M09](../../../Documentacion/apuntes/Fundamentos/ARRAYS.md), [funciones M12](../../../Documentacion/apuntes/Fundamentos/FUNCIONES.md), [DOM M18](../../../Documentacion/apuntes/Fundamentos/DOM.md), [eventos M19](../../../Documentacion/apuntes/Intermedio/EVENTOS.md) y [Date M21](../../../Documentacion/apuntes/Intermedio/OBJETO%20DATE.md). La parte de JSON y almacenamiento local es un **adaptador suministrado**, no un requisito previo: se profundiza en [M35 JSON](../../../Documentacion/apuntes/Intermedio/DATOS%20ESTRUCTURADOS%20%28JSON%29.md) y [M49 LocalStorage](../../../Documentacion/apuntes/Avanzado/LOCALSTORAGE.md). Primero reconstruye el modelo en memoria. Las expresiones regulares suministradas pueden sustituirse por validación carácter a carácter.

## Modelo y archivos

- [logic.js](../logic.js): valida fechas reales y horas; `haySolapamiento(citas,nueva)` compara citas válidas, `crearCita(citas,datos)` devuelve una agenda nueva ordenada.
- [app.js](../app.js): adaptador preparado para eventos, renderizado seguro, cancelación, foco, validación nativa y almacenamiento. La clave histórica sigue siendo `curso_scheduler_v1`.
- [index.html](../index.html): formulario y lista de citas; [rubrica.json](../rubrica.json): criterios de evaluación.

Un día civil se representa como AAAA-MM-DD y una hora como HH:MM (00:00–23:59); así se comparan cadenas de longitud fija. No son instantes UTC ni eventos entre husos horarios. Un intervalo es semiabierto: [09:00, 10:00) permite otro que comience exactamente a las 10:00. Para citas del mismo día, hay choque si nuevo inicio < fin existente y nuevo fin > inicio existente. No se admiten citas que crucen medianoche en esta práctica. El calendario gregoriano tiene años bisiestos divisibles por 4, excepto siglos no divisibles por 400.

```text
09:00         10:00         11:00
  [ cita A       ) [ cita B    )    sin choque
       [ cita C     )               choque con A y B
```

## Modalidad guiada

En Git Bash dentro de una copia separada del proyecto y recursos:

```bash
mkdir -p "JAVASCRIPT/Proyectos/Appointment Scheduler/documentacion"
cd "JAVASCRIPT/Proyectos/Appointment Scheduler"
touch index.html logic.js app.js rubrica.json documentacion/01-GUIA-CONSTRUCCION.md
```

1. Representa la agenda como arreglo de objetos. Valida título textual no vacío, formato, día del mes válido y rango de horas. Usa la regla de año bisiesto.
2. Implementa `haySolapamiento` con some y las dos desigualdades; verifica que la fecha sea la misma, y que horas contiguas no se solapen. Excluir el mismo ID permite analizar una cita existente.
3. Declara una función que genere un ID único dentro de la agenda y devuelva una nueva lista tras validar todo. Ordena por fecha más inicio; comprueba que no muta el arreglo original. El ID no equivale a una identidad global.
4. Conecta formulario y lista con eventos. Usa textContent para mostrar títulos y categorías literales. Si falla una validación, conserva los datos, informa el error y enfoca el campo. Al cancelar, devuelve el foco al título porque el botón ya no existe.
5. Usa la capa suministrada para observar persistencia: recarga con registros válidos y verifica que siguen allí. El almacenamiento puede no estar disponible; con datos dañados se conservan las citas recuperables, no se sobrescribe el original y la agenda funciona solo en memoria. No uses datos personales reales ni manipules una clave ajena. La capa de persistencia no es condición de dominio M21.

### Ejemplo literal en consola de la demostración

```javascript
const {crearCita,fechaValida} = SchedulerLogic;
const base = [];
const a = crearCita(base,{titulo:"Estudio",fecha:"2028-02-29",inicio:"09:00",fin:"10:00"});
const b = crearCita(a,{titulo:"Revisión",fecha:"2028-02-29",inicio:"10:00",fin:"11:00"});
console.log(base.length,a.length,b.length,fechaValida("2026-02-29")); // 0 1 2 false
try { crearCita(b,{titulo:"Choque",fecha:"2028-02-29",inicio:"09:30",fin:"10:30"}); } catch (error) { console.log(error.message); }
console.log(b.map(cita=>cita.inicio).join(",")); // 09:00,10:00
```

| Caso | Resultado esperado |
| --- | --- |
| 2028-02-29 / 2026-02-29 | Válida / inválida |
| 2026-04-31, 24:00, aa | Rechazar |
| 09:00–10:00 / 10:00–11:00 | Contiguas, ambas válidas |
| 09:00–10:00 / 09:30–10:30 | Choque si es el mismo día |
| 09:00–09:00 / 20:00–08:00 | Rechazar rango |
| Titular con etiquetas HTML | Mostrar literalmente |
| Cancelar una cita | Solo se elimina su ID; foco vuelve al título |
| Recargar | Persiste si hay almacenamiento válido |
| JSON dañado u objeto no arreglo | Mensaje de recuperación; no reescribe la clave al abrir |

## Modalidad semiguiada

Construye primero el modelo en memoria y verifica la tabla. Usa las ayudas en este orden:

1. **Concepto:** una cita es un intervalo del mismo día; dos franjas que se tocan no se superponen.
2. **Herramienta:** some, split, map, sort sobre copia; tipos y formatos explícitos.
3. **Procedimiento:** validar día/hora → comparar fecha e intervalos → añadir registro único → ordenar → renderizar.
4. **Solución razonada:** consulta [modelo](../logic.js) y [adaptador preparado](../app.js). Puedes convertir HH:MM a minutos y comparar números, o usar un bucle en lugar de some; demuestra las mismas fronteras y no mutación.

## Modalidad autónoma y rúbrica

Reconstruye una agenda de estudio ficticia de dos días, con citas desordenadas, contiguas, solapadas, fecha imposible, cancelación y título largo. Predice cada resultado y adjunta los observados; no copies código completo. Los criterios son 35 (modelo, fechas, límites), 25 (flujo DOM/foco/estado), 20 (errores y recuperación), 20 (comentarios, evidencias, responsive). Contrasta consola, teclado, enlaces, estado y anchos 320, 375, 390, 768, 1024, 1366, 1920. Tras M49, reconstruir el adaptador de almacenamiento es una ampliación voluntaria.

## Resumen y fuentes

Calendarizar no es lo mismo que convertir instantes entre zonas horarias. El intervalo semiabierto conserva citas contiguas; el modelo valida antes de confirmar; el adaptador separa almacenamiento, representación y reglas. Referencias opcionales: [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date), [Array.some](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/some), [input time](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/time), [localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage). La demostración funciona localmente; el comportamiento de localStorage en file:// depende del navegador, por eso no atribuyas una escritura fallida a las reglas del modelo.
