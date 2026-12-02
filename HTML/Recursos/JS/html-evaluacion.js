/**
 * Propósito: Controlador interactivo para ejercicios, evaluaciones y estado local del curso HTML5.
 * Responsabilidades:
 *   1. Evaluar cuestionarios de diagnóstico y evaluaciones de nivel ([data-html-quiz]) guardando puntaje en `html_assessments`.
 *   2. Mostrar resultados guardados en el índice de evaluaciones ([data-html-assessment-result]).
 *   3. Verificar respuestas HTML escritas por el estudiante ([data-html-check]) con vista previa aislada (<iframe sandbox>) y registro local (`html_practice_done`).
 * Dependencias: DOM estándar del navegador y `localStorage` (aislado del curso Git mediante prefijo `html_`).
 */
"use strict";

(function () {
    // Clave aislada en localStorage para las evaluaciones por nivel del curso HTML.
    const ASSESSMENT_KEY = "html_assessments";
    // Clave aislada en localStorage para ejercicios y laboratorios verificados del curso HTML.
    const PRACTICE_KEY = "html_practice_done";

    /**
     * Lee un objeto JSON desde localStorage de forma segura ante modo privado o datos corruptos.
     * @param {string} key Clave de almacenamiento.
     * @returns {Record<string, unknown>} Objeto recuperado o diccionario vacío.
     */
    function readStore(key) {
        try {
            // Obtiene la cadena almacenada; si no existe, devuelve un objeto vacío.
            const raw = window.localStorage.getItem(key);
            return raw ? JSON.parse(raw) : {};
        } catch (_err) {
            // Si localStorage está bloqueado o el JSON es inválido, evita romper la interfaz.
            return {};
        }
    }

    /**
     * Guarda un objeto JSON en localStorage capturando posibles errores de cuota o permisos.
     * @param {string} key Clave de almacenamiento.
     * @param {Record<string, unknown>} data Datos serializables a guardar.
     */
    function writeStore(key, data) {
        try {
            // Serializa el estado actualizado para conservarlo entre sesiones offline.
            window.localStorage.setItem(key, JSON.stringify(data));
        } catch (_err) {
            // Ignora fallos de escritura silenciosamente para no bloquear la lectura.
        }
    }

    /**
     * Muestra el estado guardado de cada evaluación dentro de HTML/Evaluaciones/index.html.
     */
    function renderAssessmentBadges() {
        // Busca todos los indicadores que declaran el atributo data-html-assessment-result.
        const badges = document.querySelectorAll("[data-html-assessment-result]");
        if (!badges.length) return;
        // Carga los resultados previos del estudiante desde localStorage.
        const stored = readStore(ASSESSMENT_KEY);
        badges.forEach((badge) => {
            // Obtiene el identificador de nivel (fundamentos, intermedio o avanzado).
            const level = badge.dataset.htmlAssessmentResult;
            const entry = stored[level];
            if (!entry) {
                // Mantiene un mensaje explícito cuando aún no se ha presentado la evaluación.
                badge.textContent = "Pendiente de evaluación";
                return;
            }
            // Muestra puntaje, porcentaje y estado de aprobación alcanzado.
            badge.textContent = `${entry.passed ? "Aprobada" : "En progreso"} · ${entry.score}/${entry.total} (${entry.percent}%)`;
        });
    }

    /**
     * Inicializa el verificador interactivo de código HTML en ejercicios y laboratorios.
     */
    function initCodeCheckers() {
        // Localiza todos los bloques de práctica interactiva declarados en la página.
        const blocks = document.querySelectorAll("[data-html-check]");
        blocks.forEach((block) => {
            // Identifica la ruta o clave única del ejercicio para guardar su cumplimiento.
            const id = block.dataset.htmlCheck;
            // Referencia al área de texto donde escribe el estudiante.
            const editor = block.querySelector("[data-html-editor]");
            // Botón para ejecutar la comprobación de requisitos.
            const runBtn = block.querySelector("[data-html-run]");
            // Botón opcional para actualizar la vista previa aislada sin validar todavía.
            const previewBtn = block.querySelector("[data-html-preview-btn]");
            // Iframe con sandbox para previsualizar el HTML sin ejecutar scripts externos ni propios.
            const frame = block.querySelector("[data-html-frame]");
            // Contenedor accesible con role="status" para anunciar aciertos o faltantes.
            const feedback = block.querySelector("[data-html-feedback]");
            // Lee las reglas JSON declaradas en data-expect: lista de { label, pattern }.
            let rules = [];
            try {
                rules = JSON.parse(block.dataset.expect || "[]");
            } catch (_err) {
                rules = [];
            }

            /**
             * Actualiza el iframe de vista previa usando srcdoc de forma aislada.
             */
            const updatePreview = () => {
                if (!frame || !editor) return;
                // Asigna el código del estudiante al documento aislado del iframe.
                frame.srcdoc = editor.value;
            };

            // Mantiene el iframe limpio hasta que el estudiante pulse «Vista previa» o «Comprobar solución».
            if (previewBtn) {
                // Permite previsualizar cambios antes de validar la solución final.
                previewBtn.addEventListener("click", updatePreview);
            }

            if (runBtn && editor && feedback) {
                runBtn.addEventListener("click", () => {
                    // Actualiza la vista previa al comprobar para que el estudiante vea el resultado real.
                    updatePreview();
                    const code = editor.value.trim();
                    if (!code) {
                        // Evita validar una entrada vacía sin contenido HTML.
                        feedback.textContent = "Escribe tu código HTML antes de comprobar.";
                        return;
                    }
                    // Acumula los requisitos que aún no se cumplen en el código escrito.
                    const missing = [];
                    rules.forEach((rule) => {
                        // Compila la expresión regular declarada en el atributo sin sensibilidad a mayúsculas.
                        const regex = new RegExp(rule.pattern, "is");
                        if (!regex.test(code)) {
                            missing.push(rule.label);
                        }
                    });
                    if (missing.length > 0) {
                        // Informa exactamente qué elemento o atributo falta para guiar la corrección.
                        feedback.textContent = `Faltan requisitos por cumplir (${missing.length}): ${missing.join("; ")}.`;
                        return;
                    }
                    // Registra la práctica como completada en localStorage para el curso HTML.
                    const practiceStore = readStore(PRACTICE_KEY);
                    practiceStore[id] = { completedAt: new Date().toISOString() };
                    writeStore(PRACTICE_KEY, practiceStore);
                    // Comunica el éxito de forma clara y accesible.
                    feedback.textContent = "¡Correcto! Tu código cumple todos los requisitos estructurales y semánticos del reto.";
                });
            }
        });
    }

    /**
     * Inicializa los cuestionarios integrales por nivel ([data-html-quiz]).
     */
    function initQuizzes() {
        const form = document.querySelector("[data-html-quiz]");
        if (!form) return;
        // Identifica el nivel evaluado (fundamentos, intermedio o avanzado).
        const level = form.dataset.htmlQuiz;
        // Contenedor donde se muestra el resultado global de la evaluación.
        const summary = form.querySelector("[data-html-quiz-summary]");

        form.addEventListener("submit", (event) => {
            // Evita recargar la página al enviar el formulario de autoevaluación local.
            event.preventDefault();
            // Selecciona todas las tarjetas de pregunta del formulario.
            const questions = form.querySelectorAll("[data-question]");
            let score = 0;

            questions.forEach((item) => {
                // Respuesta esperada (valor de radio o expresión regular para pregunta abierta/código).
                const expected = item.dataset.answer || "";
                // Tipo de pregunta: "choice" (opción múltiple) o "code" (diagnóstico/escritura).
                const kind = item.dataset.kind || "choice";
                // Elemento donde se muestra la retroalimentación individual de la pregunta.
                const note = item.querySelector("[data-question-feedback]");
                let isCorrect = false;

                if (kind === "choice") {
                    // Busca la opción seleccionada dentro del grupo de radios de la pregunta.
                    const selected = item.querySelector("input[type='radio']:checked");
                    isCorrect = Boolean(selected && selected.value === expected);
                } else {
                    // Evalúa la respuesta escrita en el campo de texto o textarea contra el patrón esperado.
                    const input = item.querySelector("textarea, input[type='text']");
                    const val = (input ? input.value : "").trim();
                    if (val) {
                        const regex = new RegExp(expected, "is");
                        isCorrect = regex.test(val);
                    }
                }

                if (isCorrect) score += 1;
                if (note) {
                    // Muestra la explicación pedagógica asociada tras responder.
                    const rationale = item.dataset.rationale || "";
                    note.textContent = isCorrect
                        ? `Correcto. ${rationale}`
                        : `Revisar. ${rationale}`;
                }
            });

            const total = questions.length;
            const percent = total > 0 ? Math.round((score / total) * 100) : 0;
            // Exige al menos 80 % para considerar aprobado el nivel.
            const passed = percent >= 80;

            // Persiste el resultado en localStorage bajo html_assessments sin afectar a Git.
            const store = readStore(ASSESSMENT_KEY);
            store[level] = { score, total, percent, passed, updatedAt: new Date().toISOString() };
            writeStore(ASSESSMENT_KEY, store);

            if (summary) {
                summary.textContent = `Resultado: ${score}/${total} (${percent}%) — ${passed ? "Nivel aprobado. Puedes continuar al siguiente bloque." : "Repasa los apuntes indicados y vuelve a intentarlo (mínimo 80%)."}`;
            }
        });
    }

    // Ejecuta la inicialización una vez que el documento HTML ha sido analizado.
    document.addEventListener("DOMContentLoaded", () => {
        renderAssessmentBadges();
        initCodeCheckers();
        initQuizzes();
    });
})();
