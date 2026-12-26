# Matriz pedagógica — JavaScript

## JS-FUNDAMENTOS-CONTENIDO-05 · 2026-12-26

Roles: IA pedagógica, técnica, auditora y ejecutora. Base exacta `c3430d2ee627176de65c1988f1e11752402c3e2a`; recuperados AGENTS, estándar, contrato, registros, matrices, catálogos e inventarios. Alcance M17/M18 y sus seis subpresentaciones DevTools, siete guías; conserva 60 JS, 129 globales, 146 guías, rutas, claves de progreso, lectores y Node 8/6/3.

- [x] Conciliación JS-FUNDAMENTOS-CONTENIDO-04: [CI 51952312431](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51952312431), [Pages 51952312327](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51952312327) del SHA base, exitosos. [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51952312431/job/160626736776) y [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51952312431/job/160626736636) 28/28 pruebas de contenido. [Chrome](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51952312431/job/160626736578) recorrió 60 módulos y aprobó 65 controles nuevos (28 responsive, 37 funcionales) incluidas ejecución real M13, aislamiento del marco y recuperación de la regresión registrada. Inventario y Pedidos también exitosos.
- [x] M17 DevTools (`JAVASCRIPT/Fundamentos/20. Pestañas DevTools`): seis subpresentaciones conservadas, se declaran objetivos/prerrequisitos, prácticas autónomas y referencias oficiales por pestaña. Se diferencia simulación del navegador, y se corrigen nombres de nivel, etiqueta asociada y salida viva del simulador. Se aíslan los seis editores con sandbox sin same-origin, como el editor de la presentación principal.
- [x] Application: el script auxiliar existente enumeraba toda la información del origen y usaba clear() de ambos almacenamientos; no estaba enlazado desde la subpresentación. Se integra con controles reales únicamente después de limitar lectura/guardado/borrado al prefijo `academy_devtools_demo:`, manejar errores de Storage y proteger claves especiales. No altera progreso, evaluaciones ni datos de otros ejercicios; el editor aislado usa ejemplo en memoria claramente identificado, y la guía advierte no pulsar Clear site data sobre la academia. Los datos se muestran con textContent.
- [x] Network: el antiguo editor solo describía estados HTTP y el auxiliar de peticiones no estaba conectado. Se conserva la demostración y se conecta el auxiliar con GET local real por HTTP, 200/404/POST externos opcionales, feedback de conexión y último resultado frente a respuestas tardías. No se convierte Fetch/Axios ni API de terceros en requisito. La guía distingue HTTP/CORS/red, advierte privacidad de HAR. Fuentes Chrome DevTools, MDN.
- [x] M18 DOM (`JAVASCRIPT/Fundamentos/13. Dom`, `DOM.md`): se conserva la cadena vacía al aplicar textContent, botones eliminar tienen nombre distinguible y foco vuelve al nodo contiguo/entrada cuando se elimina el control enfocado. Se agrupa DocumentFragment sin prometer un número de reflows; distingue colecciones vivas/estáticas, null y marcado literal. Delegación/IntersectionObserver son adelantos. Lab03 conserva práctica de inserción segura de tres tareas y reto de cuarta; se añade solución reproducible a la guía.
- [x] Identificación de históricos: `Consola/consola.js`, `Elements/elements.js`, `Resources/resources.js` y `Timeline-Performance/timeline.js` relativos a la carpeta canónica DevTools no están cargados por sus subpresentaciones HTML actuales, que utilizan el editor compartido. Se conservan como auxiliares históricos, no se activan por inventario ni se eliminan. Application y Network sí se activan y se validan.
- [x] Evidencia local Node v24.24.0: `node --test scripts/js-foundations-content.test.cjs`: 30/30 (28 previas + dos nuevas); 7 copias offline idénticas, 70 entradas conservadas, pruebas de aislamiento/prefijo y claves especiales, sintaxis de scripts intervenidos comprobada. Se amplía Chrome con M17/M18, foco, marcado literal, red local y protección de progreso, 14 pruebas responsive (siete por módulo). No se presenta Chrome local como ejecutado: binario no disponible.
- [ ] Validar CI y Pages del SHA publicado, catálogo/enlaces incluyendo Node, contrato, Windows/Ubuntu, Chrome real y regresiones. Continuar M19 y las demás actividades y guías sin contraste completo. Depurador humano no se confunde con pasar una prueba automática; conservar confirmaciones humanas anteriores JS sin trasladarlas a Node. V1.0 no certificada, no pull definitivo.

## JS-FUNDAMENTOS-CONTENIDO-04 · 2026-12-26

Roles: IA pedagógica, técnica, auditora y ejecutora. Base exacta `dac926a57cec32cc59727d6654785f8244f9b456`. Recuperados AGENTS, estándar, contrato, registros, matrices, catálogos, inventarios y árbol de 1988 entradas. Bloque acotado M13–M16, seis guías y tres actividades vinculadas; no se modifica Node ni se reabren los cursos cerrados. Se preservan las 60 presentaciones JS, progreso, rutas canónicas e históricas, lector offline y Node 8/6/3.

- [x] Conciliación posterior de JS-FUNDAMENTOS-CONTENIDO-03: [CI 51944289248](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51944289248) y [Pages 51944289173](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51944289173) del SHA base exitosos; [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51944289248/job/160601659386) y [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51944289248/job/160601659434) con 21/21 pruebas de contenido; [Chrome](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51944289248/job/160601659474) recorrió las 60 presentaciones y 77 controles nuevos (28 responsive y 49 funcionales), inventario y complemento Pedidos exitosos. No equivale a dominio.
- [x] M13 Funciones flecha (`JAVASCRIPT/Fundamentos/03. Funciones Flecha`, `FUNCIONES FLECHA.md`): se explica el alcance léxico de this/arguments y las diferencias script clásico, ESM y CommonJS. Se corrigen afirmaciones de rendimiento, retorno implícito y construcción, un preset real con SyntaxError, y la prueba de call/new ahora muestra el receptor real y el argumento transmitido. El factorial explicita el dominio 0–18. Se conservan tres retos y ejemplos complementarios con solución, y se adelantan objetos, manejo de errores y temporizadores sin convertirlos en prerrequisitos. El playground no ejecuta código estudiantil en el ámbito del curso: marco sandbox de origen opaco, consola local, recepción de mensajes del marco activo, salida como texto y CSP restrictiva para recursos/conexiones. Limpiar/repetir retira la ejecución anterior; no es un límite de CPU, por lo que se advierte evitar bucles infinitos. Se conserva motor compartido.
- [x] M14 Cadenas y métodos (`10. Cadenas(Metodos)`, `METODOS DE CADENA.md`, `CADENAS.md`): se distingue longitud UTF-16 de caracteres visibles; at, endsWith, slice, substring, limpieza vs validación, localeCompare y slug. Búsqueda distingue mayúsculas; at(-1) de vacío muestra undefined; factura solo acepta 1–999 y el texto vacío produce cero palabras en la simulación. Prerrequisitos, laboratorio, reto y solución reproducibles; no se exige haber estudiado RegExp.
- [x] M15 Math (`11. Math`, `MATH.md`): cero válido, entradas vacías/fraccionarias y rangos invertidos ya no se convierten o intercambian silenciosamente. Contrato de enteros seguros y ancho seguro para rango inclusivo; Math.random no es criptográfico, randomUUID pertenece a Web Crypto y se comprueba disponibilidad. Corrige valor absoluto, límites y tolerancia de coma flotante; ejemplos y referencias.
- [x] M16 POO (`09. POO`, `POO.md`, `OBJETOS Y DESESTRUCTURACION.md`): se corrige acceso a campos privados, clases/instancias, copia superficial y desestructuración con null frente a undefined, método estático y polimorfismo. Depósito/retiro rechazan números no finitos, cadenas, valores no positivos y desbordamiento sin mutar saldo; se preserva saldo inicial $100 y se explicita que es simulación. Guías, laboratorios y soluciones.
- [x] Ejercicio 05 Celular Nuevo: antes el flujo apagaba el teléfono antes de tomar foto/grabar video; se ejecutan dichas acciones encendido y el apagado queda al final, se conserva agrupación visual, se distingue diagonal de resolución de pantalla con datos ficticios. Ejercicio 06 Apps Celular Nuevo: transiciones inválidas devuelven mensajes explícitos, desinstalar detiene ejecución, no se altera el flujo válido. Ejercicio 08 Materias y Profesores: búsqueda comprueba propiedades propias, no admite propiedades heredadas y corrige afirmación de complejidad de Set. Tres solucionarios sincronizados literalmente con los scripts; no se elimina material.
- [x] Evidencia local con Node v24.24.0: `node --test scripts/js-foundations-content.test.cjs`, 27/27 (21 anteriores + 6 nuevas); sintaxis de archivos intervenidos mediante node --check; ejecución CLI literal M13 (23 bloques, salida 425 y TypeError controlado). Se comprueban seis copias offline idénticas (70 entradas), solución de área/carrito/contexto, UTF-16, aleatorio cero/rango, saldo y estados de actividades. Fuentes oficiales MDN: funciones flecha, this, métodos de String, Math/Number, campos privados, objetos/desestructuración. El script de Chrome agrega cuatro simuladores y tres actividades, controles de foco y feedback y 28 comprobaciones responsive; se requiere ejecutarlos en CI. Chromium local no tiene binario instalado (no se declara ejecutado).
- [x] Resultado remoto del SHA `5b9038093ded92a54760f5ccc53436c0da629894`: [Pages 51951178781](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51951178781), Windows, Ubuntu, inventario y complemento Pedidos exitosos. [CI 51951178757](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51951178757) falló en [Chrome JS](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51951178757/job/160623239128) al esperar el resultado de M13 ("FALLO M13 preset de objetos"); el recorrido de las 60 presentaciones, HTML5 y Node Chrome pasó, pero el caso específico impidió continuar M14–M16. No se aprueba el bloque por CI parcial. Se ajusta el marco opaco para ejecutar al cargar código serializado con escape de delimitadores HTML, sin intercambio inicial dependiente de load; la prueba verifica selección y creación del marco y cede el turno mediante petición local, como el gestor Node. Prueba local de serialización con cierre de script y excepción: 28/28 pruebas de contenido y sintaxis aprobadas. La hipótesis de carrera de carga/reloj virtual aún requiere prueba en Chrome. El nuevo SHA debe superar CI y Pages; no se omite el caso fallido.

- [x] Verificación remota confirmada en JS-FUNDAMENTOS-CONTENIDO-05 para el SHA exacto; continúa el contraste del resto de JS. V1.0 no certificada.

## JS-FUNDAMENTOS-CONTENIDO-03 · 2026-12-26

Roles: IA pedagógica, técnica, auditora y ejecutora. Base exacta `c40afc2c32de0908d960809c3550103adcdcdbb4`. Recuperados AGENTS, estándar, contrato, registros, matrices, catálogos, inventarios y árbol de 1988 entradas; se interviene M09–M12, su complemento y tres actividades vinculadas, no los cursos cerrados ni Node. Se preservan las 60 presentaciones JS, las rutas, claves de progreso, lector offline y distribución Node 8/6/3.

