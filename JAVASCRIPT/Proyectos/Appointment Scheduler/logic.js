/**
 * Planificador de citas: valida días civiles, franjas de tiempo y colisiones.
 * Depende únicamente de JavaScript nativo; no lee DOM ni localStorage.
 */
(function (root) {
  "use strict";
  // El formato YYYY-MM-DD permite comparar días sin convertirlos a UTC.
  function fechaValida(fecha) {
    if (typeof fecha !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(fecha)) return false; // Evita coerción y fechas ambiguas.
    const [anio,mes,dia]=fecha.split("-").map(Number); // Extrae componentes de la representación canónica.
    if(anio<1 || mes<1 || mes>12 || dia<1) return false; // Descarta meses, años y días fuera del calendario admitido.
    const bisiesto=anio%4===0 && (anio%100!==0 || anio%400===0); // Regla gregoriana: los siglos no son bisiestos salvo múltiplos de 400.
    const dias=[31,bisiesto?29:28,31,30,31,30,31,31,30,31,30,31]; // Límite de cada mes.
    return dia<=dias[mes-1]; // Rechaza fechas imposibles como 31 de febrero.
  }
  function horaValida(hora) {
    return typeof hora==="string" && /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(hora); // Horas 00–23 y minutos 00–59, con dos dígitos.
  }
  function normalizar(datos) {
    if(!datos || typeof datos!=="object")throw new Error("Datos de cita inválidos."); // No acepta un valor ausente.
    const {titulo,fecha,inicio,fin,categoria}=datos; // Separa los campos sin modificar el objeto original.
    const cleanTitle=typeof titulo==="string"?titulo.trim():""; // Solo el texto no vacío es un título válido.
    if(!cleanTitle)throw new Error("Completa el título."); // Mantiene diagnóstico específico para el campo.
    if(!fechaValida(fecha))throw new Error("Introduce una fecha válida (AAAA-MM-DD)."); // Días civiles reales, no solo cadenas.
    if(!horaValida(inicio)||!horaValida(fin))throw new Error("Introduce horas válidas (HH:MM)."); // Garantiza comparabilidad léxica.
    if(inicio>=fin)throw new Error("La hora de fin debe ser mayor a la hora de inicio."); // La cita de este proyecto no cruza medianoche.
    const cat=typeof categoria==="string"?categoria.trim():""; // Evita categorías convertidas a texto accidentalmente.
    return {titulo:cleanTitle,fecha,inicio,fin,categoria:cat||"General"}; // Construye la representación canónica, con categoría opcional.
  }
  function haySolapamiento(citas,nueva) {
    // Dos intervalos semiabiertos del mismo día colisionan cuando cada uno comienza antes de que termine el otro.
    return citas.some(c=>c.id!==nueva.id && c.fecha===nueva.fecha && nueva.inicio<c.fin && nueva.fin>c.inicio);
  }
  function ordenar(citas) {
    return [...citas].sort((a,b)=>(a.fecha+a.inicio).localeCompare(b.fecha+b.inicio)); // Ordena una copia: no cambia el estado recibido.
  }
  function crearCita(citas,datos) {
    if(!Array.isArray(citas))throw new Error("La agenda debe ser un arreglo."); // El contrato recibe una agenda ya válida.
    const normal=normalizar(datos); // Valida antes de comparar intervalos.
    let id=String(Date.now()+Math.random()); // Genera una identidad de sesión compatible con las citas históricas.
    while(citas.some(c=>c.id===id))id+="x"; // Garantiza unicidad aun si la generación produce una colisión.
    const nueva={id,...normal}; // Conserva la forma de datos persistida anteriormente.
    if(haySolapamiento(citas,nueva))throw new Error("Existe un solapamiento horario el "+normal.fecha+" entre "+normal.inicio+" y "+normal.fin+"."); // No altera lista ante conflicto.
    return ordenar([...citas,nueva]); // Solo incorpora la cita después de validar.
  }
  // La carga de JSON es un adaptador preparado: conserva todos los registros válidos y no sobrescribe los descartados al abrir.
  function recuperarCitas(raw) {
    if(raw===null)return {citas:[],rechazadas:0,error:false}; // La ausencia del archivo lógico es una agenda nueva.
    let datos; // Guarda primero el valor deserializado, que puede ser de cualquier tipo.
    try{datos=JSON.parse(raw);}catch{return {citas:[],rechazadas:0,error:true};} // Distingue JSON roto de ausencia.
    if(!Array.isArray(datos))return {citas:[],rechazadas:0,error:true}; // Un objeto JSON válido no es la colección esperada.
    const citas=[];let rechazadas=0; // Mantiene los registros recuperables independiente de los inválidos.
    for(const dato of datos) {
      try {
        const normal=normalizar(dato); // Comprueba los mismos límites que un alta nueva.
        if(typeof dato.id!=="string"||!dato.id.trim()||citas.some(c=>c.id===dato.id))throw new Error("Identidad inválida o duplicada."); // No cambia identificadores guardados.
        const cita={id:dato.id,...normal}; // Reconstruye solo los campos del contrato, no propiedades arbitrarias.
        if(haySolapamiento(citas,cita))throw new Error("Solapamiento en almacenamiento."); // Conserva una agenda internamente coherente.
        citas.push(cita); // Solo registra una cita que pasó todos los controles.
      }catch{rechazadas++;} // Cuenta explícitamente los registros que no se pueden mostrar.
    }
    return {citas:ordenar(citas),rechazadas,error:false}; // No lee ni escribe el medio de almacenamiento.
  }
  const api={haySolapamiento,crearCita,recuperarCitas,fechaValida,horaValida}; // Modelo reutilizable con pruebas de consola.
  if(typeof module!=="undefined"&&module.exports)module.exports=api; // Permite pruebas auxiliares en Node, no exige Node al alumno.
  else root.SchedulerLogic=api; // En navegador funciona sin dependencia remota.
})(typeof globalThis!=="undefined"?globalThis:this);
