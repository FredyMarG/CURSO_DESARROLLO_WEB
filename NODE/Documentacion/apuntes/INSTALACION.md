# GUÍA COMPLETA — Instalación y Entorno de Node.js

> **Nivel:** Principiante  
> **Módulo:** 03 — Instalación y Entorno de Desarrollo  
> **Prerrequisitos:** M01 Introducción y M02 Fundamentos; JavaScript básico (variables, funciones y condicionales). No se requiere Express, TypeScript ni una base de datos.  
> **Objetivo:** Instalar Node.js correctamente en Windows, comprender la diferencia entre versiones **LTS** y **Current**, administrar múltiples versiones con `nvm-windows`, resolver errores comunes de `PATH` en Git Bash, y configurar Visual Studio Code para trabajar en `la plataforma`.

---

## 1. Versiones de Node.js: LTS vs Current

Antes de descargar Node.js, verás dos botones principales en el sitio oficial (`nodejs.org`):

| Característica | **LTS (Long Term Support)** | **Current (Actual)** |
| :--- | :--- | :--- |
| Estabilidad | Muy alta, probada en producción | Incluye las novedades recientes, con un ciclo de soporte más corto |
| Soporte | Largo plazo (aprox. 30 meses) | Corto plazo (se actualiza con frecuencia) |
| Recomendado para | **Cursos, proyectos reales y producción** | Probar características muy recientes |

