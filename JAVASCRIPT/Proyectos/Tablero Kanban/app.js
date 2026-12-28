/**
 * Tablero Kanban: conserva tareas por columna, prioridad, filtros,
 * botones de movimiento y Drag & Drop, con recuperación de almacenamiento.
 * Depende de index.html y CSS centralizado; datos offline, sin servidor.
 */
"use strict";
const COLUMNS = ["pendiente", "progreso", "completado"]; // Orden de movimientos adyacentes.
const NAMES = {pendiente:"Por hacer", progreso:"En progreso", completado:"Completado"};
const PRIORITIES = ["alta","media","baja"];
const STORAGE_KEY = "kanban_estado"; // Clave histórica: no migrar ni borrar datos.
const DEFAULT_STATE = {
  pendiente:[{id:"1",texto:"Aprender HTML & CSS",prioridad:"alta"}],
  progreso:[{id:"2",texto:"Aprender JavaScript",prioridad:"media"}],
  completado:[]
};
const emptyBoard = () => ({pendiente:[],progreso:[],completado:[]});
const by = id => document.getElementById(id);
const inputTarea = by("texto-tarea"), prioridadSelect = by("prioridad-tarea");
const buscarInput = by("buscar-kanban"), filtroPrioridad = by("filtro-prioridad");
const status = by("kanban-status"), storageStatus = by("kanban-storage");
const board = document.querySelector('[data-project-demo="tablero-kanban"]');
let storageWritable = true;

