/**
 * ==========================================================================
 * MOTOR DE EVALUACIONES PARA HTML (Evaluaciones/evaluaciones.js)
 * --------------------------------------------------------------------------
 * Propósito:
 *   Evalúa cuestionarios teóricos por nivel en `HTML/Evaluaciones/`,
 *   persiste resultados en `localStorage` (`hc_assessments`) y separa la
 *   acreditación teórica de la lista de evidencias prácticas obligatorias
 *   (`hc_practice_evidence`) necesarias para demostrar dominio real.
 *
 * Responsabilidades:
 *   1. Validar respuestas teóricas seleccionadas sin permitir envíos incompletos.
 *   2. Calcular puntaje, emitir retroalimentación accesible y guardar estado.
 *   3. Persistir y reflejar el avance de las 8 evidencias prácticas reales.
 *   4. Actualizar las tarjetas del índice de evaluaciones al cargar.
 *
 * Dependencias y relación con otros archivos:
 *   - HTML: `Evaluaciones/index.html` y `Evaluaciones/fundamentos.html`.
 *   - Almacenamiento: `localStorage` claves `hc_assessments` y `hc_practice_evidence`.
 *   - Nota pedagógica: código de infraestructura; no es requisito de aprendizaje en 01.
 * ==========================================================================
 */

"use strict";

