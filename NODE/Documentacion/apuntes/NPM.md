# GUÍA DE ESTUDIO — Módulo 07: NPM y Gestión de Paquetes

**Curso:** CURSO_DESARROLLO_WEB  
**Nivel:** Principiante (Fundamentos)  
**Requisitos:** Node.js LTS con soporte vigente, npm, Bash y VS Code  
**Objetivo:** Dominar `npm` (Node Package Manager) para administrar dependencias externas, comprender el versionado semántico (SemVer), diferenciar `dependencies` de `devDependencies`, usar `package-lock.json` con `npm ci`, ejecutar herramientas con `npx` y automatizar scripts profesionales.

---

## 1. ¿Qué es `npm` y anatomía de `package.json`?

**npm** es el gestor de paquetes estándar de Node.js. Permite instalar bibliotecas de terceros desde el registro oficial, gestionar versiones reproducibles y ejecutar scripts de automatización. Node.js ejecuta JavaScript; npm gestiona paquetes y scripts. El ejemplo de manifiesto siguiente muestra sintaxis de paquetes externos para una ampliación posterior, no es la configuración que necesitas para aprender Node nativo. Express es un framework web que se estudiaría después de HTTP (M14); ESLint es una herramienta auxiliar. No los instales para seguir la ruta obligatoria.

```json
{
  "name": "mi-api-node",
  "version": "1.2.0",
  "private": true,
  "type": "module",
  "scripts": {
    "start": "node src/index.js",
    "dev": "node --watch src/index.js",
    "test": "node --test"
  },
  "dependencies": {
    "express": "^4.21.0"
  },
  "devDependencies": {
    "eslint": "^9.0.0"
  }
}
```

> **Consejo:** Usa `"private": true` en proyectos de aplicaciones para evitar publicarlos accidentalmente en el registro público de npm.

---

## 2. Versionado Semántico (SemVer): `MAJOR.MINOR.PATCH`

Las versiones de paquetes en npm se expresan con el formato **`MAJOR.MINOR.PATCH`** (ejemplo: `4.21.2`):

| Parte | Cuándo sube | Ejemplo |
|---|---|---|
| **MAJOR** (`4`) | Cambios incompatibles (*breaking changes*) | `4.0.0` → `5.0.0` |
| **MINOR** (`21`) | Nuevas funciones compatibles hacia atrás | `4.21.0` → `4.22.0` |
| **PATCH** (`2`) | Corrección de errores (*bugfixes*) | `4.21.2` → `4.21.3` |

### Rangos con `^` (caret) y `~` (tilde)

| Notación | Qué versiones permite actualizar | Ejemplo (`1.4.2`) |
|---|---|---|
| `^1.4.2` | Permite subir **MINOR** y **PATCH** (sin cambiar `MAJOR`) | `>=1.4.2 <2.0.0` |
| `~1.4.2` | Permite subir **solo PATCH** (mantiene `MAJOR.MINOR`) | `>=1.4.2 <1.5.0` |
| `1.4.2` | Versión exacta fija (no actualiza automáticamente) | Solo `1.4.2` |


