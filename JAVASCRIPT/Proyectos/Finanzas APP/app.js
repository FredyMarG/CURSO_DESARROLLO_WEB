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

  // Declara la constante LS_KEY con su valor inicial para utilizarla en este bloque lógico.
  const LS_KEY = 'transacciones';

  // Carga segura desde localStorage con recuperación ante JSON inválido
  function cargarTransacciones() {
    // Protege las operaciones propensas a fallos dentro de un bloque try para capturar excepciones.
    try {
      // Recupera datos persistidos en localStorage para inicializar raw.
      const raw = localStorage.getItem(LS_KEY);
      // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
      if (!raw) return [];
      // Convierte la cadena JSON en estructura JavaScript accesible dentro de parsed.
      const parsed = JSON.parse(raw);
      // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
      return [];
    }
  }

  // Declara la variable transacciones con su valor inicial para utilizarla en este bloque lógico.
  let transacciones = cargarTransacciones();
  // Declara la variable ultimoRespaldo con su valor inicial para utilizarla en este bloque lógico.
  let ultimoRespaldo = null;
  // Declara la variable confirmarLimpieza con su valor inicial para utilizarla en este bloque lógico.
  let confirmarLimpieza = false;
  // Declara la variable filtroActual con su valor inicial para utilizarla en este bloque lógico.
  let filtroActual = 'todos';
  // Declara la variable textoBusqueda con su valor inicial para utilizarla en este bloque lógico.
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
  // Declara la constante ctx con su valor inicial para utilizarla en este bloque lógico.
  const ctx = lienzoGrafico.getContext('2d');

  // Función formatearMiles(numero): ejecuta esta operación dentro de app.js.
  function formatearMiles(numero) {
    // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
    return Math.round(numero).toLocaleString('es-CO', { maximumFractionDigits: 0 });
  }

  // Función generarId(sin parámetros): ejecuta esta operación dentro de app.js.
  function generarId() {
    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
      return crypto.randomUUID();
    }
    // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
    return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
  }

  // Función escaparCeldaCSV(valor): ejecuta esta operación dentro de app.js.
  function escaparCeldaCSV(valor) {
    // Declara la variable texto con su valor inicial para utilizarla en este bloque lógico.
    let texto = String(valor ?? '');
    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (/^\s*[=+\-@＝＋－＠]|^[\t\r\n]/u.test(texto)) {
      texto = `'${texto}`;
    }
    // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
    return `"${texto.replace(/"/g, '""')}"`;
  }

  // Registra el manejador del evento "input" sobre inputMonto para responder a la interacción sin bloquear el hilo.
  inputMonto.addEventListener('input', () => {
    // Declara la constante soloDigitos con su valor inicial para utilizarla en este bloque lógico.
    const soloDigitos = inputMonto.value.replace(/\D/g, '');
    inputMonto.value = soloDigitos === '' ? '' : formatearMiles(parseInt(soloDigitos, 10));
  });

  // Función actualizarTotales(sin parámetros): ejecuta esta operación dentro de app.js.
  function actualizarTotales() {
    // Declara la constante totalIngresos con su valor inicial para utilizarla en este bloque lógico.
    const totalIngresos = transacciones
      .filter((t) => t.tipo === 'ingreso')
      .reduce((acc, t) => acc + t.monto, 0);

    // Declara la constante totalGastos con su valor inicial para utilizarla en este bloque lógico.
    const totalGastos = transacciones
      .filter((t) => t.tipo === 'gasto')
      .reduce((acc, t) => acc + t.monto, 0);

    // Declara la constante balanceTotal con su valor inicial para utilizarla en este bloque lógico.
    const balanceTotal = totalIngresos - totalGastos;
    // Declara la constante tasaAhorro con su valor inicial para utilizarla en este bloque lógico.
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

  // Función dibujarGrafico(totalIngresos, totalGastos, tasaAhorro): ejecuta esta operación dentro de app.js.
  function dibujarGrafico(totalIngresos, totalGastos, tasaAhorro) {
    // Declara la constante sumaTotal con su valor inicial para utilizarla en este bloque lógico.
    const sumaTotal = totalIngresos + totalGastos;
    // Declara la constante centroX con su valor inicial para utilizarla en este bloque lógico.
    const centroX = lienzoGrafico.width / 2;
    // Declara la constante centroY con su valor inicial para utilizarla en este bloque lógico.
    const centroY = lienzoGrafico.height / 2;
    // Declara la constante radio con su valor inicial para utilizarla en este bloque lógico.
    const radio = 66;
    // Declara la constante grosor con su valor inicial para utilizarla en este bloque lógico.
    const grosor = 22;

    ctx.clearRect(0, 0, lienzoGrafico.width, lienzoGrafico.height);

    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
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
      // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
      return;
    }

    // Declara la constante propIngresos con su valor inicial para utilizarla en este bloque lógico.
    const propIngresos = totalIngresos / sumaTotal;
    // Declara la constante pctIngresos con su valor inicial para utilizarla en este bloque lógico.
    const pctIngresos = Math.round(propIngresos * 100);
    // Declara la constante pctGastos con su valor inicial para utilizarla en este bloque lógico.
    const pctGastos = 100 - pctIngresos;

    // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
    document.getElementById('porcentaje-ingresos').textContent = `${pctIngresos}%`;
    // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
    document.getElementById('porcentaje-gastos').textContent = `${pctGastos}%`;

    // Declara la constante angInicio con su valor inicial para utilizarla en este bloque lógico.
    const angInicio = -Math.PI / 2;
    // Declara la constante angFinIng con su valor inicial para utilizarla en este bloque lógico.
    const angFinIng = angInicio + propIngresos * Math.PI * 2;

    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (totalIngresos > 0) {
      ctx.beginPath();
      ctx.arc(centroX, centroY, radio, angInicio, angFinIng);
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = grosor;
      ctx.stroke();
    }

    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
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

    // Declara la constante visibles con su valor inicial para utilizarla en este bloque lógico.
    const visibles = transacciones.filter((t) => {
      // Declara la constante okTipo con su valor inicial para utilizarla en este bloque lógico.
      const okTipo = filtroActual === 'todos' || t.tipo === filtroActual;
      // Declara la constante cat con su valor inicial para utilizarla en este bloque lógico.
      const cat = (t.categoria || 'General').toLowerCase();
      // Declara la constante okTexto con su valor inicial para utilizarla en este bloque lógico.
      const okTexto = !textoBusqueda || String(t.concepto || '').toLowerCase().includes(textoBusqueda) || cat.includes(textoBusqueda);
      // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
      return okTipo && okTexto;
    });

    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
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
      // Declara la constante frag con su valor inicial para utilizarla en este bloque lógico.
      const frag = document.createDocumentFragment();
      visibles.forEach((t) => {
        // Crea dinámicamente un elemento DOM en li para insertarlo sin inyectar HTML inseguro.
        const li = document.createElement('li');
        // Declara la constante esIngreso con su valor inicial para utilizarla en este bloque lógico.
        const esIngreso = t.tipo === 'ingreso';
        // Declara la constante signo con su valor inicial para utilizarla en este bloque lógico.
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
    // Protege las operaciones propensas a fallos dentro de un bloque try para capturar excepciones.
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
    // Declara la constante montoLimpio con su valor inicial para utilizarla en este bloque lógico.
    const montoLimpio = parseInt(inputMonto.value.replace(/\D/g, ''), 10);
    // Declara la constante conceptoLimpio con su valor inicial para utilizarla en este bloque lógico.
    const conceptoLimpio = inputConcepto.value.trim();
    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (!conceptoLimpio || !Number.isFinite(montoLimpio) || montoLimpio <= 0) {
      // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
      estadoEl.textContent = '⚠️ Ingresa un concepto válido y un monto entero positivo.';
      // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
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
    // Declara la constante boton con su valor inicial para utilizarla en este bloque lógico.
    const boton = evento.target.closest('.filtro-btn');
    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (!boton) return;
    filtroActual = boton.dataset.filtro;
    // Actualiza las clases CSS del elemento para reflejar visualmente su nuevo estado.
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
    // Declara la constante btn con su valor inicial para utilizarla en este bloque lógico.
    const btn = evento.target.closest('[data-delete-id]');
    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (!btn) return;
    // Declara la constante id con su valor inicial para utilizarla en este bloque lógico.
    const id = btn.dataset.deleteId;
    transacciones = transacciones.filter((t) => String(t.id) !== id);
    renderizarTransacciones();
  });

  document.getElementById('btn-exportar').addEventListener('click', () => {
    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (transacciones.length === 0) {
      // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
      estadoEl.textContent = 'No hay movimientos para exportar.';
      // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
      return;
    }
    // Declara la constante filas con su valor inicial para utilizarla en este bloque lógico.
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
    // Declara la constante blob con su valor inicial para utilizarla en este bloque lógico.
    const blob = new Blob([filas.join('\n')], { type: 'text/csv;charset=utf-8;' });
    // Declara la constante url con su valor inicial para utilizarla en este bloque lógico.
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
    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (transacciones.length === 0) {
      // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
      if (ultimoRespaldo) {
        transacciones = ultimoRespaldo;
        ultimoRespaldo = null;
        renderizarTransacciones();
        // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
        estadoEl.textContent = '↩️ Historial restaurado.';
      }
      // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
      return;
    }
    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (!confirmarLimpieza) {
      confirmarLimpieza = true;
      // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
      estadoEl.textContent = '⚠️ Pulsa "Limpiar" otra vez para confirmar el borrado completo.';
      setTimeout(() => { confirmarLimpieza = false; }, 4000);
      // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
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
