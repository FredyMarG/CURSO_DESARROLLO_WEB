/* Banco de preguntas de cierre. El motor de ejercicios interpreta estos datos en el navegador y en Node.js. */
(function (root) {
    'use strict';

    // Cada pregunta declara el enunciado, el control, la respuesta esperada y las alternativas.
    const assessments = {
        fundamentos: {
            hint: 'Identifica qué cambia en disco, índice, HEAD y remoto antes de elegir una orden.',
            fields: [
                ['¿Qué registra un commit después de editar otra vez un archivo preparado?', 'select',
                    'La versión del índice', 'La última edición de disco', 'La copia del remoto'],
                ['Quieres comparar el índice con HEAD. Escribe el comando.', 'text',
                    'git diff --cached', 'git diff --staged'],
                ['¿Qué cambia tras git fetch origin?', 'select',
                    'Las referencias descargadas', 'Los archivos en disco de forma automática', 'La rama remota'],
                ['Ordena las acciones para confirmar un archivo nuevo.', 'order',
                    ['Crear el archivo', 'Preparar la ruta', 'Confirmar el snapshot'],
                    ['Confirmar el snapshot', 'Preparar la ruta', 'Crear el archivo']],
                ['La rama destino es ancestro de la rama entrante. ¿Qué integración mueve el puntero sin crear un commit?', 'select',
                    'Avance rápido', 'Revert', 'Merge sin avance rápido']
            ],
            solution: 'El commit lee el índice. diff --cached compara ese índice con HEAD. Fetch actualiza referencias descargadas. Crea el archivo, prepara la ruta y confirma. Cuando hay ascendencia directa, el avance rápido mueve la referencia.',
            variant: 'En el proyecto de repositorio personal, guarda la salida de status, log y branch -vv después de publicar en el remoto local.'
        },
        intermedio: {
            hint: 'Separa los cambios sin confirmar, la revisión publicada y la decisión de integración.',
            fields: [
                ['¿Qué orden prepara la resolución después de editar titulo.txt?', 'text', 'git add titulo.txt', 'git add -- titulo.txt'],
                ['Un commit incorrecto se publicó en la rama compartida. ¿Qué opción conserva el historial?', 'select',
                    'Añadir un commit con revert', 'Mover la rama compartida con reset', 'Borrar la rama'],
                ['¿Qué recuperación mantiene una copia en stash?', 'select', 'git stash apply', 'git stash pop', 'git stash drop'],
                ['Selecciona las evidencias de que un PR está listo para integrar.', 'checks',
                    ['Revisión del cambio publicado', 'Checks requeridos de la misma revisión'], 'El título contiene la palabra urgente'],
                ['La versión es 2.4.3 y agregas una capacidad compatible. Indica la versión.', 'text', '2.5.0', 'v2.5.0']
            ],
            solution: 'Preparar la ruta registra la resolución en el índice. Revert añade un commit, apply conserva el respaldo y la revisión y los checks se vinculan a la revisión publicada. Un cambio compatible de funcionalidad incrementa MINOR.',
            variant: 'En el proyecto de equipo, documenta el conflicto, la revisión del PR y la razón de la versión que propones.'
        }
    };

    // La misma tabla alimenta el navegador y las pruebas de la evaluación.
    if (typeof module === 'object' && module.exports) module.exports = assessments;
    else root.CursoGitAssessments = assessments;
})(globalThis);
