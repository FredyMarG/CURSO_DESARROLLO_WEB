/* Student Manager: adapta la lógica al formulario, listado y pruebas integradas.
 * Dependencias: logic.js y los identificadores del HTML; mantiene datos en esta visita. */
"use strict";
(() => {
  const L = window.StudentLogic; // Una sola fuente de reglas académicas.
  const by = id => document.getElementById(id); // Controles declarados en index.html.
  const form = by("studentForm"), list = by("stList"), search = by("stSearch"); // Referencias estables al formulario, los resultados y el filtro.
  const name = by("stName"), subject = by("stSubject"), grades = by("stGrades"); // Campos que contienen texto introducido por el estudiante.
  const count = by("stCount"), error = by("stError"), status = by("stStatus"); // Contador y regiones vivas independientes para error y éxito.
  let students = [{ id: "1", nombre: "Cofla", materia: "JavaScript Junior", notas: [8,9,8.5], promedio: 8.5, estado: "Aprobado" }]; // Dato de ejemplo no persistente.
  let ultimoId = null; // Identifica el alta más reciente sin cambiar el modelo ni los datos previos.
  function element(tag,text,className) {
    const node = document.createElement(tag); // Construye nodos, no cadenas HTML.
    node.textContent = text; // Nombre, materia y notas se muestran como datos literales.
    if (className) node.className = className; // Reutiliza clases de la hoja común.
    return node; // Entrega el nodo listo para integrarlo en el documento.
  }
  function render() { // Traduce el estado actual a nodos visibles sin cambiarlo.
    const q = search.value.trim().toLowerCase(); // Búsqueda sin distinguir mayúsculas.
    const filtered = students.filter(s => s.nombre.toLowerCase().includes(q) || s.materia.toLowerCase().includes(q)); // No elimina registros.
    count.textContent = String(filtered.length); // Informa cuántos se muestran, no el total global.
    const rows = filtered.map(s => { // Genera una colección de nodos, uno por estudiante mostrado.
      const row = element("div","","student-row"); // Una fila por resultado.
      const left = element("div",""); // Agrupa identidad y notas en una columna.
      left.append(element("strong",s.nombre+" — "+s.materia,s.id===ultimoId?"academy-status-ok":""),element("div","Notas: ["+s.notas.join(", ")+"]","demo-color-hex-94a3b8-font-size-84rem-margin-top-4px")); // Destaca solo el último estudiante y enumera sus notas.
      const pill = element("span",s.promedio+" · "+s.estado,"pill"); // Incluye texto de estado, no solo color.
      row.append(left,pill); // Une datos de identidad y resultado académico.
      return row; // map recoge la fila terminada.
    });
    if (rows.length) list.replaceChildren(...rows); // Actualiza el listado visible tras alta/búsqueda.
    else list.replaceChildren(element("p","No hay estudiantes que coincidan.","demo-color-hex-94a3b8")); // Explica un filtro sin coincidencias.
  }
  // La validación nativa puede impedir submit; no debe quedar visible un éxito de una operación anterior.
  form.addEventListener("invalid",event => {
    status.textContent = ""; // Descarta la confirmación anterior.
    error.textContent = event.target.validationMessage; // Conserva el mensaje nativo y su control asociado.
  },true); // invalid no burbujea: se escucha en captura y el navegador conserva su foco nativo.
  form.addEventListener("submit",event => {
    event.preventDefault(); // La práctica no envía datos a un servidor.
    error.textContent = ""; status.textContent = ""; // Evita mezclar feedback de intentos distintos.
    let notas; // Solo contendrá el arreglo después de la validación del texto.
    try { notas = L.parsearNotas(grades.value); } catch (failure) { // Separa los errores de notas de los de identidad.
      error.textContent = failure.message; grades.focus(); return; // Conserva el texto a corregir.
    }
    try {
      students = L.agregarEstudiante(students,{nombre:name.value,materia:subject.value,notas}); // Reemplaza solo tras una alta válida.
      const student = students[students.length - 1]; // Identifica el resultado confirmado.
      ultimoId = student.id; // El nombre de la última alta recibe el mismo color semántico que el mensaje.
      form.reset(); search.value = ""; // El último registro debe aparecer, aunque antes hubiera un filtro.
      render(); status.textContent = "Estudiante agregado: "+student.nombre+". Promedio: "+student.promedio+"."; // Actualiza el listado y anuncia la confirmación.
      name.focus(); // Permite otra alta sin buscar el primer campo.
    } catch (failure) {
      error.textContent = failure.message; (name.value.trim() ? subject : name).focus(); // Conserva todos los valores.
    }
  });
  search.addEventListener("input",render); // Actualiza resultados sin perder el foco de búsqueda.
  by("btnRunTests").addEventListener("click",() => {
    const logs = []; // Acumula diagnósticos de pruebas independientes de la sesión.
    const check = (label,ok) => logs.push((ok?"✅ ":"❌ ")+label); // Cada resultado conserva un diagnóstico.
    function rejects(fn) { try { fn(); return false; } catch { return true; } } // Acepta solo una excepción como rechazo esperado.
    check("Arreglo vacío retorna 0 en la función aislada",L.calcularPromedio([])===0); // Comprueba la convención histórica del cálculo.
    check("Promedio de [8,9,10] es 9",L.calcularPromedio([8,9,10])===9); // Predicción conocida para detectar errores de acumulación.
    check("Rechaza nota fuera de rango",rejects(()=>L.calcularPromedio([12]))); // Exige la escala 0–10.
    check("Rechaza coma sin nota",rejects(()=>L.parsearNotas("8,,9"))); // Prueba regresión de coerción vacía.
    check("Rechaza alta sin notas",rejects(()=>L.agregarEstudiante([],{nombre:"A",materia:"B",notas:[]}))); // Distingue el contrato de alta del cálculo aislado.
    by("testOut").textContent=logs.join("\n"); // No registra estudiantes durante las pruebas.
  });
  render(); // Presenta los datos iniciales cuando ya existen los controles.
})();
