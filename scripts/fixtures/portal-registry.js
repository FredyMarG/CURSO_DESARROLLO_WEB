/**
 * Fixture del navegador. Añade fichas al registro local para comprobar que el
 * portal utiliza courseId aunque la URL pertenezca a una carpeta compartida.
 */
(function () {
  "use strict"; // Aísla las variables del escenario respecto del portal.
  const registry = window.ACADEMY_PORTAL_REGISTRY; // El HTML ejecuta esta fixture después del registro real.
  const id = "prueba"; // Identificador temporal separado del curso activo.
  const title = "Curso temporal"; // Etiqueta que el motor usa para los controles generados.
  registry.navigation.unshift({
    id, title, group: "courses", area: "Prueba", heading: title, step: "Prueba",
    desc: "Registro de aislamiento para el navegador", icons: ["css3.svg"],
  }); // Inserta el curso al inicio para comprobar el orden configurable.
  [
    [id, "Índice", "curso-index-template.html"],
    ["ejercicios", "Ejercicio", "ejercicio-template.html"],
    ["proyectos", "Proyecto", "modulo-template.html"],
  ].forEach(([cat, tag, file]) => {
    registry.resources.push({
      courseId: id, cat, tag, title: tag + " temporal", desc: "Recurso de prueba del portal",
      href: "RESOURCES COURSE/plantilla/" + file,
    }); // Usa rutas válidas sin deducir el curso ni la categoría por su carpeta.
  });
})();
