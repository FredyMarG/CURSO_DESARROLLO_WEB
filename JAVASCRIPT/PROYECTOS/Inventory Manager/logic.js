// Reglas de negocio de inventario sin stock negativo
/**
 * Lógica pura del Gestor de Inventario (JS Junior)
 * Impide stock negativo, cantidades inválidas y duplicados por SKU.
 */
(function (root) {
  "use strict";

  function crearProducto(lista, { sku, nombre, precio, stock }) {
    const cleanSku = String(sku || "").trim().toUpperCase();
    const cleanName = String(nombre || "").trim();
    if (!cleanSku || !cleanName) throw new Error("SKU y nombre son obligatorios.");
    if (lista.some(p => p.sku === cleanSku)) throw new Error(`SKU duplicado: ${cleanSku}`);
    if (!Number.isFinite(precio) || precio < 0) throw new Error("El precio debe ser >= 0.");
    if (!Number.isInteger(stock) || stock < 0) throw new Error("El stock inicial debe ser un entero >= 0.");
    return [...lista, { sku: cleanSku, nombre: cleanName, precio, stock }];
  }

  function ajustarStock(lista, sku, delta) {
    if (!Number.isInteger(delta) || delta === 0) throw new Error("El ajuste debe ser un entero distinto de 0.");
    return lista.map(p => {
      if (p.sku !== sku) return p;
      const next = p.stock + delta;
      if (next < 0) throw new Error(`Stock insuficiente para ${p.nombre}.`);
      return { ...p, stock: next };
    });
  }

  function valorTotalInventario(lista) {
    return Number(lista.reduce((sum, p) => sum + p.precio * p.stock, 0).toFixed(2));
  }

  const api = { crearProducto, ajustarStock, valorTotalInventario };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.InventoryLogic = api;
})(typeof globalThis !== "undefined" ? globalThis : this);

// Exportación dual para navegador y Node.js
