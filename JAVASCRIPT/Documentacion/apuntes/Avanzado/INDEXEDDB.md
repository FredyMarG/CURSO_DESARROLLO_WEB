# GUÍA — Almacenamiento en el Navegador con IndexedDB

> **Nivel:** Avanzado · M51
> **Objetivo:** Comprender la arquitectura de bases de datos NoSQL en el navegador mediante IndexedDB, dominar su ciclo de vida basado en eventos y transacciones, y aprender a guardar, consultar, actualizar y eliminar grandes volúmenes de datos de forma persistente y asíncrona.

**Prerrequisitos:** M34 async/await, M35 JSON y M49 Web Storage, eventos y manejo de errores.

**Entorno:** el dashboard nativo usa LaboratorioMasterDB/usuarios y el ejercicio 25 conserva BD/nombres; usa únicamente datos ficticios. La práctica terminal main.js es un modelo limitado de mapas/eventos; no prueba rollback, índice real, cuota ni persistencia. El editor de origen opaco no acredita acceso a IndexedDB. Para ejemplos independientes usa un host de práctica y nombres de BD nuevos; file:// y contextos restringidos pueden denegar acceso. No se necesita MongoDB, SQL ni Node.js para usar IndexedDB.

---

# ¿Qué es IndexedDB?

**IndexedDB** es una base de datos transaccional orientada a objetos (NoSQL) integrada directamente en los navegadores web modernos. Permite almacenar **grandes cantidades de datos estructurados** (incluyendo archivos y objetos complejos como *Blobs*) de forma persistente en el dispositivo del usuario.

A diferencia de opciones simples como `localStorage` o las *Cookies*, IndexedDB usa **solicitudes asíncronas**; evita bloquear esperando al almacenamiento, aunque procesar muchos resultados en JavaScript puede bloquear el hilo principal. Esto la convierte en la herramienta estándar para aplicaciones web progresivas (**PWA**), aplicaciones con soporte *offline* y plataformas que requieren alto rendimiento local.

---

# Sintaxis básica y anatomía de una operación

La API nativa de IndexedDB se basa en solicitudes (*requests*) y eventos (`onsuccess`, `onerror`, `onupgradeneeded`). El punto de partida siempre es abrir una conexión con la base de datos:

```javascript
const solicitud = indexedDB.open("NombreBaseDatos", 1);
```

### 🔍 Desglose de los elementos clave:
1. **Base de Datos (`IDBDatabase`):** El contenedor principal identificado por un nombre único y un número de versión entero (ej. `1`, `2`) dentro de su origen (esquema, host y puerto; sujeto a política de almacenamiento).
2. **Almacén de Objetos (`Object Store`):** Equivalente a una "tabla" en SQL o una "colección" en MongoDB. Aquí se guardan los registros.
3. **Clave Primaria (`keyPath`):** La clave identifica un registro. keyPath permite obtenerla desde el valor; también se puede pasar por separado y usar autoIncrement. Los valores se clonan mediante el algoritmo de clonación estructurada; no son referencias vivas ni se admiten funciones o nodos DOM.
4. **Índices (`Index`):** Permiten realizar búsquedas rápidas por propiedades distintas a la clave primaria (ej. buscar usuarios por `nombre` o `categoria`).
5. **Transacción (`IDBTransaction`):** Un envoltorio seguro para leer o escribir datos. Si aborta, todos sus cambios se revierten. El error de una solicitud normalmente aborta si no se cancela el evento; success no confirma la transacción.

---

# Operaciones CRUD y Transacciones

Para interactuar con los datos una vez abierta la base de datos, siempre debemos iniciar una transacción indicando el almacén y el modo (`"readonly"` o `"readwrite"`).

```javascript
// 1. Abrimos o creamos la base de datos
const request = indexedDB.open("TiendaDB", 1);

// 2. Se ejecuta SOLO si la base de datos es nueva o sube de versión
request.onupgradeneeded = (event) => {
    const db = event.target.result;
    // Creamos el almacén "productos" con clave primaria "id"
    if (!db.objectStoreNames.contains("productos")) db.createObjectStore("productos", { keyPath: "id" });
};

// 3. Se ejecuta cuando la conexión está lista para operar
request.onsuccess = (event) => {
    const db = event.target.result;
    
    // Iniciamos transacción de lectura/escritura
    const transaccion = db.transaction(["productos"], "readwrite");
    const almacen = transaccion.objectStore("productos");
    
    // Guardamos un objeto JavaScript nativo (sin convertir a string)
    almacen.add({ id: 1, nombre: "Teclado Mecánico", precio: 85 });
    
    transaccion.oncomplete = () => console.log("Transacción confirmada");
    transaccion.onabort = () => console.log("Abortada", transaccion.error);
};
```