- [x] Conciliación posterior de JS-FUNDAMENTOS-CONTENIDO-02: [CI 51938039366](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51938039366), [Pages 51938039298](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51938039298) del SHA base, exitosos; [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51938039366/job/160582033233) y [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51938039366/job/160582033218) aprobaron 13/13 pruebas de contenido; [Chrome](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51938039366/job/160582033224) comprobó las 60 presentaciones y 54 controles adicionales de M05–M08 (28 responsive y 26 funcionales); inventario y complemento Pedidos exitosos. La evidencia anterior se conserva como historial, no como certificación global.
- [x] M09 Arrays (`JAVASCRIPT/Fundamentos/05. Arrays`, `ARRAYS.md`, `ARRAYS_METHODS.md`): se distinguen identidad, copia superficial, mutación y retorno de toSpliced, el resultado truthy de filter y las limitaciones de rendimiento de flatMap. Se declara que los callbacks/objetos/ES2023 son contenidos complementarios al aprendizaje básico. El mínimo del pipeline vacío o negativo no se convierte en cero; se admite cero real y lista sin coincidencias, se corrige el rótulo de descuento. Ejemplos reales de copia, referencias, orden, reducción y casos vacíos. Fuentes contrastadas: MDN Array, filter y toSpliced. El apunte explica los resultados 373.50/436.50/0 de la simulación.
- [x] M10 Bucles (`06. Bucles`, `BUCLES.md`): se retira afirmación universal de rendimiento y se aclara for...in, ámbito y límites; se reparan ejemplos de Object.entries degradados como texto, se explican condiciones y precedencia de continue/break. Se validan límites enteros 0–10 y entradas enteras 1–10 en salto/parada. Ejercicios reproducibles: 3,2,1; pares 2,4,6; búsqueda 1,4; límite cero distingue while y do...while.
- [x] M11 For (`07. For`, `FOR.md`): cada bloque de notas es ejecutable de forma independiente; se añade recorrido inverso real a la presentación, se identifica el repaso de bucles y se explican claves propias/heredadas como ampliación. Tabla no cambia silenciosamente vacío/cero a 1 ni acepta fracciones. Los casos incluyen 7×5=35, búsqueda josefa y salida completa si no existe. Práctica, reto, solución y referencias.
- [x] M12 Funciones (`08. Funciones`, `FUNCIONES.md`): diferencia retorno implícito de retorno ordinario, closures de funciones de orden superior y contrato de división con parámetros y resultado finitos; no se presenta Infinity como retorno válido. La simulación de callbacks valida cada campo, no interpreta vacío como cero ni omite texto inválido. Ejemplos equivalentes en guía y presentación; solución de contador consultable, suma/medio y estado privado. MDN Number.isFinite contrastado.
- [x] Ejercicio 03 Asistencia: el anterior normalizaba cantidades inválidas, contaba cualquier valor/cancelación como ausencia y publicaba registros incompletos. Se exige P/A explícita, se conserva el último resultado completo ante cancelación/error, se registra el estado con texto accesible y se preserva la regla 27/30 aprueba, 26/30 reprueba. El límite de 10 alumnos pertenece solo a la demostración manual de diálogos, no a la regla de dominio ni a V1.0. Catálogo y enunciado incluyen Arrays, Bucles y For. Solucionario idéntico al script; nombre se inserta como texto.
- [x] Ejercicio 04 Calculadora Básica: función de cálculo comprobable sin DOM, operaciones estrictas, cero válido, cancelación/entrada inválida y desbordamiento con error; pistas y solución correspondientes al código. Ejercicio 11 Ordenar Tareas: se corrige la discrepancia horas/minutos y descanso/tareas, se conserva la visualización y se añade solución independiente de fundamentos; el DOM y objetos son adelanto suministrado. Comprobado el plan de 14 jornadas de ocho horas, ningún bloque >4 y totales 24/24/56/8 = 112.
- [x] **Evidencia local:** Node v24.24.0, `node --test scripts/js-foundations-content.test.cjs`: 21/21 (13 anteriores + 8 nuevas). Sintaxis de scripts intervenidos, paquete offline y casos Chrome comprobada con node --check; los cinco apuntes coinciden literalmente con docs-data.js (70 entradas conservadas), soluciones completas ejecutadas y casos límite probados. Se amplía `scripts/js-browser-cases.cjs` con pruebas funcionales de las cuatro presentaciones y tres tareas, foco, texto literal, regiones vivas y 28 controles responsive en las resoluciones del estándar. No se confunde una prueba escrita con una ejecutada.
- [x] **Verificación remota del SHA publicado:** CI/Pages, Ubuntu/Windows, Chrome e inventario del SHA exacto confirmados en JS-FUNDAMENTOS-CONTENIDO-04. El contraste obligatorio del resto de JS continúa; V1.0 no certificada.

## JS-FUNDAMENTOS-CONTENIDO-02 · 2026-12-26

Roles: IA pedagógica, técnica, auditora y ejecutora. Base exacta `35caa5a8d8e7ebb19805607fe617ee263445d581`. Se recuperaron árbol (1988 entradas), estándar, contrato, catálogos, cobertura, inventarios y registros de coordinación; los cambios se limitan al siguiente bloque JS M05–M08 y actividades vinculadas. Conserva las rutas, claves de progreso y 60 módulos JS, así como distribución 8/6/3 Node y cierres administrativos anteriores.

- [x] Confirmación posterior del bloque de portabilidad: SHA exacto `35caa5a8d8e7ebb19805607fe617ee263445d581`, [CI 51932205228](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51932205228) y [Pages 51932205189](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51932205189) ambos exitosos. [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51932205228/job/160563547400) y [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51932205228/job/160563547254) 6/6 nuevas; [Chrome](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51932205228/job/160563547244) verifica individualmente las 60 presentaciones, M01–M04 (38 controles nuevos: 28 anchos y 10 funcionales), además de Lab04. Inventario y complemento Pedidos exitosos. Concilia el CI fallido anterior sin borrar el antecedente ni transferir confirmaciones humanas a Node.

- [x] M05 Modo estricto: la guía afirmaba que arguments era inmutable, que eval era un sandbox, que el modo estricto garantizaba velocidad y que la directiva solo podía ser primera sentencia. Se corrigen explicación, encabezados, demostración real de arguments, prólogo y diferencia entre ámbito y seguridad; las funciones/módulos no se exigen antes de enseñarlos. Ejemplos reproducibles con dos mutaciones y resultado previsto. MDN modo estricto/eval contrastado.
- [x] M06 Condicionales: la práctica de hora convertía vacío en 0, aceptaba fracciones; las guardas de edad aceptaban fracciones y edades fuera de 0–120, y anunciaban «mayor de 18» aunque admitían 18. Se valida ausencia, rango entero y umbral inclusivo, conserva foco y regiones vivas. El ejemplo de pago admitía NaN/Infinity en guardas y estaba truncado en presentación; se completa y valida tipo/finito/rango. El mapa de permisos usaba propiedades heredadas, ahora comprueba propiedad propia; se precisa lista falsy con excepción document.all. Guía con objetivos, prerrequisitos, laboratorio, ayudas y solución. MDN coerción/Object.hasOwn contrastado.
- [x] M07 Switch: guía de cinco ejercicios sin solucionario real, ejemplos incompletos y mapa que podía ejecutar una propiedad heredada. Se añaden cinco respuestas reproducibles, casos de tipo y default, se matiza fall-through, agrupación, break y optimización sin medir. Simulador activo conserva casos y resultados, añade nombre de controles y región viva, elimina estilo inline generado al sustituirlo por clases compartidas y muestra un ejemplo ejecutable en consola. El siguiente enlace apunta a la ruta canónica Fundamentos/02. Operador Ternario, conservando alias histórico; main.js antiguo no se activa ni elimina. MDN switch y Object.hasOwn contrastado.
- [x] M08 Operador ternario: las tres soluciones Markdown correspondían a ejercicios diferentes de los enunciados. Se añaden las tres respuestas correctas, casos de paridad 0/negativo, comparación booleana, envío 49/50 y premium, y se conservan los antiguos ejemplos como ampliaciones. Se aclara que const no congela objetos, se explica cortocircuito y se ofrece variante sin funciones flecha antes de M13. MDN operador condicional y const contrastado.
- [x] Ejercicio Fiesta y Entrada: parseInt/parseFloat aceptaban prefijos (18abc) y truncaban edades; hora decimal 2.5 producía «2.5:00 AM». Ahora parser decimal completo (incluido cancelar), edad entera, HH:mm con minutos enteros, ventana 00:30–07:00 (extremo final excluido) y pase único; solución de la página es el mismo JS de ejecución. No se modifica navegación, identidad ni regla de negocio. Lab02 Condiciones y colecciones: el reto autónomo no tenía solución reproducible y sugería reduce antes de tiempo. Variante con for...of valida números finitos de 0 a 5, rechaza el conjunto completo inválido, conserva orden y criterio de promedio vacío (0). Se añade código de solución separado y pruebas.
- [x] Evidencia local real Linux Node 24.24.0: siete regresiones nuevas fallaban contra los blobs de la base (6/13 total, 7 fallos), versión propuesta 13/13 tanto LF como segunda copia CRLF. Ejemplos Markdown y HTML ejecutados con VM, cinco soluciones Switch, casos de envío, edad, pago, parser Fiesta, pase único y solución idéntica, Lab02 válido/inválido, 70 entradas del paquete offline con cuatro guías actualizadas. Sintaxis de scripts e inline de los cuatro módulos, actividad y recorrido Chrome pasada. No se pudo iniciar Chromium local: el lanzador apunta a binario inexistente; se incluye en CI la ejecución real de los simuladores M05–M08, Fiesta, siete anchos y las regresiones previas. No se simula una aprobación del navegador.
- [x] Verificación posterior de CI/Pages del SHA de publicación en JS-FUNDAMENTOS-CONTENIDO-03; continuar auditoría del resto de contenido y actividades, mantener el acta humana JS y los pendientes manuales específicos de Node. No es certificación V1.0 ni pull definitivo.

## JS-FUNDAMENTOS-CI-PORTABILIDAD-01 · 2026-12-26

Roles: IA técnica, auditora y ejecutora. Base `4b398d05cff2830e22e6b166c3ee78b5879e8111`: [CI 51931382916](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51931382916) falló, [Pages 51931382919](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51931382919) exitoso. Ubuntu, inventario y complemento Pedidos aprobaron. Windows falló en cuatro de seis pruebas nuevas por CRLF del checkout (comparación del apunte y cercas Markdown); no se observó un defecto del contenido en esos fallos. Chrome falló en M02 al consultar las tablas en el contenedor histórico, aunque M01 pasó ocho comprobaciones de foco, cálculo e interfaz más el rechazo y M02 pasó los cinco respaldos. El motor compartido mueve la teoría a #jrSlidesBody. El recorrido completo se interrumpió al fallar ese control, sin acreditar M03/M04 ni las demás regresiones JS de ese paso.

- [x] Se normalizan finales de línea del archivo leído en el nuevo test, no se modifica el contenido ni el paquete offline. Se redirige la prueba de tablas al carrusel que ve el alumno, manteniendo los mismos criterios de columnas y operadores. Probar en los dos sistemas, Chrome y Pages del SHA de corrección. No se desactivan ni se relajan pruebas. Bash local Node v24.24.0: 6/6 en los archivos LF y 6/6 en una segunda copia con CRLF de JS, Markdown y HTML; sintaxis del recorrido correcta. Esto no sustituye CI Windows ni Chrome.
- [x] Confirmación en JS-FUNDAMENTOS-CONTENIDO-02 (SHA 35caa5a8d8e7ebb19805607fe617ee263445d581); V1.0 y pull definitivo siguen abiertos, se conservan validaciones humanas previas.

## JS-FUNDAMENTOS-CONTENIDO-01 · 2026-12-26

Roles: IA pedagógica, técnica, auditora y ejecutora. Base exacta `cc4e187a0b29c093011490c1d41fd0befb43736b`. Se concilia NODE-PEDIDOS-NUCLEO-01: [CI 51924379156](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51924379156) y [Pages 51924379134](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51924379134) exitosas; [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51924379156/job/160538869211), [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51924379156/job/160538869269), [Chrome](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51924379156/job/160538869230), [inventario](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51924379156/job/160538869245) y [complemento Pedidos](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51924379156/job/160538869034). Los logs confirmaron 7 nuevas + 8 pruebas previas nativas en ambos sistemas, 13/13 en la ampliación con npm ci, Axios/Fetch y CLI Yargs/Winston, y 11/11 comprobaciones Chrome específicas en siete anchos. Cierre técnico de ese bloque; no equivale a dominio humano de Node.

