/* Inventory Manager: altas, ajustes de stock y valoración de una lista válida.
 * Dependencias: JS nativo. Las funciones no mutan la lista recibida ni acceden al DOM. */
(function (root) {
  "use strict";
  function normalizarSku(sku) {
    return typeof sku === "string" ? sku.trim().toUpperCase() : ""; // Un identificador normalizado tiene una representación única.
  }
  function validarLista(lista) {
    if (!Array.isArray(lista)) throw new Error("El inventario debe ser un arreglo."); // El resto del modelo recibe registros válidos.
  }
  function validarStock(stock) {
    if (!Number.isSafeInteger(stock) || stock < 0) throw new Error("El stock debe ser un entero seguro >= 0."); // Evita pérdida de unidades por precisión de Number.
  }
  function validarPrecio(precio) {
    if (!Number.isFinite(precio) || precio < 0) throw new Error("El precio debe ser un número finito >= 0."); // Cero es un valor permitido.
  }
  function crearProducto(lista, datos) { // Valida alta completa antes de devolver una lista nueva.
    validarLista(lista);
    if (!datos || typeof datos !== "object") throw new Error("Datos del producto inválidos."); // Impide leer propiedades de un dato no suministrado.
    const {sku,nombre,precio,stock} = datos; // Lee propiedades sin cambiar el objeto de entrada.
    const cleanSku = normalizarSku(sku); // El alta utiliza una identidad uniforme.
    const cleanName = typeof nombre === "string" ? nombre.trim() : ""; // Solo un nombre textual no vacío puede identificar el producto.
    if (!cleanSku || !cleanName) throw new Error("SKU y nombre son obligatorios."); // Rechaza datos ausentes antes de revisar duplicados.
    if (lista.some(p=>p.sku===cleanSku)) throw new Error("SKU duplicado: "+cleanSku); // No registra duplicados por diferencias de caso.
    validarPrecio(precio); // Comprueba precio antes de crear el objeto.
    validarStock(stock); // Comprueba la cantidad inicial.
    const next = [...lista,{sku:cleanSku,nombre:cleanName,precio,stock}]; // Agrega un valor sin mutar la entrada.
    valorTotalInventario(next); // Valida toda la valoración antes de confirmar un alta.
    return next; // Solo entrega una lista cuyo valor se pudo calcular.
  }
  function ajustarStock(lista,sku,delta) { // Busca por identidad y aplica un cambio entero sin mutar el origen.
    validarLista(lista);
    const cleanSku = normalizarSku(sku); // Usa las mismas reglas de identidad que el alta.
    if (!Number.isSafeInteger(delta) || delta===0) throw new Error("El ajuste debe ser un entero seguro distinto de 0."); // Descarta movimientos nulos, fraccionarios o imprecisos.
    if (!lista.some(p=>p.sku===cleanSku)) throw new Error("Producto no encontrado para SKU: "+cleanSku); // Un SKU ausente no se considera ajuste exitoso.
    const next = lista.map(p=>{ // Recorre todas las filas para generar el nuevo estado.
      if (p.sku!==cleanSku) return p; // Reutiliza los registros no modificados.
      validarStock(p.stock); // Verifica la cantidad anterior antes de sumarle el movimiento.
      const stock = p.stock+delta; // Movimiento de unidades enteras.
      if (stock<0) throw new Error("Stock insuficiente para "+p.nombre+"."); // Un movimiento negativo no puede dejar saldo menor que cero.
      validarStock(stock); // También impide desbordar el rango de enteros seguros.
      return {...p,stock}; // Crea un nuevo objeto para la fila cambiada.
    });
    valorTotalInventario(next); // Un ajuste inválido no produce estado parcialmente confirmado.
    return next;
  }
  function valorTotalInventario(lista) {
    validarLista(lista);
    let total=0; // Acumula precio multiplicado por unidades.
    for (const p of lista) { // Acumula la contribución de cada referencia.
      validarPrecio(p.precio); validarStock(p.stock); // La valoración requiere precios finitos y unidades seguras.
      total+=p.precio*p.stock; // Valor de esta referencia sumado al subtotal anterior.
      if (!Number.isFinite(total)) throw new Error("El valor del inventario excede el rango numérico."); // No muestra Infinity como dinero.
    }
    return Number(total.toFixed(2)); // Aproximación decimal de presentación, no contabilidad exacta.
  }
  const api={crearProducto,ajustarStock,valorTotalInventario}; // Contrato público consumido por el adaptador.
  if (typeof module!=="undefined"&&module.exports) module.exports=api; // Exportación dual solo para comprobaciones auxiliares.
  else root.InventoryLogic=api; // Expone las funciones en la página local sin usar módulos remotos.
})(typeof globalThis!=="undefined"?globalThis:this);
