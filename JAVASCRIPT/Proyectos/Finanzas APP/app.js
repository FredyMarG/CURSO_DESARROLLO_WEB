/**
 * Finanzas APP: adaptador de formulario, resumen, historial, Canvas, CSV y almacenamiento.
 * Depende de FinanzasLogic y de los controles HTML; no requiere servicios externos.
 */
(() => {
  'use strict';
  const L = window.FinanzasLogic; // El modelo valida entradas y calcula totales; la vista no duplica reglas.
  const by = id => document.getElementById(id); // Resuelve controles por identidad estable.
  const LS_KEY = 'transacciones'; // Conserva la clave histórica, independiente del progreso del curso.
  const form = by('form-transaccion'), concepto = by('concepto'), monto = by('monto'), tipo = by('tipo'), categoria = by('categoria'); // Entradas del movimiento.
  const search = by('buscar-movimiento'), filters = by('filtros-lista'), list = by('lista'), status = by('estado-finanzas'), storage = by('storage-finanzas'); // Filtros, historial y mensajes accesibles.
  const canvas = by('grafico-resumen'), ctx = canvas.getContext('2d'); // El contexto de dibujo puede no estar disponible.
  const clearButton = by('btn-limpiar'); // El mismo control confirma el borrado o restaura el respaldo.
  let items=[], writable=true, backup=null, confirmTimer=null; // Estado en memoria; el respaldo solo existe hasta otra edición.
  let filter='todos', query=''; // Los filtros no eliminan ni escriben datos.
  try {
    const loaded=L.recuperar(localStorage.getItem(LS_KEY)); // Valida el conjunto y las filas recuperadas.
    items=loaded.lista; // Conserva todos los elementos recuperables y su orden.
    if(loaded.error||loaded.rechazados){
      writable=false; // No sobrescribe el original dañado, ni siquiera al agregar.
      storage.textContent='Datos guardados inválidos; '+loaded.rechazados+' movimiento(s) descartados de la vista. Se conserva el original; cambios solo en memoria.';
    }
  }catch{
    writable=false; // Puede fallar la lectura en file:// o por permisos del navegador.
    storage.textContent='Almacenamiento no disponible; cambios solo en memoria.';
  }
  function save(){
    if(!writable)return; // No escribe sobre una copia que no se pudo recuperar íntegramente.
    try{localStorage.setItem(LS_KEY,JSON.stringify(items));} // Persiste únicamente después de una edición confirmada.
    catch{writable=false;storage.textContent='No se pudo guardar; cambios solo en memoria.';} // Mantiene el estado visible aunque falle el medio.
  }
  function fmt(n){
    return n.toLocaleString('es-CO',{maximumFractionDigits:0}); // El modelo admite unidades enteras, no redondeos monetarios.
  }
  function id(){
    let value=typeof crypto!=='undefined'&&typeof crypto.randomUUID==='function'?crypto.randomUUID():Date.now()+'-'+Math.random().toString(36).slice(2,9); // Alternativa para contextos sin randomUUID.
    while(items.some(t=>t.id===value))value+='x'; // Evita una identidad duplicada aun ante colisión.
    return value;
  }
  function today(){
    const d=new Date(),pad=n=>String(n).padStart(2,'0'); // Día civil local con componentes de dos cifras.
    return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()); // No toma el día UTC por error.
  }
  function node(tag,text,cls){
    const element=document.createElement(tag); // La etiqueta la decide el código, no el usuario.
    element.textContent=text; // Los datos se insertan como texto, nunca como HTML.
    if(cls)element.className=cls; // Reutiliza los estilos centralizados.
    return element;
  }
  function selectFilter(value){
    filter=value; // Mantiene el filtrado separado del estado confirmado.
    filters.querySelectorAll('.filtro-btn').forEach(button=>{
      const active=button.dataset.filtro===value; // Una única opción seleccionada.
      button.classList.toggle('activo',active); // Indicador visual.
      button.setAttribute('aria-pressed',String(active)); // Indicador equivalente para tecnología de asistencia.
    });
  }
  function resetSearch(){
    selectFilter('todos');query='';search.value=''; // Deja visible el movimiento recién agregado o restaurado.
  }
  function graph(t){
    const sum=t.ingresos+t.gastos; // El modelo garantiza que la suma es un entero seguro.
    const share=sum?t.ingresos/sum:0; // Evita dividir por cero cuando el historial está vacío.
    const percent=Math.round(share*100); // Redondeo de porcentajes de visualización.
    by('porcentaje-ingresos').textContent=percent+'%'; // La leyenda se actualiza incluso sin Canvas.
    by('porcentaje-gastos').textContent=(sum?100-percent:0)+'%'; // El complemento conserva 100% cuando hay datos.
    if(!ctx)return; // El balance y la leyenda textual funcionan sin contexto de dibujo.
    const x=canvas.width/2,y=canvas.height/2,r=66,thickness=22,start=-Math.PI/2; // Geometría del gráfico circular.
    ctx.clearRect(0,0,canvas.width,canvas.height); // Borra la representación anterior sin modificar datos.
    function arc(from,to,color){
      ctx.beginPath();ctx.arc(x,y,r,from,to); // Cada segmento representa una proporción del círculo.
      ctx.strokeStyle=color;ctx.lineWidth=thickness;ctx.stroke(); // Grosor y color del segmento.
    }
    if(!sum)arc(start,start+2*Math.PI,'rgba(255, 255, 255, 0.1)'); // Anillo neutro para estado vacío.
    else{
      const boundary=start+share*2*Math.PI; // Ángulo que separa ingreso y gasto.
      if(t.ingresos)arc(start,boundary,'#10b981'); // Verde para la proporción de ingresos.
      if(t.gastos)arc(boundary,start+2*Math.PI,'#fb7185'); // Rosa para la proporción de gastos.
    }
    ctx.textAlign='center';ctx.textBaseline='middle'; // Ancla rótulos en el centro del anillo.
    ctx.fillStyle='#facc15';ctx.font='700 13px system-ui, sans-serif'; // Indicador de ahorro en el color de la tecnología.
    ctx.fillText(sum?'Ahorro '+t.ahorro+'%':'Sin datos',x,y-9); // El mensaje no depende solo de color.
    ctx.fillStyle='#e5ddc0';ctx.font='500 12px system-ui, sans-serif'; // Texto secundario legible.
    ctx.fillText(items.length+' mov.',x,y+10); // Cantidad del historial, no del filtro.
  }
  function render(){
    const t=L.totales(items); // Fuente única para resumen, indicador y gráfico.
    by('balance').textContent=(t.balance<0?'-':'')+'$'+fmt(Math.abs(t.balance)); // Conserva el signo del saldo.
    by('balance').className=t.balance>0?'balance-pos':t.balance<0?'balance-neg':''; // Color acompaña al signo, no lo sustituye.
    by('ingresos').textContent='$'+fmt(t.ingresos);by('gastos').textContent='$'+fmt(t.gastos); // Totales globales, no visibles por filtro.
    by('tasa-ahorro').textContent=t.ahorro+'%';graph(t); // Actualiza ambos formatos del mismo resumen.
    const visible=items.filter(t=>(filter==='todos'||t.tipo===filter)&&(!query||t.concepto.toLowerCase().includes(query)||t.categoria.toLowerCase().includes(query))); // Coincidencia por tipo y búsqueda insensible a mayúsculas.
    if(!visible.length){
      list.replaceChildren(node('li',items.length?'Ningún movimiento coincide con el filtro actual.':'Aún no hay movimientos registrados. Agrega tu primer ingreso o gasto arriba.','finance-empty-row')); // Distingue falta de coincidencias de historial vacío.
      return;
    }
    const rows=visible.map(t=>{
      const income=t.tipo==='ingreso'; // El tipo define el signo mostrado.
      const li=node('li','',income?'item-ingreso':'item-gasto'); // Fila del historial con identidad visual existente.
      const info=node('div','','item-info'),meta=node('div','','item-meta'); // Separa concepto y metadatos.
      meta.append(node('span',t.categoria,'badge-cat'),node('span',t.fecha||'Fecha no registrada')); // No inventa fecha de movimientos antiguos.
      info.append(node('strong',t.concepto),meta); // El concepto se presenta literalmente.
      const right=node('div','','item-right'); // Agrupa monto y acción de eliminación.
      const del=node('button','✕','btn-del-mov');del.type='button'; // Acción nativa, no envía el formulario.
      del.dataset.deleteId=t.id; // Identificador exacto para delegación de eventos.
      del.setAttribute('aria-label','Eliminar movimiento '+t.concepto);del.title='Eliminar movimiento'; // Distingue cada acción repetida.
      right.append(node('strong',(income?'+':'-')+'$'+fmt(t.monto),'monto-item'),del); // Signo y cantidad textual.
      li.append(info,right);return li; // Reúne los datos y su control.
    });
    list.replaceChildren(...rows); // Reemplaza solo la vista; no ejecuta guardado.
  }
  function cancelConfirmation(){
    if(confirmTimer!==null)clearTimeout(confirmTimer); // Un temporizador anterior no puede invalidar una nueva confirmación.
    confirmTimer=null; // Vuelve al estado no pendiente.
  }
  function clearLabel(){
    clearButton.textContent=backup?'↩ Deshacer limpieza':confirmTimer!==null?'Confirmar limpieza':'🗑️ Limpiar'; // Indicación visible de la siguiente acción.
    clearButton.title=backup?'Restaurar historial eliminado':'Vaciar historial'; // El nombre contextual coincide con la acción.
  }
  monto.addEventListener('blur',()=>{
    if(!monto.value.trim())return; // Conserva ausencia para validación nativa.
    try{monto.value=fmt(L.parsearMonto(monto.value));}catch{} // Formatea solo la cantidad válida, sin transformar signos o decimales.
  });
  form.addEventListener('invalid',event=>{status.textContent=event.target.validationMessage;},true); // Sustituye éxito previo aunque el navegador impida submit.
  form.addEventListener('submit',event=>{
    event.preventDefault(); // La práctica es local, sin envío a un servidor.
    try{
      if(!concepto.value.trim())throw new Error('Ingresa un concepto válido.'); // Distingue espacio en blanco de texto real.
      const amount=L.parsearMonto(monto.value); // No elimina caracteres inválidos para reinterpretar el monto.
      items=L.agregar(items,{id:id(),concepto:concepto.value,monto:amount,tipo:tipo.value,categoria:categoria.value,fecha:today()}); // Asigna solo tras validar todos los datos y la suma.
      cancelConfirmation();backup=null;clearLabel();resetSearch(); // Una edición nueva invalida la confirmación y el respaldo anteriores.
      save();render();status.textContent='Movimiento registrado: '+concepto.value.trim()+'.'; // Informa confirmación en memoria, independiente de persistencia.
      form.reset();concepto.focus(); // Vuelve al primer campo tras completar el alta.
    }catch(error){
      status.textContent=error.message; // Conserva los campos y explica el rechazo.
      if(!concepto.value.trim())concepto.focus();else monto.focus(); // Facilita la corrección de la entrada.
    }
  });
  filters.addEventListener('click',event=>{
    const button=event.target.closest('.filtro-btn');if(!button)return; // Solo responde a las opciones de filtro.
    selectFilter(button.dataset.filtro);render(); // No guarda ni modifica movimientos.
  });
  search.addEventListener('input',()=>{query=search.value.trim().toLowerCase();render();}); // Buscar no elimina ni persiste.
  list.addEventListener('click',event=>{
    const button=event.target.closest('[data-delete-id]');if(!button)return; // Ignora clics que no son acciones de eliminar.
    items=items.filter(t=>t.id!==button.dataset.deleteId); // Borra solo el movimiento seleccionado.
    cancelConfirmation();backup=null;clearLabel();save();render(); // Invalida recuperación anterior y confirma el nuevo estado.
    status.textContent='Movimiento eliminado.';search.focus(); // Restaura foco estable porque la fila ya no existe.
  });
  by('btn-exportar').addEventListener('click',()=>{
    if(!items.length){status.textContent='No hay movimientos para exportar.';return;} // No descarga un historial inexistente.
    const csv=L.crearCSV(items); // El modelo prepara texto con escape de comillas y prefijo de protección.
    const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8;'})); // URL temporal de un archivo generado localmente.
    const link=document.createElement('a');link.href=url;link.download='finanzas-curso.csv'; // Nombre específico para el archivo.
    link.click();URL.revokeObjectURL(url); // Libera el recurso temporal después de iniciar la descarga.
    status.textContent='Archivo finanzas-curso.csv exportado.'; // No promete seguridad universal al abrir en otra aplicación.
  });
  clearButton.addEventListener('click',()=>{
    if(backup){
      items=backup;backup=null;resetSearch();clearLabel();save();render(); // Restaura exactamente la lista anterior antes de cualquier edición nueva.
      status.textContent='Historial restaurado.';return;
    }
    if(!items.length){status.textContent='No hay movimientos para limpiar.';return;} // Estado vacío explícito.
    if(confirmTimer===null){
      confirmTimer=setTimeout(()=>{confirmTimer=null;clearLabel();status.textContent='Confirmación de limpieza vencida.';},4000); // Ventana histórica de cuatro segundos.
      clearLabel();status.textContent='Pulsa Confirmar limpieza nuevamente para borrar los movimientos.';return; // Primera pulsación no borra nada.
    }
    cancelConfirmation();backup=[...items];items=[];clearLabel();save();render(); // Segunda pulsación confirma una copia recuperable.
    status.textContent='Historial limpiado. Usa Deshacer limpieza para restaurarlo.'; // La acción de recuperación queda visible.
  });
  render(); // Presenta el estado recuperado sin reescribir al abrir.
})();
