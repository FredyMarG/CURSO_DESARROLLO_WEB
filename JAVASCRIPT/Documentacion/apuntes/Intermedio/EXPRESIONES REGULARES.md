# GUÍA DE ESTUDIO — Expresiones Regulares (`RegExp`) en JavaScript

**Prerrequisitos:** cadenas (M07), arrays (M09), funciones (M12) y errores (M22).  
**Objetivos verificables:** predecir coincidencias parciales/completas, extraer sin desreferenciar null, reconocer lastIndex y elegir una operación literal o un patrón. No se exigen APIs del navegador.

**Curso:** CURSO_DESARROLLO_WEB  
**Nivel:** Intermedio (M23).  
**Objetivo:** Dominar las **Expresiones Regulares (`RegExp`)** en JavaScript para comprobar formatos orientativos (correo, fecha, slug), sin deducir existencia, seguridad ni validez de calendario, buscar coincidencias con `test()`/`match()`/`matchAll()` y transformar textos con `replace()`/`replaceAll()`.

---

## 1. ¿Qué es una Expresión Regular (`RegExp`)?

Una **Expresión Regular** es un patrón de búsqueda que describe un conjunto de cadenas de texto. En JavaScript se puede crear de dos formas:
- **Literal (recomendada si el patrón es fijo):** `/^[a-z0-9]+$/i`
- **Constructor (útil si el patrón es dinámico desde una variable):** `new RegExp('^' + palabra, 'i')` (solo si palabra es patrón de confianza; si es texto literal, usa `includes()` o `RegExp.escape()` cuando exista)

---

## 2. Banderas (*Flags*) esenciales

| Flag | Significado | Ejemplo |
|---|---|---|
| `g` | Global: busca **todas** las coincidencias, no solo la primera | `/\d+/g` |
| `i` | Insensible a mayúsculas y minúsculas (*case-insensitive*) | `/node/i` |
| `m` | Multilínea: `^` y `$` aplican al inicio/fin de cada línea | `/^error/gm` |
| `u` | Modo Unicode: puntos de código y escapes de propiedades como `\p{L}`, no grupos de grafemas | `/\p{L}+/gu` |

---

## 3. Clases de caracteres, anclas y cuantificadores

| Token | Qué coincide |
|---|---|
| `\d` / `\D` | Dígito (`0–9`) / No dígito |
| `\w` / `\W` | Carácter de palabra (principalmente ASCII: letra, número o `_`; ciertas equivalencias con i+u) / Lo contrario |
| `\s` / `\S` | Espacio, tab o salto de línea / No espacio |
| `^` y `$` | Inicio y fin de entrada sin m; con m también límites de líneas |
| `+`, `*`, `?` | 1 o más, 0 o más, 0 o 1 (opcional) |
| `{n,m}` | Entre `n` y `m` repeticiones (ej. `\d{4}`) |
| `[abc]` / `[^abc]` | Cualquiera de `a, b, c` / Cualquiera EXCEPTO `a, b, c` |

---

## 4. Métodos principales en JS (`RegExp` y `String`)

```js
const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// 1) Validar (devuelve true / false)
console.log(regexEmail.test('ana@curso.dev')); // true

// 2) Extraer grupos nombrados con match()
const fecha = '2026-11-25'.match(/^(?<anio>\d{4})-(?<mes>\d{2})-(?<dia>\d{2})$/);
console.log(fecha?.groups); // { anio: '2026', mes: '11', dia: '25' }

// 3) Reemplazar múltiples coincidencias
const slug = 'Curso   Node JS!'.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); // curso-node-js (política ASCII)
```

> **Trampa clásica:** Si usas la bandera `g` junto con `.test()`, `regex.lastIndex` avanza en cada llamada y puede alternar `true`/`false`. Para validar cada dato de forma independiente, usa un patrón sin `g` ni `y`, o reinicia explícitamente `lastIndex`. No siempre alterna: puede haber más coincidencias.

---

## ✅ Checklist de dominio del módulo

- [ ] Diferenciar literal `/patrón/flags` vs `new RegExp()`.
- [ ] Usar anclas `^` y `$` al validar entradas completas.
- [ ] Aplicar `\d`, `\w`, `\s`, `+`, `*`, `?` y `{n,m}`.
- [ ] Extraer datos con grupos de captura `(...)` y grupos nombrados `(?<nombre>...)`.
- [ ] Evitar la trampa de `lastIndex` al usar `.test()` con el flag `g`.