- [x] M01 Variables: contraste de presentación, simulador, fuente, guía y Lab 01, preguntas 1 y 21 de evaluación. El cálculo del cuadrado validaba la entrada pero anunciaba éxito con Infinity para 1e200; prompt cancelado no es texto; igualdad de identidad no garantiza dirección visible ni privacidad de Symbol. Se corrigen explicación y ejemplo/simulador, se añade validación de resultado finito, objetivos, prerrequisitos, diagnóstico, solicitud explícita de evidencias y variante. Se preserva la clave y los controles.
- [x] M02 Operadores: guía terminaba con «Compara 0» y resultado vacío, también faltaba el criterio de matriz; el ejemplo de cortocircuito usaba process.env sin Node en fundamentos del navegador. En presentación se localizaron tres filas con 8/5/6 celdas frente a 4/3/4 y marcado inválido en **=. Se corrigen tablas, ejemplos ejecutables sin Node, límites de ?. y asignaciones, nulidad, criterios de contraste, pistas y solución; se conservan preguntas 2 y 19 y el comportamiento de la práctica. Se precisan comentarios del simulador.
- [x] Lector compartido: se reprodujo que `split('|')` dividía `||` y el formateo interpretaba ** dentro de literales. Separación de celdas fuera de código y barras escapadas, protección de spans de código con escape previo a renderizar y sin activar enlaces dentro de código. No se cambia CSS/plantilla, navegación, rutas ni claves de progreso. La regresión afecta al lector JS (no reabre Git/HTML/CSS); el flujo completo comprobará sus otros consumidores.
- [x] Lab 04 Operadores: fuente base devolvía 0 para texto vacío, espacios y array vacío; no había solución de cupón. Validación explícita de tipo, ausencia, rango y conservación de cero, salida de ejemplo y reto resuelto con límites y errores; se conserva la actividad. M03 Concatenación: corrige el fragmento de marcado para ser reproducible como texto literal, distingue concatenación de seguridad, evita afirmaciones arbitrarias de rendimiento y tasa real, preserva los métodos y simulador. M04 Consola: el bloque de assert fallaba con ReferenceError por edad inexistente; se declara entrada y muestra que la ejecución continúa; duración no fija. Se fortalecen objetivos, progresión, ejercicios, pistas y soluciones en las cuatro guías sin exigir M09/M12/M16/M18 antes de tiempo. Contrastadas aplicaciones de partida (Lab 01/Lab 04, Helados, Nota Final), no se certifican todas sus variantes.
- [x] Regresión local Linux Node v24.24.0: copia de blobs exactos, `node --test scripts/js-foundations-content.test.cjs`: base 0/6, propuesta 6/6. Extrae y ejecuta bloques literales de Markdown y HTML, confirma 70 entradas del paquete con las cuatro guías actualizadas idénticas tras normalizar CRLF y tablas válidas; prueba casos de cuadrado, nullish, precio/cupón y assert. M01–M04 conservan las rutas, anclas y claves existentes; 60 módulos JS y 17 Node sin cambios de distribución. Referencias MDN específicas de nullish/encadenamiento y Number.isFinite contrastadas. No se ha ejecutado aún la batería real Chrome de este cambio.
- [ ] Comprobar CI del SHA publicado, prueba nueva Windows/Ubuntu, contrato, catálogo, enlaces (incluido Node), sintaxis, inventario y Pages; recorrido específico de los cuatro simuladores Chrome, foco, texto literal y 28 comprobaciones de ancho en siete resoluciones. Mantener abierta revisión semántica del resto de módulos, guías, ejercicios, laboratorios y proyectos, precisión de comentarios y validaciones humanas Node (Narrador, depurador y dominio). Conservar las confirmaciones del propietario JS sin trasladarlas a Node y sin certificar V1.0 ni pull definitivo.

Base de inventario: `1c9716876bf4a53e3ebccdeae56c6f04b222fd6e`. Roles: IA pedagógica y auditora. Estándar Maestro V1.0 sin cambios. Las competencias proceden del registro curricular; prerrequisitos y evidencias son propuestas iniciales a verificar contra contenido real, no certificaciones. Duraciones del catálogo estimadas. La evidencia humana y la precisión semántica permanecen pendientes. El orden lógico vigente prevalece sobre las carpetas históricas; no se modifican rutas ni claves de progreso en esta fase.

## Módulos, competencias y evidencia propuesta

| Nº | Nivel | Módulo | Competencia registrada | Prerrequisitos propuestos | Evidencia de aprendizaje propuesta |
|---:|---|---|---|---|---|
| 01 | Fundamentos | Variables, scope y tipos | Prueba en vivo const, let, var, la Temporal Dead Zone (TDZ), el operador typeof y la diferencia entre copia por valor y por referencia. | HTML y CSS aprobados | Predecir tipos, alcance y mutación; justificar una declaración con const o let. |
| 02 | Fundamentos | Operadores | Experimenta con asignación compuesta, igualdad estricta (===), Nullish Coalescing (??), Optional Chaining (?.) y asignación lógica. | 01 | Resolver expresiones y explicar coerción, comparación y cortocircuito. |
| 03 | Fundamentos | Concatenación | Compara el operador +, .concat(), Array.join() y los modernos Template Literals, además de cómo prevenir vulnerabilidades XSS al mostrar texto en el DOM. | 01, 02 | Construir un mensaje con interpolación y mostrar texto sin interpretar HTML. |
| 04 | Fundamentos | Consola y depuración | Inspecciona valores y errores de ejecución. | 01 | Inspeccionar valores y localizar el origen de un error mediante la consola. |
| 05 | Fundamentos | Modo estricto | Comprende las restricciones del modo estricto. | 01, 04 | Comparar un fallo silencioso con su excepción en modo estricto; separar el contenido avanzado. |
| 06 | Fundamentos | Condicionales | Resuelve decisiones con if, else y condiciones. | 02 | Validar una entrada con if/else y probar límites. |
| 07 | Fundamentos | Switch | Selecciona casos con switch. | 06 | Elegir un caso, usar break y verificar default. |
| 08 | Fundamentos | Operador ternario | Expresa decisiones sencillas con el ternario. | 06 | Comparar ternario e if/else en una decisión simple. |
| 09 | Fundamentos | Arrays | Trabaja con colecciones y sus elementos. | 01 | Crear, consultar y actualizar una colección sin perder elementos. |
| 10 | Fundamentos | Bucles | Repite operaciones con bucles. | 06, 09 | Predecir iteraciones y detener un bucle correctamente. |
| 11 | Fundamentos | For | Controla iteraciones con for. | 10 | Recorrer índices y valores y justificar la estructura elegida. |
| 12 | Fundamentos | Funciones | Declara y reutiliza funciones. | 01, 06 | Escribir una función con parámetros, retorno y casos de prueba. |
| 13 | Fundamentos | Funciones flecha | Utiliza funciones flecha y sus diferencias de contexto. | 12 | Convertir una función simple a flecha y explicar el retorno; reservar this avanzado hasta objetos. |
| 14 | Fundamentos | Cadenas y métodos | Procesa texto con métodos de cadenas. | 03 | Transformar y buscar texto con métodos apropiados. |
| 15 | Fundamentos | Objeto Math | Aplica operaciones matemáticas. | 02, 12 | Calcular y redondear valores, comprobando casos límite. |
| 16 | Fundamentos | Programación orientada a objetos | Modela objetos, clases y métodos. | 09, 12 | Crear objetos y clases con responsabilidades definidas. |
| 17 | Fundamentos | Herramientas DevTools | Inspecciona elementos, consola, fuentes y red. | 04 | Inspeccionar una página y localizar una instrucción en Sources. |
| 18 | Fundamentos | DOM | Selecciona y modifica el documento. | 03, 12, 16 | Crear, actualizar y eliminar nodos sin interpretar datos no confiables. |
| 19 | Intermedio | Eventos | Responde a eventos del usuario. | 18 | Escuchar eventos y explicar propagación y delegación. |
| 20 | Intermedio | Prototipos | Comprende la cadena de prototipos. | 16 | Inspeccionar la cadena de prototipos y distinguir propiedad propia y heredada. |
| 21 | Intermedio | Objeto Date | Manipula fechas y tiempos. | 12, 16 | Formatear una fecha y probar un límite temporal. |
| 22 | Intermedio | Try/catch y errores | Diagnostica y captura excepciones. | 06, 12 | Capturar una excepción y conservar una salida útil para el usuario. |
| 23 | Intermedio | Expresiones regulares | Busca y valida patrones de texto. | 14 | Validar entradas con patrones y casos positivos/negativos. |
| 24 | Intermedio | Window | Comprende el objeto global del navegador. | 18 | Distinguir APIs del objeto global y del documento. |
| 25 | Intermedio | Location | Consulta y modifica la URL. | 24 | Leer y construir una URL sin perder parámetros. |
| 26 | Intermedio | Screen y Scroll | Consulta dimensiones y desplazamiento. | 24, 18 | Medir desplazamiento y dimensiones sin confundir referencias. |
| 27 | Intermedio | Objeto Screen | Consulta características de pantalla. | 26 | Comparar dimensiones de pantalla y viewport. |
| 28 | Intermedio | Navigator | Consulta capacidades del navegador. | 24 | Detectar una capacidad y ofrecer alternativa. |
| 29 | Intermedio | Objetos Barprop | Identifica propiedades históricas de las barras del navegador. | 24 | Reconocer limitaciones de propiedades históricas sin asumir que permiten controlar la interfaz. |
| 30 | Intermedio | Resize y Move | Comprende las restricciones de redimensionado y movimiento. | 24, 27 | Demostrar restricciones de resize/move y una alternativa. |
| 31 | Intermedio | Temporizadores | Programa tareas diferidas y periódicas. | 12, 24 | Programar y cancelar una tarea diferida y una periódica. |
| 32 | Intermedio | Callbacks | Pasa funciones como argumentos. | 12, 19 | Recibir una función como argumento y controlar el flujo de resultados. |
| 33 | Intermedio | Promesas | Encadena resultados asincrónicos. | 32, 22 | Resolver y rechazar promesas; encadenar resultados. |
| 34 | Intermedio | Async y await | Consume promesas con sintaxis async/await. | 33 | Capturar errores de await y gestionar estados de carga. |
| 35 | Intermedio | Datos estructurados (JSON) | Serializa y analiza datos JSON. | 09, 16 | Serializar y analizar JSON con manejo de entrada inválida. |
| 36 | Intermedio | Peticiones HTTP | Comprende métodos, cabeceras y estados HTTP. | 25, 35 | Distinguir métodos, estados y cabeceras HTTP. |
| 37 | Intermedio | Fetch | Consume recursos HTTP con fetch. | 33, 34, 36 | Consumir un recurso y distinguir error HTTP de error de red. |
| 38 | Intermedio | Ajax (XMLHttpRequest) | Compara solicitudes XMLHttpRequest con alternativas modernas. | 36, 19 | Comparar una solicitud XHR con Fetch y su ciclo de vida. |
| 39 | Intermedio | Librería Axios | Comprende solicitudes mediante una biblioteca externa. | 37 | Realizar una petición con Axios y documentar su dependencia. |
| 40 | Intermedio | Código obsoleto | Reconoce patrones heredados y alternativas modernas. | 37, 38 | Identificar un patrón heredado y migrarlo con pruebas. |
| 41 | Avanzado | Memoización | Almacena resultados de cálculos reutilizables. | 12, 16 | Medir repetición de cálculos y comprobar claves de caché. |
| 42 | Avanzado | matchMedia | Reacciona a condiciones de medios. | 19, 24 | Actualizar interfaz al cambiar una consulta de medios. |
| 43 | Avanzado | Visibility Change | Detecta cambios de visibilidad del documento. | 19, 24 | Pausar y reanudar una tarea según visibilidad. |
| 44 | Avanzado | Historial | Gestiona el historial de navegación. | 25, 19 | Navegar con historial y restaurar estado. |
| 45 | Avanzado | Geolocalización | Solicita ubicación con permisos. | 28, 22 | Solicitar ubicación con consentimiento y manejar denegación. |
| 46 | Avanzado | Drag & Drop | Implementa arrastre y colocación. | 19, 18 | Arrastrar un elemento y ofrecer alternativa de teclado. |
| 47 | Avanzado | File Reader | Lee archivos seleccionados por el usuario. | 46, 22 | Leer un archivo seleccionado y validar tipo/tamaño. |
| 48 | Avanzado | Canvas | Dibuja gráficos en un lienzo. | 18, 19 | Dibujar y actualizar el lienzo con coordenadas verificables. |
| 49 | Avanzado | Local Storage | Persiste datos locales simples. | 35, 22 | Guardar y restaurar JSON manejando datos inválidos. |
| 50 | Avanzado | Cookies | Comprende cookies y sus restricciones. | 36 | Distinguir atributos y límites de cookies sin almacenar secretos. |
| 51 | Avanzado | IndexedDB | Persiste datos estructurados en IndexedDB. | 34, 35, 49 | Crear y consultar registros con manejo de errores de transacción. |
| 52 | Avanzado | Intersection Observer | Observa intersecciones con el viewport. | 18, 19, 26 | Observar entradas/salidas y gestionar el ciclo de observación. |
| 53 | Avanzado | APIs | Integra capacidades del navegador y servicios. | 37, 28 | Integrar una API con manejo de errores, permisos y límites. |
| 54 | Avanzado | Notifications | Solicita permisos y muestra notificaciones. | 53, 22 | Solicitar permiso y manejar los estados de notificación. |
| 55 | Avanzado | Web Workers | Ejecuta tareas fuera del hilo principal. | 34, 22 | Ejecutar una tarea en worker y comunicar resultado y error. |
| 56 | Avanzado | Cache | Comprende almacenamiento de respuestas en caché. | 37, 35 | Almacenar y recuperar respuestas con estrategia explícita. |
| 57 | Avanzado | Service Workers | Gestiona solicitudes y funcionamiento sin conexión. | 55, 56 | Registrar un service worker y verificar actualización y funcionamiento offline. |

