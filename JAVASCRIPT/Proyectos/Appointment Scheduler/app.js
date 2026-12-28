/**
 * Adaptador preparado: formulario, agenda, mensajes y almacenamiento local.
 * Depende de SchedulerLogic y de los controles index.html; no necesita conexión.
 */
(() => {
  "use strict";
  const L=window.SchedulerLogic; // Modelo puro que establece las reglas de las citas.
  const by=id=>document.getElementById(id); // Cada control pertenece a la vista de este proyecto.
  const form=by("citaForm"),list=by("cList"),count=by("cCount"); // Formulario y lista reconstruida al modificar el estado.
  const title=by("cTitle"),date=by("cDate"),start=by("cStart"),end=by("cEnd"),category=by("cCat"); // Entrada de día civil, franja e identidad.
  const error=by("cErr"),status=by("cStatus"),storage=by("cStorage"); // Separa errores de entrada, confirmación y estado del medio.
  const LS_KEY="curso_scheduler_v1"; // Misma clave histórica; no afecta progreso del curso.
  let citas=[], almacenamientoDisponible=true; // Degrada a sesión cuando no se puede confiar en el almacenamiento.
  try {
    const loaded=L.recuperarCitas(localStorage.getItem(LS_KEY)); // Valida estructura y cada cita persistida.
    citas=loaded.citas; // Conserva registros válidos incluso ante recuperación parcial.
    if(loaded.error||loaded.rechazadas) {
      almacenamientoDisponible=false; // No sobrescribe el registro original dañado.
      storage.textContent="Agenda guardada inválida ("+loaded.rechazadas+" cita(s) no recuperadas). Se conserva el original; cambios solo en esta sesión.";
    }
  }catch {
    almacenamientoDisponible=false; // En file:// o almacenamiento bloqueado aún se puede practicar.
    storage.textContent="Almacenamiento no disponible; los cambios durarán solo esta sesión.";
  }
  if(!date.value) {
    const today=new Date(); // Calendario local del alumno, no UTC.
    const pad=n=>String(n).padStart(2,"0"); // El control date requiere componentes con longitud fija.
    date.value=String(today.getFullYear()).padStart(4,"0")+"-"+pad(today.getMonth()+1)+"-"+pad(today.getDate()); // Día civil local por defecto.
  }
  function save() {
    if(!almacenamientoDisponible)return; // No modifica datos guardados que no pudo interpretar con seguridad.
    try {localStorage.setItem(LS_KEY,JSON.stringify(citas));} // Guarda únicamente estado confirmado.
    catch {
      almacenamientoDisponible=false; // La operación en memoria se conserva aunque falle la persistencia.
      storage.textContent="No se pudo guardar; los cambios durarán solo esta sesión.";
    }
  }
  function el(tag,text,cls) {
    const node=document.createElement(tag); // Construye una etiqueta decidida por el programa.
    node.textContent=text; // Trata título y categoría como texto, nunca como HTML.
    if(cls)node.className=cls; // Usa clases compartidas de estilo.
    return node; // El llamador inserta el nodo donde corresponde.
  }
  function cancel(c) {
    citas=citas.filter(x=>x.id!==c.id); // Elimina solo la identidad seleccionada sin mutar la lista anterior.
    error.textContent=""; // El éxito de la cancelación sustituye el error anterior.
    save();render(); // Actualiza persistencia si está disponible y muestra la nueva agenda.
    status.textContent="Cita cancelada: "+c.titulo+"."; // Anuncia qué acción se completó.
    title.focus(); // Tras eliminar el botón activo, vuelve a un control estable.
  }
  function render() {
    count.textContent=String(citas.length); // El contador siempre refleja citas confirmadas en memoria.
    if(!citas.length) {
      list.replaceChildren(el("p","No tienes citas agendadas.","demo-color-hex-94a3b8")); // Estado vacío explícito.
      return; // No intenta generar filas inexistentes.
    }
    const rows=citas.map(c=>{
      const row=el("div","","cita-row"); // Cada fila corresponde a una cita.
      const info=el("div",""); // Agrupa los datos de la cita antes del control.
      info.append(el("strong",c.fecha+" · "+c.inicio+"–"+c.fin+" — "+c.titulo),el("div","Categoría: "+c.categoria,"demo-color-hex-94a3b8")); // Añade identidad, franja y categoría con estilos comunes.
      const btn=el("button","Cancelar","btn scheduler-cancel"); // Botón nativo apto para teclado.
      btn.type="button"; // No envía el formulario.
      btn.setAttribute("aria-label","Cancelar cita "+c.titulo+" del "+c.fecha+" a las "+c.inicio); // Distingue acciones repetidas para lector de pantalla.
      btn.addEventListener("click",()=>cancel(c)); // Conserva la referencia al registro correcto.
      row.append(info,btn); // Une la descripción y su acción.
      return row; // map construye las filas sin alterar las citas.
    });
    list.replaceChildren(...rows); // Reemplaza únicamente el contenedor de resultados.
  }
  form.addEventListener("invalid",event=>{
    status.textContent=""; // La validación nativa puede impedir submit; elimina una confirmación obsoleta.
    error.textContent=event.target.validationMessage; // Usa el diagnóstico del campo nativo.
  },true); // Captura invalid porque no burbujea; conserva el foco del navegador.
  form.addEventListener("submit",event=>{
    event.preventDefault(); // La práctica usa datos locales, no un servidor.
    error.textContent="";status.textContent=""; // Limpia resultados anteriores antes de intentar una nueva operación.
    try {
      citas=L.crearCita(citas,{titulo:title.value,fecha:date.value,inicio:start.value,fin:end.value,categoria:category.value}); // Solo asigna después de validar la franja.
      save();render(); // Conserva el estado confirmado y presenta el orden cronológico.
      status.textContent="Cita agendada: "+title.value.trim()+"."; // El éxito en memoria no implica éxito de almacenamiento (región separada).
      title.value="";title.focus(); // Permite agendar otra cita el mismo día sin volver a elegir fecha y horas.
    }catch(failure) {
      error.textContent=failure.message; // La cita inválida nunca entra en la lista.
      if(!title.value.trim())title.focus(); // Identidad ausente.
      else if(!L.fechaValida(date.value))date.focus(); // Fecha inválida.
      else if(!L.horaValida(start.value)||failure.message.includes("solapamiento"))start.focus(); // Corrige inicio o conflicto.
      else end.focus(); // Corrige hora final o rango.
    }
  });
  render(); // Presenta registros recuperados sin ejecutar una escritura de almacenamiento.
})();
