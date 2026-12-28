/* Inventory Manager: formulario, listado, ajustes y diagnósticos de la demostración.
 * Depende del modelo logic.js y de la plantilla existente; no hay persistencia ni servidor. */
"use strict";
(() => {
  const L=window.InventoryLogic; // Importa las reglas del modelo expuestas por logic.js.
  const by=id=>document.getElementById(id); // Busca los controles que define la vista HTML.
  const form=by("invForm"),sku=by("pSku"),name=by("pName"),price=by("pPrice"),stock=by("pStock"); // Identidad y cantidades del nuevo producto.
  const list=by("invList"),total=by("invTotal"),error=by("invErr"),status=by("invStatus"); // Vista del estado y mensajes accesibles.
  let items=[
    {sku:"LAP-01",nombre:'Laptop Dev 14"',precio:850,stock:3},
    {sku:"MOU-02",nombre:"Mouse Inalámbrico",precio:25,stock:2}
  ]; // Estado inicial de la visita; no se mezclan pruebas con el inventario.
  function el(tag,text,cls) { // Crea un elemento con texto literal y clase compartida opcional.
    const node=document.createElement(tag); // La etiqueta procede del código, no de un campo de usuario.
    node.textContent=text; // Nunca inserta nombres o SKUs como código HTML.
    if(cls)node.className=cls; // Aplica estilos centralizados solo si son necesarios.
    return node; // El llamador decide a qué fila pertenece el nodo.
  }
  function adjust(p,delta,clicked) { // Recibe producto, movimiento y botón para mantener una interacción recuperable.
    error.textContent="";status.textContent=""; // El resultado anterior no describe este intento.
    try {
      items=L.ajustarStock(items,p.sku,delta); // No cambia la lista si el modelo rechaza el movimiento.
      const current=items.find(x=>x.sku===p.sku); // Recupera el registro confirmado, no el objeto previo.
      render(); // Convierte el nuevo inventario en filas y total.
      status.textContent=p.sku+": stock "+current.stock+"."; // Anuncia el resultado concreto.
      // La fila fue reconstruida; restaura foco en el mismo control usando identidad, no selector de datos de usuario.
      const row=[...list.children].find(x=>x.dataset.sku===p.sku);
      row?.querySelector(delta===1?"[data-adjust=add]":"[data-adjust=sub]")?.focus();
    }catch(failure){error.textContent=failure.message;clicked.focus();} // Si falló, el botón previo aún existe y la lista sigue intacta.
  }
  function render(){ // Vuelve a presentar la lista sin aplicar movimientos.
    total.textContent=L.valorTotalInventario(items).toFixed(2); // La valoración siempre refleja el estado confirmado.
    const rows=items.map(p=>{ // Cada producto se convierte en una fila con identidad propia.
      const row=el("div","","inv-row");row.dataset.sku=p.sku; // Guarda la identidad como dato, sin construir un selector con texto de usuario.
      const info=el("div",""); // Agrupa nombre, valoración unitaria y stock.
      info.append(el("strong","["+p.sku+"] "+p.nombre),el("div","$"+p.precio.toFixed(2)+" · Stock: "+p.stock,"demo-color-hex-94a3b8"));
      if(p.stock<=2) info.append(el("p","⚠️ Stock bajo","academy-status-warn")); // Texto indica el estado aunque no se perciba el color.
      const controls=el("div","","demo-display-flex-gap-8px-flex-wrap-wrap"); // Los botones se pueden distribuir en varias líneas.
      for(const [delta,label,action] of [[1,"+1 Entrada","add"],[-1,"-1 Salida","sub"]]){ // Construye dos acciones equivalentes salvo dirección.
        const button=el("button",label,"btn-sm"); // Usa un botón nativo con interacción de teclado.
        button.type="button";button.dataset.adjust=action;button.setAttribute("aria-label",label+" para "+p.sku); // Evita enviar el formulario y nombra la acción con su producto.
        button.addEventListener("click",()=>adjust(p,delta,button)); // El movimiento se aplica solo por activación.
        controls.append(button); // Añade el control a su grupo.
      }
      row.append(info,controls);return row; // Une contenido y acciones; devuelve la fila.
    });
    list.replaceChildren(...rows); // Sustituye solo la zona de resultados.
  }
  // Escucha invalid en captura porque la validación HTML puede impedir el evento submit.
  form.addEventListener("invalid",event=>{
    status.textContent=""; // No presenta un alta anterior como resultado de esta entrada inválida.
    error.textContent=event.target.validationMessage; // Refleja el diagnóstico nativo sin impedir su comportamiento.
  },true); // Conserva el foco y mensaje nativos.
  form.addEventListener("submit",event=>{
    event.preventDefault(); // Esta demostración opera localmente sin enviar datos.
    error.textContent="";status.textContent=""; // Limpia los mensajes del intento anterior.
    try{
      // valueAsNumber distingue campos vacíos (NaN) de un precio o stock real igual a cero.
      items=L.crearProducto(items,{sku:sku.value,nombre:name.value,precio:price.valueAsNumber,stock:stock.valueAsNumber});
      const product=items[items.length-1]; // El último producto es el alta confirmada.
      form.reset();render();status.textContent="Producto registrado: "+product.sku+".";sku.focus(); // Presenta el alta y prepara el siguiente registro.
    }catch(failure){
      error.textContent=failure.message; // Conserva los datos para corregirlos sin reintroducirlos.
      if(!sku.value.trim()) sku.focus(); // Una identidad ausente requiere corregir el SKU.
      else if(!name.value.trim())name.focus(); // Una descripción vacía requiere corregir el nombre.
      else if(failure.message.includes("SKU")) sku.focus(); // El duplicado se corrige cambiando el identificador.
      else if(!Number.isFinite(price.valueAsNumber)||price.valueAsNumber<0||failure.message.includes("precio")||failure.message.includes("valor"))price.focus(); // El precio permite corregir una valoración inválida.
      else stock.focus(); // Si identidad y precio son válidos, revisa las unidades.
    }
  });
  by("btnTestInv").addEventListener("click",()=>{
    const out=[],sample=[{sku:"A",nombre:"Test",precio:10,stock:0}]; // Datos de comprobación independientes del inventario visible.
    const rejects=fn=>{try{fn();return false;}catch{return true;}}; // Confirma que la operación inválida produzca una excepción.
    const check=(label,ok)=>out.push((ok?"✅ ":"❌ ")+label); // Conserva la descripción textual de cada prueba.
    check("Impide stock negativo",rejects(()=>L.ajustarStock(sample,"A",-1))); // Prueba la frontera inferior.
    check("Impide SKU duplicado",rejects(()=>L.crearProducto(sample,{sku:"a",nombre:"Otro",precio:5,stock:1}))); // Prueba la identidad normalizada.
    check("Impide SKU inexistente",rejects(()=>L.ajustarStock(sample,"X",1))); // Evita un movimiento sobre una fila ausente.
    check("Entrada válida sin mutar el ejemplo",L.ajustarStock(sample,"A",1)[0].stock===1&&sample[0].stock===0); // Compara resultado y origen.
    by("invTestOut").textContent=out.join("\n"); // Verificaciones de ejemplo, no altera los registros.
  });
  render(); // Muestra las dos filas iniciales y su valor.
})();