---

# Comparativa: `localStorage` vs. `IndexedDB`

Para entender cuándo elegir cada tecnología de almacenamiento en el navegador, observemos sus diferencias arquitectónicas:

### Estructura tradicional (`localStorage`)
```javascript
// Síncrono: bloquea la pantalla si los datos son muy grandes
// Solo acepta cadenas de texto (requiere JSON.stringify / JSON.parse)
const usuario = { id: 1, nombre: "Ana" };
localStorage.setItem("usuario", JSON.stringify(usuario));

const recuperado = JSON.parse(localStorage.getItem("usuario"));
console.log(recuperado.nombre);
```

### Estructura moderna (`IndexedDB`)
```javascript
// Asíncrono: las solicitudes no esperan de forma síncrona
// Cuota dependiente del navegador; admite clonación estructurada
const tx = db.transaction(["usuarios"], "readonly");
const req = tx.objectStore("usuarios").get(1);

req.onsuccess = () => {
    console.log(req.result?.nombre ?? "No encontrado"); // Ana si existe la clave
};
```

| Característica | `localStorage` | `IndexedDB` |
| :--- | :--- | :--- |
| **Capacidad** | Limitada (~5 MB a 10 MB) | Variable según navegador, espacio y política |
| **Ejecución** | Síncrona (bloqueante) | Solicitudes asíncronas; procesar valores puede costar CPU |
| **Tipos de datos** | Solo texto (`String`) | Objetos, Arrays, `Date`, `Blob`, `File` |
| **Búsquedas** | Solo por clave exacta | Claves primarias, índices y rangos |

---

# Analogía del mundo real: La bóveda de un banco 🏦

Imagina que necesitas guardar documentos y objetos de valor en un banco:

```
1. Tú eres la Aplicación Web (Frontend) y la Bóveda es IndexedDB.
2. No puedes entrar y tirar cajas al azar; primero pides abrir una cuenta y defines los estantes (Evento onupgradeneeded y createObjectStore).
3. Cada vez que quieres guardar o sacar algo, llenas un formulario de seguridad con un guardia (Transacción: readonly o readwrite).
4. Si ocurre un problema a mitad del trámite, el guardia cancela toda la operación para que nada se pierda ni quede a medias (Rollback automático).
5. Cuando el trámite termina, el guardia te entrega tus objetos intactos sin necesidad de que los hayas desarmado antes (Almacenamiento de objetos nativos).
```

---

# Diagrama de flujo de decisión

```
           [ indexedDB.open("MiDB", version) ]
                            │
           ┌────────────────┴────────────────┐
           ▼ ¿Es nueva o subió de versión?   ▼ ¿Ya existe en esa versión?
    [ Evento: onupgradeneeded ]              │
           │                                 │
           ▼                                 │
    [ createObjectStore() ]                  │
           │                                 │
           └────────────────┬────────────────┘
                            ▼
                 [ Evento: onsuccess ]
                            │
                            ▼
          [ db.transaction(store, modo) ]
                            │
                            ▼
         [ Ejecutar add / get / put / delete ]
```

---

# Buenas prácticas

✅ **Crea los almacenes únicamente en `onupgradeneeded`:** Es el único lugar permitido por el navegador para crear o modificar la estructura (`createObjectStore` o `createIndex`). Intentar hacerlo en `onsuccess` lanzará un error.

✅ **Usa transacciones `"readonly"` siempre que no modifiques datos:** Las transacciones de solo lectura permiten que el navegador ejecute múltiples consultas en paralelo, mejorando notablemente el rendimiento.

✅ **Envuelve IndexedDB en Promesas (o usa librerías como `idb`):** La API nativa usa eventos y callbacks (`onsuccess`/`onerror`). En proyectos reales, encapsular las peticiones en `new Promise()` te permite usar `async/await` de forma limpia.

```javascript
const obtenerPorId = (db, storeName, id) => {
    return new Promise((resolve, reject) => {
        const tx = db.transaction([storeName], "readonly");
        const req = tx.objectStore(storeName).get(id);
        tx.oncomplete = () => resolve(req.result);
        tx.onabort = () => reject(tx.error || new Error("Abortada"));
    });
};
```