> **Regla práctica:** Para aprender y trabajar en proyectos estables, instala una rama **LTS que aún reciba soporte** y que sea compatible con tu proyecto. La rama 20.x es histórica y no debe elegirse para proyectos nuevos; consulta el [calendario oficial](https://nodejs.org/en/about/previous-releases) para comprobar el estado de cada rama.

---

## 2. Métodos de instalación en Windows

### Opción A: Instalador oficial `.msi` (la más directa)
1. Ingresa a [https://nodejs.org](https://nodejs.org) y descarga el instalador **LTS** para Windows (64-bit).
2. Ejecuta el archivo `.msi` y sigue el asistente (*Next → Aceptar licencia → Next*).
3. Asegúrate de mantener marcada la opción **Add to PATH** (viene marcada por defecto).
4. Finaliza la instalación y **cierra y vuelve a abrir** tu terminal o VS Code.

### Opción B: Con `winget.exe` desde Git Bash
Si tienes el gestor de paquetes de Windows (`winget`), puedes instalar Node.js LTS con un solo comando:

```bash
winget.exe install OpenJS.NodeJS.LTS
```

### Opción C: Con `nvm-windows` (recomendado si necesitas varias versiones)
**nvm-windows** (*Node Version Manager*) te permite tener varias versiones de Node.js instaladas y cambiar entre ellas sin conflictos:

```bash
# Ver versiones disponibles para instalar
nvm list available

# Instalar la última versión LTS
nvm install lts

# Activar la LTS instalada (nvm-windows)
nvm use lts

# Ver qué versiones tienes instaladas y cuál está activa (*)
nvm list
```

---

## 3. Verificar la instalación y el `PATH`

Abre Git Bash, directamente o como perfil de terminal de VS Code y ejecuta:

```bash
node -v
npm -v
command -v node
```

**Resultados esperados:**
- `node -v` → muestra algo como `v22.x.x` (o superior).
- `npm -v` → muestra la versión de `npm` (ej. `10.x.x`).
- `command -v node` → muestra la ruta del comando localizado por Bash (ej. `/c/Program Files/nodejs/node`).

---

## 4. Solución de errores comunes en Windows

### Error 1: `'node' no se reconoce como un comando interno o externo`
**Causa:** La terminal se abrió antes de instalar Node.js o el directorio de instalación no está en la variable de entorno `PATH`.  
**Solución:**
1. Cierra completamente VS Code / Git Bash y vuelve a abrirlo.
2. Si persiste, verifica en Windows: **Editar las variables de entorno del sistema → Variables de entorno → Path**, y confirma que exista `C:\Program Files\nodejs\`.

### Error 2: `npm: command not found`
**Causa:** Git Bash no encuentra npm en el PATH o conserva una ruta anterior.  
**Solución:** Selecciona Git Bash como perfil de terminal en VS Code y ejecuta:

```bash
command -v node
command -v npm
hash -r
npm -v
```

Si todavía no encuentra npm, revisa la instalación y vuelve a abrir Git Bash. No es necesario cambiar las políticas de ejecución de Windows.

### Error 3: Conflictos entre instalaciones previas
Si instalaste Node.js con `.msi` y luego quieres usar `nvm-windows`, desinstala primero Node.js desde **Configuración → Aplicaciones** para evitar que el sistema apunte a un binario antiguo.

---

## 5. Configurar el entorno en Visual Studio Code

1. Abre una carpeta de práctica fuera del repositorio en VS Code (`Archivo → Abrir carpeta...`).
2. Selecciona Git Bash como perfil predeterminado y abre la terminal integrada con **Ctrl + Ñ** (o `Terminal → Nuevo terminal`).
3. Inicializa un proyecto nuevo con:

```bash
mkdir mi-primer-proyecto
cd mi-primer-proyecto
npm init -y
```

4. Revisa el `package.json` generado y agrega scripts útiles (JSON estricto, sin comentarios):

```json
{
  "name": "mi-primer-proyecto",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "start": "node index.js",
    "dev": "node --watch index.js"
  }
}
```

> **Tip moderno:** En las versiones LTS compatibles actuales, el flag `--watch` reinicia automáticamente tu archivo cada vez que guardas cambios, sin necesidad de instalar herramientas externas como `nodemon`. Y puedes cargar variables de entorno de forma nativa con `node --env-file=.env index.js` (introducido en 20.6) o `process.loadEnvFile()` (introducido en 20.12/21.7) dentro de tu código (sin instalar `dotenv`).

5. Guarda este programa como `index.js` junto a `package.json`. No necesita paquetes ni abre un servidor. La condición valida la forma y el rango del puerto, no si está disponible:

```js
// Argumento CLI > variable heredada o .env > valor por defecto.
const puertoTexto = process.argv[2] ?? process.env.ACADEMIA_PORT ?? '3000';
// Convierte texto a número; Number('') por sí solo devolvería 0.
const puerto = Number(puertoTexto);
// Acepta solo dígitos decimales y puertos de práctica de 1 a 65535.
if (!/^\d+$/.test(puertoTexto) || !Number.isInteger(puerto) || puerto < 1 || puerto > 65535) {
  console.error('Puerto inválido (1 a 65535)'); // Informa el error en stderr.
  process.exitCode = 1; // Termina con un código distinto de cero.
} else {
  console.log('Puerto de práctica:', puerto); // Solo configura; aún no abre un socket.
  console.log('Node:', process.version); // Comprueba qué runtime ejecuta el archivo.
}
```

6. Desde esa misma carpeta ejecuta las órdenes en Git Bash. Elige un puerto de ejemplo; no necesitas tenerlo libre porque el programa no escucha conexiones:

```bash
node --check index.js
npm start
npm start -- 4500
npm run dev -- 4500
```

Si no hay variable ACADEMIA_PORT heredada, la segunda orden imprime `Puerto de práctica: 3000` y tu versión de Node. La tercera y cuarta imprimen 4500. Mientras la cuarta espera cambios, guarda una edición del archivo y observa que se ejecuta de nuevo. Detén la vigilancia con Ctrl+C. El separador `--` indica a npm que los argumentos posteriores pertenecen al programa. Evita poner `PORT=4500 node ...` en scripts de npm: su shell predeterminada en Windows puede ser cmd incluso si usas Git Bash. Los argumentos de Node funcionan en ambos entornos.

7. Crea un archivo `.env` con un valor ficticio:

```text
ACADEMIA_PORT=4000
```

```bash
node --env-file=.env index.js
node --env-file=.env index.js 4500
node --env-file=.env index.js texto
```

Sin variable heredada, los primeros dos comandos imprimen 4000 y 4500 respectivamente; el tercero informa el error en stderr y termina con código 1. Si .env no existe, el runtime informa el error antes de ejecutar index.js. Si una variable ya existe en el entorno, prevalece sobre su valor en .env; el argumento explícito siempre gana en este ejemplo.

8. Crea un archivo `.gitignore` para no añadir carpetas pesadas ni credenciales locales a Git:

```text
node_modules/
.env
```

Ignorar un archivo no elimina copias que ya estén registradas en Git ni cifra sus datos. Usa valores ficticios en el curso, revisa lo que vas a versionar y no compartas credenciales.

---

## 6. Buenas prácticas del entorno

- **Usa una versión LTS con soporte vigente** para proyectos de curso y producción.
- **Nunca subas `node_modules/` ni `.env`** a un repositorio Git.
- **Reinicia la terminal** después de instalar o cambiar de versión de Node.js.
- **Verifica `node -v` y `process.cwd()`** antes de ejecutar scripts que leen o escriben archivos.

---

## 7. Ejercicios por niveles y solucionario

### Nivel 1 — Verificación
1. Ejecuta `node -v`, `npm -v` y `command -v node` en Git Bash.
2. Comprueba la ruta de npm con `command -v npm` y explica por qué importa el PATH.

### Nivel 2 — Proyecto inicial
1. Crea una carpeta `entorno-node`, inicializa `package.json` con `npm init -y` y agrega el script `"dev": "node --watch app.js"`.
2. Crea `app.js` que imprima la versión de Node.js (`process.version`) y la arquitectura (`process.arch`).

### Nivel 3 — Configuración y diagnóstico
1. Reutiliza la carpeta de la sección 5. Con .env en 4000, predice qué pasará al indicar 4500 por argumento.
2. Prueba `0`, `65536`, `2.5` y una cadena vacía (en Bash: `""`).
3. Comprueba el valor y el código de salida con `echo $?` inmediatamente después de cada comando.

**Cuatro ayudas progresivas:** 1) localiza la precedencia de valores; 2) distingue ausencia de texto vacío; 3) comprueba los dígitos antes de aceptar la conversión; 4) contrasta el solucionario y verifica process.exitCode y stderr.

### Solucionario

**Nivel 1.** node y npm deben devolver una versión; command -v debe localizar los comandos de Bash. Compara con `node -p 'process.execPath'` para identificar el ejecutable real; no supongas que las versiones de todos los equipos coinciden.

**Nivel 2.** Guarda la siguiente solución como app.js en entorno-node:

```javascript
// app.js
console.log("Entorno listo para trabajar");
console.log("Versión de Node.js:", process.version);
console.log("Arquitectura:", process.arch);
console.log("Plataforma:", process.platform);
```

Ejecuta con:

```bash
npm run dev
```

Espera las cuatro líneas (mensaje, versión, arquitectura y plataforma); guarda un cambio y verifica el reinicio, luego detén la vigilancia con Ctrl+C.

**Nivel 3.** La expresión con `??` elige 4500 porque el argumento está presente. Los cuatro valores inválidos deben terminar con código 1 y no imprimir un puerto válido. La cadena vacía no activa el respaldo. Los números 1 y 65535 son límites válidos en esta práctica.

### Proyecto de transferencia: configuración de una futura API

- **Guiado:** completa la sección 5 literalmente; entrega package.json, index.js, .gitignore y salidas de inicio, vigilancia y error.
- **Semiguiado:** modifica la copia de index.js de modo que el valor por defecto sea 8080; conserva precedencia y límites. Pista: modifica solo el último operando de `??`. Solución: sustituye `'3000'` por `'8080'`; prueba sin entradas y con una entrada explícita.
- **Autónomo:** escribe una función que reciba el puerto como texto, devuelva un número válido e identifique una entrada inválida. Intégrala con el programa sin abrir un servidor. Criterios: sin dependencias, precedencia intacta, código 1 ante error, límites 1 y 65535 y evidencia de ejecución.
- **Solución razonada:** extrae la conversión y la condición a una función que devuelva el número válido o lance un Error. Guarda esta variante como `reto.js` junto al archivo .env ficticio:

```js
function validarPuerto(texto) { // Valida el dato recibido, sin depender de la terminal.
  const numero = Number(texto); // Convierte la cadena a un número.
  if (!/^\d+$/.test(texto) || !Number.isInteger(numero) || numero < 1 || numero > 65535) {
    throw new Error('Puerto inválido (1 a 65535)'); // Rechaza entradas fuera del contrato.
  }
  return numero; // Entrega solamente números aceptados.
}
const entrada = process.argv[2] ?? process.env.ACADEMIA_PORT ?? '3000'; // Precedencia.
try {
  console.log('Puerto de práctica:', validarPuerto(entrada)); // Usa el resultado validado.
} catch (error) {
  console.error(error.message); // Diagnóstico en stderr.
  process.exitCode = 1; // Indica fallo al invocador.
}
```

Ejecuta `node reto.js 65535` (imprime 65535) y `node reto.js 65536` (error y código 1); repite los casos de precedencia del nivel 3. El resultado sigue siendo configuración, no una API HTTP.

---

## 8. Hoja de trucos (Cheatsheet)

| Comando | Propósito |
| :--- | :--- |
| `node -v` | Muestra la versión activa de Node.js |
| `npm -v` | Muestra la versión activa de npm |
| `command -v node` | Muestra la ruta del comando localizado por Bash |
| `winget.exe install OpenJS.NodeJS.LTS` | Instala Node.js LTS desde Git Bash |
| `nvm install lts` / `nvm use <ver>` | Instala y cambia versiones con `nvm-windows` |
| `npm init -y` | Crea `package.json` con valores por defecto |
| `node --watch index.js` | Ejecuta y reinicia al guardar cambios |
| `hash -r` | Limpia la caché de rutas de comandos de Bash |

## Práctica de transferencia · Identificar el ejecutable activo

**Requisitos previos.** Una terminal con Node instalado.

¿La terminal de VS Code usa la misma instalación que Git Bash? Anota tu predicción. En una carpeta de práctica guarda el ejemplo como `prueba.mjs` y ejecuta `node prueba.mjs` sin argumentos.

```js
console.log(process.execPath.length > 0, process.version.startsWith("v"));
```

**Resultado esperado**

```text
true true
```

**Diagnóstico y variación.** Imprime process.execPath y process.version en ambas terminales. Si difieren, compara node -v y la ruta después de abrir una terminal nueva. El resultado booleano por sí solo no demuestra que las versiones coincidan.

---

## 9. Ampliación: NVM en macOS y Linux

**Prerrequisito:** conocer las versiones LTS y la comprobación de PATH. No confundas los dos gestores: tienen nombres parecidos, pero instalaciones y sintaxis diferentes.

| Sistema | Gestor | Instalar LTS | Activar | Comprobar |
|---|---|---|---|---|
| Windows nativo / Git Bash | nvm-windows | `nvm install lts` | `nvm use lts` | `nvm list` |
| macOS, Linux, WSL con Bash | nvm-sh | `nvm install --lts` | `nvm use --lts` | `nvm ls` |

En Windows descarga el instalador del [proyecto nvm-windows](https://github.com/nvm-windows/nvm). En la familia 1.x, el gestor mantiene versiones en NVM_HOME y cambia un enlace en NVM_SYMLINK; puede necesitar permisos para actualizarlo. Antes de migrar, desinstala la instalación directa anterior y verifica el PATH. No borres directorios del sistema a ciegas. Ejecuta `nvm list` y adopta una versión realmente instalada (no copies un número de ejemplo sin comprobarlo).

En macOS o Linux, abre Bash e instala nvm-sh siguiendo su [README oficial](https://github.com/nvm-sh/nvm#installing-and-updating). Revisa el instalador versionado antes de ejecutarlo y confirma que el script de inicio de Bash carga nvm. Abre otra sesión o carga el perfil correspondiente. No necesitas instalar nvm-windows en WSL; WSL ejecuta el gestor Linux en su propio entorno.

```bash
command -v nvm       # En nvm-sh debe identificar la función nvm.
nvm install --lts    # Descarga una LTS y la activa; necesita conexión.
nvm use --lts        # Selecciona una versión LTS instalada en esta sesión.
node -v              # Registra la versión real, no un número de ejemplo.
npm -v               # Comprueba el npm asociado.
node -p 'process.execPath' # Identifica el ejecutable que realmente arrancó.
```

En un proyecto de equipo, utiliza una versión exacta de Node probada. Crea `.nvmrc` en una carpeta de práctica con `node -p 'process.versions.node' > .nvmrc`; revisa el contenido y compártelo en Git. nvm-sh lee el archivo al ejecutar `nvm install` y `nvm use` sin argumentos; para no asumir esa automatización en nvm-windows, lee la versión y ejecuta `nvm install "$version"` y `nvm use "$version"` después de asignarla con `version=$(cat .nvmrc)`. Revisa además el campo `engines` del proyecto: expresa compatibilidad, no cambia el ejecutable por sí solo.

**Analogía:** elegir el runtime equivale a elegir el motor que mueve el mismo vehículo. La aplicación permanece, pero sus características compatibles pueden cambiar. Cambiar de versión no actualiza por arte de magia las dependencias; restaura las dependencias con el mecanismo indicado por cada proyecto.

## 10. Configuración mediante variables de entorno

Las variables de entorno separan el programa de datos que cambian según el lugar de ejecución: puerto, modo de operación, URL de una API. Los valores de `process.env` son cadenas; una variable ausente devuelve `undefined`. No imprimas todo el entorno: podría contener credenciales. Un archivo `.env` local no reemplaza un gestor de secretos en producción.

```text
Proceso padre / archivo de entorno -> process.env -> conversión -> validación -> aplicación
```

Abre el [laboratorio Entorno y CLI](../../Laboratorios/Fundamentos/01-entorno-y-cli/index.html). Trabaja en una carpeta temporal de Git Bash con Node.js 22 o posterior compatible. El archivo `configuracion.cjs` de ese laboratorio no abre un servidor: comprueba el puerto antes de arrancar uno. Copia el archivo y la plantilla `configuracion.env.example` con los pasos del laboratorio; nunca subas un .env con datos reales.

```bash
# Desde la carpeta temporal que contiene configuracion.cjs y .env:
node configuracion.cjs                      # 3000 si no existe ACADEMIA_PORT heredada.
node --env-file=.env configuracion.cjs       # 4000 desde el ejemplo.
ACADEMIA_PORT=5000 node --env-file=.env configuracion.cjs # 5000; gana el entorno.
ACADEMIA_PORT=texto node configuracion.cjs   # Error de validación, sin arrancar servidor.
echo $?                                     # 1 si el comando anterior falló.
```

Si el fichero no existe, Node comunica un error antes de ejecutar el programa. Si la variable existe pero está vacía, no se usa el valor por defecto: se rechaza. La expresión `Number('')` devuelve 0, por eso no basta con convertir sin validar. El código diferencia ausencia, texto numérico y límites. El resultado válido indica únicamente que el número tiene forma de puerto, no que el puerto esté libre.

## 11. Depuración con breakpoints en VS Code

Un breakpoint detiene el proceso **antes** de ejecutar una línea. Sirve para inspeccionar el estado y encontrar la primera diferencia entre lo esperado y lo observado; no cambia el código automáticamente.

1. Abre en VS Code la carpeta temporal del laboratorio (no el repositorio completo). Crea el archivo `.vscode/launch.json` con la configuración siguiente. Usa el depurador Node incorporado.
2. Abre `configuracion.cjs`, coloca un breakpoint con F9 en la línea que contiene `const puerto = Number(puertoTexto)` y elige «Configuración local» en Ejecutar y depurar (F5).
3. Observa `puertoTexto` en Variables. Presiona F10 para ejecutar la conversión y observa `puerto`; continúa con F5 hasta que termine el programa.
4. Cambia el valor ficticio de ACADEMIA_PORT en .env a texto y repite. La conversión devuelve NaN; el condicional toma la rama de error. Corrige el fichero y vuelve a ejecutar. No expongas un puerto de depuración a la red ni incluyas secretos en launch.json.

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Configuración local",
      "type": "node",
      "request": "launch",
      "program": "${workspaceFolder}/configuracion.cjs",
      "cwd": "${workspaceFolder}",
      "runtimeArgs": ["--env-file=.env"],
      "skipFiles": ["<node_internals>/**"]
    }
  ]
}
```

`program` apunta al archivo; `cwd` determina la carpeta desde la que se busca .env; `runtimeArgs` pasa el flag al runtime. Si el breakpoint no se activa, revisa que el archivo abierto sea el mismo de program y que Node pueda localizar .env. Si hay una variable heredada con el mismo nombre, puede prevalecer sobre .env; reinicia VS Code desde un entorno que no la tenga o elimina solo esa variable de tu sesión de prueba.

### Transferencia y evaluación

- Explica por qué `nvm install lts` de Windows no es el mismo comando que `nvm install --lts` de nvm-sh.
- Predice el resultado al definir un puerto de entorno de 5000 frente a un fichero con 4000; verifícalo.
- Diagnostica un fichero con puerto 65536 sin modificar el programa.
- Explica qué diferencia hay entre ejecutar con F5 y ejecutar normalmente con Node.

El laboratorio incluye cuatro ayudas progresivas y el archivo de pruebas descargable. La comparación en VS Code y el cambio real de versión con NVM requieren evidencia del equipo del estudiante: las pruebas del programa no bastan para acreditar esos conocimientos.

### Referencias oficiales

- [Ciclo de versiones de Node.js](https://nodejs.org/en/about/previous-releases).
- [nvm-windows](https://github.com/nvm-windows/nvm) y [nvm-sh](https://github.com/nvm-sh/nvm).
- [API de línea de comandos de Node.js](https://nodejs.org/api/cli.html#--env-filefile).
- [Depuración de Node.js en VS Code](https://code.visualstudio.com/docs/nodejs/nodejs-debugging).


## Resumen y autoevaluación

- `node -v` revela la versión, `process.execPath` revela el ejecutable y `process.cwd()` la carpeta de ejecución.
- `package.json` registra los scripts; `--watch` reinicia un programa al guardar cambios y `--env-file` carga configuración.
- **Pregunta:** si npm no encuentra index.js, ¿reinstalas Node? **Respuesta:** primero comprueba cwd y la ubicación del archivo.
- **Pregunta:** con .env en 4000 y argumento 4500, ¿qué imprime el ejemplo de la sección 5? **Respuesta:** 4500, salvo que cambies su lógica; no demuestra que se encuentre libre un puerto.
- **Pregunta:** ¿por qué un script npm con asignación POSIX puede fallar en Windows? **Respuesta:** npm selecciona su shell de scripts, no necesariamente la de la terminal desde la que lo invocas.
- **Pregunta:** ¿qué prueba el simulador del navegador? **Respuesta:** los ejemplos visuales y la generación de JSON, no una instalación, un servidor ni un depurador reales.

## Pedido de cuadernos · Paso 3 de 8

Abre Git Bash fuera del repositorio. Las siguientes órdenes crean un espacio de práctica nuevo. Si ya existe, entra en él y revisa su contenido antes de editar.

```bash
node -v
npm -v
node -p "process.execPath"
mkdir pedido-node && cd pedido-node
pwd
```

Compara la ruta del ejecutable con la que obtienes desde la terminal de VS Code. Si las versiones difieren, abre una terminal nueva y usa `type -a node` en Bash para identificar instalaciones distintas. No hace falta instalar paquetes para este recorrido.

## Principiante · Versiones y depuración

NVM selecciona el ejecutable de la terminal. VS Code puede seguir usando una sesión anterior. Compara process.execPath antes de depurar.

### Ejercicio guiado

Con una versión 24 instalada, selecciona la versión exacta de nvm list mediante nvm use. En macOS o Linux con nvm-sh puedes usar nvm use 24. Ejecuta node -p "process.execPath". Abre un archivo con const cantidad = 3 y en la siguiente línea console.log(cantidad * 3500). Pon allí un punto de interrupción y pulsa F5 con Node.js.

### Solución razonada

En Variables debe aparecer 3 antes de imprimir 10500. En Windows comprueba where.exe node y en Bash de macOS o Linux command -v node. Si cambió la ruta, reinicia la terminal de VS Code.

### Reto autónomo

Conserva versión, ruta y valor observado al cambiar 3 por 4.
