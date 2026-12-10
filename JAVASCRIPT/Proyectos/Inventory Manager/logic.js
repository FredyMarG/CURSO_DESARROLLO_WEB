// Reglas de negocio de inventario sin stock negativo ni SKUs inexistentes
(function (root) {
  "use strict";

  // Función crearProducto(lista, { sku, nombre, precio, stock }): ejecuta esta operación dentro de logic.js.
  function crearProducto(lista, { sku, nombre, precio, stock }) {
    // Declara la constante cleanSku con su valor inicial para utilizarla en este bloque lógico.
    const cleanSku = String(sku || "").trim().toUpperCase();
    // Declara la constante cleanName con su valor inicial para utilizarla en este bloque lógico.
    const cleanName = String(nombre || "").trim();
    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (!cleanSku || !cleanName) throw new Error("SKU y nombre son obligatorios.");
    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (lista.some(p => p.sku === cleanSku)) throw new Error(`SKU duplicado: ${cleanSku}`);
    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (!Number.isFinite(precio) || precio < 0) throw new Error("El precio debe ser >= 0.");
    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (!Number.isInteger(stock) || stock < 0) throw new Error("El stock inicial debe ser un entero >= 0.");
    // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
    return [...lista, { sku: cleanSku, nombre: cleanName, precio, stock }];
  }

  // Función ajustarStock(lista, sku, delta): ejecuta esta operación dentro de logic.js.
  function ajustarStock(lista, sku, delta) {
    // Declara la constante cleanSku con su valor inicial para utilizarla en este bloque lógico.
    const cleanSku = String(sku || "").trim().toUpperCase();
    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (!Number.isInteger(delta) || delta === 0) throw new Error("El ajuste debe ser un entero distinto de 0.");
    // Declara la constante existe con su valor inicial para utilizarla en este bloque lógico.
    const existe = lista.some(p => p.sku === cleanSku);
    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (!existe) throw new Error(`Producto no encontrado para SKU: ${cleanSku}`);

    // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
    return lista.map(p => {
      // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
      if (p.sku !== cleanSku) return p;
      // Declara la constante next con su valor inicial para utilizarla en este bloque lógico.
      const next = p.stock + delta;
      // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
      if (next < 0) throw new Error(`Stock insuficiente para ${p.nombre}.`);
      // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
      return { ...p, stock: next };
    });
  }

  // Función valorTotalInventario(lista): ejecuta esta operación dentro de logic.js.
  function valorTotalInventario(lista) {
    // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
    return Number(lista.reduce((sum, p) => sum + p.precio * p.stock, 0).toFixed(2));
  }

  // Declara la constante api con su valor inicial para utilizarla en este bloque lógico.
  const api = { crearProducto, ajustarStock, valorTotalInventario };
  // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.InventoryLogic = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
// Exportación dual para navegador y Node.js
