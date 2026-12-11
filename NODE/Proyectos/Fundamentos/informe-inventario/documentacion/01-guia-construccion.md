# 01. Informe de inventario

Nivel: Fundamentos. Prerrequisito: módulo 08. JSON. Duración orientativa: 90 minutos.

## Objetivo y alcance

Genera un informe de existencias a partir de un archivo JSON de ejemplo, utilizando módulos y npm. El proyecto se ejecuta localmente, sin paquetes externos ni datos personales.

## Construcción paso a paso

1. Crea package.json y un archivo inventario.json con tres productos.
2. Separa la función que valida y resume los datos en informe.cjs.
3. Importa el JSON y la función desde cli.cjs; imprime el resumen.
4. Ejecuta npm start desde Git Bash y cambia cantidades para comprobar los resultados.

## Ejecución desde Git Bash

Desde la raíz de la academia:

```bash
cd NODE/Proyectos/Fundamentos/informe-inventario
npm start
```

Modifica una cantidad a 0 y ejecuta otra vez; luego prueba un número negativo y verifica que el proceso termina con error. Restaura el archivo de ejemplo.

## Resultado esperado

```text
Productos: 3
Unidades: 18
Stock bajo: Cuaderno
```

## Modalidades

- Guiada: reproduce los pasos y explica cada línea.
- Semiguiada: Añade un campo categoría y genera un resumen por categoría.
- Autónoma: Construye un informe de biblioteca con libros disponibles y agotados, conservando la validación.

## Pistas progresivas

1. Identifica entrada, transformación y salida.
2. Usa require para cargar el JSON y module.exports para compartir la función.
3. Importa el JSON y la función desde cli.cjs; imprime el resumen.
4. Solucionario separado: [cli.cjs](../cli.cjs), [informe.cjs](../informe.cjs), [inventario.json](../inventario.json), [package.json](../package.json).

## Errores frecuentes y verificación

Si JSON no se puede analizar, revisa comillas y comas. Una cantidad negativa o no entera debe rechazarse. No modifiques el archivo original desde la función de informe.

## Evaluación

- Importar datos JSON locales y utilizar CommonJS sin dependencias.
- Validar registros y calcular unidades totales y stock bajo.
- Rechazar datos inválidos sin modificar el archivo de entrada.
- Reproducir el informe y explicar los módulos y scripts npm.

Registra el comando, resultado real y explicación propia. Consulta la [rúbrica](../rubrica.json). La página estática presenta una referencia, no ejecuta el proceso Node.js.
