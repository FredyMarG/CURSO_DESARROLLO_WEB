// Reglas de negocio de inventario sin stock negativo ni SKUs inexistentes
(function (root) {
  "use strict";

  // Función crearProducto (recibiendo (lista, { sku, nombre, precio, stock })): encapsula esta lógica de Inventory Manager.
  function crearProducto(lista, { sku, nombre, precio, stock }) {
    // Normaliza el texto en cleanSku mediante String(sku || "").trim().toUpperCase().
    const cleanSku = String(sku || "").trim().toUpperCase();
    // Normaliza el texto en cleanName mediante String(nombre || "").trim().
    const cleanName = String(nombre || "").trim();
    // Valida la ausencia o falsedad de cleanSku || !cleanName) throw new Error("SKU para cortar el flujo de forma segura.
    if (!cleanSku || !cleanName) throw new Error("SKU y nombre son obligatorios.");
    // Comprueba la igualdad estricta (lista.some(p => p.sku === cleanSku)) throw new E) evitando coerciones implícitas.
    if (lista.some(p => p.sku === cleanSku)) throw new Error(`SKU duplicado: ${cleanSku}`);
    // Valida la ausencia o falsedad de Number.isFinite(precio) || precio < 0) throw para cortar el flujo de forma segura.
    if (!Number.isFinite(precio) || precio < 0) throw new Error("El precio debe ser >= 0.");
    // Valida la ausencia o falsedad de Number.isInteger(stock) || stock < 0) throw  para cortar el flujo de forma segura.
    if (!Number.isInteger(stock) || stock < 0) throw new Error("El stock inicial debe ser un entero >= 0.");
    // Retorna [...lista, { sku: cleanSku, nombre: cleanName, preci… como salida de la función actual.
    return [...lista, { sku: cleanSku, nombre: cleanName, precio, stock }];
  }

  // Función ajustarStock (recibiendo (lista, sku, delta)): encapsula esta lógica de Inventory Manager.
  function ajustarStock(lista, sku, delta) {
    // Normaliza el texto en cleanSku mediante String(sku || "").trim().toUpperCase().
    const cleanSku = String(sku || "").trim().toUpperCase();
    // Comprueba la igualdad estricta (!Number.isInteger(delta) || delta === 0) throw n) evitando coerciones implícitas.
    if (!Number.isInteger(delta) || delta === 0) throw new Error("El ajuste debe ser un entero distinto de 0.");
    // Constante existe: almacena la función flecha que procesa esta acción en Inventory Manager.
    const existe = lista.some(p => p.sku === cleanSku);
    // Valida la ausencia o falsedad de existe) throw new Error(`Producto no encontr para cortar el flujo de forma segura.
    if (!existe) throw new Error(`Producto no encontrado para SKU: ${cleanSku}`);

    // Retorna lista.map(p => { como salida de la función actual.
    return lista.map(p => {
      // Comprueba la igualdad estricta (p.sku !== cleanSku) evitando coerciones implícitas.
      if (p.sku !== cleanSku) return p;
      // Asigna a next el resultado de p.stock + delta para su uso en Inventory Manager.
      const next = p.stock + delta;
      // Evalúa la condición (next < 0) throw new Error(`Stock insuficiente para $…) para decidir la rama de ejecución.
      if (next < 0) throw new Error(`Stock insuficiente para ${p.nombre}.`);
      // Retorna { ...p, stock: next } como salida de la función actual.
      return { ...p, stock: next };
    });
  }

  // Función valorTotalInventario (recibiendo (lista)): encapsula esta lógica de Inventory Manager.
  function valorTotalInventario(lista) {
    // Retorna Number(lista.reduce((sum, p) => sum + p.precio * p.s… como salida de la función actual.
    return Number(lista.reduce((sum, p) => sum + p.precio * p.stock, 0).toFixed(2));
  }

  // Constante api: construye el objeto de configuración o estado para Inventory Manager.
  const api = { crearProducto, ajustarStock, valorTotalInventario };
  // Verifica el tipo en tiempo de ejecución (typeof module !== "undefined" && module.exports) para evitar errores de tipo.
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.InventoryLogic = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
// Exportación dual para navegador y Node.js