---

# Errores comunes

### ❌ Intentar insertar registros con clave duplicada usando `.add()`
El método `.add()` falla si ya existe un registro con el mismo `id` (lanzando un `ConstraintError`). Si deseas insertar un registro nuevo **o sobrescribirlo** si ya existe, debes utilizar `.put()`.

```javascript
// ❌ EVITAR SI EL ID YA EXISTE: Lanzará ConstraintError
almacen.add({ id: 1, nombre: "Mouse" });

// ✅ CORRECTO PARA CREAR O ACTUALIZAR: Sobrescribe si el id 1 ya existe
almacen.put({ id: 1, nombre: "Mouse Gamer" });
```

### ❌ Olvidar incrementar el número de versión al cambiar la estructura
Si ya creaste `"MiDB"` en versión `1` y luego agregas código para crear un segundo `ObjectStore` sin subir el número a `2`, el evento `onupgradeneeded` nunca se disparará y tu nuevo almacén no existirá.

```javascript
// ❌ INCORRECTO: Si la v1 ya existe en el navegador, onupgradeneeded se ignora
const request = indexedDB.open("MiDB", 1);

// ✅ CORRECTO: Subir a versión 2 fuerza la actualización de estructura
const request = indexedDB.open("MiDB", 2);
```

---

# Ejercicios

## Nivel 1
Escribe el código necesario para abrir una base de datos llamada `"BibliotecaDB"` en su versión `1`. Dentro del evento correspondiente, crea un almacén de objetos llamado `"libros"` cuya clave primaria (`keyPath`) sea `"isbn"`.

## Nivel 2
Completa y corrige el siguiente bloque de código para guardar un objeto `{ isbn: "978-3", titulo: "Clean Code" }` dentro del almacén `"libros"`. Asegúrate de usar el modo de transacción correcto y manejar el evento `complete` de la transacción (success de solicitud no basta):
```javascript
const guardarLibro = (db, libro) => {
    const tx = db.transaction(["libros"], "readonly"); // <-- Revisar modo
    const store = tx.objectStore("libros");
    // Agrega aquí la operación de inserción/actualización y su confirmación
};
```

## Nivel 3
Crea una función asíncrona llamada `obtenerTodosLosLibros(db)` que retorne una `Promise`. Dentro de ella, abre una transacción `"readonly"` sobre el almacén `"libros"`, utiliza el método `.getAll()` para recuperar todos los registros y resuelve la promesa con el arreglo obtenido (o recházala si ocurre un error).

---

# Solucionario paso a paso

## Solución Nivel 1: Inicialización y creación de `ObjectStore`

### 🎯 Objetivo
Abrir la conexión con IndexedDB y definir el esquema inicial dentro del evento `onupgradeneeded`.

```javascript
// 1. Solicitamos abrir la base de datos en versión 1
const solicitud = indexedDB.open("BibliotecaDB", 1);

// 2. Definimos la estructura cuando se crea por primera vez
solicitud.onupgradeneeded = (evento) => {
    const db = evento.target.result;
    
    // Creamos el almacén "libros" identificando cada registro por su "isbn"
    if (!db.objectStoreNames.contains("libros")) {
        db.createObjectStore("libros", { keyPath: "isbn" });
    }
};

solicitud.onsuccess = () => {
    console.log("Base de datos BibliotecaDB lista para usar.");
};

solicitud.onerror = (evento) => {
    console.error("Error al abrir IndexedDB:", evento.target.error);
};
```

> **💡 Nota clave:** Verificar `!db.objectStoreNames.contains("libros")` es una excelente medida preventiva cuando manejas múltiples migraciones de versiones (`v1` → `v2` → `v3`).

## Solución Nivel 2: Transacción de escritura con `.put()`

### 🎯 Objetivo
Corregir el modo de la transacción a `"readwrite"` y persistir el objeto de forma segura.

```javascript
const guardarLibro = (db, libro) => {
    // 1. Cambiamos a "readwrite" porque vamos a modificar datos
    const tx = db.transaction(["libros"], "readwrite");
    const store = tx.objectStore("libros");
    
    // 2. Usamos .put() para insertar o actualizar si el ISBN ya existía
    const peticion = store.put(libro);
    
    tx.oncomplete = () => {
        console.log(`Libro "${libro.titulo}" confirmado por la transacción.`);
    };
    
    tx.onabort = () => {
        console.error("No se pudo guardar el libro:", tx.error || "Abortada");
    };
};

// Ejemplo de uso:
// guardarLibro(db, { isbn: "978-3", titulo: "Clean Code" });
```