| 58 | Avanzado | Actualización inmutable de objetos | Desestructuración, rest, spread e identidad de referencias anidadas. | 01, 09, 12, 16 | Actualizar un pedido sin modificar el historial ni perder propiedades. |
| 59 | Avanzado | Módulos ES y cierres léxicos | Importación nombrada, fábrica y estado léxico independiente. | 12, 13, 32 | Separar lógica y vista y comprobar dos contadores independientes. |
| 60 | Avanzado | Pruebas de comportamiento y dependencias | Inyección de funciones y expectativas independientes para casos normales, límites y fallos. | 12, 22, 59 | Probar un cálculo con un proveedor de precio controlado sin red. |

## Actividades registradas y vinculación inicial

La vinculación es una propuesta de preparación mínima basada en los títulos y competencias registradas. Validar las actividades completas y sus prerrequisitos antes del cierre. Se marca offline=false conservadoramente en actividades hasta probar su ejecución sin red; no implica que todas requieran Internet.

| Tipo | Nivel | Actividad | Módulo de referencia propuesto |
|---|---|---|---|
| Ejercicio | Fundamentos | 01. Helados y Precios | 06 |
| Ejercicio | Fundamentos | 02. Fiesta y Entrada | 06 |
| Ejercicio | Fundamentos | 03. Asistencia | 09 |
| Ejercicio | Fundamentos | 04. Calculadora Básica | 12 |
| Ejercicio | Fundamentos | 05. Celular Nuevo | 16 |
| Ejercicio | Fundamentos | 06. Apps Celular Nuevo | 16 |
| Ejercicio | Fundamentos | 07. Calculadora Avanzada | 12 |
| Ejercicio | Fundamentos | 08. Materias y Profesores | 16 |
| Ejercicio | Fundamentos | 09. Inscripción de Materias | 09 |
| Ejercicio | Fundamentos | 10. Nota Final Consola | 09 |
| Ejercicio | Fundamentos | 11. Ordenar Tareas | 11 |
| Ejercicio | Fundamentos | 12. La Llave Correcta | 18 |
| Ejercicio | Intermedio | 13. Comprar Computador | 28 |
| Ejercicio | Intermedio | 14. Mostrar Datos Web | 25 |
| Ejercicio | Intermedio | 15. Materia Pendiente | 22 |
| Ejercicio | Intermedio | 16. Recuperacion de Materia por Docente | 22 |
| Ejercicio | Intermedio | 17. Promedio de Notas Corrección | 09 |
| Ejercicio | Intermedio | 18. Metodos de Arrays e Inmutabilidad | 09 |
| Ejercicio | Intermedio | 19. Notas de Cofla | 33 |
| Ejercicio | Intermedio | 20. Compañeros de Cofla Htdocs | 37 |
| Ejercicio | Intermedio | 21. Delegacion de Eventos y Closest | 19 |
| Ejercicio | Intermedio | 22. Fetch y Estados de UI | 37 |
| Ejercicio | Avanzado | 23. Drag & Drop File Reader | 47 |
| Ejercicio | Avanzado | 24. Galeria Dinamica | 47 |
| Ejercicio | Avanzado | 25. IndexedDB | 51 |
| Ejercicio | Avanzado | 26. Intersection Objects Lazyload | 52 |
| Ejercicio | Avanzado | 27. Local Storage | 49 |
| Ejercicio | Avanzado | 28. Reloj | 21 |
| Ejercicio | Avanzado | 29. Texturizador | 46 |
| Ejercicio | Avanzado | 30. Uso de Cookies | 50 |
| Ejercicio | Avanzado | 31. Web Paint | 48 |
| Laboratorio | Fundamentos | Lab 01 · Variables y tipos | 01 |
| Laboratorio | Fundamentos | Lab 02 · Condiciones y colecciones | 12 |
| Laboratorio | Fundamentos | Lab 03 · DOM y construcción segura | 18 |
| Laboratorio | Intermedio | Lab 05 · Eventos y entradas | 19 |
| Laboratorio | Intermedio | Lab 06 · Promesas, JSON y fetch | 37 |
| Laboratorio | Avanzado | Lab 09 · Persistencia con Local Storage | 49 |
| Proyecto | Fundamentos | 01. Calculator Pro | 12 |
| Proyecto | Fundamentos | 02. Object-Oriented RPG | 16 |
| Proyecto | Intermedio | 03. Student Manager | 19 |
| Proyecto | Intermedio | 04. Inventory Manager | 35 |
| Proyecto | Intermedio | 05. Finanzas APP | 35 |
| Proyecto | Intermedio | 06. Appointment Scheduler | 21 |
| Proyecto | Intermedio | 07. Quiz Técnico | 19 |
| Proyecto | Intermedio | 08. Algorithm Visualizer | 11 |
| Proyecto | Intermedio | 09. Mini E-Commerce | 37 |
| Proyecto | Intermedio | 10. Buscador de Películas | 37 |
| Proyecto | Intermedio | 11. GitHub Profile Explorer | 37 |
| Proyecto | Intermedio | 12. Data Analytics Studio | 35 |
| Proyecto | Avanzado | 13. Tablero Kanban | 49 |
| Proyecto | Avanzado | 14. Notes Workspace | 49 |
| Proyecto | Avanzado | 15. Spreadsheet Lite | 49 |
| Proyecto | Avanzado | 16. Offline Productivity PWA | 57 |
| Evaluación | Fundamentos | Evaluación de Fundamentos | 18 (acumulativa del nivel) |
| Evaluación | Intermedio | Evaluación de Intermedio | 40 (acumulativa del nivel) |
| Evaluación | Avanzado | Evaluación de Avanzado | 60 (acumulativa del nivel) |
| Ejercicio | Fundamentos | 12A. Configuración Segura (?? y ?.) | 02 |
| Ejercicio | Intermedio | 22A. Herencia por Prototipos | 20 |
| Ejercicio | Intermedio | 22B. Temporizadores Seguros | 31 |
| Ejercicio | Avanzado | 31A. Medios y Visibilidad | 42, 43 |
| Ejercicio | Avanzado | 31B. Historial SPA | 44 |
| Ejercicio | Avanzado | 31C. Workers y XSS | 55 |
| Laboratorio | Fundamentos | Lab 04 · Operadores y coerción | 02, 12 |
| Laboratorio | Intermedio | Lab 07 · Validación RegExp | 23 |
| Laboratorio | Intermedio | Lab 08 · Migración XHR a Fetch | 31, 37, 38, 40 |
| Laboratorio | Avanzado | Lab 10 · Memoización y rendimiento | 41 |
| Laboratorio | Avanzado | Lab 11 · Canvas y archivos | 47, 48 |
| Laboratorio | Avanzado | Lab 12 · Caché y Service Worker | 51, 56, 57 |

## Conciliación de rutas físicas y curriculares

Migración ejecutada en `8841153e` conservando `progressKey` históricos, enlaces relativos, `JAVASCRIPT/index.html`, `courses.js`, `catalog.json`, mapeo en `check-template-contract.cjs` y vistas de compatibilidad con `legacy-route.js` en las nueve ubicaciones anteriores. `JAVASCRIPT/Documentacion/docs-data.js` se regeneró con las `70` guías `.md`.

| Módulo | Ruta histórica (con enlace `legacy-route.js`) | Ruta canónica vigente |
|---|---|---|
| 05 | `JAVASCRIPT/Avanzado/01. Modo Estricto/index.html` | `JAVASCRIPT/Fundamentos/01. Modo Estricto/index.html` |
| 07 | `JAVASCRIPT/Intermedio/07. Switch/index.html` | `JAVASCRIPT/Fundamentos/07. Switch/index.html` |
| 08 | `JAVASCRIPT/Avanzado/02. Operador Ternario/index.html` | `JAVASCRIPT/Fundamentos/02. Operador Ternario/index.html` |
| 13 | `JAVASCRIPT/Avanzado/03. Funciones Flecha/index.html` | `JAVASCRIPT/Fundamentos/03. Funciones Flecha/index.html` |
| 17 | `JAVASCRIPT/Intermedio/20. Pestañas DevTools/index.html` | `JAVASCRIPT/Fundamentos/20. Pestañas DevTools/index.html` |
| 20 | `JAVASCRIPT/Avanzado/04. Prototipos/index.html` | `JAVASCRIPT/Intermedio/04. Prototipos/index.html` |
| 21 | `JAVASCRIPT/Avanzado/06. Objeto Date/index.html` | `JAVASCRIPT/Intermedio/06. Objeto Date/index.html` |
| 27 | `JAVASCRIPT/Avanzado/07. Objeto Screen/index.html` | `JAVASCRIPT/Intermedio/07. Objeto Screen/index.html` |
| 28 | `JAVASCRIPT/Avanzado/08. Navigator/index.html` | `JAVASCRIPT/Intermedio/08. Navigator/index.html` |

### Apuntes trasladados

| Módulo | Ruta histórica | Ruta canónica vigente |
|---|---|---|
| 05 | `JAVASCRIPT/Documentacion/apuntes/Avanzado/MODO ESTRICTO.md` | `JAVASCRIPT/Documentacion/apuntes/Fundamentos/MODO ESTRICTO.md` |
| 07 | `JAVASCRIPT/Documentacion/apuntes/Intermedio/SWITCH.md` | `JAVASCRIPT/Documentacion/apuntes/Fundamentos/SWITCH.md` |
| 08 | `JAVASCRIPT/Documentacion/apuntes/Avanzado/OPERADOR TERNARIO.md` | `JAVASCRIPT/Documentacion/apuntes/Fundamentos/OPERADOR TERNARIO.md` |
| 11 | `JAVASCRIPT/Documentacion/apuntes/FOR.md` | `JAVASCRIPT/Documentacion/apuntes/Fundamentos/FOR.md` |
| 13 | `JAVASCRIPT/Documentacion/apuntes/Avanzado/FUNCIONES FLECHA.md` | `JAVASCRIPT/Documentacion/apuntes/Fundamentos/FUNCIONES FLECHA.md` |
| 17 | `JAVASCRIPT/Documentacion/apuntes/Intermedio/PESTAÑA CONSOLA.md` | `JAVASCRIPT/Documentacion/apuntes/Fundamentos/PESTAÑA CONSOLA.md` |
| 17 | `JAVASCRIPT/Documentacion/apuntes/Intermedio/PESTAÑA ELEMENTS.md` | `JAVASCRIPT/Documentacion/apuntes/Fundamentos/PESTAÑA ELEMENTS.md` |
| 17 | `JAVASCRIPT/Documentacion/apuntes/Intermedio/PESTAÑA SOURCES.md` | `JAVASCRIPT/Documentacion/apuntes/Fundamentos/PESTAÑA SOURCES.md` |
| 17 | `JAVASCRIPT/Documentacion/apuntes/Intermedio/PESTAÑA NETWORK.md` | `JAVASCRIPT/Documentacion/apuntes/Fundamentos/PESTAÑA NETWORK.md` |
| 17 | `JAVASCRIPT/Documentacion/apuntes/Intermedio/PESTAÑA TIMELINE.md` | `JAVASCRIPT/Documentacion/apuntes/Fundamentos/PESTAÑA TIMELINE.md` |
| 17 | `JAVASCRIPT/Documentacion/apuntes/Intermedio/PESTAÑA APPLICATION.md` | `JAVASCRIPT/Documentacion/apuntes/Fundamentos/PESTAÑA APPLICATION.md` |
| 20 | `JAVASCRIPT/Documentacion/apuntes/Avanzado/PROTOTIPOS.md` | `JAVASCRIPT/Documentacion/apuntes/Intermedio/PROTOTIPOS.md` |
| 21 | `JAVASCRIPT/Documentacion/apuntes/Avanzado/OBJETO DATE.md` | `JAVASCRIPT/Documentacion/apuntes/Intermedio/OBJETO DATE.md` |
| 27 | `JAVASCRIPT/Documentacion/apuntes/Avanzado/OBJETO SCREEN.md` | `JAVASCRIPT/Documentacion/apuntes/Intermedio/OBJETO SCREEN.md` |
| 28 | `JAVASCRIPT/Documentacion/apuntes/Avanzado/OBJETO NAVIGATOR.md` | `JAVASCRIPT/Documentacion/apuntes/Intermedio/OBJETO NAVIGATOR.md` |
| 31 | `JAVASCRIPT/Documentacion/apuntes/TEMPORIZADORES.md` | `JAVASCRIPT/Documentacion/apuntes/Intermedio/TEMPORIZADORES.md` |

## Estado de hallazgos (Histórico vs Corregido vs Pendiente)

