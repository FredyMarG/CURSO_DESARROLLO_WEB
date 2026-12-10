/**
 * ============================================================================
 * LÓGICA DE FINANZAS APP — INGRESOS, GASTOS, CANVAS, CATEGORÍAS Y CSV
 * Incluye: recuperación ante JSON corrupto, renderizado seguro con textContent,
 * fechas ISO completas, protección contra inyección de fórmulas en CSV y
 * confirmación con deshacer al limpiar historial.
 * ============================================================================
 */
(() => {
  'use strict';

  // Prepara LS_KEY con el valor derivado de 'transacciones'.
  const LS_KEY = 'transacciones';

  // Carga segura desde localStorage con recuperación ante JSON inválido
  function cargarTransacciones() {
    // Ejecuta el bloque crítico dentro de try para capturar excepciones sin detener la aplicación en Finanzas APP.
    try {
      // Recupera datos persistidos en localStorage para inicializar raw.
      const raw = localStorage.getItem(LS_KEY);
      // Corta la ejecución temprana si falta raw para evitar referencias nulas.
      if (!raw) return [];
      // Convierte la cadena JSON en estructura JavaScript accesible dentro de parsed.
      const parsed = JSON.parse(raw);
      // Entrega Array.isArray(parsed) ? parsed : [] al invocador.
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      // Entrega [] al invocador.
      return [];
    }
  }

  // Prepara transacciones con el valor derivado de cargarTransacciones().
  let transacciones = cargarTransacciones();
  // Prepara ultimoRespaldo con el valor derivado de null.
  let ultimoRespaldo = null;
  // Bandera booleana confirmarLimpieza (false) que controla el estado activo de esta operación.
  let confirmarLimpieza = false;
  // Prepara filtroActual con el valor derivado de 'todos'.
  let filtroActual = 'todos';
  // Prepara textoBusqueda con el valor derivado de ''.
  let textoBusqueda = '';

  // Referencia el nodo 'form-transaccion' en formulario para leer entradas o reflejar cambios en pantalla.
  const formulario = document.getElementById('form-transaccion');
  // Referencia el nodo 'concepto' en inputConcepto para leer entradas o reflejar cambios en pantalla.
  const inputConcepto = document.getElementById('concepto');
  // Referencia el nodo 'monto' en inputMonto para leer entradas o reflejar cambios en pantalla.
  const inputMonto = document.getElementById('monto');
  // Referencia el nodo 'tipo' en selectTipo para leer entradas o reflejar cambios en pantalla.
  const selectTipo = document.getElementById('tipo');
  // Referencia el nodo 'categoria' en selectCategoria para leer entradas o reflejar cambios en pantalla.
  const selectCategoria = document.getElementById('categoria');
  // Referencia el nodo 'buscar-movimiento' en inputBuscar para leer entradas o reflejar cambios en pantalla.
  const inputBuscar = document.getElementById('buscar-movimiento');
  // Referencia el nodo 'filtros-lista' en contenedorFiltros para leer entradas o reflejar cambios en pantalla.
  const contenedorFiltros = document.getElementById('filtros-lista');
  // Referencia el nodo 'lista' en listaMovimientos para leer entradas o reflejar cambios en pantalla.
  const listaMovimientos = document.getElementById('lista');
  // Referencia el nodo 'estado-finanzas' en estadoEl para leer entradas o reflejar cambios en pantalla.
  const estadoEl = document.getElementById('estado-finanzas');
  // Referencia el nodo 'grafico-resumen' en lienzoGrafico para leer entradas o reflejar cambios en pantalla.
  const lienzoGrafico = document.getElementById('grafico-resumen');
  // Prepara ctx con el valor derivado de lienzoGrafico.getContext('2d').
  const ctx = lienzoGrafico.getContext('2d');

  // Función formatearMiles (recibiendo (numero)): encapsula esta lógica de Finanzas APP.
  function formatearMiles(numero) {
    // Entrega Math.round(numero).toLocaleString('es-CO', { al invocador.
    return Math.round(numero).toLocaleString('es-CO', { maximumFractionDigits: 0 });
  }

  // Función generarId (sin parámetros): encapsula esta lógica de Finanzas APP.
  function generarId() {
    // Compara valor y tipo sin coerción implícita (typeof crypto !== 'undefined' && typeof cryp).
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      // Entrega crypto.randomUUID() al invocador.
      return crypto.randomUUID();
    }
    // Entrega `${Date.now()}-${Math.random().toString(36). al invocador.
    return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
  }

  // Función escaparCeldaCSV (recibiendo (valor)): encapsula esta lógica de Finanzas APP.
  function escaparCeldaCSV(valor) {
    // Prepara texto con el valor derivado de String(valor ?? '').
    let texto = String(valor ?? '');
    // Bifurca la lógica cuando se cumple (/^\s*[=+\-@＝＋－＠]|^[\t\r\n]/u.test(texto).
    if (/^\s*[=+\-@＝＋－＠]|^[\t\r\n]/u.test(texto)) {
      texto = `'${texto}`;
    }
    // Entrega `"${texto.replace(/"/g, '""')}"` al invocador.
    return `"${texto.replace(/"/g, '""')}"`;
  }

  // Escucha el evento "input" en inputMonto para actualizar el estado y la vista ante la interacción.
  inputMonto.addEventListener('input', () => {
    // Captura el valor actual ingresado en el control para procesarlo en soloDigitos.
    const soloDigitos = inputMonto.value.replace(/\D/g, '');
    inputMonto.value = soloDigitos === '' ? '' : formatearMiles(parseInt(soloDigitos, 10));
  });

  // Función actualizarTotales (sin parámetros): encapsula esta lógica de Finanzas APP.
  function actualizarTotales() {
    // Prepara totalIngresos con el valor derivado de transacciones.
    const totalIngresos = transacciones
      .filter((t) => t.tipo === 'ingreso')
      .reduce((acc, t) => acc + t.monto, 0);

    // Prepara totalGastos con el valor derivado de transacciones.
    const totalGastos = transacciones
      .filter((t) => t.tipo === 'gasto')
      .reduce((acc, t) => acc + t.monto, 0);

    // Prepara balanceTotal con el valor derivado de totalIngresos - totalGastos.
    const balanceTotal = totalIngresos - totalGastos;
    // Calcula tasaAhorro aplicando operaciones numéricas nativas de Math.
    const tasaAhorro = totalIngresos > 0 ? Math.max(0, Math.round((balanceTotal / totalIngresos) * 100)) : 0;

    // Referencia el nodo 'balance' en balanceEl para leer entradas o reflejar cambios en pantalla.
    const balanceEl = document.getElementById('balance');
    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    balanceEl.textContent = `${balanceTotal < 0 ? '-' : ''}$${formatearMiles(Math.abs(balanceTotal))}`;
    balanceEl.className = balanceTotal > 0 ? 'balance-pos' : balanceTotal < 0 ? 'balance-neg' : '';

    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    document.getElementById('ingresos').textContent = `$${formatearMiles(totalIngresos)}`;
    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    document.getElementById('gastos').textContent = `$${formatearMiles(totalGastos)}`;
    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    document.getElementById('tasa-ahorro').textContent = `${tasaAhorro}%`;

    dibujarGrafico(totalIngresos, totalGastos, tasaAhorro);
  }

  // Función dibujarGrafico (recibiendo (totalIngresos, totalGastos, tasaAhorro)): encapsula esta lógica de Finanzas APP.
  function dibujarGrafico(totalIngresos, totalGastos, tasaAhorro) {
    // Prepara sumaTotal con el valor derivado de totalIngresos + totalGastos.
    const sumaTotal = totalIngresos + totalGastos;
    // Prepara centroX con el valor derivado de lienzoGrafico.width / 2.
    const centroX = lienzoGrafico.width / 2;
    // Prepara centroY con el valor derivado de lienzoGrafico.height / 2.
    const centroY = lienzoGrafico.height / 2;
    // Valor numérico inicial radio (66) usado como punto de partida o límite.
    const radio = 66;
    // Valor numérico inicial grosor (22) usado como punto de partida o límite.
    const grosor = 22;

    ctx.clearRect(0, 0, lienzoGrafico.width, lienzoGrafico.height);

    // Compara valor y tipo sin coerción implícita (sumaTotal === 0).
    if (sumaTotal === 0) {
      ctx.beginPath();
      ctx.arc(centroX, centroY, radio, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.lineWidth = grosor;
      ctx.stroke();

      ctx.fillStyle = '#e5ddc0';
      ctx.font = '600 13px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('Sin datos', centroX, centroY);

      // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
      document.getElementById('porcentaje-ingresos').textContent = '0%';
      // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
      document.getElementById('porcentaje-gastos').textContent = '0%';
      // Sale de la función sin ejecutar acciones adicionales.
      return;
    }

    // Prepara propIngresos con el valor derivado de totalIngresos / sumaTotal.
    const propIngresos = totalIngresos / sumaTotal;
    // Calcula pctIngresos aplicando operaciones numéricas nativas de Math.
    const pctIngresos = Math.round(propIngresos * 100);
    // Prepara pctGastos con el valor derivado de 100 - pctIngresos.
    const pctGastos = 100 - pctIngresos;

    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    document.getElementById('porcentaje-ingresos').textContent = `${pctIngresos}%`;
    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    document.getElementById('porcentaje-gastos').textContent = `${pctGastos}%`;

    // Calcula angInicio aplicando operaciones numéricas nativas de Math.
    const angInicio = -Math.PI / 2;
    // Calcula angFinIng aplicando operaciones numéricas nativas de Math.
    const angFinIng = angInicio + propIngresos * Math.PI * 2;

    // Bifurca la lógica cuando se cumple (totalIngresos > 0).
    if (totalIngresos > 0) {
      ctx.beginPath();
      ctx.arc(centroX, centroY, radio, angInicio, angFinIng);
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = grosor;
      ctx.stroke();
    }

    // Bifurca la lógica cuando se cumple (totalGastos > 0).
    if (totalGastos > 0) {
      ctx.beginPath();
      ctx.arc(centroX, centroY, radio, angFinIng, angInicio + Math.PI * 2);
      ctx.strokeStyle = '#fb7185';
      ctx.lineWidth = grosor;
      ctx.stroke();
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#facc15';
    ctx.font = '700 13px system-ui, sans-serif';
    ctx.fillText(`Ahorro ${tasaAhorro}%`, centroX, centroY - 9);
    ctx.fillStyle = '#e5ddc0';
    ctx.font = '500 12px system-ui, sans-serif';
    ctx.fillText(`${transacciones.length} mov.`, centroX, centroY + 10);
  }

  // Renderiza la lista usando textContent para evitar XSS y guarda en localStorage
  function renderizarTransacciones() {
    listaMovimientos.innerHTML = '';

    // Constante visibles: almacena la función flecha que procesa esta acción en Finanzas APP.
    const visibles = transacciones.filter((t) => {
      // Prepara okTipo con el valor derivado de filtroActual === 'todos' || t.tipo === filtr….
      const okTipo = filtroActual === 'todos' || t.tipo === filtroActual;
      // Prepara cat con el valor derivado de (t.categoria || 'General').toLowerCase().
      const cat = (t.categoria || 'General').toLowerCase();
      // Prepara okTexto con el valor derivado de !textoBusqueda || String(t.concepto || '').t….
      const okTexto = !textoBusqueda || String(t.concepto || '').toLowerCase().includes(textoBusqueda) || cat.includes(textoBusqueda);
      // Entrega okTipo && okTexto al invocador.
      return okTipo && okTexto;
    });

    // Compara valor y tipo sin coerción implícita (visibles.length === 0).
    if (visibles.length === 0) {
      // Construye un nodo <li> en memoria para renderizar el resultado sin usar innerHTML.
      const empty = document.createElement('li');
      empty.style.cssText = 'justify-content:center;color:#e5ddc0;border:1px dashed rgba(250,204,21,0.28);';
      // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
      empty.textContent = transacciones.length === 0
        ? 'Aún no hay movimientos registrados. Agrega tu primer ingreso o gasto arriba.'
        : 'Ningún movimiento coincide con el filtro actual.';
      listaMovimientos.appendChild(empty);
    } else {
      // Prepara frag con el valor derivado de document.createDocumentFragment().
      const frag = document.createDocumentFragment();
      visibles.forEach((t) => {
        // Construye un nodo <li> en memoria para renderizar el resultado sin usar innerHTML.
        const li = document.createElement('li');
        // Prepara esIngreso con el valor derivado de t.tipo === 'ingreso'.
        const esIngreso = t.tipo === 'ingreso';
        // Prepara signo con el valor derivado de esIngreso ? '+' : '-'.
        const signo = esIngreso ? '+' : '-';
        li.className = esIngreso ? 'item-ingreso' : 'item-gasto';

        // Construye un nodo <div> en memoria para renderizar el resultado sin usar innerHTML.
        const info = document.createElement('div');
        info.className = 'item-info';

        // Prepara conceptoEl con el valor derivado de document.createElement('strong').
        const conceptoEl = document.createElement('strong');
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        conceptoEl.textContent = t.concepto;

        // Construye un nodo <div> en memoria para renderizar el resultado sin usar innerHTML.
        const metaEl = document.createElement('div');
        metaEl.className = 'item-meta';

        // Construye un nodo <span> en memoria para renderizar el resultado sin usar innerHTML.
        const catBadge = document.createElement('span');
        catBadge.className = 'badge-cat';
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        catBadge.textContent = t.categoria || 'General';

        // Construye un nodo <span> en memoria para renderizar el resultado sin usar innerHTML.
        const fechaEl = document.createElement('span');
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        fechaEl.textContent = t.fecha || new Date().toISOString().slice(0, 10);

        metaEl.append(catBadge, fechaEl);
        info.append(conceptoEl, metaEl);

        // Construye un nodo <div> en memoria para renderizar el resultado sin usar innerHTML.
        const right = document.createElement('div');
        right.className = 'item-right';

        // Prepara montoEl con el valor derivado de document.createElement('strong').
        const montoEl = document.createElement('strong');
        montoEl.className = 'monto-item';
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        montoEl.textContent = `${signo}$${formatearMiles(t.monto)}`;

        // Construye un nodo <button> en memoria para renderizar el resultado sin usar innerHTML.
        const btnDel = document.createElement('button');
        btnDel.type = 'button';
        btnDel.className = 'btn-del-mov';
        btnDel.dataset.deleteId = String(t.id);
        btnDel.title = 'Eliminar movimiento';
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        btnDel.textContent = '✕';

        right.append(montoEl, btnDel);
        li.append(info, right);
        frag.appendChild(li);
      });
      listaMovimientos.appendChild(frag);
    }

    actualizarTotales();
    // Ejecuta el bloque crítico dentro de try para capturar excepciones sin detener la aplicación en Finanzas APP.
    try {
      // Persiste el estado actualizado en localStorage bajo la clave correspondiente.
      localStorage.setItem(LS_KEY, JSON.stringify(transacciones));
    } catch {
      // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
      estadoEl.textContent = '⚠️ No se pudo guardar en localStorage (cuota o modo privado).';
    }
  }

  // Escucha el evento "submit" en formulario para actualizar el estado y la vista ante la interacción.
  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    // Captura el valor actual ingresado en el control para procesarlo en montoLimpio.
    const montoLimpio = parseInt(inputMonto.value.replace(/\D/g, ''), 10);
    // Captura el valor actual ingresado en el control para procesarlo en conceptoLimpio.
    const conceptoLimpio = inputConcepto.value.trim();
    // Corta la ejecución temprana si falta conceptoLimpio || !Number.isFinite(mont para evitar referencias nulas.
    if (!conceptoLimpio || !Number.isFinite(montoLimpio) || montoLimpio <= 0) {
      // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
      estadoEl.textContent = '⚠️ Ingresa un concepto válido y un monto entero positivo.';
      // Sale de la función sin ejecutar acciones adicionales.
      return;
    }

    // Obtiene la marca temporal actual en fechaISO para formatear o medir el instante.
    const fechaISO = new Date().toISOString().slice(0, 10);
    transacciones.unshift({
      id: generarId(),
      concepto: conceptoLimpio,
      monto: montoLimpio,
      tipo: selectTipo.value,
      categoria: selectCategoria.value,
      fecha: fechaISO
    });

    confirmarLimpieza = false;
    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    estadoEl.textContent = '';
    renderizarTransacciones();
    formulario.reset();
  });

  // Escucha el evento "click" en contenedorFiltros para actualizar el estado y la vista ante la interacción.
  contenedorFiltros.addEventListener('click', (evento) => {
    // Prepara boton con el valor derivado de evento.target.closest('.filtro-btn').
    const boton = evento.target.closest('.filtro-btn');
    // Corta la ejecución temprana si falta boton para evitar referencias nulas.
    if (!boton) return;
    filtroActual = boton.dataset.filtro;
    // Ejecuta esta operación dentro del flujo interactivo (contenedorFiltros.querySelectorAll('.filtro-).
    contenedorFiltros.querySelectorAll('.filtro-btn').forEach((b) => b.classList.toggle('activo', b === boton));
    renderizarTransacciones();
  });

  // Escucha el evento "input" en inputBuscar para actualizar el estado y la vista ante la interacción.
  inputBuscar.addEventListener('input', () => {
    textoBusqueda = inputBuscar.value.trim().toLowerCase();
    renderizarTransacciones();
  });

  // Escucha el evento "click" en listaMovimientos para actualizar el estado y la vista ante la interacción.
  listaMovimientos.addEventListener('click', (evento) => {
    // Prepara btn con el valor derivado de evento.target.closest('[data-delete-id]').
    const btn = evento.target.closest('[data-delete-id]');
    // Corta la ejecución temprana si falta btn para evitar referencias nulas.
    if (!btn) return;
    // Lee el metadato HTML data-* asociado en id para decidir la variante a ejecutar.
    const id = btn.dataset.deleteId;
    transacciones = transacciones.filter((t) => String(t.id) !== id);
    renderizarTransacciones();
  });

  document.getElementById('btn-exportar').addEventListener('click', () => {
    // Compara valor y tipo sin coerción implícita (transacciones.length === 0).
    if (transacciones.length === 0) {
      // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
      estadoEl.textContent = 'No hay movimientos para exportar.';
      // Sale de la función sin ejecutar acciones adicionales.
      return;
    }
    // Constante filas: inicializa el arreglo de elementos (['Fecha,Concepto,Categoria,Tipo,Monto']).
    const filas = ['Fecha,Concepto,Categoria,Tipo,Monto'];
    transacciones.forEach((t) => {
      filas.push([
        escaparCeldaCSV(t.fecha || ''),
        escaparCeldaCSV(t.concepto),
        escaparCeldaCSV(t.categoria || 'General'),
        escaparCeldaCSV(t.tipo),
        t.monto
      ].join(','));
    });
    // Prepara blob con el valor derivado de new Blob([filas.join('\n')], { type: 'text/c….
    const blob = new Blob([filas.join('\n')], { type: 'text/csv;charset=utf-8;' });
    // Prepara url con el valor derivado de URL.createObjectURL(blob).
    const url = URL.createObjectURL(blob);
    // Prepara link con el valor derivado de document.createElement('a').
    const link = document.createElement('a');
    link.href = url;
    link.download = 'finanzas-curso.csv';
    link.click();
    URL.revokeObjectURL(url);
    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    estadoEl.textContent = '📥 Archivo finanzas-curso.csv exportado de forma segura.';
  });

  document.getElementById('btn-limpiar').addEventListener('click', () => {
    // Compara valor y tipo sin coerción implícita (transacciones.length === 0).
    if (transacciones.length === 0) {
      // Bifurca la lógica cuando se cumple (ultimoRespaldo).
      if (ultimoRespaldo) {
        transacciones = ultimoRespaldo;
        ultimoRespaldo = null;
        renderizarTransacciones();
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        estadoEl.textContent = '↩️ Historial restaurado.';
      }
      // Sale de la función sin ejecutar acciones adicionales.
      return;
    }
    // Corta la ejecución temprana si falta confirmarLimpieza para evitar referencias nulas.
    if (!confirmarLimpieza) {
      confirmarLimpieza = true;
      // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
      estadoEl.textContent = '⚠️ Pulsa "Limpiar" otra vez para confirmar el borrado completo.';
      setTimeout(() => { confirmarLimpieza = false; }, 4000);
      // Sale de la función sin ejecutar acciones adicionales.
      return;
    }
    ultimoRespaldo = [...transacciones];
    confirmarLimpieza = false;
    transacciones = [];
    renderizarTransacciones();
    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    estadoEl.textContent = '🗑️ Historial limpiado. Pulsa "Limpiar" nuevamente si deseas deshacer.';
  });

  renderizarTransacciones();
})();