---

## Banderas (Flags) Esenciales

| Flag | Significado | Ejemplo |
| :--- | :--- | :--- |
| `g` | Búsqueda global (todas las coincidencias) | `/js/g` |
| `i` | Insensible a mayúsculas/minúsculas | `/hola/i` |
| `m` | Multilínea (`^` y `$` por cada línea) | `/^item/gm` |
| `s` | DotAll (`.` también coincide con `\n`) | `/<a>.*<\/a>/s` |
| `u` | Modo Unicode (puntos de código, propiedades `\p{L}`) | `/\p{L}+/gu` |

---

## Cuantificadores, Anclas y Grupos

| Patrón | Significado | Ejemplo |
| :--- | :--- | :--- |
| `^` / `$` | Inicio y fin de cadena/línea | `/^\d{4}$/` |
| `+` / `*` / `?` | 1+, 0+, 0 o 1 repetición | `/colou?r/` |
| `{n,m}` | Entre `n` y `m` repeticiones | `/\d{2,4}/` |
| `+?` / `*?` | Cuantificador perezoso (*lazy*) | `/".*?"/` |
| `(abc)` / `(?:abc)` | Grupo de captura vs no captura | `/(?:https?):\/\/([^/]+)/` |
| `(?<nombre>...)` | Grupo nombrado | `/(?<year>\d{4})-(?<month>\d{2})/` |
| `(?=...)` / `(?!...)` | Lookahead positivo y negativo | `/\d+(?=€)/` |

---

## Métodos Modernos en JavaScript

```js
// 1. Validar formato rápido
const esEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test('ana@dev.com');

// 2. Iterar todas las capturas con matchAll()
const texto = 'ID: #104, ID: #208';
for (const m of texto.matchAll(/#(?<id>\d+)/g)) {
  console.log(m.groups.id); // "104", "208"
}

// 3. Reemplazo dinámico con función
const censurado = 'Tel: 3001234567'.replace(/\d(?=\d{4})/g, '*'); // Tel: ******4567
```

---

## ❌ Errores Comunes con RegEx

1. **Reutilizar una RegEx con flag `g` usando `.test()`:** El puntero interno `lastIndex` avanza y alterna `true`/`false` en llamadas seguidas. Quita `g` si solo validas con `.test()`.
2. **Olvidar escapar caracteres especiales:** `.` `+` `*` `?` `(` `)` `[` `]` deben escaparse con `\` cuando buscas el carácter literal (ej. `\.com`).
3. **Catastrophic Backtracking:** Cuantificadores anidados como `(a+)+` sobre entradas largas pueden congelar el hilo principal (ReDoS).
4. **Parsear HTML complejo con RegEx:** Usa `DOMParser` o el DOM nativo para HTML arbitrario.

---

## ✅ Buenas Prácticas

- Usa grupos nombrados `(?<clave>...)` para que tus patrones sean legibles y fáciles de mantener.
- Prefiere cuantificadores acotados (`{1,50}`) frente a `.*` sin límites en entradas de usuario.
- Distingue texto literal de sintaxis de patrón. `RegExp.escape()` es reciente: detecta su disponibilidad; si solo buscas una subcadena usa `includes()`. No prometas que escapar un dato valida el dominio ni ejecutes patrones ajenos arbitrarios sin política de recursos.

---

## Hoja de Trucos (Cheatsheet) — Expresiones Regulares

| Elemento | Descripción |
| :--- | :--- |
| `\d` / `\D` | Dígito `[0-9]` / No dígito |
| `\w` / `\W` | Alfanumérico `[A-Za-z0-9_]` / No alfanumérico |
| `\s` / `\S` | Espacio en blanco / No espacio |
| `\b` | Límite de palabra |
| `regex.test(str)` | Devuelve `true` o `false` |
| `str.matchAll(regex)` | Iterador con todas las coincidencias y grupos (`g` requerido) |
| `str.replaceAll(regex, fn)` | Reemplaza todas las coincidencias |

## Referencias oficiales

- **MDN Web Docs — JavaScript / Web APIs:** documentación oficial de referencia para GUÍA DE ESTUDIO — Expresiones Regulares (`RegExp`) en JavaScript (<https://developer.mozilla.org/es/docs/Web/JavaScript> y <https://developer.mozilla.org/es/docs/Web/API>).
- **Especificación ECMAScript / WHATWG:** comportamiento estándar del lenguaje y APIs del navegador.

## Práctica de diagnóstico

**Prerrequisitos.** Cadenas.

Comprueba si /[0-9]+/ acepta "a2b".

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** Sí. Usa /^[0-9]+$/ para exigir solo dígitos en una entrada de una línea.

## Modelo mental y límites
Una expresión regular es como una plantilla de búsqueda, no un verificador de identidad. El motor recibe texto y patrón, comprueba posiciones y caracteres, devuelve una coincidencia (o ninguna); luego aplicamos las reglas de negocio.

```text
texto + patrón → coincidencia → forma aceptada/rechazada
                        ↓
                   regla de dominio independiente
