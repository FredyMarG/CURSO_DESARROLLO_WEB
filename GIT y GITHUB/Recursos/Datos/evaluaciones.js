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
                    'Avance rápido', 'Revert', 'Merge sin avance rápido'],
                // Pregunta 6 (Módulo 01): diagnóstico de instalación y PATH en terminal abierta.
                ['Instalas Git pero una terminal ya abierta no reconoce el comando. ¿Qué ocurre y cómo lo compruebas al abrir una nueva?', 'select',
                    'La terminal anterior conserva el PATH previo; se comprueba con command -v git',
                    'Falta crear una cuenta en GitHub antes de ejecutar git --version',
                    'Hay que ejecutar git init para instalar el binario'],
                // Pregunta 7 (Módulo 01): precedencia de -c frente a --local y --global sin escribir en disco.
                ['En un repositorio con user.name=Equipo en --local, ejecutas git -c user.name=Temporal config --get user.name y luego git config --local --get user.name. ¿Qué imprime cada orden?', 'select',
                    'Temporal y después Equipo',
                    'Temporal y después Temporal',
                    'Equipo y después Equipo'],
                // M02: comprueba estados combinados, lectura de índice y exclusión de rutas rastreadas.
                ['Un archivo rastreado se prepara y vuelve a editarse. ¿Qué estado corto presenta?', 'select', 'MM', 'AM', '??'],
                ['Consulta el contenido de notas.txt en el índice sin modificarlo.', 'text', 'git show :notas.txt', 'git --no-pager show :notas.txt'],
                ['Retira legacy.log del índice sin borrar su copia física.', 'text', 'git rm --cached -- legacy.log', 'git rm --cached legacy.log'],
                ['Después de confirmar su retirada, ¿qué ocurre con legacy.log en commits anteriores?', 'select', 'Permanece en el historial anterior', 'Desaparece del historial', 'Se elimina del disco'],
                // M03: diagnóstico, seguimiento e integración segura.
                ['Consulta las direcciones de los remotos.', 'text', 'git remote -v'],
                ['Comprueba el seguimiento de las ramas locales.', 'text', 'git branch -vv'],
                ['Sincroniza solo si es posible avanzar sin divergencia.', 'text', 'git pull --ff-only'],
                // M04: distingue punteros, HEAD separado e integración segura.
                ['Crea docs sin cambiar de rama.', 'text', 'git branch docs'],
                ['Consulta el commit anterior sin activar rama.', 'text', 'git switch --detach HEAD~1'],
                ['¿Cuántos padres tiene un merge exitoso de dos ramas divergentes?', 'number', '2'],
                ['Elimina feature tras comprobar que está integrada.', 'text', 'git branch -d feature']
            ],
            // Explicación separada que justifica cada respuesta correcta al abrir el solucionario.
            solution: 'El commit lee el índice. diff --cached compara ese índice con HEAD. Fetch actualiza referencias descargadas. Crea el archivo, prepara la ruta y confirma. Con ascendencia directa, el avance rápido mueve la referencia. Una terminal abierta conserva el PATH previo (verifica en una nueva con command -v git) y -c aplica solo a esa invocación sin sobrescribir --local. MM indica cambios preparados y pendientes; git show :notas.txt consulta el índice. rm --cached retira el seguimiento sin borrar el archivo físico; los commits anteriores no se modifican. remote -v muestra direcciones; branch -vv muestra seguimiento y pull --ff-only rechaza divergencias. git branch docs crea una referencia sin activarla; git switch --detach HEAD~1 consulta el padre sin activar una rama. Una fusión exitosa de dos ramas divergentes registra dos padres. git branch -d feature comprueba integración en su upstream o, si no existe, en HEAD; antes verifica que main contiene sus commits.',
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
