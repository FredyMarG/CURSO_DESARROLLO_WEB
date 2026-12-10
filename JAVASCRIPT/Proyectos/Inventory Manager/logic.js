// Reglas de negocio de inventario sin stock negativo ni SKUs inexistentes
(function (root) {
  "use strict";

  // Función crearProducto (recibiendo (lista, { sku, nombre, precio, stock })): encapsula esta lógica de Inventory Manager.
  function crearProducto(lista, { sku, nombre, precio, stock }) {
    // Prepara cleanSku con el valor derivado de String(sku || "").trim().toUpperCase().
    const cleanSku = String(sku || "").trim().toUpperCase();
    // Prepara cleanName con el valor derivado de String(nombre || "").trim().
    const cleanName = String(nombre || "").trim();
    // Corta la ejecución temprana si falta cleanSku || !cleanName) throw new Error para evitar referencias nulas.
    if (!cleanSku || !cleanName) throw new Error("SKU y nombre son obligatorios.");
    // Compara valor y tipo sin coerción implícita (lista.some(p => p.sku === cleanSku)) throw n).
    if (lista.some(p => p.sku === cleanSku)) throw new Error(`SKU duplicado: ${cleanSku}`);
    // Corta la ejecución temprana si falta Number.isFinite(precio) || precio < 0)  para evitar referencias nulas.
    if (!Number.isFinite(precio) || precio < 0) throw new Error("El precio debe ser >= 0.");
    // Corta la ejecución temprana si falta Number.isInteger(stock) || stock < 0) t para evitar referencias nulas.
    if (!Number.isInteger(stock) || stock < 0) throw new Error("El stock inicial debe ser un entero >= 0.");
    // Entrega [...lista, { sku: cleanSku, nombre: cleanNam al invocador.
    return [...lista, { sku: cleanSku, nombre: cleanName, precio, stock }];
  }

  // Función ajustarStock (recibiendo (lista, sku, delta)): encapsula esta lógica de Inventory Manager.
  function ajustarStock(lista, sku, delta) {
    // Prepara cleanSku con el valor derivado de String(sku || "").trim().toUpperCase().
    const cleanSku = String(sku || "").trim().toUpperCase();
    // Corta la ejecución temprana si falta Number.isInteger(delta) || delta === 0) para evitar referencias nulas.
    if (!Number.isInteger(delta) || delta === 0) throw new Error("El ajuste debe ser un entero distinto de 0.");
    // Constante existe: almacena la función flecha que procesa esta acción en Inventory Manager.
    const existe = lista.some(p => p.sku === cleanSku);
    // Corta la ejecución temprana si falta existe) throw new Error(`Producto no en para evitar referencias nulas.
    if (!existe) throw new Error(`Producto no encontrado para SKU: ${cleanSku}`);

    // Entrega lista.map(p => { al invocador.
    return lista.map(p => {
      // Compara valor y tipo sin coerción implícita (p.sku !== cleanSku).
      if (p.sku !== cleanSku) return p;
      // Prepara next con el valor derivado de p.stock + delta.
      const next = p.stock + delta;
      // Bifurca la lógica cuando se cumple (next < 0) throw new Error(`Stock insuficient).
      if (next < 0) throw new Error(`Stock insuficiente para ${p.nombre}.`);
      // Entrega { ...p, stock: next } al invocador.
      return { ...p, stock: next };
    });
  }

  // Función valorTotalInventario (recibiendo (lista)): encapsula esta lógica de Inventory Manager.
  function valorTotalInventario(lista) {
    // Entrega Number(lista.reduce((sum, p) => sum + p.prec al invocador.
    return Number(lista.reduce((sum, p) => sum + p.precio * p.stock, 0).toFixed(2));
  }

  // Constante api: construye el objeto de configuración o estado para Inventory Manager.
  const api = { crearProducto, ajustarStock, valorTotalInventario };
  // Compara valor y tipo sin coerción implícita (typeof module !== "undefined" && module.expo).
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.InventoryLogic = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
// Exportación dual para navegador y Node.js