- **Inventario verificado:** `57` módulos (`18` Fundamentos, `22` Intermedio, `17` Avanzado), `70` apuntes asociados en `docs-data.js` (todos con referencias oficiales MDN/ECMAScript), `37` ejercicios (`4` niveles `<details>` individualizados), `12` laboratorios (`4` Fundamentos, `4` Intermedio, `4` Avanzado, con pasos en Git Bash y `4` niveles `<details>`), `16` proyectos (`rubrica.json` + `documentacion/` con modalidades `Guiada`, `Semiguiada` y `Autónoma`) y `3` evaluaciones (`21` + `25` + `20` = `66` preguntas incluyendo lectura de código, predicción y diagnóstico).
- **Corregido:**
  - Reorganización física de los `9` módulos y `16` apuntes manteniendo `progressKey` y rutas `legacy-route.js` (`8841153e`).
  - Retirados los `18` CSS locales sin dependencias activas (`8841153e`).
  - Documentados los `133` archivos `.js` propios con equivalencia de tokens JS, sincronizados `6` conteos de diapositivas (`13`) y eliminados `37` comentarios obsoletos de audio (`fe9f4e29`, `40c972df`, `fbe72a7b`).
  - Añadidas notas de alcance progresivo en `01. Modo Estricto`, `03. Funciones Flecha` y `03. Concatenacion` (`ee8a24e5`).
  - Corregida la lógica y pistas de los ejercicios `02 Fiesta y Entrada`, `03 Asistencia` (`10 %` = `3` faltas máx. en `30` días), `14 Mostrar Datos Web` (vinculado a M25 `Location`) y `17 Promedio de Notas` (`3` notas), con pruebas de regresión en `scripts/academy.test.cjs` (`788ac962`).
  - Enriquecidas las `5` guías breves y regenerado `docs-data.js` (`40c972df`).
- **Pendiente exclusivamente humano:** Aceptación visual final, verificación con Narrador de Windows y confirmación manual por el propietario en GitHub Pages.

## Conciliación del objetivo histórico de 60 módulos — 2026-12-12

En `3bfec4f22fc1ebc7f6d3eecff4f61940392fdae0`, `JAVASCRIPT/index.html` contiene 57 tarjetas con claves de progreso (18 Fundamentos, 22 Intermedio, 17 Avanzado), coincidentes con el inventario de esta matriz. El objetivo histórico de 60 no equivale a tres módulos identificados como ausentes: queda pendiente contrastar el inventario original, las rutas de compatibilidad y las competencias no cubiertas. No se inventan módulos para alcanzar una cifra. No se declara cerrado el hallazgo.

## Contraste de competencias candidatas — 2026-12-12

Rol: IA pedagógica y auditora. Base `094423350b5469b7726cc59b2567c3db8322abea`. Se conserva V1.0 y el objetivo histórico de 60 módulos, sin equiparar apuntes a módulos publicados.

| Competencia | Evidencia documental existente | Decisión provisional | Evidencia práctica requerida |
|---|---|---|---|
| Módulos ES | `JAVASCRIPT/Documentacion/apuntes/Intermedio/MODULOS ES Y ESTADO.md` | Reutilizar contenido, determinar ubicación tras funciones y objetos | Importar/exportar funciones desde archivos distintos; comprobar errores de ruta y separación de estado y vista |
| Desestructuración, spread y rest | `JAVASCRIPT/Documentacion/apuntes/Fundamentos/OBJETOS Y DESESTRUCTURACION.md` y `FUNCIONES.md` | Reutilizar contenido tras arrays y objetos | Predecir mutación de referencias anidadas, distinguir copia superficial y parámetros rest |
| Closures y alcance léxico | `JAVASCRIPT/Documentacion/apuntes/Fundamentos/FUNCIONES.md`, sección 5 | Profundizar tras funciones; contrastar alcance y contexto sin confundir closure con this | Crear dos contadores independientes y explicar persistencia del entorno léxico |

Las tres competencias tienen presencia documental comprobada; no se certifica su dominio ni se identifican como los tres módulos históricos ausentes. Pendiente contrastar inventario histórico, presentaciones, prácticas, evaluaciones y navegación. Mantener 57 como recuento registrado hasta verificar el catálogo vigente y resolver la discrepancia. La validación visual y Narrador de Windows requieren evidencia humana; CI y Pages deben corresponder al SHA definitivo. No se autoriza cierre ni pull definitivo con este registro.

## Ampliación de evaluación de competencias — 2026-12-12

Base `25c5ce69920341e589c351666c4f98eaa836db96`. Se incorporan cuatro preguntas acumulativas con retroalimentación: Fundamentos 22 (closures), 23 (copia superficial); Intermedio 26 (importación nombrada), 27 (actualización inmutable). Se preservan las 66 preguntas históricas; nuevo total 70 (23/27/20). Validación estructural local: numeración consecutiva y grupos de respuesta independientes; pendiente CI, navegador y evidencia humana. No cambia el recuento de módulos ni el estándar V1.0.

## Conciliación con temario frontend del propietario — 2026-12-12

Base `16d5d994f6406cefafa609f8f7bff6d5dbbeacb8`. Bloques 11–16 contrastados con el inventario de 57 módulos. No se elimina contenido ni se cierra artificialmente el objetivo histórico de 60.

| Bloque | Cobertura curricular | Contraste práctico pendiente |
|---|---|---|
| JS básico | 01–04, 02 operadores y coerción | Hola mundo, comentarios, casting explícito, suma, cociente/residuo, precio de venta; comprobar Calculator Pro y ejercicios existentes antes de duplicar |
| Control y arrays | 06–11 | Condiciones anidadas, else-if, switch, ternario, while, break/continue; descuento de restaurante por tramos y recorrido de arrays |
| Funciones | 12–14 | Parámetros/rest/default, retorno, recursión con caso base, palíndromo y primalidad; comprobar ejemplos existentes |
| DOM | 18–19; guía Módulos ES y Estado | Área de cuadrado, separación lógica/vista, patrón módulo y exports, click, minificación como herramienta avanzada |
| POO | 16, 20 | Objetos literales, constructores, clases, herencia, encapsulamiento y estáticos; comparar RPG existente |
| Webpack y Babel | Candidato a ampliación posterior a módulos ES y fundamentos npm | Entradas/salidas, HTML, servidor dev, CSS global, imágenes, modo producción, Babel y objetivos de navegador; laboratorio aislado de la infraestructura de academia |

Webpack/Babel se plantean como herramientas del estudiante, no como dependencias obligatorias de la plataforma. Mantener JavaScript Vanilla; contrastar Vite como alternativa sin sustituir Webpack solicitado. Verificar documentación oficial vigente durante implementación, versiones reproducibles y build real. Mantener todos los temas avanzados existentes y las 70 preguntas actuales. Pendiente identificar si las ampliaciones requieren módulos propios y actualizar registros, catálogo, rutas, evaluaciones y CI. No se certifica el curso por este contraste.

## Conciliación vigente — 2026-12-19

Base `aa861287ed35cc49d2b3cedbe1b9550792ae3c1d`. Las 57 entradas históricas se conservan; las tres ampliaciones publicadas son nuevas competencias, no módulos históricos recuperados. Inventario vigente: 60 (18/22/20), 70 guías y 73 preguntas (23/27/23). Las cifras anteriores se conservan como evidencia histórica.

| Módulo | Ruta canónica y clave de progreso (idénticas) | Guía asociada |
|---|---|---|
| 58 | `JAVASCRIPT/Avanzado/58. Copias y referencias/index.html` | OBJETOS Y DESESTRUCTURACION.md |
| 59 | `JAVASCRIPT/Avanzado/59. Modulos y cierres/index.html` | MODULOS ES Y ESTADO.md |
| 60 | `JAVASCRIPT/Avanzado/60. Pruebas de comportamiento/index.html` | TESTING Y ARQUITECTURA.md |

