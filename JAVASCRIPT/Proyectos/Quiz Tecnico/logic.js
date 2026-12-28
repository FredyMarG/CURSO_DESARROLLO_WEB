/** Puntuación, dominio de datos y recuperación del Quiz Técnico; no accede al navegador. */
(function(root){
  "use strict";
  const empty=()=>({score:0,streak:0,correct:0,answered:0}); // Estado inicial de cada intento independiente.
  function evaluate(state,chosen,expected,options){
    if(!Number.isInteger(options)||options<2||!Number.isInteger(expected)||expected<0||expected>=options)throw new Error("Pregunta inválida."); // Una clave correcta debe existir.
    if(!Number.isInteger(chosen)||chosen< -1||chosen>=options)throw new Error("Respuesta inválida."); // -1 representa tiempo agotado; cualquier otra respuesta es un índice.
    const isCorrect=chosen===expected; // Una única comparación decide acierto.
    const streak=isCorrect?state.streak+1:0; // La racha se reinicia con fallo o vencimiento.
    const bonus=isCorrect&&streak>=3?5:0; // El bono histórico se aplica desde el tercer acierto consecutivo.
    const points=isCorrect?10+bonus:0; // Fallar no resta puntos ya ganados.
    return {state:{score:state.score+points,streak,correct:state.correct+Number(isCorrect),answered:state.answered+1},isCorrect,bonus,points}; // Devuelve nuevo estado sin mutar el anterior.
  }
  function pool(bank,topic,mode,missed){
    const selected=bank.filter(q=>topic==="ALL"||q.topic===topic); // Conserva el orden original del banco.
    if(mode!=="review")return {questions:selected,fallback:false}; // Examen y estudio usan el tema seleccionado.
    const pending=selected.filter(q=>missed.includes(q.id)); // Refuerzo usa únicamente errores pendientes si los hay.
    return {questions:pending.length?pending:selected,fallback:pending.length===0}; // Conserva práctica general histórica, pero la vista explica la alternativa.
  }
  function updateMissed(missed,id,isCorrect){
    if(isCorrect)return missed.filter(item=>item!==id); // Acierto recupera la pregunta del conjunto pendiente.
    return missed.includes(id)?[...missed]:[...missed,id]; // Un error repetido no duplica el registro.
  }
  function rankEntry(entry){
    if(!entry||typeof entry!=="object"||typeof entry.name!=="string"||!entry.name.trim()||!Number.isSafeInteger(entry.score)||entry.score<0)throw new Error("Puntaje inválido."); // No admite nombres de objetos ni cifras no finitas o negativas.
    const name=entry.name.trim(); // Conserva nombres históricos válidos.
    const result={name,score:entry.score}; // Contrato histórico: nombre y puntos.
    if(typeof entry.topic==="string"&&entry.topic)result.topic=entry.topic; // Contexto adicional, no requisito para registros antiguos.
    if(Number.isSafeInteger(entry.total)&&entry.total>0)result.total=entry.total; // Tamaño del intento, cuando fue registrado.
    return result;
  }
  function top5(entries,newEntry){
    const list=entries.map(rankEntry); // Valida y copia entradas, incluso si no provienen del formulario.
    if(newEntry!==undefined)list.push(rankEntry(newEntry)); // Agrega únicamente en una acción explícita.
    return list.sort((a,b)=>b.score-a.score).slice(0,5); // Ranking histórico por puntos absolutos; no pretende igualar temas con distinto número de preguntas.
  }
  function recover(raw,type,validIds=[]){
    if(raw===null)return {value:[],rejected:0,error:false}; // Ausencia no es daño.
    let parsed;
    try{parsed=JSON.parse(raw);}catch{return {value:[],rejected:0,error:true};} // No confunde sintaxis inválida con lista vacía.
    if(!Array.isArray(parsed))return {value:[],rejected:0,error:true}; // JSON válido con forma incorrecta también se informa.
    const value=[];let rejected=0; // Recupera entradas válidas y cuenta las que no pueden mostrarse.
    for(const item of parsed){
      try{
        if(type==="rank")value.push(rankEntry(item));
        else if(type==="missed"&&typeof item==="string"&&validIds.includes(item)&&!value.includes(item))value.push(item); // Solo IDs del banco, sin duplicar.
        else throw new Error("Registro inválido.");
      }catch{rejected++;} // No descarta la colección completa por una fila.
    }
    return {value:type==="rank"?top5(value):value,rejected,error:false}; // El llamador protege almacenamiento dañado.
  }
  const api={empty,evaluate,pool,updateMissed,top5,recover};
  if(typeof module!=="undefined"&&module.exports)module.exports=api;else root.QuizLogic=api;
})(typeof globalThis!=="undefined"?globalThis:this);
