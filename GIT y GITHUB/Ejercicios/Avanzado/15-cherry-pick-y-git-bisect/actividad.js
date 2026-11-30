/**
 * Propósito: Simulador interactivo de `git cherry-pick` y búsqueda binaria `git bisect` (ejercicio de cherry-pick y bisect).
 * Responsabilidades: Evaluar la selección del commit hotfix para `cherry-pick` y simular una sesión de
 * `git bisect` sobre 7 commits (con soporte para `Probar`, `Omitir` y `Reiniciar`).
 * Dependencias: DOM (`#cpFeedback`, `#bisectList`, `#bisectFeedback`, `#btnResetBisect`, `[data-cp]`).
 */
        /* Lógica interactiva para practicar git cherry-pick y git bisect */
        (() => {
            const cpFb = document.getElementById('cpFeedback'); // Caja de mensaje para cherry-pick

            // Registra el clic sobre cada botón de commit disponible en cherry-pick
            document.querySelectorAll('[data-cp]').forEach(btn => {
                // Registra una reacción al evento del control sin ejecutar la acción durante la carga.
                btn.addEventListener('click', () => {
                    if (btn.dataset.cp === 'ok') { // Valida si corresponde al hotfix JWT
                        cpFb.className = 'fb ok'; // Aplica estilo de éxito
                        cpFb.textContent = '✅ Ejecutado: git cherry-pick f4c9a12 copió únicamente el parche JWT a main sin traer código en progreso.';
                    } else { // Commit incorrecto
                        cpFb.className = 'fb'; // Mantiene estilo neutro
                        cpFb.textContent = '❌ Ese commit no corresponde al parche de seguridad; busca fix: validar token JWT.';
                    }
                });
            });

            // Simulador de búsqueda binaria git bisect (el fallo real ocurrió en el commit #5)
            const BUG_INTRODUCED_AT = 5; // Índice oculto donde nació el error
            const listEl = document.getElementById('bisectList'); // Contenedor de filas de commits
            const biFb = document.getElementById('bisectFeedback'); // Caja de retroalimentación de bisect
            let low = 1; // Límite inferior conocido como bueno (good)
            let high = 7; // Límite superior conocido como malo (bad)
            let marks = { 1: 'good', 7: 'bad' }; // Diccionario de commits ya evaluados
            let attempts = 0; // Cuenta tanto las pruebas como las omisiones, no solo los resultados buenos o malos.

            // Dibuja los 7 commits y calcula el punto medio recomendado
            const renderBisect = () => {
                // Enumera los índices entre los límites y descarta las revisiones que no pudieron clasificarse.
                const available = Array.from({ length: high - low - 1 }, (_, i) => low + i + 1)
                    .filter(id => !marks[id]);
                // Elige el candidato central por su posición en los índices disponibles para dividir el rango restante.
                const mid = available[Math.floor(available.length / 2)];
                listEl.innerHTML = ''; // Limpia el listado previo antes de re-renderizar

                // Recorre las siete revisiones para mostrar también las descartadas; available determina cuáles se pueden probar.
                for (let id = 1; id <= 7; id++) {
                    const row = document.createElement('div'); // Crea contenedor de fila
                    row.className = 'commit' + (marks[id] ? ` ${marks[id]}` : ''); // Asigna clase good/bad si existe
                    const label = document.createElement('span'); // Etiqueta descriptiva del commit
                    label.textContent = `Commit #${id} ${marks[id] ? `[${marks[id].toUpperCase()}]` : (id === mid && low + 1 < high ? '← Probar medio' : '')}`;

                    const act = document.createElement('button'); // Botón para probar ese commit
                    act.type = 'button';
                    act.className = id === mid ? 'btn btn-git' : 'btn'; // Destaca el punto medio recomendado
                    act.textContent = 'Probar'; // Texto del botón
                    act.disabled = !available.includes(id); // Impide probar revisiones fuera del intervalo o ya clasificadas.

                    // Evalúa el commit al hacer clic y estrecha el rango binario
                    act.addEventListener('click', () => {
                        attempts += 1;
                        const isBad = id >= BUG_INTRODUCED_AT; // Simula resultado de pruebas automáticas
                        marks[id] = isBad ? 'bad' : 'good'; // Guarda resultado
                        if (isBad) high = Math.min(high, id); // Si falla, baja el techo
                        else low = Math.max(low, id); // Si funciona, sube el piso

                        if (low + 1 >= high) { // Condición de término: ya se aisló el culpable
                            biFb.className = 'fb ok';
                            // Comunica el primer commit defectuoso cuando el intervalo de búsqueda identifica un único candidato.
                            biFb.textContent = `🎯 ¡Culpable encontrado! git bisect señala al Commit #${high} como el primero que introdujo el error.`;
                        } else { // Continúa acotando el rango
                            biFb.className = 'fb';
                            // Explica cómo la clasificación del commit acorta el intervalo de revisiones sospechosas.
                            biFb.textContent = `Commit #${id} marcado como ${marks[id]}. Nuevo rango sospechoso: #${low} .. #${high}.`;
                        }
                        biFb.textContent += ' · Intentos: ' + attempts;
                        renderBisect(); // Actualiza la interfaz
                    });

                    // Crea el control para excluir de la clasificación una revisión que no se puede comprobar.
                    const skip = document.createElement('button');
                    // Evita que omitir un commit envíe accidentalmente un formulario.
                    skip.type = 'button';
                    // Reutiliza la clase de botón sin destacar la omisión como prueba recomendada.
                    skip.className = 'btn';
                    // Identifica la operación de omisión sin clasificar el commit como bueno o malo.
                    skip.textContent = 'Omitir';
                    // Impide omitir revisiones que tampoco están disponibles para clasificación.
                    skip.disabled = act.disabled;
                    // Registra una reacción al evento del control sin ejecutar la acción durante la carga.
                    skip.addEventListener('click', () => {
                        attempts += 1;
                        marks[id] = 'skip'; // Registra una revisión no clasificable sin mover los límites good/bad.
                        // Informa qué revisión se omitió y cuántos intentos lleva el estudiante.
                        biFb.textContent = '#' + id + ' omitido · Intentos: ' + attempts;
                        renderBisect();
                    });
                    // Agrupa la identificación del commit y sus dos acciones en una misma fila.
                    row.append(label, act, skip);
                    listEl.appendChild(row); // Agrega la fila al listado
                }
                // Detecta un intervalo ambiguo sin revisiones disponibles para seguir reduciéndolo.
                if (!available.length && high - low > 1) {
                    // Expone todos los candidatos restantes en lugar de inventar un único commit culpable.
                    biFb.textContent = 'Las revisiones omitidas impiden identificar un único resultado. Candidatos: #' +
                        (low + 1) + ' a #' + high + ' · Intentos: ' + attempts;
                }
            };

            // Reinicia el rango de búsqueda binaria al estado inicial
            document.getElementById('btnResetBisect').addEventListener('click', () => {
                // Restaura los límites conocidos, las marcas iniciales y el contador para repetir la búsqueda.
                low = 1; high = 7; marks = { 1: 'good', 7: 'bad' }; attempts = 0;
                // Retira la variante de éxito anterior al reiniciar la búsqueda.
                biFb.className = 'fb';
                // Explica el punto de partida de la nueva búsqueda binaria.
                biFb.textContent = 'Bisect reiniciado. Prueba el punto medio #4.';
                renderBisect(); // Re-renderiza
            });

            renderBisect(); // Render inicial al cargar la página
        })();
