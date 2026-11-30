/**
 * Propósito: Simulador interactivo de `git cherry-pick` y búsqueda binaria `git bisect` (ejercicio 15).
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
            let attempts = 0;

            // Dibuja los 7 commits y calcula el punto medio recomendado
            const renderBisect = () => {
                // Calcula available a partir del estado disponible para reutilizar el resultado del ejercicio simulado.
                const available = Array.from({ length: high - low - 1 }, (_, i) => low + i + 1)
                    .filter(id => !marks[id]);
                // Calcula mid a partir del estado disponible para reutilizar el resultado del ejercicio simulado.
                const mid = available[Math.floor(available.length / 2)];
                listEl.innerHTML = ''; // Limpia el listado previo antes de re-renderizar

                // Avanza por índice porque la posición permite calcular el siguiente elemento.
                for (let id = 1; id <= 7; id++) {
                    const row = document.createElement('div'); // Crea contenedor de fila
                    row.className = 'commit' + (marks[id] ? ` ${marks[id]}` : ''); // Asigna clase good/bad si existe
                    const label = document.createElement('span'); // Etiqueta descriptiva del commit
                    label.textContent = `Commit #${id} ${marks[id] ? `[${marks[id].toUpperCase()}]` : (id === mid && low + 1 < high ? '← Probar medio' : '')}`;

                    const act = document.createElement('button'); // Botón para probar ese commit
                    act.type = 'button';
                    act.className = id === mid ? 'btn btn-git' : 'btn'; // Destaca el punto medio recomendado
                    act.textContent = 'Probar'; // Texto del botón
                    act.disabled = !available.includes(id);

                    // Evalúa el commit al hacer clic y estrecha el rango binario
                    act.addEventListener('click', () => {
                        attempts += 1;
                        const isBad = id >= BUG_INTRODUCED_AT; // Simula resultado de pruebas automáticas
                        marks[id] = isBad ? 'bad' : 'good'; // Guarda resultado
                        if (isBad) high = Math.min(high, id); // Si falla, baja el techo
                        else low = Math.max(low, id); // Si funciona, sube el piso

                        if (low + 1 >= high) { // Condición de término: ya se aisló el culpable
                            biFb.className = 'fb ok';
                            // Actualiza el texto visible como texto plano, manteniendo los controles que lo rodean.
                            biFb.textContent = `🎯 ¡Culpable encontrado! git bisect señala al Commit #${high} como el primero que introdujo el error.`;
                        } else { // Continúa acotando el rango
                            biFb.className = 'fb';
                            // Actualiza el texto visible como texto plano, manteniendo los controles que lo rodean.
                            biFb.textContent = `Commit #${id} marcado como ${marks[id]}. Nuevo rango sospechoso: #${low} .. #${high}.`;
                        }
                        biFb.textContent += ' · Intentos: ' + attempts;
                        renderBisect(); // Actualiza la interfaz
                    });

                    // Crea skip en memoria antes de añadirlo al DOM.
                    const skip = document.createElement('button');
                    // Actualiza el estado que leerán los siguientes pasos del ejercicio simulado.
                    skip.type = 'button';
                    // Aplica la clase asociada al estado actual para que la vista refleje la decisión.
                    skip.className = 'btn';
                    // Actualiza el texto visible como texto plano, manteniendo los controles que lo rodean.
                    skip.textContent = 'Omitir';
                    // Actualiza el estado que leerán los siguientes pasos del ejercicio simulado.
                    skip.disabled = act.disabled;
                    // Registra una reacción al evento del control sin ejecutar la acción durante la carga.
                    skip.addEventListener('click', () => {
                        attempts += 1;
                        marks[id] = 'skip';
                        // Actualiza el texto visible como texto plano, manteniendo los controles que lo rodean.
                        biFb.textContent = '#' + id + ' omitido · Intentos: ' + attempts;
                        renderBisect();
                    });
                    // Monta los nodos preparados para que aparezcan en la región correspondiente.
                    row.append(label, act, skip);
                    listEl.appendChild(row); // Agrega la fila al listado
                }
                // Resuelve la decisión por separado porque el efecto depende del estado actual del ejercicio simulado.
                if (!available.length && high - low > 1) {
                    // Actualiza el texto visible como texto plano, manteniendo los controles que lo rodean.
                    biFb.textContent = 'Las revisiones omitidas impiden identificar un único resultado. Candidatos: #' +
                        (low + 1) + ' a #' + high + ' · Intentos: ' + attempts;
                }
            };

            // Reinicia el rango de búsqueda binaria al estado inicial
            document.getElementById('btnResetBisect').addEventListener('click', () => {
                // Actualiza el estado que leerán los siguientes pasos del ejercicio simulado.
                low = 1; high = 7; marks = { 1: 'good', 7: 'bad' }; attempts = 0;
                // Aplica la clase asociada al estado actual para que la vista refleje la decisión.
                biFb.className = 'fb';
                // Actualiza el texto visible como texto plano, manteniendo los controles que lo rodean.
                biFb.textContent = 'Bisect reiniciado. Prueba el punto medio #4.';
                renderBisect(); // Re-renderiza
            });

            renderBisect(); // Render inicial al cargar la página
        })();
