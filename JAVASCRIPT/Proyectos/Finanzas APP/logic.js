/**
 * Modelo de movimientos educativos: montos enteros, totales y recuperación.
 * JavaScript nativo sin acceso al DOM, Canvas, red ni almacenamiento real.
 */
(function(root){
  "use strict";
  // Son unidades enteras del simulador, no céntimos ni una contabilidad profesional.
  function parsearMonto(texto){
    if(typeof texto!=="string")throw new Error("Escribe un monto entero positivo."); // No convierte valores no textuales.
    const limpio=texto.trim(); // Tolera espacios exteriores, no letras, signos ni decimales.
    if(!/^(?:\d+|\d{1,3}(?:\.\d{3})+)$/.test(limpio))throw new Error("Usa dígitos o grupos de miles con punto, sin decimales."); // 50.000 son cincuenta mil, 1.2 no es válido.
    const monto=Number(limpio.replace(/\./g,"")); // Solo quita separadores previamente validados.
    validarMonto(monto); // Comprueba que el entero es representable sin perder precisión.
    return monto; // Devuelve el número de unidades.
  }
  function validarMonto(monto){
    if(!Number.isSafeInteger(monto)||monto<=0)throw new Error("El monto debe ser un entero seguro positivo."); // Cero y negativos no representan un movimiento.
  }
  function totales(lista){
    if(!Array.isArray(lista))throw new Error("Los movimientos deben ser un arreglo."); // El modelo espera registros, no texto.
    let ingresos=0,gastos=0; // Acumuladores separados para saber el origen del saldo.
    for(const t of lista){
      validarMonto(t.monto); // Incluye datos recuperados, no solo altas del formulario.
      if(t.tipo==="ingreso")ingresos+=t.monto; // Ingreso aumenta saldo.
      else if(t.tipo==="gasto")gastos+=t.monto; // Gasto reduce saldo en la diferencia final.
      else throw new Error("Tipo de movimiento inválido."); // No omite silenciosamente tipos desconocidos.
      if(!Number.isSafeInteger(ingresos+gastos))throw new Error("El total supera el rango entero seguro."); // Limita ambos subtotales y la suma usada en el gráfico.
    }
    const balance=ingresos-gastos; // Diferencia exacta entre dos enteros seguros.
    const ahorro=ingresos>0?Math.max(0,Math.round(balance/ingresos*100)):0; // Indicador pedagógico de ahorro no negativo.
    return {ingresos,gastos,balance,ahorro}; // Una sola fuente para resumen y gráfico.
  }
  function movimiento(datos){
    if(!datos||typeof datos!=="object")throw new Error("Movimiento inválido."); // Comprueba la forma antes de leer campos.
    const id=(typeof datos.id==="string"||Number.isSafeInteger(datos.id))?String(datos.id).trim():""; // Conserva IDs de sesiones históricas, incluso numéricos.
    const concepto=typeof datos.concepto==="string"?datos.concepto.trim():""; // El texto es literal y no vacío.
    if(!id||!concepto)throw new Error("ID y concepto son obligatorios."); // Evita filas imposibles de identificar.
    validarMonto(datos.monto); // Nunca acepta cadenas ni Infinity como valores monetarios.
    if(!["ingreso","gasto"].includes(datos.tipo))throw new Error("Tipo de movimiento inválido."); // Valida el discriminante explícitamente.
    const categoria=typeof datos.categoria==="string"&&datos.categoria.trim()?datos.categoria.trim():"General"; // Admite registros antiguos sin categoría.
    const fecha=typeof datos.fecha==="string"?datos.fecha:""; // No inventa fecha para un registro histórico sin fecha.
    return {id,concepto,monto:datos.monto,tipo:datos.tipo,categoria,fecha}; // Retorna solo propiedades utilizadas.
  }
  function agregar(lista,datos){
    const nuevo=movimiento(datos); // Valida la estructura de la nueva fila.
    if(lista.some(t=>String(t.id)===nuevo.id))throw new Error("Identificador duplicado."); // No confunde dos movimientos en la eliminación.
    const siguiente=[nuevo,...lista]; // El más reciente aparece al inicio, como en la versión histórica.
    totales(siguiente); // Rechaza desbordamiento antes de confirmar la lista.
    return siguiente; // Mantiene el arreglo inicial.
  }
  function recuperar(raw){
    if(raw===null)return {lista:[],rechazados:0,error:false}; // Ausencia normal de primera visita.
    let parsed; // Conserva el dato deserializado solo durante validación.
    try{parsed=JSON.parse(raw);}catch{return {lista:[],rechazados:0,error:true};} // No confunde malformación con una lista vacía.
    if(!Array.isArray(parsed))return {lista:[],rechazados:0,error:true}; // Un JSON válido puede tener forma incorrecta.
    const lista=[];let rechazados=0; // Recupera registros válidos y cuenta descartes.
    for(const dato of parsed){
      try{
        const t=movimiento(dato); // Cada fila debe cumplir el contrato, incluso las almacenadas.
        if(lista.some(x=>x.id===t.id))throw new Error("Identificador duplicado."); // Evita que borrar una fila borre otra.
        totales([...lista,t]); // Impide que una suma inválida se propague al Canvas.
        lista.push(t); // Preserva el orden del historial existente.
      }catch{rechazados++;} // No deja que un registro inválido impida mostrar los demás.
    }
    return {lista,rechazados,error:false}; // El llamador decide cómo informar y preservar el original.
  }
  function escaparCeldaCSV(valor){
    let texto=String(valor??""); // Representa los valores ausentes como celda vacía.
    if(/^\s*[=+\-@＝＋－＠]|^[\t\r\n]/u.test(texto))texto="'"+texto; // Prefija fórmulas potenciales; no sustituye una política de importación segura.
    return '"'+texto.replace(/"/g,'""')+'"'; // Las comillas internas se duplican y cada campo de texto queda delimitado.
  }
  function crearCSV(lista){
    totales(lista); // No exporta montos ni tipos inválidos.
    const filas=["Fecha,Concepto,Categoria,Tipo,Monto"]; // Mantiene las columnas históricas.
    for(const t of lista)filas.push([t.fecha,t.concepto,t.categoria,t.tipo].map(escaparCeldaCSV).concat(t.monto).join(",")); // El entero validado es numérico; texto escapado.
    return filas.join("\n"); // El resultado es texto CSV, independiente de la descarga.
  }
  const api={parsearMonto,totales,agregar,recuperar,crearCSV}; // Contrato comprobable sin vista.
  if(typeof module!=="undefined"&&module.exports)module.exports=api; // Herramienta de prueba complementaria.
  else root.FinanzasLogic=api; // Disponible en la página local.
})(typeof globalThis!=="undefined"?globalThis:this);
