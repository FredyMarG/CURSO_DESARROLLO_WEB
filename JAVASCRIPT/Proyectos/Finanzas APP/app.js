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

  // Inicializa LS_KEY con el valor 'transacciones' (referencia inmutable) en Finanzas APP.
  const LS_KEY = 'transacciones';

  // Carga segura desde localStorage con recuperación ante JSON inválido
  function cargarTransacciones() {
    // Ejecuta el bloque crítico dentro de try para capturar excepciones sin detener la aplicación en Finanzas APP.
    try {
      // Recupera datos persistidos en localStorage para inicializar raw.
      const raw = localStorage.getItem(LS_KEY);
      // Valida la ausencia o falsedad de raw para cortar el flujo de forma segura.
      if (!raw) return [];
      // Convierte la cadena JSON en estructura JavaScript accesible dentro de parsed.
      const parsed = JSON.parse(raw);
      // Retorna Array.isArray(parsed) ? parsed : [] como salida de la función actual.
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      // Retorna [] como salida de la función actual.
      return [];
    }
  }

  // Asigna a transacciones el resultado de cargarTransacciones() para su uso en Finanzas APP.
  let transacciones = cargarTransacciones();
  // Inicializa ultimoRespaldo con el valor null (estado reasignable) en Finanzas APP.
  let ultimoRespaldo = null;
  // Inicializa confirmarLimpieza con el valor false (estado reasignable) en Finanzas APP.
  let confirmarLimpieza = false;
  // Inicializa filtroActual con el valor 'todos' (estado reasignable) en Finanzas APP.
  let filtroActual = 'todos';
  // Inicializa textoBusqueda con el valor '' (estado reasignable) en Finanzas APP.
  let textoBusqueda = '';

  // Obtiene la referencia DOM (formulario) para leer o actualizar su estado en la interfaz.
  const formulario = document.getElementById('form-transaccion');
  // Obtiene la referencia DOM (inputConcepto) para leer o actualizar su estado en la interfaz.
  const inputConcepto = document.getElementById('concepto');
  // Obtiene la referencia DOM (inputMonto) para leer o actualizar su estado en la interfaz.
  const inputMonto = document.getElementById('monto');
  // Obtiene la referencia DOM (selectTipo) para leer o actualizar su estado en la interfaz.
  const selectTipo = document.getElementById('tipo');
  // Obtiene la referencia DOM (selectCategoria) para leer o actualizar su estado en la interfaz.
  const selectCategoria = document.getElementById('categoria');
  // Obtiene la referencia DOM (inputBuscar) para leer o actualizar su estado en la interfaz.
  const inputBuscar = document.getElementById('buscar-movimiento');
  // Obtiene la referencia DOM (contenedorFiltros) para leer o actualizar su estado en la interfaz.
  const contenedorFiltros = document.getElementById('filtros-lista');
  // Obtiene la referencia DOM (listaMovimientos) para leer o actualizar su estado en la interfaz.
  const listaMovimientos = document.getElementById('lista');
  // Obtiene la referencia DOM (estadoEl) para leer o actualizar su estado en la interfaz.
  const estadoEl = document.getElementById('estado-finanzas');
  // Obtiene la referencia DOM (lienzoGrafico) para leer o actualizar su estado en la interfaz.
  const lienzoGrafico = document.getElementById('grafico-resumen');
  // Asigna a ctx el resultado de lienzoGrafico.getContext('2d') para su uso en Finanzas APP.
  const ctx = lienzoGrafico.getContext('2d');

  // Función formatearMiles (recibiendo (numero)): encapsula esta lógica de Finanzas APP.
  function formatearMiles(numero) {
    // Retorna Math.round(numero).toLocaleString('es-CO', { maximum… como salida de la función actual.
    return Math.round(numero).toLocaleString('es-CO', { maximumFractionDigits: 0 });
  }

  // Función generarId (sin parámetros): encapsula esta lógica de Finanzas APP.
  function generarId() {
    // Verifica el tipo en tiempo de ejecución (typeof crypto !== 'undefined' && typeof crypto.r) para evitar errores de tipo.
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      // Retorna crypto.randomUUID() como salida de la función actual.
      return crypto.randomUUID();
    }
    // Retorna `${Date.now()}-${Math.random().toString(36).slice(2,… como salida de la función actual.
    return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
  }

  // Función escaparCeldaCSV (recibiendo (valor)): encapsula esta lógica de Finanzas APP.
  function escaparCeldaCSV(valor) {
    // Asigna a texto el resultado de String(valor ?? '') para su uso en Finanzas APP.
    let texto = String(valor ?? '');
    // Evalúa la condición (/^\s*[=+\-@＝＋－＠]|^[\t\r\n]/u.test(texto) para decidir la rama de ejecución.
    if (/^\s*[=+\-@＝＋－＠]|^[\t\r\n]/u.test(texto)) {
      texto = `'${texto}`;
    }
    // Retorna `"${texto.replace(/"/g, '""')}"` como salida de la función actual.
    return `"${texto.replace(/"/g, '""')}"`;
  }

  // Registra el manejador del evento "input" sobre inputMonto para responder a la interacción sin bloquear el hilo.
  inputMonto.addEventListener('input', () => {
    // Asigna a soloDigitos el resultado de inputMonto.value.replace(/\D/g, '') para su uso en Finanzas APP.
    const soloDigitos = inputMonto.value.replace(/\D/g, '');
    inputMonto.value = soloDigitos === '' ? '' : formatearMiles(parseInt(soloDigitos, 10));
  });

  // Función actualizarTotales (sin parámetros): encapsula esta lógica de Finanzas APP.
  function actualizarTotales() {
    // Asigna a totalIngresos el resultado de transacciones para su uso en Finanzas APP.
    const totalIngresos = transacciones
      .filter((t) => t.tipo === 'ingreso')
      .reduce((acc, t) => acc + t.monto, 0);

    // Asigna a totalGastos el resultado de transacciones para su uso en Finanzas APP.
    const totalGastos = transacciones
      .filter((t) => t.tipo === 'gasto')
      .reduce((acc, t) => acc + t.monto, 0);

    // Asigna a balanceTotal el resultado de totalIngresos - totalGastos para su uso en Finanzas APP.
    const balanceTotal = totalIngresos - totalGastos;
    // Calcula el valor numérico tasaAhorro a partir de totalIngresos > 0 ? Math.max(0, Math.round.
    const tasaAhorro = totalIngresos > 0 ? Math.max(0, Math.round((balanceTotal / totalIngresos) * 100)) : 0;

    // Obtiene la referencia DOM (balanceEl) para leer o actualizar su estado en la interfaz.
    const balanceEl = document.getElementById('balance');
    // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
    balanceEl.textContent = `${balanceTotal < 0 ? '-' : ''}$${formatearMiles(Math.abs(balanceTotal))}`;
    balanceEl.className = balanceTotal > 0 ? 'balance-pos' : balanceTotal < 0 ? 'balance-neg' : '';

    // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
    document.getElementById('ingresos').textContent = `$${formatearMiles(totalIngresos)}`;
    // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
    document.getElementById('gastos').textContent = `$${formatearMiles(totalGastos)}`;
    // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
    document.getElementById('tasa-ahorro').textContent = `${tasaAhorro}%`;

    dibujarGrafico(totalIngresos, totalGastos, tasaAhorro);
  }

  // Función dibujarGrafico (recibiendo (totalIngresos, totalGastos, tasaAhorro)): encapsula esta lógica de Finanzas APP.
  function dibujarGrafico(totalIngresos, totalGastos, tasaAhorro) {
    // Asigna a sumaTotal el resultado de totalIngresos + totalGastos para su uso en Finanzas APP.
    const sumaTotal = totalIngresos + totalGastos;
    // Asigna a centroX el resultado de lienzoGrafico.width / 2 para su uso en Finanzas APP.
    const centroX = lienzoGrafico.width / 2;
    // Asigna a centroY el resultado de lienzoGrafico.height / 2 para su uso en Finanzas APP.
    const centroY = lienzoGrafico.height / 2;
    // Inicializa radio con el valor 66 (referencia inmutable) en Finanzas APP.
    const radio = 66;
    // Inicializa grosor con el valor 22 (referencia inmutable) en Finanzas APP.
    const grosor = 22;

    ctx.clearRect(0, 0, lienzoGrafico.width, lienzoGrafico.height);

    // Comprueba la igualdad estricta (sumaTotal === 0) evitando coerciones implícitas.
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

      // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
      document.getElementById('porcentaje-ingresos').textContent = '0%';
      // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
      document.getElementById('porcentaje-gastos').textContent = '0%';
      // Finaliza anticipadamente la función actual sin continuar con el resto del bloque.
      return;
    }

    // Asigna a propIngresos el resultado de totalIngresos / sumaTotal para su uso en Finanzas APP.
    const propIngresos = totalIngresos / sumaTotal;
    // Calcula el valor numérico pctIngresos a partir de Math.round(propIngresos * 100).
    const pctIngresos = Math.round(propIngresos * 100);
    // Asigna a pctGastos el resultado de 100 - pctIngresos para su uso en Finanzas APP.
    const pctGastos = 100 - pctIngresos;

    // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
    document.getElementById('porcentaje-ingresos').textContent = `${pctIngresos}%`;
    // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
    document.getElementById('porcentaje-gastos').textContent = `${pctGastos}%`;

    // Asigna a angInicio el resultado de -Math.PI / 2 para su uso en Finanzas APP.
    const angInicio = -Math.PI / 2;
    // Asigna a angFinIng el resultado de angInicio + propIngresos * Math.PI * 2 para su uso en Finanzas APP.
    const angFinIng = angInicio + propIngresos * Math.PI * 2;

    // Evalúa la condición (totalIngresos > 0) para decidir la rama de ejecución.
    if (totalIngresos > 0) {
      ctx.beginPath();
      ctx.arc(centroX, centroY, radio, angInicio, angFinIng);
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = grosor;
      ctx.stroke();
    }

    // Evalúa la condición (totalGastos > 0) para decidir la rama de ejecución.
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
      // Asigna a okTipo el resultado de filtroActual === 'todos' || t.tipo === filtroAct… para su uso en Finanzas APP.
      const okTipo = filtroActual === 'todos' || t.tipo === filtroActual;
      // Normaliza el texto en cat mediante (t.categoria || 'General').toLowerCase().
      const cat = (t.categoria || 'General').toLowerCase();
      // Normaliza el texto en okTexto mediante !textoBusqueda || String(t.concepto || '').
      const okTexto = !textoBusqueda || String(t.concepto || '').toLowerCase().includes(textoBusqueda) || cat.includes(textoBusqueda);
      // Retorna okTipo && okTexto como salida de la función actual.
      return okTipo && okTexto;
    });

    // Comprueba la igualdad estricta (visibles.length === 0) evitando coerciones implícitas.
    if (visibles.length === 0) {
      // Crea dinámicamente un elemento DOM en empty para insertarlo sin inyectar HTML inseguro.
      const empty = document.createElement('li');
      empty.style.cssText = 'justify-content:center;color:#e5ddc0;border:1px dashed rgba(250,204,21,0.28);';
      // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
      empty.textContent = transacciones.length === 0
        ? 'Aún no hay movimientos registrados. Agrega tu primer ingreso o gasto arriba.'
        : 'Ningún movimiento coincide con el filtro actual.';
      listaMovimientos.appendChild(empty);
    } else {
      // Asigna a frag el resultado de document.createDocumentFragment() para su uso en Finanzas APP.
      const frag = document.createDocumentFragment();
      visibles.forEach((t) => {
        // Crea dinámicamente un elemento DOM en li para insertarlo sin inyectar HTML inseguro.
        const li = document.createElement('li');
        // Asigna a esIngreso el resultado de t.tipo === 'ingreso' para su uso en Finanzas APP.
        const esIngreso = t.tipo === 'ingreso';
        // Asigna a signo el resultado de esIngreso ? '+' : '-' para su uso en Finanzas APP.
        const signo = esIngreso ? '+' : '-';
        li.className = esIngreso ? 'item-ingreso' : 'item-gasto';

        // Crea dinámicamente un elemento DOM en info para insertarlo sin inyectar HTML inseguro.
        const info = document.createElement('div');
        info.className = 'item-info';

        // Crea dinámicamente un elemento DOM en conceptoEl para insertarlo sin inyectar HTML inseguro.
        const conceptoEl = document.createElement('strong');
        // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
        conceptoEl.textContent = t.concepto;

        // Crea dinámicamente un elemento DOM en metaEl para insertarlo sin inyectar HTML inseguro.
        const metaEl = document.createElement('div');
        metaEl.className = 'item-meta';

        // Crea dinámicamente un elemento DOM en catBadge para insertarlo sin inyectar HTML inseguro.
        const catBadge = document.createElement('span');
        catBadge.className = 'badge-cat';
        // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
        catBadge.textContent = t.categoria || 'General';

        // Crea dinámicamente un elemento DOM en fechaEl para insertarlo sin inyectar HTML inseguro.
        const fechaEl = document.createElement('span');
        // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
        fechaEl.textContent = t.fecha || new Date().toISOString().slice(0, 10);

        metaEl.append(catBadge, fechaEl);
        info.append(conceptoEl, metaEl);

        // Crea dinámicamente un elemento DOM en right para insertarlo sin inyectar HTML inseguro.
        const right = document.createElement('div');
        right.className = 'item-right';

        // Crea dinámicamente un elemento DOM en montoEl para insertarlo sin inyectar HTML inseguro.
        const montoEl = document.createElement('strong');
        montoEl.className = 'monto-item';
        // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
        montoEl.textContent = `${signo}$${formatearMiles(t.monto)}`;

        // Crea dinámicamente un elemento DOM en btnDel para insertarlo sin inyectar HTML inseguro.
        const btnDel = document.createElement('button');
        btnDel.type = 'button';
        btnDel.className = 'btn-del-mov';
        btnDel.dataset.deleteId = String(t.id);
        btnDel.title = 'Eliminar movimiento';
        // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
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
      // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
      estadoEl.textContent = '⚠️ No se pudo guardar en localStorage (cuota o modo privado).';
    }
  }

  // Registra el manejador del evento "submit" sobre formulario para responder a la interacción sin bloquear el hilo.
  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    // Asigna a montoLimpio el resultado de parseInt(inputMonto.value.replace(/\D/g, ''), 10… para su uso en Finanzas APP.
    const montoLimpio = parseInt(inputMonto.value.replace(/\D/g, ''), 10);
    // Normaliza el texto en conceptoLimpio mediante inputConcepto.value.trim().
    const conceptoLimpio = inputConcepto.value.trim();
    // Valida la ausencia o falsedad de conceptoLimpio || !Number.isFinite(montoLimp para cortar el flujo de forma segura.
    if (!conceptoLimpio || !Number.isFinite(montoLimpio) || montoLimpio <= 0) {
      // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
      estadoEl.textContent = '⚠️ Ingresa un concepto válido y un monto entero positivo.';
      // Finaliza anticipadamente la función actual sin continuar con el resto del bloque.
      return;
    }

    // Instancia Date en la constante fechaISO para gestionar su ciclo de vida o datos.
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
    // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
    estadoEl.textContent = '';
    renderizarTransacciones();
    formulario.reset();
  });

  // Registra el manejador del evento "click" sobre contenedorFiltros para responder a la interacción sin bloquear el hilo.
  contenedorFiltros.addEventListener('click', (evento) => {
    // Asigna a boton el resultado de evento.target.closest('.filtro-btn') para su uso en Finanzas APP.
    const boton = evento.target.closest('.filtro-btn');
    // Valida la ausencia o falsedad de boton para cortar el flujo de forma segura.
    if (!boton) return;
    filtroActual = boton.dataset.filtro;
    // Ejecuta la instrucción (contenedorFiltros.querySelectorAll('.filtro-btn').forEac…) manteniendo el flujo del módulo.
    contenedorFiltros.querySelectorAll('.filtro-btn').forEach((b) => b.classList.toggle('activo', b === boton));
    renderizarTransacciones();
  });

  // Registra el manejador del evento "input" sobre inputBuscar para responder a la interacción sin bloquear el hilo.
  inputBuscar.addEventListener('input', () => {
    textoBusqueda = inputBuscar.value.trim().toLowerCase();
    renderizarTransacciones();
  });

  // Registra el manejador del evento "click" sobre listaMovimientos para responder a la interacción sin bloquear el hilo.
  listaMovimientos.addEventListener('click', (evento) => {
    // Asigna a btn el resultado de evento.target.closest('[data-delete-id]') para su uso en Finanzas APP.
    const btn = evento.target.closest('[data-delete-id]');
    // Valida la ausencia o falsedad de btn para cortar el flujo de forma segura.
    if (!btn) return;
    // Asigna a id el resultado de btn.dataset.deleteId para su uso en Finanzas APP.
    const id = btn.dataset.deleteId;
    transacciones = transacciones.filter((t) => String(t.id) !== id);
    renderizarTransacciones();
  });

  document.getElementById('btn-exportar').addEventListener('click', () => {
    // Comprueba la igualdad estricta (transacciones.length === 0) evitando coerciones implícitas.
    if (transacciones.length === 0) {
      // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
      estadoEl.textContent = 'No hay movimientos para exportar.';
      // Finaliza anticipadamente la función actual sin continuar con el resto del bloque.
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
    // Asigna a blob el resultado de new Blob([filas.join('\n')], { type: 'text/csv;c… para su uso en Finanzas APP.
    const blob = new Blob([filas.join('\n')], { type: 'text/csv;charset=utf-8;' });
    // Asigna a url el resultado de URL.createObjectURL(blob) para su uso en Finanzas APP.
    const url = URL.createObjectURL(blob);
    // Crea dinámicamente un elemento DOM en link para insertarlo sin inyectar HTML inseguro.
    const link = document.createElement('a');
    link.href = url;
    link.download = 'finanzas-curso.csv';
    link.click();
    URL.revokeObjectURL(url);
    // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
    estadoEl.textContent = '📥 Archivo finanzas-curso.csv exportado de forma segura.';
  });

  document.getElementById('btn-limpiar').addEventListener('click', () => {
    // Comprueba la igualdad estricta (transacciones.length === 0) evitando coerciones implícitas.
    if (transacciones.length === 0) {
      // Evalúa la condición (ultimoRespaldo) para decidir la rama de ejecución.
      if (ultimoRespaldo) {
        transacciones = ultimoRespaldo;
        ultimoRespaldo = null;
        renderizarTransacciones();
        // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
        estadoEl.textContent = '↩️ Historial restaurado.';
      }
      // Finaliza anticipadamente la función actual sin continuar con el resto del bloque.
      return;
    }
    // Valida la ausencia o falsedad de confirmarLimpieza para cortar el flujo de forma segura.
    if (!confirmarLimpieza) {
      confirmarLimpieza = true;
      // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
      estadoEl.textContent = '⚠️ Pulsa "Limpiar" otra vez para confirmar el borrado completo.';
      setTimeout(() => { confirmarLimpieza = false; }, 4000);
      // Finaliza anticipadamente la función actual sin continuar con el resto del bloque.
      return;
    }
    ultimoRespaldo = [...transacciones];
    confirmarLimpieza = false;
    transacciones = [];
    renderizarTransacciones();
    // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
    estadoEl.textContent = '🗑️ Historial limpiado. Pulsa "Limpiar" nuevamente si deseas deshacer.';
  });

  renderizarTransacciones();
})();
