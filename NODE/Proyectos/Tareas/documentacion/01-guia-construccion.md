# Guía de construcción — 03. Gestor de tareas

**Tecnología:** NODE · **Nivel:** Avanzado

## 1. Propósito del proyecto
Proyecto integrador de HTTP y persistencia.

## 2. Archivos reales del proyecto
- `data/eventos.ndjson`
- `data/tareas.json`
- `Guia_Completa_Tareas.pdf`
- `Guia_Completa_Tareas_new.pdf`
- `package.json`
- `public/app.js`
- `public/index.html`
- `public/styles.css`
- `rubrica.json`
- `src/bus.js`
- `src/index.js`
- `src/server.js`

## 3. Flujo de construcción paso a paso
1. Abre el punto de entrada principal (`public/index.html y src/server.js`) e inspecciona la estructura HTML y los selectores o módulos existentes.
2. Implementa las reglas y comportamientos específicos de **03. Gestor de tareas** (Proyecto integrador de HTTP y persistencia.).
3. Verifica la interacción completa, los estados de foco y la ausencia de desbordamientos horizontales entre `320 px` y `1920 px`.

## 4. Ejecución y pruebas locales
- `npm run test` → `node --test`
- `npm run start` → `node src/index.js`
- `npm run dev` → `node --watch src/index.js`
- `npm run web` → `node src/server.js`

## 5. Criterios de verificación (`rubrica.json`)
- Contrasta tu implementación con los cuatro criterios ponderados definidos en `../rubrica.json`.
- Confirma `0` errores en consola y `0` peticiones fallidas de recursos locales.

## Reto de integración · Identificar una tarea sin modificar otra

Después de estudiar promesas, archivos, HTTP y pruebas, compara el comportamiento de la terminal y de la API. Trabaja con el almacén temporal de las pruebas. Conserva intactos tus datos personales.

1. Predice qué registro seleccionaría una búsqueda con `findIndex` si recibe `abc` y los identificadores son `abc1` y `abc2`. Invierte el orden del arreglo. Si cambia la respuesta, el orden del archivo está decidiendo por el usuario.
2. Ejecuta `npm test` en la carpeta del proyecto. Busca el caso de prefijo ambiguo. Comprueba que ambas operaciones rechazan la solicitud antes de guardar y que las dos tareas conservan sus valores.
3. Completa la segunda mediante su ID exacto. Elimínala y prueba de nuevo el prefijo. Ahora hay una sola coincidencia. Explica por qué una operación fallida no debe bloquear las siguientes escrituras.

| Solicitud | Resultado esperado | Evidencia |
|---|---|---|
| Prefijo compartido | 400 | El cliente debe precisar el ID y la lista no cambia |
| ID ausente | 404 | Repetir el borrado no elimina otro registro |
| Prefijo único | 200 | El ID devuelto corresponde a la tarea elegida |

**Solución razonada.** Busca primero un ID exacto. Si no existe, cuenta los candidatos antes de escribir. Cero implica ausencia, uno permite continuar y varios requieren aclaración. La búsqueda cuesta tiempo lineal. Para una API con muchos clientes conviene exigir el ID completo, ya que un prefijo único hoy puede ser ambiguo mañana. La cola del ejemplo ordena operaciones dentro de un proceso y no coordina varios servidores.

**Entrega.** Presenta una prueba que invierta el orden de los registros y verifique el contenido completo antes y después del rechazo. Añade una prueba de recuperación tras el error. Justifica por qué comprobar solo el código HTTP dejaría pasar una escritura accidental.


## Ampliación integradora · Pedidos y arquitectura (después de HTTP y Testing)

La [práctica Pedidos](../pedidos/index.html) reutiliza la API de catálogo y combina entrada CLI (Yargs), logging (Winston), adaptadores HTTP Fetch/Axios, reglas de negocio, repositorio en memoria y nuevo repositorio en archivo. La fábrica `prepararPedido` recibe sus dependencias. La CLI permite escoger el almacenamiento con `--archivo`; sin la opción, usa memoria.

- **Guiada:** usa un directorio temporal y ejecuta dos solicitudes sucesivas con clientes distintos. Comprueba que aparecen dos registros en el JSON.
- **Semiguiada:** ejecuta las pruebas nativas (incluyen colisión, recuperación, JSON corrupto y lectura en otro proceso); introduce un archivo incorrecto y registra el error sin pérdida del contenido.
- **Autónoma:** diseña la futura implementación SQL del mismo contrato, explicando clave única y transacciones. No declares implementada una base de datos que solo has diseñado.

Desde la carpeta `NODE/Proyectos/Tareas/pedidos`, `node --test repositorio.test.js` no necesita paquetes externos. El flujo completo de la CLI requiere la instalación reproducible del package-lock existente y el servidor local de catálogo. No uses concurrencia entre procesos sobre el mismo JSON: la cola pertenece a una única instancia. El reemplazo del archivo no garantiza durabilidad ante cortes de energía. Criterios de transferencia: dominio desacoplado, persistencia entre reinicios, rechazo sin corrupción y explicación de limitaciones. Esta ampliación no sustituye ni cambia las ponderaciones de la rúbrica original del gestor.

## Extensión complementaria después del núcleo nativo

El proyecto principal funciona con JavaScript, HTTP y almacenamiento local. La carpeta `extension/` es una aplicación de práctica separada. Aprende primero el módulo 14 (`node:http`), el 15 (`node:test`) y el 16 (identidad y permisos). Las guías de Testing y Autenticación explican el puente hacia Express, TypeScript, Jest y almacenamiento externo, con memoria como primera opción. Aprender SQL o el modelo documental precede al uso de Prisma o Mongoose. No se exige instalar herramientas o motores externos para validar el gestor nativo. Conserva las evidencias de las ampliaciones por separado y no las confundas con requisitos de la rúbrica.