(function () {
    const STORAGE_KEY = "hc_assessments"; // Clave dedicada para resultados teóricos en HTML.
    const EVIDENCE_KEY = "hc_practice_evidence"; // Clave separada para las 8 evidencias prácticas reales.
    const ANSWERS = {
        "m01-fundamentos": {
            minPass: 5, // Umbral mínimo de aciertos (5 de 6) en la parte teórica.
            keys: { q1: "a", q2: "a", q3: "b", q4: "b", q5: "a", q6: "a" }, // Claves esperadas por pregunta.
        },
    };

    // Lee de forma segura un objeto JSON almacenado en localStorage devolviendo {} ante error o corrupción.
    function readStorageMap(key) {
        try {
            const parsed = JSON.parse(localStorage.getItem(key) || "{}"); // Deserializa el mapa almacenado.
            return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {}; // Exige objeto plano.
        } catch (_) {
            return {}; // Si el navegador bloquea localStorage o hay JSON corrupto, devuelve objeto vacío.
        }
    }

    // Actualiza las tarjetas del índice de evaluaciones si existen elementos [data-hc-assessment-result].
    const savedMap = readStorageMap(STORAGE_KEY); // Carga el historial de evaluaciones guardadas.
    const savedEvidence = readStorageMap(EVIDENCE_KEY); // Carga el registro de evidencias prácticas completadas.
    document.querySelectorAll("[data-hc-assessment-result]").forEach((el) => {
        const id = el.dataset.hcAssessmentResult; // Identificador de la evaluación (p. ej. "m01-fundamentos").
        const record = savedMap[id]; // Busca el último intento guardado para esa evaluación.
        if (!record) return; // Conserva el texto inicial si nunca se ha enviado la evaluación.
        const doneEvidence = Object.values(savedEvidence).filter(Boolean).length; // Cuenta evidencias marcadas.
        el.textContent = record.passed
            ? `Teoría aprobada (${record.score}/${record.total}) · Evidencias prácticas: ${doneEvidence}/8`
            : `Último intento: ${record.score}/${record.total} · Reintentar`; // Diferencia teoría de práctica.
    });

    // Conecta la lista de evidencias prácticas reales si está presente en la página.
    const evidenceBoxes = [...document.querySelectorAll("[data-hc-evidence]")]; // Obtiene las 8 casillas prácticas.
    const evidenceStatus = document.getElementById("hcEvidenceStatus"); // Región viva de estado práctico.
    if (evidenceBoxes.length > 0 && evidenceStatus) {
        // Sincroniza el estado visual y guarda en localStorage las casillas marcadas.
        const syncEvidence = () => {
            const state = {}; // Mapa temporal { idEvidencia: boolean }.
            let completed = 0; // Contador de evidencias prácticas verificadas por el estudiante.
            for (const box of evidenceBoxes) {
                const checked = Boolean(box.checked); // Convierte el estado de la casilla a booleano.
                state[box.dataset.hcEvidence] = checked; // Registra el estado por número de evidencia (1..8).
                if (checked) completed += 1; // Incrementa el total completado.
            }
            evidenceStatus.dataset.state = completed === evidenceBoxes.length ? "ok" : ""; // Resalta al completar 8/8.
            evidenceStatus.textContent = completed === evidenceBoxes.length
                ? "Evidencias prácticas completadas (8/8). Junto con la evaluación teórica aprobada y el Proyecto 01 puedes demostrar dominio del módulo 01; no acredita el nivel completo."
                : `Evidencias prácticas completadas: ${completed}/${evidenceBoxes.length}. Completa todas en VS Code, Live Server y DevTools.`;
            try {
                localStorage.setItem(EVIDENCE_KEY, JSON.stringify(state)); // Persiste el progreso práctico local.
            } catch (_) {
                // Mantiene la actualización visual aunque el almacenamiento esté restringido.
            }
        };

        for (const box of evidenceBoxes) {
            box.checked = Boolean(savedEvidence[box.dataset.hcEvidence]); // Restaura el estado previo al cargar.
            box.addEventListener("change", syncEvidence); // Guarda cada cambio al marcar o desmarcar una evidencia.
        }
        syncEvidence(); // Muestra el resumen inicial coherente con lo guardado.
    }

    // Conecta el formulario teórico si la vista actual contiene [data-hc-eval].
    const form = document.querySelector("[data-hc-eval]"); // Busca el formulario principal de evaluación.
    if (!form) return; // Sale limpiamente en páginas que solo muestran el índice (Evaluaciones/index.html).

    const evalId = form.dataset.hcEval; // Identificador de evaluación declarado en data-hc-eval.
    const config = ANSWERS[evalId]; // Obtiene el banco de claves y umbral para esa evaluación.
    const feedback = document.getElementById("hcEvalFeedback"); // Región viva accesible para mostrar resultado.
    const resetBtn = document.getElementById("hcEvalReset"); // Botón de reinicio de respuestas teóricas.
    if (!config || !feedback) return; // Evita fallos si falta configuración o contenedor de salida.

    form.addEventListener("submit", (event) => {
        event.preventDefault(); // Evita recargar la página para validar en el cliente sin backend.
        const entries = Object.entries(config.keys); // Lista pares [pregunta, respuestaCorrecta].
        const missing = entries.filter(([name]) => !form.querySelector(`input[name="${name}"]:checked`)); // Detecta vacías.
        if (missing.length > 0) {
            feedback.dataset.state = "error"; // Marca estado visual de error.
            feedback.textContent = `Faltan ${missing.length} pregunta(s) por responder antes de comprobar.`; // Avisa al usuario.
            return; // Detiene la calificación hasta responder todas las preguntas.
        }

        let score = 0; // Acumulador de respuestas correctas.
        for (const [name, expected] of entries) {
            const chosen = form.querySelector(`input[name="${name}"]:checked`)?.value; // Lee valor seleccionado.
            if (chosen === expected) score += 1; // Suma un punto si coincide con la clave oficial.
        }

        const total = entries.length; // Total de preguntas de la evaluación teórica.
        const passed = score >= config.minPass; // Comprueba si alcanza el mínimo aprobatorio teórico.
        feedback.dataset.state = passed ? "ok" : "error"; // Aplica estilo semántico verde o rojo.
        feedback.textContent = passed
            ? `Evaluación teórica acreditada: ${score}/${total} aciertos. Completa también las 8 evidencias prácticas para demostrar dominio del módulo 01.`
            : `Resultado teórico: ${score}/${total} aciertos (necesitas al menos ${config.minPass}/${total}). Revisa las pistas y vuelve a intentarlo.`;

        try {
            const current = readStorageMap(STORAGE_KEY); // Lee resultados previos para no sobrescribir otros niveles.
            current[evalId] = { score, total, passed, updatedAt: new Date().toISOString() }; // Actualiza registro.
            localStorage.setItem(STORAGE_KEY, JSON.stringify(current)); // Guarda en localStorage.
        } catch (_) {
            // Ignora fallo de cuota o almacenamiento bloqueado manteniendo la retroalimentación visual.
        }
    });

    resetBtn?.addEventListener("click", () => {
        form.reset(); // Limpia todas las selecciones de radio buttons del formulario teórico.
        delete feedback.dataset.state; // Quita el estado visual previo (ok/error).
        feedback.textContent = "Respuestas reiniciadas. Selecciona una opción por cada pregunta."; // Mensaje neutro.
    });
})();
