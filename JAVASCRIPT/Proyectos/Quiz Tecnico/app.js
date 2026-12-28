/** Quiz Técnico: banco conservado, puntuación, temporizador y persistencia local. */
(()=>{
    "use strict";
    const L=window.QuizLogic; // Reglas puras de puntuación y datos.
    const RANK_KEY="curso_quiz_tecnico_top5_v1",MISSED_KEY="curso_quiz_tecnico_missed_v1"; // Claves históricas independientes del progreso.
    const SECONDS_PER_QUESTION=15; // Tiempo vigente por pregunta de examen.
    // Banco de 15 preguntas con sus IDs, temas, opciones, respuesta y explicación.
    const QUESTION_BANK = [
        {
            id: "html-details",
            topic: "HTML5",
            text: "¿Qué par de etiquetas nativas permiten crear un acordeón accesible sin JavaScript?",
            options: ["<section> y <aside>", "<details> y <summary>", "<dialog> y <menu>", "<figure> y <figcaption>"],
            answer: 1,
            explanation: "<details> y <summary> ofrecen soporte nativo de teclado (Enter/Espacio) y estado abierto/cerrado para lectores de pantalla."
        },
        {
            id: "html-required",
            topic: "HTML5",
            text: "¿Qué atributo de un campo compatible exige un valor antes de enviar un formulario con validación nativa?",
            options: ["validate", "mandatory", "required", "checked"],
            answer: 2,
            explanation: "required hace inválido un campo compatible vacío; el envío normal se bloquea mientras sea inválido, salvo que se omita la validación (por ejemplo, con novalidate)."
        },
        {
            id: "html-dialog",
            topic: "HTML5",
            text: "¿Qué método de <dialog> abre un diálogo modal con ::backdrop y solicitud de cierre nativa con Escape?",
            options: ["dialog.open()", "dialog.showModal()", "dialog.popup()", "dialog.focus()"],
            answer: 1,
            explanation: "showModal() coloca el diálogo en la capa superior (top-layer), vuelve inertes otros elementos del documento y permite el pseudo-elemento ::backdrop."
        },
        {
            id: "css-container",
            topic: "CSS3",
            text: "¿Qué propiedad habilita consultas @container basadas en el tamaño en línea de un contenedor ancestro?",
            options: ["container-type: inline-size", "display: container", "position: relative", "contain: strict-box"],
            answer: 0,
            explanation: "container-type: inline-size convierte el elemento en un contenedor consultable por su ancho en línea."
        },
        {
            id: "css-has",
            topic: "CSS3",
            text: "¿Qué pseudo-clase permite estilizar un elemento padre según el estado de un hijo?",
            options: [":where()", ":is()", ":has()", ":not()"],
            answer: 2,
            explanation: ":has() funciona como selector relacional, ideal para detectar hijos :checked o :focus-visible."
        },
        {
            id: "css-backface",
            topic: "CSS3",
            text: "¿Qué propiedad mantiene oculta la cara trasera durante un giro 3D con rotateY?",
            options: ["perspective: none", "backface-visibility: hidden", "overflow: clip", "transform-origin: center"],
            answer: 1,
            explanation: "backface-visibility: hidden evita que la cara rotada 180deg se muestre invertida como un espejo."
        },
        {
            id: "css-flex-shrink",
            topic: "CSS3",
            text: "En una columna flex, ¿qué declaración permite eliminar el mínimo de altura que puede impedir que un hijo con área desplazable encoja?",
            options: ["min-height: 0", "z-index: 10", "float: none", "white-space: nowrap"],
            answer: 0,
            explanation: "min-height: auto puede imponer un mínimo basado en contenido a un ítem flex; en un contenedor de scroll el mínimo automático puede ser cero. min-height: 0 permite encoger, con altura disponible limitada y overflow-y: auto para desplazar contenido."
        },
        {
            id: "js-map",
            topic: "JavaScript",
            text: "¿Qué método de Array crea un nuevo arreglo aplicando una función a sus elementos presentes?",
            options: [".forEach()", ".splice()", ".map()", ".push()"],
            answer: 2,
            explanation: "map() devuelve un arreglo nuevo de la misma longitud; el método no modifica el receptor por sí mismo, pero la función suministrada puede causar mutaciones y los objetos pueden compartirse."
        },
        {
            id: "js-closest",
            topic: "JavaScript",
            text: "En delegación de eventos, ¿qué método busca el propio elemento o el ancestro más cercano que cumpla un selector?",
            options: ["e.target.closest()", "e.target.parentOnly()", "document.querySelectorAll()", "e.stopImmediatePropagation()"],
            answer: 0,
            explanation: "closest() comprueba primero el propio elemento y luego sus ancestros; devuelve null si no hay coincidencia."
        },
        {
            id: "js-abort",
            topic: "JavaScript",
            text: "¿Qué API nativa permite cancelar una petición fetch() en curso?",
            options: ["Promise.cancel()", "AbortController", "ClearTimeout()", "EventSource"],
            answer: 1,
            explanation: "Al pasar controller.signal a fetch(), llamar controller.abort() solicita cancelar la operación; el código todavía debe comprobar que un resultado corresponde a la consulta vigente."
        },
        {
            id: "js-json",
            topic: "JavaScript",
            text: "¿Qué método convierte un texto JSON válido en un valor JavaScript?",
            options: ["JSON.stringify()", "JSON.parse()", "JSON.decode()", "Object.fromEntries()"],
            answer: 1,
            explanation: "JSON.parse() puede devolver objeto, arreglo, número, cadena, booleano o null. JSON.stringify() serializa valores compatibles; no es una inversa general para todo valor JavaScript."
        },
        {
            id: "js-ls",
            topic: "JS Master",
            text: "¿Qué almacenamiento del navegador persiste incluso después de cerrar la pestaña?",
            options: ["sessionStorage", "localStorage", "Variable global let", "RequestCache temporal"],
            answer: 1,
            explanation: "localStorage puede persistir por origen entre sesiones si el navegador y sus políticas lo permiten; sessionStorage está asociado a la sesión de pestaña."
        },
        {
            id: "js-idb",
            topic: "JS Master",
            text: "En IndexedDB, ¿en qué evento se deben crear los objectStore e índices?",
            options: ["onsuccess", "onupgradeneeded", "oncomplete", "onopen"],
            answer: 1,
            explanation: "onupgradeneeded se dispara cuando se crea la base por primera vez o se incrementa su número de versión."
        },
        {
            id: "js-canvas",
            topic: "JS Master",
            text: "¿Por qué es necesario escalar las coordenadas del puntero con getBoundingClientRect() en <canvas>?",
            options: [
                "Para cambiar el color del trazo automáticamente",
                "Porque el tamaño CSS visual puede diferir de los píxeles internos canvas.width/height",
                "Para activar WebGL por defecto",
                "Porque PointerEvent no entrega clientX"
            ],
            answer: 1,
            explanation: "Si el canvas se escala por CSS, mapear clientX/clientY al tamaño real del buffer evita trazos desplazados."
        },
        {
            id: "js-dnd",
            topic: "JS Master",
            text: "En HTML5 Drag & Drop, ¿qué debes hacer en el evento dragover para permitir soltar (drop)?",
            options: ["e.stopPropagation()", "e.preventDefault()", "return false en dragstart", "Usar setTimeout()"],
            answer: 1,
            explanation: "Por defecto los navegadores bloquean el drop; llamar e.preventDefault() en dragover habilita la zona receptora."
        }
    ];
    const by=id=>document.getElementById(id); // Identidad estable de los controles.
    const modeButtons=[...document.querySelectorAll('.mode-pill')],topic=by('topicFilter'); // Modos excluyentes y filtro temático conservan su selección.
    const qStage=by('questionStage'),rStage=by('resultStage'),options=by('optionsGrid'),next=by('btnNext'),save=by('btnSaveScore'); // Dos etapas; siguiente y guardar solo existen funcionalmente en la etapa correspondiente.
    const feedback=by('qFeedback'),explain=by('qExplanation'),timer=by('qTimer'),rank=by('rankList'),storageStatus=by('qStorage'),modeStatus=by('qModeStatus'),saveStatus=by('qSaveStatus'); // Mensajes independientes del reloj, explicación y ranking.
    const validIds=QUESTION_BANK.map(q=>q.id); // Identidades existentes del banco únicamente.
    const channels={rank:{key:RANK_KEY,value:[],writable:true},missed:{key:MISSED_KEY,value:[],writable:true}}; // Cada clave se protege de forma independiente.
    let attempt=L.empty(),mode='exam',questions=[],index=0,answered=false,finished=false,saved=false; // El intento tiene estado separado del banco y de los datos recuperados.
    let timerId=null,deadline=0,epoch=0; // Cada pregunta posee una generación de temporizador distinta.
    function warn(){
        const failed=Object.keys(channels).filter(k=>!channels[k].writable); // Solo las claves dañadas o inaccesibles se degradan a sesión.
        storageStatus.textContent=failed.length?'Almacenamiento no disponible o datos inválidos en '+failed.map(k=>k==='rank'?'ranking':'refuerzo').join(' y ')+'. Se conserva el original si existe; cambios solo en esta sesión.':'';
    } // No presenta un cambio en memoria como escritura persistente.
    for(const [type,c] of Object.entries(channels)){
        try{
            const r=L.recover(localStorage.getItem(c.key),type,validIds); // Valida el JSON y sus filas.
            c.value=r.value;c.writable=!r.error&&!r.rejected; // Conserva original si alguna fila no pudo recuperarse.
        }catch{c.writable=false;} // Acceso denegado no impide practicar.
    }
    warn(); // Explica la disponibilidad al abrir, sin escribir datos.
    function write(type){
        const c=channels[type];if(!c.writable)return false; // No sobreescribe una colección dañada.
        try{localStorage.setItem(c.key,JSON.stringify(c.value));return true;}
        catch{c.writable=false;warn();return false;} // Tras un fallo mantiene la sesión operativa.
    }
    function topicName(value){return value==='JS Master'?'JS avanzado':value==='ALL'?'Todos los temas':value;} // Traduce solo etiquetas visibles, no claves históricas.
    function reviewCounter(){by('reviewCount').textContent=String(channels.missed.value.length);} // Contador de pendientes válidos en memoria.
    function renderRank(){
        if(!channels.rank.value.length){
            const li=document.createElement('li');li.className='quiz-rank-empty';li.textContent='Aún no hay puntajes guardados.';rank.replaceChildren(li);return; // Estado vacío explícito, no un puntaje ficticio.
        }
        rank.replaceChildren(...channels.rank.value.map(entry=>{
            const li=document.createElement('li');
            li.textContent=entry.name+' — '+entry.score+' pts'+(entry.total?' · '+entry.total+' preguntas'+(entry.topic?' ('+topicName(entry.topic)+')':''):''); // Nombres literales, contexto de puntos y compatibilidad histórica.
            return li;
        }));
    }
    function stopTimer(){
        epoch++; // Invalida también callbacks que ya estaban programados.
        if(timerId!==null)clearInterval(timerId);timerId=null; // Libera el temporizador y borra su identidad.
    }
    function remaining(){return Math.max(0,Math.ceil((deadline-performance.now())/1000));} // Tiempo absoluto monotónico, no número de callbacks.
    function startTimer(){
        stopTimer(); // Nunca conserva dos relojes simultáneos.
        if(mode!=='exam'){timer.textContent=mode==='study'?'📖 Sin límite':'🔁 Refuerzo';return;}
        deadline=performance.now()+SECONDS_PER_QUESTION*1000; // Duración real por pregunta; no se reinicia al cambiar de pestaña.
        timer.textContent='⏳ '+SECONDS_PER_QUESTION+'s'; // Muestra la duración inicial inmediatamente.
        const token=epoch; // Captura identidad de esta pregunta en el cierre léxico.
        timerId=setInterval(()=>{
            if(token!==epoch)return; // Una pregunta anterior no vence la nueva.
            const left=remaining();timer.textContent='⏳ '+left+'s'; // Recalcula a partir del reloj, no resta uno por llamada.
            if(left===0)resolve(-1); // La misma transición se usa si vence el tiempo o hay respuesta.
        },250); // Actualiza el texto; performance.now decide el vencimiento, no el ritmo de callbacks.
    }
    function progress(value){
        by('progressFill').style.setProperty('--quiz-progress',value+'%'); // Solo envía el dato dinámico; estilos en academy.css.
        by('qProgressTrack').setAttribute('aria-valuenow',String(value)); // Equivalente accesible del progreso visual.
    }
    function stats(){
        by('qScore').textContent='Puntos: '+attempt.score;by('qStreak').textContent='Racha: '+attempt.streak+' 🔥'; // Ambos valores se derivan del mismo intento.
    }
    function showQuestion(moveFocus){
        answered=false; // Habilita exactamente una respuesta para la pregunta nueva.
        const q=questions[index]; // El pool se valida antes de llegar aquí.
        by('qProgress').textContent='Pregunta '+(index+1)+' / '+questions.length;stats(); // Índice interno parte de cero; rótulo parte de uno.
        progress(Math.round(index/questions.length*100));by('qTopic').textContent=topicName(q.topic);by('qText').textContent=q.text; // Presenta avance por preguntas completadas y el enunciado actual.
        feedback.textContent='';explain.hidden=true;explain.textContent='';next.hidden=true; // No arrastra explicación ni permiso de avanzar de la pregunta anterior.
        options.replaceChildren(...q.options.map((text,i)=>{
            const btn=document.createElement('button');btn.type='button';btn.className='opt-btn';btn.dataset.idx=String(i); // El índice asocia el control con la opción del modelo.
            btn.textContent=String.fromCharCode(65+i)+'. '+text;return btn; // Etiqueta A–D y texto literal, no HTML.
        })); // Las opciones se presentan como texto, incluso si describen etiquetas HTML.
        startTimer();if(moveFocus)by('qText').focus(); // Foco estable al avanzar; no roba foco en la visita inicial.
    }
    function resolve(chosen){
        if(answered||finished)return; // Ignora doble clic, callback tardío o respuesta posterior al final.
        if(mode==='exam'&&remaining()===0)chosen=-1; // Una respuesta después del plazo no obtiene puntos aunque el callback se retrase.
        const moveFocus=options.contains(document.activeElement); // Solo devuelve foco si se va a desactivar la opción enfocada.
        answered=true;stopTimer(); // Marca antes de escribir o renderizar para bloquear doble transición.
        const q=questions[index],result=L.evaluate(attempt,chosen,q.answer,q.options.length);attempt=result.state; // Calcula puntos, aciertos y racha en una sola transición.
        for(const btn of options.querySelectorAll('.opt-btn')){
            const i=Number(btn.dataset.idx);btn.disabled=true; // La propiedad nativa desactiva ratón y teclado.
            if(i===q.answer)btn.classList.add('is-correct');else if(i===chosen)btn.classList.add('is-wrong'); // El feedback textual acompaña los colores.
        } // Desactiva las opciones y muestra estado textual y visual.
        channels.missed.value=L.updateMissed(channels.missed.value,q.id,result.isCorrect);write('missed');reviewCounter(); // Actualiza pendientes aunque el medio de almacenamiento no esté disponible.
        feedback.textContent=result.isCorrect?'✅ ¡Correcto! +'+result.points+' puntos'+(result.bonus?' (incluye bono de racha)':'')+'.':(chosen===-1?'⌛ Tiempo agotado.':'❌ Incorrecto.')+' La respuesta correcta era la '+String.fromCharCode(65+q.answer)+'.';
        explain.textContent='💡 '+q.explanation;explain.hidden=false;stats(); // Explica la respuesta tanto si acierta como si falla.
        next.textContent=index===questions.length-1?'Ver resultado final 🏁':'Siguiente pregunta ➡';next.hidden=false;if(moveFocus)next.focus(); // No roba foco a otros controles cuando vence el tiempo.
    }
    function showResults(moveFocus=true){
        stopTimer();finished=true;progress(100);qStage.hidden=true;rStage.hidden=false; // Cambia de etapa y completa la barra de avance.
        const accuracy=questions.length?Math.round(attempt.correct/questions.length*100):0; // Aciertos, no puntos con bono, determinan proporción.
        by('resultTitle').textContent=accuracy>=80?'🏆 Excelente resultado de práctica':'🎯 Buen entrenamiento';
        by('resultDesc').textContent='Obtuviste '+attempt.score+' puntos; '+attempt.correct+' de '+questions.length+' aciertos ('+accuracy+'%). El resultado no certifica dominio.';
        save.disabled=mode!=='exam'||questions.length===0;saveStatus.textContent=mode==='exam'?'Ranking por puntos absolutos; el tamaño de los temas puede variar.':'Solo el modo examen registra ranking.';
        if(moveFocus)by('resultTitle').focus(); // Al avanzar, desplaza foco al resultado que reemplaza las preguntas.
    }
    function restart(moveFocus=false){
        stopTimer();const selected=L.pool(QUESTION_BANK,topic.value,mode,channels.missed.value);questions=selected.questions; // Renueva el conjunto sin modificar el banco.
        modeStatus.textContent=mode==='review'&&selected.fallback?'No quedan preguntas pendientes en este tema; se ofrece práctica general.':'';
        index=0;attempt=L.empty();answered=false;finished=false;saved=false;rStage.hidden=true;qStage.hidden=false;saveStatus.textContent=''; // Restablece exclusivamente el intento, no los históricos.
        if(questions.length)showQuestion(moveFocus);else showResults(moveFocus); // Protege un tema vacío sin dividir por cero.
    }
    options.addEventListener('click',e=>{
        const btn=e.target.closest('.opt-btn');if(!btn||btn.disabled)return;resolve(Number(btn.dataset.idx));
    }); // Solo botones de opción válidos.
    next.addEventListener('click',()=>{
        if(!answered||finished)return;index++;if(index<questions.length)showQuestion(true);else showResults(); // No adelanta preguntas sin resolver ni sale del rango.
    });
    save.addEventListener('click',()=>{
        if(mode!=='exam'||!finished||saved||!questions.length)return; // Previene guardados repetidos o de otros modos.
        const name=by('playerName').value.trim()||'Estudiante'; // Usa alias de práctica incluso si no se introduce nombre.
        channels.rank.value=L.top5(channels.rank.value,{name,score:attempt.score,topic:topic.value,total:questions.length}); // Añade el contexto sin cambiar la ordenación histórica por puntos.
        const persisted=write('rank');saved=true;save.disabled=true;renderRank(); // Confirma una vez por intento, en memoria si no puede persistir.
        saveStatus.textContent=persisted?'Puntaje registrado en el ranking local.':'Puntaje registrado solo en memoria.';by('btnRestart').focus();
    }); // Una sola escritura por intento completo.
    by('btnRestart').addEventListener('click',()=>restart(true));
    for(const btn of modeButtons)btn.addEventListener('click',()=>{
        mode=btn.dataset.mode; // El atributo del botón identifica el modo de práctica.
        for(const b of modeButtons){b.classList.toggle('is-active',b===btn);b.setAttribute('aria-pressed',String(b===btn));} // Mantiene estilo y estado accesible equivalentes.
        restart(); // Mantiene foco en el control que originó la selección.
    }); // El cambio de modo invalida el intento y su temporizador.
    topic.addEventListener('change',()=>restart()); // Conserva foco en el selector.
    reviewCounter();renderRank();restart(); // Cargar la vista no escribe las claves guardadas.
})();