// Una copia incompatible se conserva intacta; se trabaja en memoria con filas recuperables.
function protectStorage(message){
  storageWritable = false;
  storageStatus.textContent = message+" Cambios solo en esta sesión.";
}
function recoverBoard(parsed){
  const state = emptyBoard();
  let rejected = false;
  const ids = new Set(); // Evita que la misma identidad pertenezca a varias columnas.
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new TypeError("Se esperaba un tablero");
  for(const column of COLUMNS){
    if(!Array.isArray(parsed[column])){ rejected=true;continue; }
    for(const task of parsed[column]){
      // Los identificadores son cadenas históricas; no se convierten valores arbitrarios.
      if(!task || typeof task.id!=="string" || !task.id.trim() || ids.has(task.id) ||
         typeof task.texto!=="string" || !task.texto.trim()){
        rejected=true;continue;
      }
      const prioridad = PRIORITIES.includes(task.prioridad)?task.prioridad:"media";
      // Una fila histórica sin prioridad tiene un valor predeterminado documentado.
      if(task.prioridad!=null && !PRIORITIES.includes(task.prioridad)) rejected=true;
      ids.add(task.id);
      state[column].push({id:task.id,texto:task.texto,prioridad});
    }
  }
  return {state,rejected};
}
function cargarEstado(){
  try{
    const raw=localStorage.getItem(STORAGE_KEY);
    // Solo ausencia real permite cargar la muestra; JSON null es dato incompatible.
    if(raw===null)return structuredClone(DEFAULT_STATE);
    const {state,rejected}=recoverBoard(JSON.parse(raw));
    if(rejected)protectStorage("Se recuperaron tareas válidas; se conserva la copia original.");
    return state;
  }catch{
    protectStorage("No se pudo leer el tablero. No se sobrescribe la copia guardada.");
    return emptyBoard();
  }
}
let estadoKanban = cargarEstado();
function guardarEstado(){
  if(!storageWritable)return;
  try{localStorage.setItem(STORAGE_KEY,JSON.stringify(estadoKanban));}
  catch{protectStorage("No se pudo guardar el tablero.");}
}
function tasks(){
  return COLUMNS.flatMap(column=>estadoKanban[column]);
}
// Date.now es una marca temporal, no garantiza unicidad; añade sufijo ante colisiones.
function uniqueId(){
  const base=String(Date.now()),ids=new Set(tasks().map(task=>task.id));
  let id=base,suffix=0;
  while(ids.has(id))id=base+"-"+(++suffix);
  return id;
}
function focusTask(id,action){
  // Compara datos, no construye selectores CSS con IDs de origen no confiable.
  const card=[...board.querySelectorAll(".tarjeta")].find(el=>el.dataset.id===id);
  const control=card && ([...card.querySelectorAll("button")].find(el=>el.dataset.action===action) || card.querySelector("button"));
  (control || inputTarea).focus();
}
function moverTarea(id,origen,destino,focusAction=null){
  // Verifica columnas de la lista cerrada; evita propiedades heredadas y payload externo.
  if(!COLUMNS.includes(origen)||!COLUMNS.includes(destino)||origen===destino)return false;
  const i=estadoKanban[origen].findIndex(t=>t.id===id);
  if(i<0)return false;
  // Elimina una fila de origen y añade la misma identidad al destino.
  const [task]=estadoKanban[origen].splice(i,1);
  estadoKanban[destino].push(task);
  guardarEstado();
  renderizarTablero();
  status.textContent=task.texto+" movida a "+NAMES[destino]+".";
  if(focusAction)focusTask(id,focusAction);
  return true;
}
function eliminarTarea(id,origen,restoreFocus=false){
  if(!COLUMNS.includes(origen))return false;
  const i=estadoKanban[origen].findIndex(t=>t.id===id);
  if(i<0)return false; // No guarda ante una operación que no cambió nada.
  const [task]=estadoKanban[origen].splice(i,1);
  const neighbor=estadoKanban[origen][i] || estadoKanban[origen][i-1];
  guardarEstado();
  renderizarTablero();
  status.textContent=task.texto+" eliminada.";
  if(restoreFocus)focusTask(neighbor?.id,"delete");
  return true;
}
function renderizarTablero(){
  const query=buscarInput.value.trim().toLowerCase();
  const priority=filtroPrioridad.value;
  for(const section of board.querySelectorAll(".columna")){
    const column=section.dataset.columna,index=COLUMNS.indexOf(column);
    const container=section.querySelector(".contenedor-tarjetas");
    const count=section.querySelector("[data-count]");
    const all=estadoKanban[column];
    // Los filtros proyectan una vista, no eliminan datos del tablero.
    const visible=all.filter(t=>(!query||t.texto.toLowerCase().includes(query))&&
      (priority==="todas"||t.prioridad===priority));
    container.replaceChildren();
    count.textContent=String(visible.length);
    count.setAttribute("aria-label",visible.length+" visibles de "+all.length+" tareas");
    for(const task of visible){
      const card=document.createElement("article");
      card.className="tarjeta";card.draggable=true;card.dataset.id=task.id;
      const top=document.createElement("div");top.className="tarjeta-top";
      const badge=document.createElement("span");badge.className="prio-badge prio-"+task.prioridad;
      badge.textContent=task.prioridad;
      const actions=document.createElement("div");actions.className="tarjeta-actions";
      // Todos los movimientos y eliminación disponen de botones nativos accesibles.
      function addButton(action,label,symbol,handler){
        const button=document.createElement("button");
        button.type="button";button.className="tarjeta-btn";button.dataset.action=action;
        button.textContent=symbol;button.title=label;button.setAttribute("aria-label",label+" "+task.texto);
        button.addEventListener("click",()=>handler(document.activeElement===button));
        actions.appendChild(button);
      }
      if(index>0)addButton("prev","Mover a "+NAMES[COLUMNS[index-1]],"⬅",focused=>moverTarea(task.id,column,COLUMNS[index-1],focused?"prev":null));
      if(index<COLUMNS.length-1)addButton("next","Mover a "+NAMES[COLUMNS[index+1]],"➡",focused=>moverTarea(task.id,column,COLUMNS[index+1],focused?"next":null));
      addButton("delete","Eliminar","✕",focused=>eliminarTarea(task.id,column,focused));
      top.append(badge,actions);
      const description=document.createElement("p");description.className="kanban-task-text";
      description.textContent=task.texto; // Nunca interpreta contenido almacenado como HTML.
      card.append(top,description);
      card.addEventListener("dragstart",event=>{
        event.dataTransfer.effectAllowed="move";
        event.dataTransfer.setData("text/plain",JSON.stringify({id:task.id,origen:column}));
      });
      container.appendChild(card);
    }
  }
}
for(const section of board.querySelectorAll(".columna")){
  const container=section.querySelector(".contenedor-tarjetas");
  container.addEventListener("dragover",event=>{
    event.preventDefault();event.dataTransfer.dropEffect="move";section.classList.add("drag-over");
  });
  container.addEventListener("dragleave",()=>section.classList.remove("drag-over"));
  container.addEventListener("drop",event=>{
    event.preventDefault();section.classList.remove("drag-over");
    try{
      const data=JSON.parse(event.dataTransfer.getData("text/plain"));
      if(!data||typeof data.id!=="string"||!moverTarea(data.id,data.origen,section.dataset.columna))
        status.textContent="No se realizó ningún movimiento.";
    }catch{status.textContent="Datos de arrastre no válidos.";}
  });
}
by("form-tarea").addEventListener("submit",event=>{
  event.preventDefault();
  const texto=inputTarea.value.trim();
  if(!texto){status.textContent="Escribe una descripción.";inputTarea.focus();return;}
  const prioridad=PRIORITIES.includes(prioridadSelect.value)?prioridadSelect.value:"media";
  estadoKanban.pendiente.push({id:uniqueId(),texto,prioridad});
  inputTarea.value="";
  guardarEstado();
  renderizarTablero();
  status.textContent="Tarea agregada a Por hacer. Los filtros activos pueden ocultarla.";
  inputTarea.focus();
});
buscarInput.addEventListener("input",renderizarTablero);
filtroPrioridad.addEventListener("change",renderizarTablero);
renderizarTablero(); // La lectura inicial nunca escribe ni borra una copia persistida.