```

```javascript
console.log(/^\d{4}$/.test("1234\n")); // false, sin m
console.log(/^\d{4}$/m.test("1234\nabc")); // true: una línea
console.log(/\w+/.test("ñ")); // false (sin i+u)
console.log(/\p{L}+/u.test("ñ")); // true
const re = /\d+/g;
console.log(re.test("12 34"), re.lastIndex); // true, 2
console.log(re.test("12 34"), re.lastIndex); // true, 5
console.log(re.test("12 34"), re.lastIndex); // false, 0
```

No confundas `match()` con `g` (coincidencias completas, no grupos), `exec()` (primera coincidencia desde el estado actual), `matchAll()` (iterador de capturas, requiere g si recibe RegExp), `replace()` (una coincidencia sin g) y `replaceAll()` (todas; requiere g si recibe RegExp). Un grupo de forma ISO puede capturar 2026-02-31; comprueba calendario mediante M21. Un patrón de correo no verifica buzón; uno de contraseña no mide su resistencia. Evita medir patrones peligrosos con cadenas largas en el hilo de interfaz: explica el riesgo de retroceso sin ejecutarlo. Los límites de longitud y patrones simples ayudan, no constituyen garantía universal.

## Laboratorio paso a paso (sin red)
1. Abre la diapositiva Simulador de RegExp; predice si hola1234 y 2026 tienen cuatro dígitos exclusivamente.
2. Modifica el texto en cada escenario. Anota tanto resultado parcial como completo; prueba fecha mal formada y otra imposible pero bien formada.
3. Selecciona lastIndex, compara 123 con 12 34 y cadena vacía; anota índices. Copia el código generado a consola. El simulador ejecuta patrones constantes, no sintaxis escrita por el usuario.
4. En el laboratorio editable (marco aislado), prueba código postal, capturas de un correo orientativo y slug ASCII. Verifica vacío, espacios, símbolos y ausencia de coincidencia.

## Ejercicios, reto y evaluación
- Guiado: código postal como texto de cinco dígitos; conservar cero inicial.
- Semiguiado: extraer usuario y dominio de una forma sencilla de correo; devolver null ante fallo. No comunicar «correo verificado».
- Autónomo: slug con política ASCII explícita; si no hay caracteres admitidos, devuelve cadena vacía y permite elegir otro título.
- Evaluación: explica cuándo usar includes, cómo cambia lastIndex y por qué una fecha imposible coincide. Entrega resultados esperados/observados para caso válido, inválido y límite de cada ejercicio.

### Ayudas progresivas
1. Conceptual: separa búsqueda parcial, coincidencia completa y regla de dominio.
2. Herramienta: anclas sin m, grupos nombrados y replace con g.
3. Procedimiento: patrón pequeño, verifica null antes de usar grupos, aplica política del slug y prueba fronteras.
4. Solucionario: compara una vez resueltos los retos; acepta funciones equivalentes con el mismo contrato.

### Solución razonada

```javascript
const postal = text => /^\d{5}$/.test(text);
const partes = text => /^(?<user>[^\s@]+)@(?<dom>[^\s@]+\.[^\s@]+)$/.exec(text)?.groups ?? null;
const slugAscii = text => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
console.log(postal("01234"), postal("1234"), postal("12345x")); // true false false
console.log(partes("ana@curso.dev"), partes("ana@")); // grupos, null
console.log(slugAscii("  Curso JS! "), slugAscii("!!!")); // curso-js, ""
```
No se usa Number para el código postal: perdería el cero. El grupo de correo conserva texto; el slug no translitera acentos (ampliación opcional). El dominio se valida aparte.

Referencias: [RegExp](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp), [lastIndex](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/lastIndex), [anclas](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Input_boundary_assertion), [RegExp.escape](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/escape).