> **💡 Nota clave:** Si dejas la transacción en `"readonly"` e intentas ejecutar `.add()` o `.put()`, el navegador lanzará inmediatamente una excepción `ReadOnlyError`.

## Solución Nivel 3: Modernizando IndexedDB con Promesas y `async/await`

### 🎯 Objetivo
Convertir la API basada en eventos de IndexedDB en una función compatible con `async/await` mediante `new Promise()`.

```javascript
const obtenerTodosLosLibros = (db) => {
    return new Promise((resolve, reject) => {
        // 1. Iniciamos transacción de solo lectura
        const tx = db.transaction(["libros"], "readonly");
        const store = tx.objectStore("libros");
        
        // 2. Solicitamos todos los registros del almacén
        const peticion = store.getAll();
        
        // 3. Resolvemos o rechazamos la promesa según el resultado
        peticion.onsuccess = () => {
            resolve(peticion.result);
        };
        
        peticion.onerror = () => {
            reject(peticion.error);
        };
    });
};

// Ejemplo de uso moderno con async/await:
const mostrarCatalogo = async (db) => {
    try {
        const listaLibros = await obtenerTodosLosLibros(db);
        console.log("Catálogo completo:", listaLibros);
    } catch (error) {
        console.error("Error al leer el catálogo:", error);
    }
};
```

> **💡 Nota clave:** Encapsular operaciones en Promesas te permite combinar IndexedDB con `fetch()` de manera natural, por ejemplo, para guardar en caché local los datos descargados desde una API REST.

---

# Resumen

* **IndexedDB** es una base de datos de objetos en el navegador, útil para datos estructurados; la cuota y permanencia no están garantizadas.
* **Su arquitectura gira en torno a eventos y transacciones:** La estructura se define en `onupgradeneeded` y las operaciones se ejecutan dentro de transacciones `"readonly"` o `"readwrite"`.
* **Encapsular las solicitudes en `Promise`** permite integrar IndexedDB con la sintaxis moderna de `async/await`, facilitando su combinación con `fetch()` para aplicaciones *offline-first*.


---

# Conceptos Complementarios: Índices Secundarios (`createIndex`) y Cursores (`openCursor`)

### 1. Búsquedas rápidas por otro campo (`createIndex`)
Dentro de `onupgradeneeded`, puedes crear índices para buscar sin recorrer toda la base:
```javascript
const store = db.createObjectStore("usuarios", { keyPath: "id", autoIncrement: true });
store.createIndex("por_email", "email", { unique: true });

// Luego, en una transacción de lectura:
const index = tx.objectStore("usuarios").index("por_email");
const req = index.get("ana@ejemplo.com");
```

### 2. Recorrer registros uno a uno (`openCursor`)
```javascript
store.openCursor().onsuccess = (e) => {
    const cursor = e.target.result;
    if (cursor) {
        console.log(cursor.key, cursor.value);
        cursor.continue(); // Avanza al siguiente registro
    }
};
```

---

# Hoja de Trucos (Cheatsheet)

| Método / Evento | Uso Principal |
| :--- | :--- |
| `indexedDB.open(nombre, version)` | Abre o crea la base de datos |
| `onupgradeneeded` | Único lugar permitido para `createObjectStore()` y `createIndex()` |
| `db.transaction([store], modo)` | Inicia transacción `"readonly"` o `"readwrite"` |
| `store.add()` / `put()` / `get()` / `delete()` | Operaciones CRUD sobre el almacén |
| `store.getAll()` | Obtiene todos los registros en un arreglo |

## Laboratorio real reproducible: success frente a complete

En Git Bash abre un entorno HTTP de práctica separado (o usa DevTools en una página local desechable); no ejecutes los fragmentos que declaran BD/nombres sobre el ejercicio. El siguiente bloque completo usa un nombre único y nunca abre las bases publicadas. El ejemplo crea un índice, añade un registro, aborta después de una solicitud exitosa y comprueba que no quedó persistida. Ejecuta en consola del navegador, no en Node:

