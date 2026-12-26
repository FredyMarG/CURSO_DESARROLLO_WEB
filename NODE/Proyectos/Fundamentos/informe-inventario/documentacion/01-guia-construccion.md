# 01. Informe de inventario

Nivel: Fundamentos. Prerrequisito: [08. JSON](../../../../Principiante/08.%20JSON/index.html), JavaScript moderno, CommonJS y npm. Duración orientativa: 90 minutos.

## Objetivo y alcance

Genera un informe de existencias a partir de un archivo JSON de ejemplo, utilizando módulos y npm. El proyecto se ejecuta localmente, sin paquetes externos ni datos personales.

El contrato recibe un arreglo de registros con nombre (texto no vacío después de quitar espacios extremos) y cantidad (entero seguro no negativo). Devuelve número de registros, unidades totales y nombres con menos de cinco unidades. Cinco unidades no es stock bajo, cero sí. No modifica ni ordena la entrada. El cálculo se separa de stdout: un resultado se puede reutilizar, un mensaje de consola no.

## Construcción paso a paso

1. Crea `package.json` en una carpeta de práctica, con `private: true` y `scripts.start` igual a `node cli.cjs`. No hay paquetes que instalar. En `inventario.json`, escribe tres objetos con `nombre` y `cantidad`; usa comillas dobles en claves y nombres, números sin comillas en cantidades.
2. En `informe.cjs` define `resumir(productos)`. Primero comprueba `Array.isArray`. Recorre con `for...of`, valida nombre, cantidad con `Number.isSafeInteger` y rechaza valores negativos. Comprueba también que el total acumulado sea seguro; sumar dos enteros seguros puede exceder el rango.
3. Inicializa el total a cero y la lista de bajos vacía; añade al arreglo solo cantidades menores que 5. Retorna el objeto y exporta con `module.exports = { resumir }`. No imprimas desde la función de negocio.
4. En `cli.cjs` importa `resumir`, carga el JSON con `require` dentro de `try`, llama a la función y presenta los tres campos. En `catch`, usa stderr y `process.exitCode = 1` para que Bash distinga fallo de éxito.
5. Ejecuta `npm start`; predice los resultados y verifica que un registro incorrecto al final impida imprimir un informe parcial.

```text
inventario.json → CLI → resumir → resultado → stdout
                   ↳ error → stderr + código 1
```

## Ejecución desde Git Bash

Desde la raíz de la academia:

```bash
cd NODE/Proyectos/Fundamentos/informe-inventario
npm start
```

Para cambiar cantidades sin modificar el repositorio, desde esa carpeta crea una copia temporal en Git Bash:

```bash
practica=$(mktemp -d)
cp cli.cjs informe.cjs inventario.json package.json "$practica/"
cd "$practica"
cp inventario.json inventario.original.json
printf '%s\n' '[{"nombre":"Cuaderno","cantidad":0},{"nombre":"Carpeta","cantidad":5}]' > inventario.json
npm start
echo $?
printf '%s\n' '[{"nombre":"Cuaderno","cantidad":-1}]' > inventario.json
cp inventario.json entrada-invalida.json
npm start
echo $?
cmp inventario.json entrada-invalida.json
echo $?
cp inventario.original.json inventario.json
npm start
```

Primera variante: 2 productos, 5 unidades y solo Cuaderno en stock bajo; salida 0. Entrada negativa: Error: Producto inválido, salida 1. `cmp` debe devolver 0 porque el archivo no cambió. Después recuperas el ejemplo; la copia queda disponible para más ensayos.

## Resultado esperado

```text
Productos: 3
Unidades: 18
Stock bajo: Cuaderno
```

## Modalidades

- Guiada: reproduce los pasos y explica cada línea.
- Semiguiada: Añade un campo categoría y genera un resumen por categoría. Comprueba que la suma por categorías coincida con el total, y que 4 y 5 se distingan.
- Autónoma: Construye un informe de biblioteca con libros disponibles y agotados, conservando la validación. Incluye un conjunto vacío, un caso incorrecto y justifica el umbral y código de salida.

## Pistas progresivas

1. Identifica entrada, transformación y salida.
2. Usa require para cargar el JSON y module.exports para compartir la función.
3. Valida todo antes de imprimir, suma una vez y decide el stock bajo con una comparación estricta; verifica un límite y después un error.
4. Solucionario separado: [cli.cjs](../cli.cjs), [informe.cjs](../informe.cjs), [inventario.json](../inventario.json), [package.json](../package.json).

## Errores frecuentes y verificación

Si JSON no se puede analizar, revisa comillas y comas. No modifiques el archivo original desde la función de informe.

| Caso | Resultado | Motivo |
| --- | --- | --- |
| Arreglo vacío | 0 productos, 0 unidades, Ninguno | Entrada válida |
| Cantidades 4 y 5 | Solo 4 en stock bajo | Comparación estricta |
| Cantidad como texto, 2.5 o -1 | Error, salida 1 | No convertir ni redondear silenciosamente |
| Nombre vacío o espacios | Error, salida 1 | No hay nombre utilizable |
| 9007199254740991 + 1 | Error, salida 1 | Total fuera del rango seguro |

## Evaluación

- Importar datos JSON locales y utilizar CommonJS sin dependencias.
- Validar registros y calcular unidades totales y stock bajo.
- Rechazar datos inválidos sin modificar el archivo de entrada.
- Reproducir el informe y explicar los módulos y scripts npm.

Entrega c1: archivos y explicación de CommonJS/npm (25); c2: ejemplo, vacío y frontera 4/5 (35); c3: salida 1, cmp igual y razón de rechazo (25); c4: comando reproducido y explicación propia (15). Otra solución que conserve el contrato es válida. Registra el comando, resultado real y explicación propia. Consulta la [rúbrica](../rubrica.json). La página estática presenta una referencia, no ejecuta el proceso Node.js.

Referencias: [CommonJS](https://nodejs.org/docs/latest-v24.x/api/modules.html), [process.exitCode](https://nodejs.org/docs/latest-v24.x/api/process.html#processexitcode), [Number.isSafeInteger](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Number/isSafeInteger).