**Atención:** la regla de `^` de la tabla es para versiones con MAJOR mayor que cero. Para `^0.2.3` el límite superior es `0.3.0`; para `^0.0.3`, el límite es `0.0.4`. La biblioteca SemVer de npm también distingue versiones preliminares. Consulta sus [reglas de rangos](https://github.com/npm/node-semver#caret-ranges-123-025-004); no utilices la función simplificada del ejemplo como un resolvedor de dependencias.

---

## 3. Cómo instalar dependencias (`dependencies` vs `devDependencies`)

Antes de instalar paquetes en una carpeta nueva, inicializa el manifiesto con `npm init -y` para generar `package.json`. Los comandos con nombres de paquetes externos de abajo son ejemplos de sintaxis; requieren conexión (o caché preparada) y son voluntarios. Para practicar instalación, fijación e instalación limpia sin red ni frameworks utiliza el laboratorio local de esta guía.

### Comandos esenciales de instalación — referencia de la práctica complementaria

```bash
# 1) Dependencia de producción (atajo: npm i)
npm install express
npm i zod cors                  # varios paquetes a la vez

# 2) Versión específica o exacta (sin ^ ni ~)
npm i express@4.21.0
npm i express@4.21.0 --save-exact   # o -E

# 3) Dependencia solo de desarrollo (linters, tests, formateadores)
npm i -D eslint prettier        # -D equivale a --save-dev

# 4) Herramienta local (preferible a npm i -g nodemon para compartir versiones).
# Instala nodemon en las dependencias de desarrollo del proyecto.
npm i -D nodemon

# 5) Reconstruir node_modules/ tras clonar un proyecto de Git
npm install
```

Al ejecutar `npm install <paquete>`, npm realiza tres acciones:
1. Resuelve e instala el paquete y sus subdependencias dentro de `node_modules/` (puede reutilizar caché y paquetes locales).
2. Registra la dependencia en `package.json` (`dependencies` o `devDependencies`).
3. Crea o actualiza `package-lock.json` con las versiones exactas y hashes de integridad.

| Sección | Para qué sirve | Comando |
|---|---|---|
| `dependencies` | Paquetes necesarios para que la app funcione en producción (`express`, `zod`) | `npm install express` |
| `devDependencies` | Herramientas solo para desarrollo o pruebas (`eslint`, `prettier`) | `npm install -D eslint` |

---

## 4. `package-lock.json`, `npm ci` y scripts

### ¿Qué es y qué guarda `package-lock.json`?

Mientras `package.json` declara rangos flexibles (ej. `"express": "^4.21.0"`), **`package-lock.json`** es generado y actualizado automáticamente por `npm` para congelar el **árbol exacto de dependencias y subdependencias** instaladas en `node_modules/`.

Cada entrada dentro de `"packages"` registra:
- **`version`:** versión exacta instalada (ej. `"4.21.2"`, sin `^` ni `~`).
- **`resolved`:** URL exacta del tarball descargado desde el registro.
- **`integrity`:** hash criptográfico (`sha512-...`) para verificar sus bytes respecto del lockfile confiable. Esto no certifica que el paquete sea seguro ni que su código no tenga fallos.
- **`dev: true`:** marca las dependencias exclusivas de desarrollo.
- **`lockfileVersion`:** versión del formato del lockfile (`3` en npm moderno).

| Aspecto | `package.json` | `package-lock.json` |
|---|---|---|
| **Quién lo edita** | Tú y `npm` | Solo `npm` automáticamente (no editar a mano) |
| **Qué declara** | Dependencias directas, rangos (`^`, `~`) y scripts | Árbol completo y exacto (directas + subdependencias) |
| **Se sube a Git** | **Sí** | **Sí** (siempre, mientras `node_modules/` va en `.gitignore`) |

### `npm install` vs `npm ci` y conflictos en Git

- **`npm install`:** lee `package.json`, instala paquetes y **puede actualizar** `package-lock.json`.
- **`npm ci` (*Clean Install*):** borra `node_modules` e instala según `package-lock.json` sin modificarlo y falla si las dependencias declaradas no coinciden. Otros factores (plataforma, versión de Node/npm, opciones, scripts) pueden afectar el resultado.
- **`npm install --package-lock-only`:** actualiza `package-lock.json` sin descargar `node_modules/`.
- **Si hay conflicto de Git en `package-lock.json`:** resuelve primero `package.json` y luego ejecuta `npm install` para regenerar el lockfile limpio.
- **Hooks `pre` y `post`:** si defines `"pretest"` o `"postbuild"`, npm los ejecuta automáticamente antes o después de `"test"` o `"build"`.

---

## 5. `npx`, auditoría de seguridad y mantenimiento

| Comando | Función |
|---|---|
| `npx <paquete>` | Ejecuta una herramienta CLI local o puede descargarla/instalarla temporalmente si no existe (ej. `npx eslint .`); revisa nombre, versión y origen antes de aceptar |
| `npm outdated` | Muestra qué paquetes tienen versiones más recientes disponibles |
| `npm audit` | Analiza vulnerabilidades conocidas en tus dependencias |
| `npm audit fix` | Intenta corregir alertas mediante cambios de dependencias; revisa el diff y vuelve a probar |
| `npm list --depth=0` | Muestra solo las dependencias directas instaladas en tu proyecto |
| `npm update` | Actualiza paquetes respetando los rangos (`^` / `~`) de `package.json` |
| `npm uninstall <pkg>` | Desinstala un paquete y lo elimina de `package.json` |

> **Tip profesional:** en `package.json` puedes declarar `"engines": { "node": ">=20.0.0" }` para documentar la versión mínima de Node.js requerida y usar un archivo `.npmrc` con `save-exact=true` si prefieres fijar versiones exactas.

---

## 6. Buenas prácticas y errores comunes

| Buena práctica | Error que evita |
|---|---|
| Incluir `node_modules/` en `.gitignore` | Subir miles de archivos pesados al repositorio Git |
| Subir `package.json` y `package-lock.json` | Diferencias de versiones entre tu PC y el servidor |
| Usar `npm ci` en despliegues y pipelines | Actualizaciones sorpresa en producción |
| Usar Git Bash y comprobar `command -v npm` | Confusión entre ejecutables o rutas del entorno de desarrollo |

---

## 7. Analogía y diagrama

Imagina una **receta de cocina profesional**:
- `package.json` es la **lista de ingredientes** con márgenes permitidos (`^` o `~`).
- `package-lock.json` es la **factura exacta** con la marca y lote preciso usado para que el plato siempre salga idéntico.
- `node_modules/` es la **despensa temporal** que se reconstruye con `npm ci` cuando llegas a otra cocina.

```mermaid
flowchart LR
    A[package.json] -->|define rangos SemVer| B[npm install]
    B -->|fija árbol exacto| C[package-lock.json]
    C -->|instalación reproducible| D[npm ci -> node_modules]
```

---

## 8. Proyecto integrador con pruebas (`node --test`)

```js
// test/semver.test.js
import test from 'node:test';
import assert from 'node:assert/strict';

// Demostración limitada a versiones estables con MAJOR superior a cero.
function cumpleCaret(actual, minimo) {
  const [majA, minA, patA] = actual.split('.').map(Number);
  const [majM, minM, patM] = minimo.split('.').map(Number);
  if (majM === 0) throw new RangeError('El ejemplo solo admite MAJOR > 0');
  if (majA !== majM) return false;
  if (minA !== minM) return minA > minM;
  return patA >= patM;
}

test('rango ^1.4.2 acepta 1.9.0 y rechaza 2.0.0', () => {
  assert.equal(cumpleCaret('1.9.0', '1.4.2'), true);
  assert.equal(cumpleCaret('2.0.0', '1.4.2'), false);
});
```

---

## 9. Ejercicios por niveles y solucionario

- **Básico:** inicializa una carpeta con `npm init -y`, marca `"private": true` y agrega un script `"saludar": "node -e \"console.log('Hola npm')\""` usando `npm pkg set`.
- **Intermedio:** compara qué versiones acepta `~2.3.1` frente a `^2.3.1` y explica cuál permite pasar a `2.4.0`.
- **Avanzado:** escribe un script de validación en `node --test` que compruebe si un `package.json` tiene `"private": true` y script `"test"`.

### Pistas escalonadas (antes de la solución)

1. Distingue el manifiesto de la instalación y la diferencia entre tipo booleano y cadena.
2. Usa `npm pkg set --json`, los límites de SemVer y el módulo nativo `node:test`.
3. Comprueba el manifiesto antes y después, prueba dos versiones con la misma base y una con MINOR siguiente; valida tanto `private` como la existencia de un script test no vacío.

### Solucionario rápido (cuarta ayuda)

`--json` convierte el texto `true` en booleano JSON (consulta la [opción json de npm](https://docs.npmjs.com/cli/config/#json)). Sin ese flag, `npm pkg set private=true` guarda una cadena. Comprueba con `node -p 'typeof require("./package.json").private'`: debe decir `boolean`.

```bash
npm init -y
npm pkg set private=true --json
npm pkg set scripts.saludar="node -e \"console.log('Hola npm')\""
npm run saludar
```

Espera una línea de la aplicación: `Hola npm`.

**Intermedio:** `~2.3.1` acepta desde 2.3.1 hasta antes de 2.4.0; `^2.3.1` acepta desde 2.3.1 hasta antes de 3.0.0 (versiones estables). Ambas aceptan 2.3.2; solo caret acepta 2.4.0. Ninguna acepta 3.0.0 ni 2.3.0.

**Avanzado (anticipación guiada del M15):** el código de prueba se ofrece completo; no se exige dominar todavía node:test. En la carpeta del manifiesto del básico, configura `npm pkg set scripts.test="node --test"` y guarda como `manifiesto.test.cjs`:

```js
const test = require('node:test'); // Importa el ejecutor nativo de casos de prueba.
const assert = require('node:assert/strict'); // Compara tipos y valores sin coerción.
const fs = require('node:fs'); // Lee el manifiesto local de forma síncrona en esta prueba breve.
test('manifiesto privado y script de pruebas configurado', () => { // Define el caso y sus aserciones.
  const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8')); // Lee el archivo del proyecto.
  assert.equal(pkg.private, true); // Rechaza el texto "true" y la ausencia del campo.
  assert.equal(typeof pkg.scripts?.test, 'string'); // Verifica que exista el comando.
  assert.notEqual(pkg.scripts.test.trim(), ''); // No acepta un script vacío.
});
```

Ejecuta `npm test`; espera 1 prueba aprobada. Cambia temporalmente `private` por la cadena `"true"` y comprueba que falla; restaura el booleano. La prueba confirma configuración, no que el comando sea una suite de calidad completa.

## Laboratorio guiado de instalación reproducible (nativo, sin red)

**Objetivo:** distinguir manifiesto, paquete empacado, lockfile e instalación. Crea un paquete ficticio local, instala su tarball exacto y verifica que npm ci reconstruya la dependencia sin cambiar el lockfile. Ejecuta en **Git Bash**, dentro de una carpeta temporal vacía y no en el repositorio del curso. No depende de Express, ni de una cuenta npm. El flag offline impide consultas de red; ignore-scripts evita ejecutar hooks de instalación; no-audit excluye la consulta del registro en este laboratorio. No sustituye la auditoría de paquetes reales.

Guarda el siguiente bloque completo como `laboratorio.sh` dentro de la carpeta temporal; ejecuta `bash laboratorio.sh`. No publiques el paquete.

```bash
# LAB NPM LOCAL: trabajar únicamente en una carpeta temporal.
set -e
mkdir paquete aplicacion
cd paquete
npm init -y
npm pkg set name=saludo-local version=1.0.0 main=index.cjs
printf '%s\n' "module.exports = () => 'Hola local';" > index.cjs
npm pack --offline --ignore-scripts
cd ../aplicacion
npm init -y
npm pkg set private=true --json
npm install --offline --ignore-scripts --no-audit ../paquete/saludo-local-1.0.0.tgz
node -p "require('saludo-local')()"
cp package-lock.json lock-previo.json
npm ci --offline --ignore-scripts --no-audit
cmp package-lock.json lock-previo.json
node -p "require('saludo-local')()"
node -p "require('./node_modules/saludo-local/package.json').version"
```

**Resultado esperado:** npm crea el tarball y la dependencia local, ambas ejecuciones imprimen `Hola local`, cmp finaliza sin salida ni cambios y la versión final es `1.0.0`. Inspecciona el campo dependencies en package.json y la ruta file: en package-lock.json. El archivo .tgz debe seguir disponible. No se requirió descargar un framework. Deja los archivos de práctica en la carpeta temporal o retírala al terminar.

**Diagnóstico/transferencia:** renombra temporalmente el tarball y explica por qué otro equipo sin ese archivo ni caché no puede reinstalarlo. Restaura su nombre. En un proyecto real se necesita conservar el origen de la dependencia y sus versiones; reproducibilidad no equivale a ausencia de vulnerabilidades.

---

## 10. Evaluación y checklist de dominio

- [ ] Diferencio `dependencies` de `devDependencies`.
- [ ] Entiendo `MAJOR.MINOR.PATCH` y la diferencia entre `^` y `~`.
- [ ] Sé por qué `package-lock.json` sí va en Git y `node_modules/` no.
- [ ] Sé cuándo usar `npm ci`, `npx` y `npm audit`.


---

## Hoja de Trucos (Cheatsheet) — NPM y `package.json`

| Comando / Campo | Uso Principal |
| :--- | :--- |
| `npm init -y` | Crea `package.json` con valores por defecto |
| `npm install pkg` / `-D pkg` | Instala dependencia de producción o desarrollo (`devDependencies`) |
| `npm ci` | Instalación limpia y reproducible usando `package-lock.json` (CI/CD) |
| `npm run <script>` | Ejecuta scripts definidos en `"scripts"` |
| `npm audit` / `npm outdated` | Revisa vulnerabilidades y versiones desactualizadas |
| `^1.2.3` vs `~1.2.3` | `^` permite minor+patch (`1.x.x`); `~` solo patch (`1.2.x`) |

## Práctica de transferencia · Inspeccionar un manifiesto de npm

**Requisitos previos.** Uso de npm init y nociones de módulos.

¿Declarar un script equivale a instalar una dependencia? Anota tu predicción. En una carpeta de práctica guarda el ejemplo como `prueba.mjs` y ejecuta `node prueba.mjs` sin argumentos.

```js
const paquete = { scripts: { inicio: "node app.mjs" } };
console.log(paquete.scripts.inicio, Boolean(paquete.dependencies));
```

**Resultado esperado**

```text
node app.mjs false
```

**Diagnóstico y variación.** En una carpeta de práctica ejecuta npm init -y y npm pkg set scripts.inicio="node app.mjs". Crea app.mjs con un mensaje y ejecuta npm run inicio. El script usa Node sin instalar librerías.


## Pedido de cuadernos · Paso 7 de 8

En Git Bash, desde `pedido-node`, configura una orden reproducible para ejecutar la aplicación.

```bash
npm init -y
npm pkg set scripts.start="node app.mjs"
npm start
```

La salida del programa sigue siendo 10500. Comprueba el script con `npm pkg get scripts.start`. Si npm no encuentra el archivo de proyecto, usa `pwd` y `ls` antes de crear otro. Las extensiones .mjs permiten utilizar módulos ES sin cambiar la interpretación de otros archivos .js.

## Principiante · Reinicio y argumentos

npm ejecuta los binarios locales de un script. Nodemon reinicia el proceso cuando cambia un archivo observado. El reinicio elimina los datos que solo viven en memoria.

### Ejercicio guiado obligatorio (nativo)

En una carpeta de práctica crea app.cjs con `console.log(process.argv.slice(2))`. Inicializa el manifiesto con npm init -y y configura `npm pkg set "scripts.dev=node --watch app.cjs"`. Ejecuta `npm run dev -- --cantidad 3`; modifica el mensaje y guarda. Comprueba que reinicia y detén con Ctrl+C. El modo watch de Node es nativo: no necesita Nodemon.

### Variante complementaria con Nodemon

Si deseas practicar la herramienta solicitada en el temario, necesita una instalación npm (conexión o caché). No es requisito para la práctica nativa. En una carpeta de práctica con npm init -y ejecuta npm install -D nodemon. Crea app.cjs con console.log(process.argv.slice(2)). Configura npm pkg set "scripts.dev=nodemon app.cjs" y ejecuta npm run dev -- --cantidad 3.

### Solución razonada

Verás el array con los dos argumentos de texto, '--cantidad' y '3'. Modifica el mensaje, guarda y comprueba el reinicio. Detén con Ctrl+C. Más adelante Yargs convertirá las opciones y Winston separará los registros de la salida.

### Reto autónomo

Explica qué hace el separador -- y qué dato perderías al reiniciar.

## Referencias oficiales de consulta

Estas fuentes complementan el material local; no se requiere conexión para leer la guía ni resolver el itinerario nativo. Las variantes externas se han marcado por separado. Consulta la versión de Node.js usada en tu práctica.

- [Documentación npm: package.json y lockfile](https://docs.npmjs.com/about-package-json-and-package-lock-json-files/)
- [Scripts de npm](https://docs.npmjs.com/misc/scripts/)
