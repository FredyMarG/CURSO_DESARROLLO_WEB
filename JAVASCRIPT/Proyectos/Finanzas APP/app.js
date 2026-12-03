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

  const LS_KEY = 'transacciones';

  // Carga segura desde localStorage con recuperación ante JSON inválido
  function cargarTransacciones() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  let transacciones = cargarTransacciones();
  let ultimoRespaldo = null;
  let confirmarLimpieza = false;
  let filtroActual = 'todos';
  let textoBusqueda = '';

  const formulario = document.getElementById('form-transaccion');
  const inputConcepto = document.getElementById('concepto');
  const inputMonto = document.getElementById('monto');
  const selectTipo = document.getElementById('tipo');
  const selectCategoria = document.getElementById('categoria');
  const inputBuscar = document.getElementById('buscar-movimiento');
  const contenedorFiltros = document.getElementById('filtros-lista');
  const listaMovimientos = document.getElementById('lista');
  const estadoEl = document.getElementById('estado-finanzas');
  const lienzoGrafico = document.getElementById('grafico-resumen');
  const ctx = lienzoGrafico.getContext('2d');

  function formatearMiles(numero) {
    return Math.round(numero).toLocaleString('es-CO', { maximumFractionDigits: 0 });
  }

  function generarId() {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }
    return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
  }

  function escaparCeldaCSV(valor) {
    let texto = String(valor ?? '');
    if (/^\s*[=+\-@＝＋－＠]|^[\t\r\n]/u.test(texto)) {
      texto = `'${texto}`;
    }
    return `"${texto.replace(/"/g, '""')}"`;
  }

  inputMonto.addEventListener('input', () => {
    const soloDigitos = inputMonto.value.replace(/\D/g, '');
    inputMonto.value = soloDigitos === '' ? '' : formatearMiles(parseInt(soloDigitos, 10));
  });

  function actualizarTotales() {
    const totalIngresos = transacciones
      .filter((t) => t.tipo === 'ingreso')
      .reduce((acc, t) => acc + t.monto, 0);

    const totalGastos = transacciones
      .filter((t) => t.tipo === 'gasto')
      .reduce((acc, t) => acc + t.monto, 0);

    const balanceTotal = totalIngresos - totalGastos;
    const tasaAhorro = totalIngresos > 0 ? Math.max(0, Math.round((balanceTotal / totalIngresos) * 100)) : 0;

    const balanceEl = document.getElementById('balance');
    balanceEl.textContent = `${balanceTotal < 0 ? '-' : ''}$${formatearMiles(Math.abs(balanceTotal))}`;
    balanceEl.className = balanceTotal > 0 ? 'balance-pos' : balanceTotal < 0 ? 'balance-neg' : '';

    document.getElementById('ingresos').textContent = `$${formatearMiles(totalIngresos)}`;
    document.getElementById('gastos').textContent = `$${formatearMiles(totalGastos)}`;
    document.getElementById('tasa-ahorro').textContent = `${tasaAhorro}%`;

    dibujarGrafico(totalIngresos, totalGastos, tasaAhorro);
  }

  function dibujarGrafico(totalIngresos, totalGastos, tasaAhorro) {
    const sumaTotal = totalIngresos + totalGastos;
    const centroX = lienzoGrafico.width / 2;
    const centroY = lienzoGrafico.height / 2;
    const radio = 66;
    const grosor = 22;

    ctx.clearRect(0, 0, lienzoGrafico.width, lienzoGrafico.height);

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

      document.getElementById('porcentaje-ingresos').textContent = '0%';
      document.getElementById('porcentaje-gastos').textContent = '0%';
      return;
    }

    const propIngresos = totalIngresos / sumaTotal;
    const pctIngresos = Math.round(propIngresos * 100);
    const pctGastos = 100 - pctIngresos;

    document.getElementById('porcentaje-ingresos').textContent = `${pctIngresos}%`;
    document.getElementById('porcentaje-gastos').textContent = `${pctGastos}%`;

    const angInicio = -Math.PI / 2;
    const angFinIng = angInicio + propIngresos * Math.PI * 2;

    if (totalIngresos > 0) {
      ctx.beginPath();
      ctx.arc(centroX, centroY, radio, angInicio, angFinIng);
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = grosor;
      ctx.stroke();
    }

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

    const visibles = transacciones.filter((t) => {
      const okTipo = filtroActual === 'todos' || t.tipo === filtroActual;
      const cat = (t.categoria || 'General').toLowerCase();
      const okTexto = !textoBusqueda || String(t.concepto || '').toLowerCase().includes(textoBusqueda) || cat.includes(textoBusqueda);
      return okTipo && okTexto;
    });

    if (visibles.length === 0) {
      const empty = document.createElement('li');
      empty.style.cssText = 'justify-content:center;color:#e5ddc0;border:1px dashed rgba(250,204,21,0.28);';
      empty.textContent = transacciones.length === 0
        ? 'Aún no hay movimientos registrados. Agrega tu primer ingreso o gasto arriba.'
        : 'Ningún movimiento coincide con el filtro actual.';
      listaMovimientos.appendChild(empty);
    } else {
      const frag = document.createDocumentFragment();
      visibles.forEach((t) => {
        const li = document.createElement('li');
        const esIngreso = t.tipo === 'ingreso';
        const signo = esIngreso ? '+' : '-';
        li.className = esIngreso ? 'item-ingreso' : 'item-gasto';

        const info = document.createElement('div');
        info.className = 'item-info';

        const conceptoEl = document.createElement('strong');
        conceptoEl.textContent = t.concepto;

        const metaEl = document.createElement('div');
        metaEl.className = 'item-meta';

        const catBadge = document.createElement('span');
        catBadge.className = 'badge-cat';
        catBadge.textContent = t.categoria || 'General';

        const fechaEl = document.createElement('span');
        fechaEl.textContent = t.fecha || new Date().toISOString().slice(0, 10);

        metaEl.append(catBadge, fechaEl);
        info.append(conceptoEl, metaEl);

        const right = document.createElement('div');
        right.className = 'item-right';

        const montoEl = document.createElement('strong');
        montoEl.className = 'monto-item';
        montoEl.textContent = `${signo}$${formatearMiles(t.monto)}`;

        const btnDel = document.createElement('button');
        btnDel.type = 'button';
        btnDel.className = 'btn-del-mov';
        btnDel.dataset.deleteId = String(t.id);
        btnDel.title = 'Eliminar movimiento';
        btnDel.textContent = '✕';

        right.append(montoEl, btnDel);
        li.append(info, right);
        frag.appendChild(li);
      });
      listaMovimientos.appendChild(frag);
    }

    actualizarTotales();
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(transacciones));
    } catch {
      estadoEl.textContent = '⚠️ No se pudo guardar en localStorage (cuota o modo privado).';
    }
  }

  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const montoLimpio = parseInt(inputMonto.value.replace(/\D/g, ''), 10);
    const conceptoLimpio = inputConcepto.value.trim();
    if (!conceptoLimpio || !Number.isFinite(montoLimpio) || montoLimpio <= 0) {
      estadoEl.textContent = '⚠️ Ingresa un concepto válido y un monto entero positivo.';
      return;
    }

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
    estadoEl.textContent = '';
    renderizarTransacciones();
    formulario.reset();
  });

  contenedorFiltros.addEventListener('click', (evento) => {
    const boton = evento.target.closest('.filtro-btn');
    if (!boton) return;
    filtroActual = boton.dataset.filtro;
    contenedorFiltros.querySelectorAll('.filtro-btn').forEach((b) => b.classList.toggle('activo', b === boton));
    renderizarTransacciones();
  });

  inputBuscar.addEventListener('input', () => {
    textoBusqueda = inputBuscar.value.trim().toLowerCase();
    renderizarTransacciones();
  });

  listaMovimientos.addEventListener('click', (evento) => {
    const btn = evento.target.closest('[data-delete-id]');
    if (!btn) return;
    const id = btn.dataset.deleteId;
    transacciones = transacciones.filter((t) => String(t.id) !== id);
    renderizarTransacciones();
  });

  document.getElementById('btn-exportar').addEventListener('click', () => {
    if (transacciones.length === 0) {
      estadoEl.textContent = 'No hay movimientos para exportar.';
      return;
    }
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
    const blob = new Blob([filas.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'finanzas-curso.csv';
    link.click();
    URL.revokeObjectURL(url);
    estadoEl.textContent = '📥 Archivo finanzas-curso.csv exportado de forma segura.';
  });

  document.getElementById('btn-limpiar').addEventListener('click', () => {
    if (transacciones.length === 0) {
      if (ultimoRespaldo) {
        transacciones = ultimoRespaldo;
        ultimoRespaldo = null;
        renderizarTransacciones();
        estadoEl.textContent = '↩️ Historial restaurado.';
      }
      return;
    }
    if (!confirmarLimpieza) {
      confirmarLimpieza = true;
      estadoEl.textContent = '⚠️ Pulsa "Limpiar" otra vez para confirmar el borrado completo.';
      setTimeout(() => { confirmarLimpieza = false; }, 4000);
      return;
    }
    ultimoRespaldo = [...transacciones];
    confirmarLimpieza = false;
    transacciones = [];
    renderizarTransacciones();
    estadoEl.textContent = '🗑️ Historial limpiado. Pulsa "Limpiar" nuevamente si deseas deshacer.';
  });

  renderizarTransacciones();
})();