Rutas y claves contrastadas directamente con el índice y los atributos de las tres presentaciones. [CI #1328](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/50511796650) y [Pages #1055](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/50511796641) aprobadas para la base. Las preguntas avanzadas 21–23 amplían la evaluación; queda pendiente contrastar individualmente su correspondencia semántica. No se acredita dominio, Narrador ni aceptación humana. La revisión semántica V1.0 sigue pendiente.

## JS-DIAGNOSTICO-60 · 20 de diciembre de 2026

Cada guía termina con una práctica de predicción, contraste y transferencia. Para registrar una evidencia, conserva entrada, salida real, explicación del fallo y variante aplicada al proyecto. Los resultados de esta tabla son expectativas didácticas. La ejecución y el dominio requieren evidencia propia.

| Presentación | Fuente | Criterio observable |
|---|---|---|
| [01. Variables, scope y tipos](../../JAVASCRIPT/Fundamentos/01.%20Variables/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Fundamentos/VARIABLES.md) | La reasignación lanza TypeError. Usa let si el saldo debe cambiar. |
| [02. Operadores](../../JAVASCRIPT/Fundamentos/02.%20Operadores/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Fundamentos/OPERADORES.md) | OR sustituye cero por 10 y nullish conserva 0; null/undefined usan 10. Contrasta también igualdad estricta y coerción. |
| [03. Concatenación](../../JAVASCRIPT/Fundamentos/03.%20Concatenacion/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Fundamentos/CONCATENACION.md) | Resultan "54" y "234" por la evaluación de izquierda a derecha. |
| [04. Consola y depuración](../../JAVASCRIPT/Fundamentos/12.%20Console.log/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Fundamentos/CONSOLE.LOG.md) | Los tipos number y string permiten detectar una entrada de texto. |
| [05. Modo estricto](../../JAVASCRIPT/Fundamentos/01.%20Modo%20Estricto/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Fundamentos/MODO%20ESTRICTO.md) | ReferenceError indica que falta declararla. Repite con let. |
| [06. Condicionales](../../JAVASCRIPT/Fundamentos/04.%20Condicionales/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Fundamentos/CONDICIONALES.md) | El límite queda fuera. Usa >= y comprueba 17, 18 y 19. |
| [07. Switch](../../JAVASCRIPT/Fundamentos/07.%20Switch/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Fundamentos/SWITCH.md) | Se ejecuta default. Normaliza el tipo antes del switch. |
| [08. Operador ternario](../../JAVASCRIPT/Fundamentos/02.%20Operador%20Ternario/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Fundamentos/OPERADOR%20TERNARIO.md) | Devuelve "sí". Una comparación > 0 expresa el requisito. |
| [09. Arrays](../../JAVASCRIPT/Fundamentos/05.%20Arrays/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Fundamentos/ARRAYS.md) | Obtienes undefined. El índice correcto es length - 1. |
| [10. Bucles](../../JAVASCRIPT/Fundamentos/06.%20Bucles/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Fundamentos/BUCLES.md) | Entra con 3, 2 y 1. Sin decremento el ciclo no termina. |
| [11. For](../../JAVASCRIPT/Fundamentos/07.%20For/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Fundamentos/FOR.md) | Hay tres iteraciones. Usa < para evitar una lectura extra. |
| [12. Funciones](../../JAVASCRIPT/Fundamentos/08.%20Funciones/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Fundamentos/FUNCIONES.md) | Sin return el resultado es undefined y no sirve para sumar. |
| [13. Funciones flecha](../../JAVASCRIPT/Fundamentos/03.%20Funciones%20Flecha/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Fundamentos/FUNCIONES%20FLECHA.md) | La primera devuelve undefined. La segunda devuelve 6. |
| [14. Cadenas y métodos](../../JAVASCRIPT/Fundamentos/10.%20Cadenas%28Metodos%29/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Fundamentos/METODOS%20DE%20CADENA.md) | El original conserva los espacios. Guarda el valor retornado. |
| [15. Objeto Math](../../JAVASCRIPT/Fundamentos/11.%20Math/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Fundamentos/MATH.md) | Obtienes -2 y -1. Solo trunc aproxima siempre hacia cero. |
| [16. Programación orientada a objetos](../../JAVASCRIPT/Fundamentos/09.%20POO/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Fundamentos/POO.md) | La segunda conserva su saldo. Si cambia, busca estado compartido. |
| [17. Herramientas DevTools](../../JAVASCRIPT/Fundamentos/20.%20Pesta%C3%B1as%20DevTools/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Fundamentos/PESTA%C3%91A%20CONSOLA.md) | Inspeccionar los tipos explica "32". Con conversión numérica se obtiene 5. |
| [18. DOM](../../JAVASCRIPT/Fundamentos/13.%20Dom/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Fundamentos/DOM.md) | El selector devuelve null. Comprueba el id y el momento de carga. |
| [19. Eventos](../../JAVASCRIPT/Intermedio/06.%20Eventos/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/EVENTOS.md) | target identifica el icono y currentTarget el botón durante el manejo. |
| [20. Prototipos](../../JAVASCRIPT/Intermedio/04.%20Prototipos/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/PROTOTIPOS.md) | La lectura vuelve al valor heredado. Verifica con Object.hasOwn. |
| [21. Objeto Date](../../JAVASCRIPT/Intermedio/06.%20Objeto%20Date/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/OBJETO%20DATE.md) | Devuelve 1 para febrero. El mes empieza en cero. |
| [22. Try/catch y errores](../../JAVASCRIPT/Intermedio/08.%20Try-Catch/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/TRY-CATCH.md) | Se ejecutan ambos en ese orden. Relanza si no puedes recuperar la operación. |
| [23. Expresiones regulares](../../JAVASCRIPT/Intermedio/14.%20Expresiones%20Regulares/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/EXPRESIONES%20REGULARES.md) | Sí. Usa /^[0-9]+$/ para exigir solo dígitos en una entrada de una línea. |
| [24. Window](../../JAVASCRIPT/Intermedio/01.%20Window/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/WINDOW.md) | Si recibes null, ofrece un enlace y evita acceder a la ventana. |
| [25. Location](../../JAVASCRIPT/Intermedio/03.%20Location/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/LOCATION.md) | Obtienes ?q=azul y #lista. El fragmento no es parte de la consulta. |
| [26. Screen y Scroll](../../JAVASCRIPT/Intermedio/04.%20Screen%20y%20Scroll/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/SCREEN%20Y%20SCROLL.md) | scrollY cambia y screen.height permanece estable en la misma pantalla. |
| [27. Objeto Screen](../../JAVASCRIPT/Intermedio/07.%20Objeto%20Screen/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/OBJETO%20SCREEN.md) | Cambia el área visible aunque la pantalla sea la misma. |
| [28. Navigator](../../JAVASCRIPT/Intermedio/08.%20Navigator/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/OBJETO%20NAVIGATOR.md) | onLine puede ser true. Gestiona también el fallo de la petición. |
| [29. Objetos Barprop](../../JAVASCRIPT/Intermedio/02.%20Objetos%20Barprop/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/OBJETOS%20BARPROP.md) | Un booleano no indica cuántos píxeles ocupa la barra. Mide el área visible. |
| [30. Resize y Move](../../JAVASCRIPT/Intermedio/05.%20Resize%20y%20Move/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/RESIZE%20Y%20MOVE.md) | El navegador puede ignorarlo. Adapta el diseño al tamaño observado. |
| [31. Temporizadores](../../JAVASCRIPT/Intermedio/09.%20Temporizadores/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/TEMPORIZADORES.md) | Primero aparece el mensaje. El retraso mínimo no garantiza una hora exacta. |
| [32. Callbacks](../../JAVASCRIPT/Intermedio/10.%20Callbacks/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/CALLBACKS.md) | La segunda forma invoca de inmediato y entrega su retorno. |
| [33. Promesas](../../JAVASCRIPT/Intermedio/11.%20Promesas/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/PROMESAS.md) | Recibe 2. Al quitar el retorno de un bloque recibe undefined. |
| [34. Async y await](../../JAVASCRIPT/Intermedio/12.%20Async%20y%20Await/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/ASYNC%20Y%20AWAIT.md) | El rechazo llega a catch. Comprueba qué ocurre si omites await y no retornas la promesa. |
| [35. Datos estructurados (JSON)](../../JAVASCRIPT/Intermedio/13.%20Datos%20Estructurados%20%28JSON%29/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/DATOS%20ESTRUCTURADOS%20%28JSON%29.md) | Solo queda b con null. Valida los campos antes de guardar. |
| [36. Peticiones HTTP](../../JAVASCRIPT/Intermedio/15.%20Peticiones%20HTTP/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/PETICIONES%20HTTP.md) | 204 indica éxito sin contenido. 404 señala un recurso ausente. |
| [37. Fetch](../../JAVASCRIPT/Intermedio/17.%20Fetch/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/FETCH.md) | La promesa puede resolverse con ok falso. Verifica el estado antes de mostrar datos. |
| [38. Ajax (XMLHttpRequest)](../../JAVASCRIPT/Intermedio/16.%20Ajax/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/AJAX.md) | load permite leer la respuesta. Inspecciona status para clasificar el fallo. |
| [39. Librería Axios](../../JAVASCRIPT/Intermedio/18.%20Libreria%20Axios/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/AXIOS.md) | El primero incluye error.response. La desconexión puede dejarlo ausente. |
| [40. Código obsoleto](../../JAVASCRIPT/Intermedio/19.%20Codigo%20Obsoleto/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/CODIGO%20OBSOLETO.md) | Debe ejecutarse una vez. Si se duplica, revisa si quedó el manejador anterior. |
| [41. Memoización](../../JAVASCRIPT/Avanzado/05.%20Memoization/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Avanzado/MEMOIZATION.md) | FIFO recalcula A. LRU habría expulsado B al insertar C. |
| [42. matchMedia](../../JAVASCRIPT/Avanzado/09.%20Matchmedia/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Avanzado/MATCHMEDIA.md) | Lee matches al iniciar. Esperar solo change deja la vista inicial sin configurar. |
| [43. Visibility Change](../../JAVASCRIPT/Avanzado/10.%20Visibility%20Change/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Avanzado/VISIBILITY%20CHANGE.md) | Al volver debe quedar un único intervalo. Cancela el anterior al ocultar. |
| [44. Historial](../../JAVASCRIPT/Avanzado/11.%20Historial/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Avanzado/HISTORIAL.md) | La inserción no dispara popstate. La navegación al estado anterior sí puede hacerlo. |
| [45. Geolocalización](../../JAVASCRIPT/Avanzado/12.%20Geolocalization/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Avanzado/GEOLOCALIZACI%C3%93N.md) | El error de permiso debe permitir ingresar la ciudad manualmente. |
| [46. Drag & Drop](../../JAVASCRIPT/Avanzado/13.%20Drag%20%26%20Drop/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Avanzado/DRAG%20%26%20DROP.md) | Para habilitar drop cancela el comportamiento predeterminado de dragover. |
| [47. File Reader](../../JAVASCRIPT/Avanzado/14.%20File%20Reader/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Avanzado/FILE%20READER.md) | Antes vale null. En load contiene el texto si la lectura tuvo éxito. |
| [48. Canvas](../../JAVASCRIPT/Avanzado/15.%20Canvas/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Avanzado/CANVAS.md) | El búfer se limpia. Conserva los datos necesarios para redibujar. |
| [49. Local Storage](../../JAVASCRIPT/Avanzado/16.%20Local%20Storage/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Avanzado/LOCALSTORAGE.md) | La cadena "false" es verdadera en contexto booleano. Recupera el booleano con JSON.parse. |
| [50. Cookies](../../JAVASCRIPT/Avanzado/17.%20Cookies/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Avanzado/COOKIES.md) | Puede persistir la original. Usa el mismo nombre, dominio y ruta. |
| [51. IndexedDB](../../JAVASCRIPT/Avanzado/18.%20IndexedDB/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Avanzado/INDEXEDDB.md) | El éxito de la solicitud no confirma la transacción. Espera complete. |
| [52. Intersection Observer](../../JAVASCRIPT/Avanzado/19.%20Intersection%20Observer/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Avanzado/INTERSECTION%20OBSERVER.md) | La primera notificación puede indicar isIntersecting falso. Compruébalo antes de cargar. |
| [53. APIs](../../JAVASCRIPT/Avanzado/20.%20Apis/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Avanzado/APIs.md) | Ofrece selección y copia manual. Si existe, contempla también un rechazo. |
| [54. Notifications](../../JAVASCRIPT/Avanzado/22.%20Notifications/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Avanzado/NOTIFICATIONS.md) | Evita insistir y ofrece avisos visibles dentro de la página. |
| [55. Web Workers](../../JAVASCRIPT/Avanzado/23.%20Web%20Workers/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Avanzado/WEB%20WORKERS.md) | El original conserva su valor. Comunica el resultado con postMessage. |
| [56. Cache](../../JAVASCRIPT/Avanzado/21.%20Cache/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Avanzado/CACHE.md) | Se resuelve con undefined. Define una alternativa de red o una vista sin conexión. |
| [57. Service Workers](../../JAVASCRIPT/Avanzado/24.%20Service%20Workers/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Avanzado/SERVICE%20WORKERS.md) | Puede seguir sin controlador hasta la siguiente navegación. Comprueba controller. |
| [58. Actualización inmutable de objetos](../../JAVASCRIPT/Avanzado/58.%20Copias%20y%20referencias/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Fundamentos/OBJETOS%20Y%20DESESTRUCTURACION.md) | Ambos comparten dirección. Copia también esa rama para conservar el historial. |
| [59. Módulos ES y cierres léxicos](../../JAVASCRIPT/Avanzado/59.%20Modulos%20y%20cierres/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/MODULOS%20ES%20Y%20ESTADO.md) | Esperas 1, 2, 1. Un 3 final revela estado compartido fuera de la fábrica. |
| [60. Pruebas de comportamiento y dependencias](../../JAVASCRIPT/Avanzado/60.%20Pruebas%20de%20comportamiento/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/TESTING%20Y%20ARQUITECTURA.md) | Espera 21 y la propagación del error. Comprueba por separado la conexión al proveedor real. |

### Acta de Narrador de Windows

Registrar SHA, versión de Windows y navegador, fecha, responsable, ruta, acción, anuncio literal, resultado y cualquier incidencia. Iniciar Narrador con Windows + Ctrl + Entrar. Recorrer con teclado desde el portal hasta la presentación, abrir la guía, leer la práctica y volver. Comprobar identificación del módulo, encabezados, nombres y estados de controles, orden del foco, cierre con Escape y retorno al activador. En ejercicios y evaluaciones comprobar anuncios de error, acierto y reinicio. Registrar la transición de nivel y la salida del curso. Adjuntar los resultados a la revisión existente antes de firmar.

#### JS-NARRADOR-01 · 2026-12-20

- [x] El propietario confirmó con Narrador de Windows la lectura del contenido, la navegación con teclado y el retorno del foco al botón de documentación al cerrar con Escape en «Variables, scope y tipos». Recorrido aprobado sin incidencias comunicadas. No se requirió corrección.
- Referencia publicada [c123830](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/commit/c123830e1aadedd5ad04effb490b53f1650ca3f2) con [CI aprobada](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/50587290455) y Pages aprobado. El propietario no indicó SHA local, versiones del sistema o navegador ni transcripción literal.
- [ ] Pendientes los anuncios de ejercicios y evaluaciones, las transiciones entre niveles, la salida del curso y las evidencias de dominio. Certificación V1.0 abierta.

## Transferencia y evaluación de JavaScript

Trabaja desde la actividad enlazada. Cada fila propone una variante para resolver sin mirar la solución. Cuando la actividad pertenece a un nivel anterior, retómala después de estudiar el tema indicado. Las extensiones de ubicación y notificaciones se simulan en la agenda sin permisos reales. Una pregunta comprueba una parte del tema. La tarea permite observar su aplicación.

| Tema | Actividad de partida | Prueba de transferencia | Evaluación y pregunta |
|---|---|---|---|
| [01. Variables, scope y tipos](../../JAVASCRIPT/Fundamentos/01.%20Variables/index.html) | [Lab 01 · Variables y tipos](../../JAVASCRIPT/Laboratorios/Fundamentos/01-variables-y-tipos/index.html) | Reasigna una nota y explica por qué su identificador permanece constante. | [fundamentos · 1](../../JAVASCRIPT/Evaluaciones/fundamentos.html) |
| [02. Operadores](../../JAVASCRIPT/Fundamentos/02.%20Operadores/index.html) | [Lab 04 · Operadores y coerción](../../JAVASCRIPT/Laboratorios/Fundamentos/04-operadores-coercion-funciones/index.html) | Compara descuento cero y descuento ausente sin perder el cero. | [fundamentos · 2](../../JAVASCRIPT/Evaluaciones/fundamentos.html) |
| [03. Concatenación](../../JAVASCRIPT/Fundamentos/03.%20Concatenacion/index.html) | [01. Helados y Precios](../../JAVASCRIPT/Ejercicios/Fundamentos/01%20Helados%20y%20Precios/index.html) | Forma un recibo con precio y cambio. Suma antes de concatenar la moneda. | [fundamentos · 3](../../JAVASCRIPT/Evaluaciones/fundamentos.html) |
| [04. Consola y depuración](../../JAVASCRIPT/Fundamentos/12.%20Console.log/index.html) | [10. Nota Final Consola](../../JAVASCRIPT/Ejercicios/Fundamentos/10%20Nota%20Final%20Consola/index.html) | Registra valor y tipo de la nota antes y después de convertirla. | [fundamentos · 4](../../JAVASCRIPT/Evaluaciones/fundamentos.html) |
| [05. Modo estricto](../../JAVASCRIPT/Fundamentos/01.%20Modo%20Estricto/index.html) | [Lab 01 · Variables y tipos](../../JAVASCRIPT/Laboratorios/Fundamentos/01-variables-y-tipos/index.html) | Ejecuta el ejemplo en modo estricto y captura el nombre de una variable mal escrita. | [fundamentos · 5](../../JAVASCRIPT/Evaluaciones/fundamentos.html) |
| [06. Condicionales](../../JAVASCRIPT/Fundamentos/04.%20Condicionales/index.html) | [02. Fiesta y Entrada](../../JAVASCRIPT/Ejercicios/Fundamentos/02%20Fiesta%20y%20Entrada/index.html) | Prueba la edad mínima y los dos valores vecinos. | [fundamentos · 6](../../JAVASCRIPT/Evaluaciones/fundamentos.html) |
| [07. Switch](../../JAVASCRIPT/Fundamentos/07.%20Switch/index.html) | [04. Calculadora Básica](../../JAVASCRIPT/Ejercicios/Fundamentos/04%20Calculadora%20B%C3%A1sica/index.html) | Añade una operación desconocida y evita que ejecute otra rama. | [fundamentos · 7](../../JAVASCRIPT/Evaluaciones/fundamentos.html) |
| [08. Operador ternario](../../JAVASCRIPT/Fundamentos/02.%20Operador%20Ternario/index.html) | [01. Helados y Precios](../../JAVASCRIPT/Ejercicios/Fundamentos/01%20Helados%20y%20Precios/index.html) | Muestra si alcanza el dinero con un ternario y conserva la igualdad. | [fundamentos · 8](../../JAVASCRIPT/Evaluaciones/fundamentos.html) |
| [09. Arrays](../../JAVASCRIPT/Fundamentos/05.%20Arrays/index.html) | [03. Control de Asistencia](../../JAVASCRIPT/Ejercicios/Fundamentos/03%20Asistencia/index.html) | Obtén la última asistencia sin leer una posición inexistente. | [fundamentos · 9](../../JAVASCRIPT/Evaluaciones/fundamentos.html) |
| [10. Bucles](../../JAVASCRIPT/Fundamentos/06.%20Bucles/index.html) | [Lab 02 · Condiciones y colecciones](../../JAVASCRIPT/Laboratorios/Fundamentos/02-condiciones-y-colecciones/index.html) | Detén la búsqueda al primer dato válido y explica el caso de colección vacía. | [fundamentos · 10](../../JAVASCRIPT/Evaluaciones/fundamentos.html) |
| [11. For](../../JAVASCRIPT/Fundamentos/07.%20For/index.html) | [03. Control de Asistencia](../../JAVASCRIPT/Ejercicios/Fundamentos/03%20Asistencia/index.html) | Recorre tres días y demuestra con los índices que visitas cada día una vez. | [fundamentos · 11](../../JAVASCRIPT/Evaluaciones/fundamentos.html) |
| [12. Funciones](../../JAVASCRIPT/Fundamentos/08.%20Funciones/index.html) | [04. Calculadora Básica](../../JAVASCRIPT/Ejercicios/Fundamentos/04%20Calculadora%20B%C3%A1sica/index.html) | Separa el cálculo de la impresión y reutiliza el retorno en una segunda operación. | [fundamentos · 12](../../JAVASCRIPT/Evaluaciones/fundamentos.html) |
| [13. Funciones flecha](../../JAVASCRIPT/Fundamentos/03.%20Funciones%20Flecha/index.html) | [Lab 04 · Operadores y coerción](../../JAVASCRIPT/Laboratorios/Fundamentos/04-operadores-coercion-funciones/index.html) | Reescribe una función pura como flecha y compara ambos retornos. | [fundamentos · 13](../../JAVASCRIPT/Evaluaciones/fundamentos.html) |
| [14. Cadenas y métodos](../../JAVASCRIPT/Fundamentos/10.%20Cadenas%28Metodos%29/index.html) | [08. Materias y Profesores](../../JAVASCRIPT/Ejercicios/Fundamentos/08%20Materias%20y%20Profesores/index.html) | Elimina espacios en la consulta sin alterar el nombre almacenado. | [fundamentos · 14](../../JAVASCRIPT/Evaluaciones/fundamentos.html) |
| [15. Objeto Math](../../JAVASCRIPT/Fundamentos/11.%20Math/index.html) | [07. Calculadora Avanzada](../../JAVASCRIPT/Ejercicios/Fundamentos/07%20Calculadora%20Avanzada/index.html) | Contrasta raíz de cero y de un negativo. Trata NaN explícitamente. | [fundamentos · 15](../../JAVASCRIPT/Evaluaciones/fundamentos.html) |
| [16. Programación orientada a objetos](../../JAVASCRIPT/Fundamentos/09.%20POO/index.html) | [05. Celular Nuevo (POO)](../../JAVASCRIPT/Ejercicios/Fundamentos/05%20Celular%20Nuevo/index.html) | Crea dos celulares y cambia el estado de uno sin modificar el otro. | [fundamentos · 16](../../JAVASCRIPT/Evaluaciones/fundamentos.html) |
| [17. Herramientas DevTools](../../JAVASCRIPT/Fundamentos/20.%20Pesta%C3%B1as%20DevTools/index.html) | [04. Calculadora Básica](../../JAVASCRIPT/Ejercicios/Fundamentos/04%20Calculadora%20B%C3%A1sica/index.html) | Usa un punto de interrupción para localizar una suma que concatena texto. | [fundamentos · 17](../../JAVASCRIPT/Evaluaciones/fundamentos.html) |
| [18. DOM](../../JAVASCRIPT/Fundamentos/13.%20Dom/index.html) | [Lab 03 · DOM y construcción segura](../../JAVASCRIPT/Laboratorios/Fundamentos/03-dom-y-seleccion/index.html) | Inserta la cadena &lt;b>Hola&lt;/b> como texto y verifica que no se crea una etiqueta. | [fundamentos · 18](../../JAVASCRIPT/Evaluaciones/fundamentos.html) |
| [19. Eventos](../../JAVASCRIPT/Intermedio/06.%20Eventos/index.html) | [21. Delegación de Eventos y closest()](../../JAVASCRIPT/Ejercicios/Intermedio/09%20Delegacion%20de%20Eventos%20y%20Closest/index.html) | Pulsa el icono hijo y comprueba que solo se procesa la fila correspondiente. | [intermedio · 1](../../JAVASCRIPT/Evaluaciones/intermedio.html) |
| [20. Prototipos](../../JAVASCRIPT/Intermedio/04.%20Prototipos/index.html) | [22A. Herencia por Prototipos](../../JAVASCRIPT/Ejercicios/Intermedio/11%20Herencia%20por%20Prototipos/index.html) | Distingue un método heredado de una propiedad propia antes y después de sobrescribirla. | [intermedio · 2](../../JAVASCRIPT/Evaluaciones/intermedio.html) |
| [21. Objeto Date](../../JAVASCRIPT/Intermedio/06.%20Objeto%20Date/index.html) | [28. Reloj Digital con Objeto Date](../../JAVASCRIPT/Ejercicios/Avanzado/Reloj/index.html) | Fija una hora 09:05:03 y comprueba los tres ceros iniciales. | [intermedio · 3](../../JAVASCRIPT/Evaluaciones/intermedio.html) |
| [22. Try/catch y errores](../../JAVASCRIPT/Intermedio/08.%20Try-Catch/index.html) | [17. Promedio de Notas](../../JAVASCRIPT/Ejercicios/Intermedio/05%20Promedio%20de%20Notas%20Correcci%C3%B3n/index.html) | Separa el dato fuera de rango de una excepción inesperada que debe propagarse. | [intermedio · 4](../../JAVASCRIPT/Evaluaciones/intermedio.html) |
| [23. Expresiones regulares](../../JAVASCRIPT/Intermedio/14.%20Expresiones%20Regulares/index.html) | [Lab 07 · Validación RegExp](../../JAVASCRIPT/Laboratorios/Intermedio/07-regex-y-validacion/index.html) | Prueba una coincidencia parcial y otra completa. Justifica los anclajes. | [intermedio · 5](../../JAVASCRIPT/Evaluaciones/intermedio.html) |
| [24. Window](../../JAVASCRIPT/Intermedio/01.%20Window/index.html) | [14. Mostrar Datos Web](../../JAVASCRIPT/Ejercicios/Intermedio/02%20Mostrar%20Datos%20Web/index.html) | Compara el ancho interior con la pantalla al reducir la ventana. | [intermedio · 6](../../JAVASCRIPT/Evaluaciones/intermedio.html) |
| [25. Location](../../JAVASCRIPT/Intermedio/03.%20Location/index.html) | [14. Mostrar Datos Web](../../JAVASCRIPT/Ejercicios/Intermedio/02%20Mostrar%20Datos%20Web/index.html) | Separa protocolo, dominio, consulta y fragmento sin dividir la URL manualmente. | [intermedio · 7](../../JAVASCRIPT/Evaluaciones/intermedio.html) |
| [26. Screen y Scroll](../../JAVASCRIPT/Intermedio/04.%20Screen%20y%20Scroll/index.html) | [14. Mostrar Datos Web](../../JAVASCRIPT/Ejercicios/Intermedio/02%20Mostrar%20Datos%20Web/index.html) | Agrega una lectura de scrollY y distingue desplazamiento de resolución. | [intermedio · 8](../../JAVASCRIPT/Evaluaciones/intermedio.html) |
| [27. Objeto Screen](../../JAVASCRIPT/Intermedio/07.%20Objeto%20Screen/index.html) | [13. Comprar Computador](../../JAVASCRIPT/Ejercicios/Intermedio/01%20Comprar%20Computador/index.html) | Contrasta dimensiones CSS de pantalla y ventana. Explica por qué no prueban la resolución física. | [intermedio · 9](../../JAVASCRIPT/Evaluaciones/intermedio.html) |
| [28. Navigator](../../JAVASCRIPT/Intermedio/08.%20Navigator/index.html) | [13. Comprar Computador](../../JAVASCRIPT/Ejercicios/Intermedio/01%20Comprar%20Computador/index.html) | Añade una comprobación de idioma con alternativa si falta la preferencia. | [intermedio · 10](../../JAVASCRIPT/Evaluaciones/intermedio.html) |
| [29. Objetos Barprop](../../JAVASCRIPT/Intermedio/02.%20Objetos%20Barprop/index.html) | [14. Mostrar Datos Web](../../JAVASCRIPT/Ejercicios/Intermedio/02%20Mostrar%20Datos%20Web/index.html) | Observa locationbar.visible antes y después de F11. Documenta si permite inferir pantalla completa. | [intermedio · 11](../../JAVASCRIPT/Evaluaciones/intermedio.html) |
| [30. Resize y Move](../../JAVASCRIPT/Intermedio/05.%20Resize%20y%20Move/index.html) | [14. Mostrar Datos Web](../../JAVASCRIPT/Ejercicios/Intermedio/02%20Mostrar%20Datos%20Web/index.html) | Compara las dimensiones antes y después de solicitar resizeTo. Acepta que el navegador lo ignore. | [intermedio · 12](../../JAVASCRIPT/Evaluaciones/intermedio.html) |
| [31. Temporizadores](../../JAVASCRIPT/Intermedio/09.%20Temporizadores/index.html) | [22B. Temporizadores Seguros](../../JAVASCRIPT/Ejercicios/Intermedio/12%20Temporizadores%20Seguros/index.html) | Inicia dos veces y cancela una. Demuestra que no queda un intervalo huérfano. | [intermedio · 13](../../JAVASCRIPT/Evaluaciones/intermedio.html) |
| [32. Callbacks](../../JAVASCRIPT/Intermedio/10.%20Callbacks/index.html) | [22B. Temporizadores Seguros](../../JAVASCRIPT/Ejercicios/Intermedio/12%20Temporizadores%20Seguros/index.html) | Pasa una función diferida y contrasta el orden con una invocación inmediata. | [intermedio · 14](../../JAVASCRIPT/Evaluaciones/intermedio.html) |
| [33. Promesas](../../JAVASCRIPT/Intermedio/11.%20Promesas/index.html) | [19. Notas de Cofla](../../JAVASCRIPT/Ejercicios/Intermedio/07%20Notas%20de%20Cofla/index.html) | Simula resolución y rechazo. Comprueba que ambos caminos terminan sin espera permanente. | [intermedio · 15](../../JAVASCRIPT/Evaluaciones/intermedio.html) |
| [34. Async y await](../../JAVASCRIPT/Intermedio/12.%20Async%20y%20Await/index.html) | [22. Fetch API y Estados de UI](../../JAVASCRIPT/Ejercicios/Intermedio/10%20Fetch%20y%20Estados%20de%20UI/index.html) | Reescribe la consulta con await y garantiza la limpieza del estado de carga. | [intermedio · 16](../../JAVASCRIPT/Evaluaciones/intermedio.html) |
| [35. Datos estructurados (JSON)](../../JAVASCRIPT/Intermedio/13.%20Datos%20Estructurados%20%28JSON%29/index.html) | [Lab 06 · Promesas, JSON y fetch](../../JAVASCRIPT/Laboratorios/Intermedio/06-promesas-json-fetch/index.html) | Distingue un JSON mal formado de un JSON válido con campos ausentes. | [intermedio · 17](../../JAVASCRIPT/Evaluaciones/intermedio.html) |
| [36. Peticiones HTTP](../../JAVASCRIPT/Intermedio/15.%20Peticiones%20HTTP/index.html) | [Lab 06 · Promesas, JSON y fetch](../../JAVASCRIPT/Laboratorios/Intermedio/06-promesas-json-fetch/index.html) | Compara un 204 con un 404 sin intentar decodificar el cuerpo vacío. | [intermedio · 18](../../JAVASCRIPT/Evaluaciones/intermedio.html) |
| [37. Fetch](../../JAVASCRIPT/Intermedio/17.%20Fetch/index.html) | [22. Fetch API y Estados de UI](../../JAVASCRIPT/Ejercicios/Intermedio/10%20Fetch%20y%20Estados%20de%20UI/index.html) | Simula un 404 y un fallo de conexión. Muestra mensajes distintos. | [intermedio · 19](../../JAVASCRIPT/Evaluaciones/intermedio.html) |
| [38. Ajax (XMLHttpRequest)](../../JAVASCRIPT/Intermedio/16.%20Ajax/index.html) | [Lab 08 · Migración XHR a Fetch](../../JAVASCRIPT/Laboratorios/Intermedio/08-temporizadores-xhr-fetch/index.html) | Reproduce un 500 en XHR y comprueba status aunque llegue load. | [intermedio · 20](../../JAVASCRIPT/Evaluaciones/intermedio.html) |
| [39. Librería Axios](../../JAVASCRIPT/Intermedio/18.%20Libreria%20Axios/index.html) | [20. Compañeros de Cofla](../../JAVASCRIPT/Ejercicios/Intermedio/08%20Compa%C3%B1eros%20de%20Cofla%20Htdocs/index.html) | Contrasta el rechazo de Axios por 404 con una respuesta resuelta de fetch. | [intermedio · 21](../../JAVASCRIPT/Evaluaciones/intermedio.html) |
| [40. Código obsoleto](../../JAVASCRIPT/Intermedio/19.%20Codigo%20Obsoleto/index.html) | [Lab 08 · Migración XHR a Fetch](../../JAVASCRIPT/Laboratorios/Intermedio/08-temporizadores-xhr-fetch/index.html) | Migra una petición y comprueba que conserva cancelación y tiempo límite. | [intermedio · 22](../../JAVASCRIPT/Evaluaciones/intermedio.html) |
| [41. Memoización](../../JAVASCRIPT/Avanzado/05.%20Memoization/index.html) | [Lab 10 · Memoización y rendimiento](../../JAVASCRIPT/Laboratorios/Avanzado/10-memoizacion-y-rendimiento/index.html) | Predice qué clave sale con FIFO y LRU. Verifica el quinto acceso. | [avanzado · 1](../../JAVASCRIPT/Evaluaciones/avanzado.html) |
| [42. matchMedia](../../JAVASCRIPT/Avanzado/09.%20Matchmedia/index.html) | [31A. Medios y Visibilidad](../../JAVASCRIPT/Ejercicios/Avanzado/Medios%20y%20Visibilidad/index.html) | Prueba el ancho límite de la consulta y un píxel a cada lado. | [avanzado · 2](../../JAVASCRIPT/Evaluaciones/avanzado.html) |
| [43. Visibility Change](../../JAVASCRIPT/Avanzado/10.%20Visibility%20Change/index.html) | [31A. Medios y Visibilidad](../../JAVASCRIPT/Ejercicios/Avanzado/Medios%20y%20Visibilidad/index.html) | Alterna la visibilidad tres veces y verifica que solo se retoma una tarea. | [avanzado · 3](../../JAVASCRIPT/Evaluaciones/avanzado.html) |
| [44. Historial](../../JAVASCRIPT/Avanzado/11.%20Historial/index.html) | [31B. Historial SPA](../../JAVASCRIPT/Ejercicios/Avanzado/Historial%20SPA/index.html) | Navega dos veces y vuelve atrás. Comprueba URL y vista sin insertar otro estado. | [avanzado · 4](../../JAVASCRIPT/Evaluaciones/avanzado.html) |
| [45. Geolocalización](../../JAVASCRIPT/Avanzado/12.%20Geolocalization/index.html) | [06. Appointment Scheduler](../../JAVASCRIPT/Proyectos/Appointment%20Scheduler/index.html) | En una copia del proyecto simula ubicación denegada y permite elegir ciudad sin solicitar coordenadas. | [avanzado · 5](../../JAVASCRIPT/Evaluaciones/avanzado.html) |
| [46. Drag & Drop](../../JAVASCRIPT/Avanzado/13.%20Drag%20%26%20Drop/index.html) | [29. Texturizador Interactivo con Drag &amp; Drop](../../JAVASCRIPT/Ejercicios/Avanzado/Texturizador/index.html) | Suelta una textura válida y otra desconocida. Conserva la selección si falla. | [avanzado · 6](../../JAVASCRIPT/Evaluaciones/avanzado.html) |
| [47. File Reader](../../JAVASCRIPT/Avanzado/14.%20File%20Reader/index.html) | [24. Galería Dinámica](../../JAVASCRIPT/Ejercicios/Avanzado/Galeria%20Dinamica/index.html) | Procesa dos imágenes y un archivo inválido sin perder las imágenes válidas. | [avanzado · 7](../../JAVASCRIPT/Evaluaciones/avanzado.html) |
| [48. Canvas](../../JAVASCRIPT/Avanzado/15.%20Canvas/index.html) | [31. Web Paint (Canvas 2D)](../../JAVASCRIPT/Ejercicios/Avanzado/Web%20Paint/index.html) | Cambia la resolución del lienzo y restaura el dibujo desde los datos guardados. | [avanzado · 8](../../JAVASCRIPT/Evaluaciones/avanzado.html) |
| [49. Local Storage](../../JAVASCRIPT/Avanzado/16.%20Local%20Storage/index.html) | [27. Cambiando Idioma con LocalStorage](../../JAVASCRIPT/Ejercicios/Avanzado/Local%20Storage/index.html) | Recupera un booleano falso después de recargar sin convertirlo en verdadero. | [avanzado · 9](../../JAVASCRIPT/Evaluaciones/avanzado.html) |
| [50. Cookies](../../JAVASCRIPT/Avanzado/17.%20Cookies/index.html) | [30. Uso de Cookies — Consentimiento](../../JAVASCRIPT/Ejercicios/Avanzado/Uso%20de%20Cookies/index.html) | Borra una cookie de prueba usando la misma ruta y comprueba su ausencia. | [avanzado · 10](../../JAVASCRIPT/Evaluaciones/avanzado.html) |
| [51. IndexedDB](../../JAVASCRIPT/Avanzado/18.%20IndexedDB/index.html) | [25. CRUD con IndexedDB](../../JAVASCRIPT/Ejercicios/Avanzado/IndexedDB/index.html) | Aborta una transacción y vuelve a abrir la base para contrastar la persistencia. | [avanzado · 11](../../JAVASCRIPT/Evaluaciones/avanzado.html) |
| [52. Intersection Observer](../../JAVASCRIPT/Avanzado/19.%20Intersection%20Observer/index.html) | [26. Lazy Load con Intersection Observer](../../JAVASCRIPT/Ejercicios/Avanzado/Intersection%20Objects%20Lazyload/index.html) | Observa una imagen fuera de pantalla y deja de observarla tras cargarla una vez. | [avanzado · 12](../../JAVASCRIPT/Evaluaciones/avanzado.html) |
| [53. APIs](../../JAVASCRIPT/Avanzado/20.%20Apis/index.html) | [31C. Workers y XSS](../../JAVASCRIPT/Ejercicios/Avanzado/Workers%20y%20XSS/index.html) | Simula ausencia de Worker y comprueba que el resultado alternativo coincide. | [avanzado · 13](../../JAVASCRIPT/Evaluaciones/avanzado.html) |
| [54. Notifications](../../JAVASCRIPT/Avanzado/22.%20Notifications/index.html) | [06. Appointment Scheduler](../../JAVASCRIPT/Proyectos/Appointment%20Scheduler/index.html) | Simula permiso denegado para recordatorios y conserva una confirmación visible dentro de la agenda. | [avanzado · 14](../../JAVASCRIPT/Evaluaciones/avanzado.html) |
| [55. Web Workers](../../JAVASCRIPT/Avanzado/23.%20Web%20Workers/index.html) | [31C. Workers y XSS](../../JAVASCRIPT/Ejercicios/Avanzado/Workers%20y%20XSS/index.html) | Compara el resultado del worker con el cálculo directo para una entrada vacía. | [avanzado · 15](../../JAVASCRIPT/Evaluaciones/avanzado.html) |
| [56. Cache](../../JAVASCRIPT/Avanzado/21.%20Cache/index.html) | [Lab 12 · Caché y Service Worker](../../JAVASCRIPT/Laboratorios/Avanzado/12-indexeddb-cache-sw/index.html) | Simula una URL ausente y ofrece una respuesta alternativa cuando tampoco hay red. | [avanzado · 16](../../JAVASCRIPT/Evaluaciones/avanzado.html) |
| [57. Service Workers](../../JAVASCRIPT/Avanzado/24.%20Service%20Workers/index.html) | [Lab 12 · Caché y Service Worker](../../JAVASCRIPT/Laboratorios/Avanzado/12-indexeddb-cache-sw/index.html) | Verifica el controlador inicial y tras recargar. Conserva cachés ajenas al actualizar. | [avanzado · 17](../../JAVASCRIPT/Evaluaciones/avanzado.html) |
| [58. Actualización inmutable de objetos](../../JAVASCRIPT/Avanzado/58.%20Copias%20y%20referencias/index.html) | [18. Métodos de Arrays e Inmutabilidad](../../JAVASCRIPT/Ejercicios/Intermedio/06%20Metodos%20de%20Arrays%20e%20Inmutabilidad/index.html) | Actualiza una dirección anidada y verifica que el dato original queda intacto. | [avanzado · 21](../../JAVASCRIPT/Evaluaciones/avanzado.html) |
| [59. Módulos ES y cierres léxicos](../../JAVASCRIPT/Avanzado/59.%20Modulos%20y%20cierres/index.html) | [01. Calculator Pro](../../JAVASCRIPT/Proyectos/Calculator%20Pro/index.html) | Extrae una fábrica de memoria en un módulo ES y verifica que dos calculadoras no comparten estado. | [avanzado · 22](../../JAVASCRIPT/Evaluaciones/avanzado.html) |
| [60. Pruebas de comportamiento y dependencias](../../JAVASCRIPT/Avanzado/60.%20Pruebas%20de%20comportamiento/index.html) | [09. Mini E-Commerce — Proyecto JavaScript](../../JAVASCRIPT/Proyectos/Mini%20Ecommerce/index.html) | Inyecta precio fijo y prueba cantidad cero, negativa y positiva. Distingue un fallo del proveedor. | [avanzado · 23](../../JAVASCRIPT/Evaluaciones/avanzado.html) |

### Cómo documentar el dominio

Para cada intento guarda la ruta, versión, predicción, entrada, salida observada y explicación. Repite con una condición distinta y justifica la decisión frente a una alternativa. Si el resultado difiere, registra la causa y la corrección. Una respuesta elegida al azar o una salida copiada deja la competencia sin demostrar. Conserva por separado el acta de accesibilidad y la valoración humana. No se han registrado resultados de estudiantes en esta tabla.
