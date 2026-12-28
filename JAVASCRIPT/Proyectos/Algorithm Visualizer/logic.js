/**
 * Algoritmos instrumentados para una visualización didáctica.
 * Calculan sobre una copia; cada instantánea se separa de las siguientes.
 */
(function(root){
  "use strict";
  function dataset(values) {
    if(!Array.isArray(values)||Array.from(values).some(n=>!Number.isFinite(n)))throw new Error("El conjunto debe contener números finitos."); // Rechaza huecos, cadenas, NaN e Infinity.
    return [...values]; // El origen del alumno nunca se ordena en el lugar.
  }
  function targetValue(text) {
    if(typeof text!=="string"||!text.trim())throw new Error("Escribe un valor de búsqueda."); // Una entrada ausente no representa cero.
    const n=Number(text); // Lee el número de un control de tipo number.
    if(!Number.isFinite(n))throw new Error("Escribe un valor numérico finito."); // No permite comparar NaN o Infinity.
    return n;
  }
  function trace(values,algo,target) {
    const a=dataset(values),steps=[]; // Cada ejecución tiene su propia copia y sus propios pasos.
    let comparisons=0,swaps=0,found=-1,prepared=false; // Cuenta operaciones explícitas del algoritmo, no las instantáneas.
    function record(active=[],message="",sorted=[],index=-1) {
      steps.push({values:[...a],active:[...active],sorted:[...sorted],found:index,comparisons,swaps,message}); // Aísla cada estado visible del resto.
    }
    function compare(i,j,sorted=[]) {
      comparisons++; // Cada comparación entre dos valores cuenta una vez.
      record([i,j],"Comparaciones: "+comparisons+" · Intercambios: "+swaps,sorted); // Instantánea previa al posible intercambio.
    }
    function swap(i,j) {
      if(i===j)return; // Una posición no se intercambia consigo misma.
      [a[i],a[j]]=[a[j],a[i]];swaps++; // La modificación afecta únicamente a la copia local.
    }
    if(algo==="bubble"){
      const sorted=[]; // Sufijo ya ubicado tras cada pasada.
      for(let i=0;i<a.length;i++){
        for(let j=0;j<a.length-i-1;j++){
          compare(j,j+1,sorted); // Compara vecinos.
          if(a[j]>a[j+1])swap(j,j+1); // Solo cambia pares en orden incorrecto; iguales conservan orden relativo.
        }
        sorted.push(a.length-1-i); // La pasada coloca el máximo restante en su posición.
      }
    }else if(algo==="selection"){
      const sorted=[]; // Prefijo de mínimos ya seleccionados.
      for(let i=0;i<a.length;i++){
        let min=i; // Candidato mínimo en la parte no ordenada.
        for(let j=i+1;j<a.length;j++){
          compare(min,j,sorted); // Contrasta el candidato con el siguiente valor.
          if(a[j]<a[min])min=j; // Conserva el índice del menor visto.
        }
        swap(i,min);sorted.push(i); // Coloca el mínimo al comienzo del tramo.
      }
    }else if(algo==="insertion"){
      for(let i=1;i<a.length;i++){
        let j=i; // El prefijo anterior ya está ordenado.
        while(j>0){
          compare(j-1,j); // Busca la posición por comparaciones adyacentes.
          if(a[j-1]<=a[j])break; // Detiene el desplazamiento al respetar orden; iguales no se intercambian.
          swap(j-1,j);j--; // Desplaza el elemento a la izquierda.
        }
      }
    }else if(algo==="quick"){
      function partition(lo,hi){
        if(lo>=hi)return; // Tramos de cero o un elemento ya ordenados.
        const pivot=a[hi];let i=lo; // Último valor como pivote y frontera de menores.
        for(let j=lo;j<hi;j++){
          compare(j,hi); // Evalúa cada valor contra el pivote sin modificarlo todavía.
          if(a[j]<pivot){swap(i,j);i++;} // Mueve los menores al tramo izquierdo.
        }
        swap(i,hi); // Coloca el pivote en su posición final.
        partition(lo,i-1);partition(i+1,hi); // Ambos tramos excluyen el pivote y decrecen.
      }
      partition(0,a.length-1); // La recursión solo trabaja con la copia.
    }else if(algo==="linear"||algo==="binary"){
      if(!Number.isFinite(target))throw new Error("Escribe un valor numérico finito."); // No admite ausencia convertida a cero.
      if(algo==="binary"&&!a.every((v,i)=>i===0||a[i-1]<=v)){
        a.sort((x,y)=>x-y);prepared=true; // Orden explícito previo: no es parte del costo de la búsqueda binaria.
        record([],"Se ordenó la copia antes de la búsqueda binaria; el índice se refiere a esa copia.");
      }
      if(algo==="linear"){
        for(let i=0;i<a.length;i++){
          comparisons++;record([i],"Buscando "+target+" en índice "+i+"…"); // Cada elemento se comprueba una vez.
          if(a[i]===target){found=i;break;} // Devuelve la primera coincidencia en el orden actual.
        }
      }else{
        let lo=0,hi=a.length-1; // Extremos inclusivos de la región pendiente.
        while(lo<=hi){
          const mid=Math.floor((lo+hi)/2); // Índice central entero.
          comparisons++;record([lo,mid,hi],"Comprobando índice "+mid+" en ["+lo+", "+hi+"]…");
          if(a[mid]===target){found=mid;break;} // Una coincidencia; no promete la primera entre duplicados.
          if(a[mid]<target)lo=mid+1;else hi=mid-1; // Descarta una mitad que no puede contener el objetivo.
        }
      }
      record([],found>=0?"Encontrado "+target+" en índice "+found+" tras "+comparisons+" paso(s).":"No encontrado: "+target+" ("+comparisons+" paso(s)).",[],found); // El resultado es textual además del color.
      return {values:[...a],steps,comparisons,swaps,found,prepared}; // Incluye si hubo preparación previa.
    }else throw new Error("Algoritmo desconocido."); // Evita despachar acciones no reconocidas.
    const names={bubble:"Bubble Sort",selection:"Selection Sort",insertion:"Insertion Sort",quick:"Quick Sort"};
    record([],names[algo]+" listo ("+comparisons+" comp., "+swaps+" interc.).",[...a.keys()]); // Estado final verificable incluso para conjunto vacío.
    return {values:[...a],steps,comparisons,swaps,found,prepared};
  }
  const api={trace,targetValue}; // API usada en la demostración y pruebas sin DOM.
  if(typeof module!=="undefined"&&module.exports)module.exports=api;
  else root.AlgorithmLogic=api;
})(typeof globalThis!=="undefined"?globalThis:this);
