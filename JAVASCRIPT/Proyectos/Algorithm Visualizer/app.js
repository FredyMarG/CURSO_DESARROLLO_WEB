/**
 * Adaptador de instantáneas: dibuja valores y estados, controla ritmo y cancelación.
 * Depende de AlgorithmLogic y de los controles HTML locales, sin red ni almacenamiento.
 */
(()=>{
  "use strict";
  const L=window.AlgorithmLogic,by=id=>document.getElementById(id); // El modelo y los controles se cargan localmente.
  const INITIAL=[42,15,78,23,91,8,56,34,67,19]; // Conjunto fijo reproducible de la demostración histórica.
  const NOTES={
    bubble:"Bubble Sort: compara vecinos, intercambia si están desordenados. Tiempo O(n²), espacio auxiliar O(1) para el algoritmo in situ, estable.",
    selection:"Selection Sort: encuentra el mínimo restante. Tiempo O(n²), espacio auxiliar O(1); no garantiza estabilidad con intercambios.",
    insertion:"Insertion Sort: inserta en el prefijo ordenado. O(n²) peor caso, O(n) si ya está ordenado, estable con comparación estricta.",
    quick:"Quick Sort: particiona con pivote y recurre. O(n log n) promedio, O(n²) peor caso; la pila también ocupa espacio.",
    linear:"Búsqueda Lineal: recorre hasta hallar el objetivo. O(n) peor caso, no exige orden.",
    binary:"Búsqueda Binaria: divide un intervalo ordenado. O(log n) para buscar; si se prepara la copia antes, el ordenamiento tiene su propio costo."
  }; // Esta vista también copia instantáneas; no equivale al espacio auxiliar teórico.
  const bars=by('bars'),status=by('algoStatus'),notes=by('algoNotes'),readout=by('algoValues'),announcement=by('algoAnnouncement'); // Separa evolución visual y anuncio de resultados al lector.
  const algo=by('algoSelect'),speed=by('speedRange'),target=by('targetVal'),start=by('btnStart'); // Controles de ejecución, ritmo y búsqueda.
  let values=[...INITIAL],generation=0,running=false; // Reset invalida continuaciones anteriores sin mutar el dataset fijo.
  function render(step={values,active:[],sorted:[],found:-1}){
    const rows=step.values.map((v,i)=>{ // Un nodo por posición de la instantánea, no por valor único.
      const node=document.createElement('div');node.className='bar'; // La etiqueta la decide el programa.
      let state='pendiente'; // El color no es la única representación de la posición.
      if(i===step.found){node.classList.add('found');state='encontrado';} // Resultado tiene prioridad sobre comparación.
      else if(step.sorted.includes(i)){node.classList.add('sorted');state='ordenado';} // Posición ya resuelta.
      else if(step.active.includes(i)){node.classList.add('active');state='comparando';} // Comparación del paso actual.
      node.style.setProperty('--algorithm-bar-height',Math.max(18,v*2)+'px'); // Dato dinámico; geometría y aspecto definidos en CSS central.
      node.textContent=String(v);node.setAttribute('role','listitem'); // Inserta texto literal y declara pertenencia a la lista.
      node.setAttribute('aria-label','Índice '+i+': '+v+', '+state); // Equivale a valor y estado sin depender del color.
      return node; // El map construye las barras antes de sustituir la vista.
    });
    bars.replaceChildren(...rows); // No interpreta valores como HTML.
    readout.textContent='Valores: '+step.values.join(', '); // Lectura textual independiente de barras.
  }
  function busy(value){
    running=value; // La condición real impide dobles inicios.
    start.setAttribute('aria-disabled',String(value)); // Anuncia indisponibilidad sin eliminar el foco del botón.
  }
  function announce(message){
    status.textContent=message;announcement.textContent=message; // Solo anuncia inicio, fin o cancelación, no cada comparación rápida.
  }
  function cancel(){
    generation++;busy(false); // Las continuaciones antiguas ya no son propietarias del estado.
  }
  function updateNotes(){
    notes.textContent=NOTES[algo.value]||''; // Explicación correspondiente a la opción actual.
    const search=algo.value==='linear'||algo.value==='binary'; // Solo las búsquedas necesitan un objetivo.
    target.disabled=!search; // Un objetivo no es requisito para ordenar.
  }
  async function run(){
    if(running)return; // aria-disabled conserva el foco, por eso se protege también la acción.
    let result; // El modelo valida y calcula antes de programar pasos.
    try{
      const search=algo.value==='linear'||algo.value==='binary'; // Distingue los dos tipos de operación.
      result=L.trace(values,algo.value,search?L.targetValue(target.value):undefined); // Valida el objetivo solo cuando se utiliza.
    }catch(error){announce(error.message);target.focus();return;} // Entrada inválida: informa y regresa al campo sin ejecución.
    const token=++generation;busy(true); // Una única ejecución activa.
    announcement.textContent='Ejecución iniciada.'; // Anuncio único para el lector mientras la vista muestra cada paso.
    for(let i=0;i<result.steps.length;i++){
      if(token!==generation)return; // Comprueba vigencia antes de mostrar cualquier paso.
      const step=result.steps[i];values=[...step.values];render(step);status.textContent=step.message; // Copia instantánea y describe comparación actual.
      if(i<result.steps.length-1){
        await new Promise(resolve=>setTimeout(resolve,Number(speed.value)||140)); // La demora controla ritmo de la vista, no el modelo.
        if(token!==generation)return; // Verifica nuevamente después de esperar, antes de tocar datos.
      }
    }
    if(token===generation){values=[...result.values];busy(false);announce(result.steps.at(-1).message);} // Solo ejecución actual confirma resultados; no mueve el foco.
  }
  start.addEventListener('click',run); // Inicia el recorrido de instantáneas.
  by('btnRandom').addEventListener('click',()=>{
    cancel();values=Array.from({length:10},()=>Math.floor(Math.random()*85)+10);render();announce('Dataset aleatorio generado.'); // Crea diez enteros en [10,94].
  }); // La antigua ejecución no puede alterar el nuevo conjunto.
  by('btnReset').addEventListener('click',()=>{
    cancel();values=[...INITIAL];render();announce('Dataset inicial restaurado.'); // Restablece valores sin compartir referencia.
  }); // Reinicio reproducible incluso durante una espera.
  algo.addEventListener('change',()=>{
    cancel();updateNotes();render();announce('Algoritmo seleccionado. Ejecuta para continuar.'); // Mantiene el conjunto visible al elegir otra regla.
  }); // La opción nueva invalida el temporizador lógico de la anterior.
  updateNotes();render();busy(false); // Vista inicial sin ejecución implícita.
})();