```javascript
async function pruebaIndexedDB() {
    const nombre = "M51_prueba_" + Date.now();
    const db = await new Promise((resolve, reject) => {
        const req = indexedDB.open(nombre, 1);
        req.onupgradeneeded = () => {
            const s = req.result.createObjectStore("libros", { keyPath: "isbn" });
            s.createIndex("por_categoria", "categoria");
        };
        req.onerror = () => reject(req.error);
        req.onblocked = () => console.log("Bloqueada: cierra otras conexiones");
        req.onsuccess = () => resolve(req.result);
    });
    db.onversionchange = () => db.close();
    try {
        // Un request puede completar y luego abortar toda la transacción.
        const aborto = await new Promise((resolve, reject) => {
            const tx = db.transaction("libros", "readwrite");
            tx.onabort = () => resolve("abortada");
            tx.oncomplete = () => reject(new Error("Se esperaba aborto"));
            const req = tx.objectStore("libros").add({ isbn:"a", categoria:"demo" });
            req.onsuccess = () => tx.abort(); // Elimina solo los cambios de esta transacción.
        });
        const antes = await new Promise((resolve, reject) => {
            const tx = db.transaction("libros", "readonly");
            const req = tx.objectStore("libros").count();
            tx.oncomplete = () => resolve(req.result);
            tx.onabort = () => reject(tx.error || new Error("Abortada"));
        });
        await new Promise((resolve, reject) => {
            const tx = db.transaction("libros", "readwrite");
            tx.objectStore("libros").put({ isbn:"b", categoria:"demo" });
            tx.oncomplete = () => resolve();
            tx.onabort = () => reject(tx.error || new Error("Abortada"));
        });
        const libros = await new Promise((resolve, reject) => {
            const tx = db.transaction("libros", "readonly");
            const req = tx.objectStore("libros").index("por_categoria").getAll("demo");
            tx.oncomplete = () => resolve(req.result);
            tx.onabort = () => reject(tx.error || new Error("Abortada"));
        });
        console.log({ aborto, antes, libros }); // abortada, 0, [{isbn:"b",categoria:"demo"}]
    } finally {
        db.close(); // Libera esta conexión, no borra bases ajenas.
    }
    console.log("Base de prueba creada:", nombre, "Puedes retirarla desde DevTools.");
}
pruebaIndexedDB().catch(error => console.error(error.name, error.message));
```

1. Compara el resultado esperado con la consola y con DevTools → Application → IndexedDB.
2. En el dashboard de M51 agrega texto literal con caracteres HTML, edita, recarga y elimina. Comprueba que el ejercicio 25 no recibe las filas del dashboard. En ambos, vacía solo con confirmación.
3. Provoca `ConstraintError` con dos `add` de la misma clave dentro de una transacción, predice el resultado antes y comprueba que no quedan cambios parciales.
4. Observa que `setTimeout` o esperar una promesa ajena puede dejar una transacción inactiva. Encadena nuevas solicitudes dentro de los eventos apropiados; no bases el orden en tiempos arbitrarios.
5. Abre la misma BD de prueba en dos pestañas; solicita una versión superior. `versionchange` permite cerrar la conexión previa, `blocked` avisa que sigue abierta. No reinicies automáticamente un almacén existente.

**Ayudas (cuatro niveles):** 1) identifica la transacción y su alcance, 2) usa add/put, complete/abort y un cursor, 3) reproduce la secuencia anterior con dos claves y registra antes/después, 4) compara el resultado con el código de laboratorio y el solucionario del ejercicio 25. Conserva el borrador si falla una operación. El almacenamiento está sujeto a cuota, borrado por usuario, partición, evicción y durabilidad de implementación: complete acredita confirmación de transacción, no escritura física infalible.

**Evaluación:** explica cuándo elegir IndexedDB frente a Storage y cookies; predice versión, transacción y clave; diagnostica error de clave duplicada, aborto, ausencia, bloqueo y permisos; reconstruye un catálogo pequeño con índice y cursor, sin copiar. Registra salida y prueba real, no solo resultado del simulador.

## Referencias oficiales

- [MDN · Using IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API/Using_IndexedDB)
- [MDN · complete event](https://developer.mozilla.org/en-US/docs/Web/API/IDBTransaction/complete_event)
- [MDN · IDBTransaction](https://developer.mozilla.org/en-US/docs/Web/API/IDBTransaction)
- [W3C · Indexed Database API](https://www.w3.org/TR/IndexedDB/)

## Práctica de diagnóstico

**Prerrequisitos.** Eventos y objetos.

Simula un aborto tras el éxito de una escritura en IndexedDB.

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** El éxito de la solicitud no confirma la transacción. Espera complete.
