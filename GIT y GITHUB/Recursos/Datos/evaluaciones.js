/*
 * Banco de datos: Recursos/Datos/evaluaciones.js
 * Propósito: definir los escenarios, pistas, respuestas esperadas, solucionarios y variantes de proyecto
 *   para las evaluaciones oficiales de Fundamentos e Intermedio de Git y GitHub.
 * Responsabilidades:
 *   1. Proveer la estructura de preguntas (select, text, order, checks) que interpreta git-exercises.js.
 *   2. Exponer la misma tabla tanto en el navegador (root.CursoGitAssessments) como en Node.js (module.exports).
 * Dependencias: consumido por Recursos/JS/git-exercises.js y scripts/git-course.test.cjs.
 */
(function (root) {
    // Activa el modo estricto para prevenir referencias implícitas al ámbito global.
    'use strict';

    // Diccionario por nivel donde cada clave agrupa pista, campos de evaluación, solución y variante real.
    const assessments = {
        // Evaluación integradora del bloque Fundamentos (Módulos 01 a 04).
        fundamentos: {
            // Pista progresiva mostrada cuando el estudiante solicita ayuda antes de ver la solución.
            hint: 'Identifica qué cambia en disco, índice, HEAD y remoto antes de elegir una orden.',
            // Arreglo ordenado de preguntas: [enunciado, tipoControl, respuestaCorrecta, ...distractores/alternativas].
            fields: [
                // Pregunta 1: distingue el contenido guardado en el índice frente al disco o remoto.
                ['¿Qué registra un commit después de editar otra vez un archivo preparado?', 'select',
                    'La versión del índice', 'La última edición de disco', 'La copia del remoto'],
                // Pregunta 2: comando de texto libre aceptando tanto --cached como su sinónimo --staged.
                ['Quieres comparar el índice con HEAD. Escribe el comando.', 'text',
                    'git diff --cached', 'git diff --staged'],
                // Pregunta 3: comprueba comprensión de git fetch frente a actualización del directorio de trabajo.
                ['¿Qué cambia tras git fetch origin?', 'select',
                    'Las referencias descargadas', 'Los archivos en disco de forma automática', 'La rama remota'],
                // Pregunta 4: ordenamiento secuencial del ciclo básico crear -> preparar -> confirmar.
                ['Ordena las acciones para confirmar un archivo nuevo.', 'order',
                    ['Crear el archivo', 'Preparar la ruta', 'Confirmar el snapshot'],
                    ['Confirmar el snapshot', 'Preparar la ruta', 'Crear el archivo']],
                // Pregunta 5: identifica integración fast-forward cuando existe ascendencia directa.
                ['La rama destino es ancestro de la rama entrante. ¿Qué integración mueve el puntero sin crear un commit?', 'select',
                    'Avance rápido', 'Revert', 'Merge sin avance rápido']
            ],
            // Explicación separada que justifica cada respuesta correcta al abrir el solucionario.
            solution: 'El commit lee el índice. diff --cached compara ese índice con HEAD. Fetch actualiza referencias descargadas. Crea el archivo, prepara la ruta y confirma. Cuando hay ascendencia directa, el avance rápido mueve la referencia.',
            // Evidencia práctica complementaria vinculada al Proyecto 01 en terminal real.
            variant: 'En el proyecto de repositorio personal, guarda la salida de status, log y branch -vv después de publicar en el remoto local.'
        },
        // Evaluación integradora del bloque Intermedio (Módulos 05 a 09).
        intermedio: {
            // Pista progresiva para separar área local, revisión publicada y estrategia de integración.
            hint: 'Separa los cambios sin confirmar, la revisión publicada y la decisión de integración.',
            // Arreglo de 5 decisiones evaluables de resolución, revert, stash, PR y SemVer.
            fields: [
                // Pregunta 1: preparación explícita de una ruta tras resolver conflicto.
                ['¿Qué orden prepara la resolución después de editar titulo.txt?', 'text', 'git add titulo.txt', 'git add -- titulo.txt'],
                // Pregunta 2: elección segura en rama compartida para conservar historial público.
                ['Un commit incorrecto se publicó en la rama compartida. ¿Qué opción conserva el historial?', 'select',
                    'Añadir un commit con revert', 'Mover la rama compartida con reset', 'Borrar la rama'],
                // Pregunta 3: diferencia entre apply (conserva respaldo) y pop/drop.
                ['¿Qué recuperación mantiene una copia en stash?', 'select', 'git stash apply', 'git stash pop', 'git stash drop'],
                // Pregunta 4: selección múltiple de criterios objetivos de revisión en PR.
                ['Selecciona las evidencias de que un PR está listo para integrar.', 'checks',
                    ['Revisión del cambio publicado', 'Checks requeridos de la misma revisión'], 'El título contiene la palabra urgente'],
                // Pregunta 5: cálculo de incremento MINOR en SemVer para nueva capacidad compatible.
                ['La versión es 2.4.3 y agregas una capacidad compatible. Indica la versión.', 'text', '2.5.0', 'v2.5.0']
            ],
            // Solucionario explicado para contrastar tras el intento autónomo.
            solution: 'Preparar la ruta registra la resolución en el índice. Revert añade un commit, apply conserva el respaldo y la revisión y los checks se vinculan a la revisión publicada. Un cambio compatible de funcionalidad incrementa MINOR.',
            // Variante práctica vinculada al proyecto colaborativo del bloque Intermedio.
            variant: 'En el proyecto de equipo, documenta el conflicto, la revisión del PR y la razón de la versión que propones.'
        }
    };

    // Exporta el diccionario para pruebas en Node.js (module.exports) o lo adjunta al objeto global del navegador.
    if (typeof module === 'object' && module.exports) module.exports = assessments;
    else root.CursoGitAssessments = assessments;
})(globalThis);
