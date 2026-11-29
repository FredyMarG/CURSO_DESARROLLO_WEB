/**
 * ============================================================================
 * LÓGICA DE FINANZAS APP — INGRESOS, GASTOS, CANVAS, CATEGORÍAS Y CSV
 * Comentado línea por línea en español.
 * ============================================================================
 */
(() => {
  'use strict'; // Activa modo estricto

  // 1. ESTADO INICIAL Y PERSISTENCIA
  let transacciones = JSON.parse(localStorage.getItem('transacciones') || '[]'); // Carga historial previo
  let filtroActual = 'todos'; // Filtro por tipo ('todos', 'ingreso', 'gasto')
  let textoBusqueda = ''; // Filtro por texto de concepto o categoría

  // 2. REFERENCIAS AL DOM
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

  // 3. FORMATEO DE CIFRAS Y FECHAS
  function formatearMiles(numero) {
    return Math.round(numero).toLocaleString('es-CO', { maximumFractionDigits: 0 });
  }

  // Formatea el monto con separador de miles mientras el usuario escribe
  inputMonto.addEventListener('input', () => {
    const soloDigitos = inputMonto.value.replace(/\D/g, '');
    inputMonto.value = soloDigitos === '' ? '' : formatearMiles(parseInt(soloDigitos, 10));
  });

  // 4. CÁLCULO DE TOTALES, BALANCE DINÁMICO Y TASA DE AHORRO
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

  // 5. GRÁFICO DE DONA EN HTML5 CANVAS
  function dibujarGrafico(totalIngresos, totalGastos, tasaAhorro) {
    const sumaTotal = totalIngresos + totalGastos;
    const centroX = lienzoGrafico.width / 2;
    const centroY = lienzoGrafico.height / 2;
    const radio = 66;
    const grosor = 22;

    ctx.clearRect(0, 0, lienzoGrafico.width, lienzoGrafico.height);

    // Estado vacío cuando no hay registros
    if (sumaTotal === 0) {
      ctx.beginPath();
      ctx.arc(centroX, centroY, radio, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.lineWidth = grosor;
      ctx.stroke();

      ctx.fillStyle = '#e5ddc0';
      ctx.font = '600 13px Outfit, sans-serif';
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

    const angInicio = -Math.PI / 2; // Comienza arriba (12 en punto)
    const angFinIng = angInicio + propIngresos * Math.PI * 2;

    // Arco de ingresos (verde esmeralda)
    if (totalIngresos > 0) {
      ctx.beginPath();
      ctx.arc(centroX, centroY, radio, angInicio, angFinIng);
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = grosor;
      ctx.stroke();
    }

    // Arco de gastos (rosa)
    if (totalGastos > 0) {
      ctx.beginPath();
      ctx.arc(centroX, centroY, radio, angFinIng, angInicio + Math.PI * 2);
      ctx.strokeStyle = '#fb7185';
      ctx.lineWidth = grosor;
      ctx.stroke();
    }

    // Etiqueta central con tasa de ahorro y conteo de movimientos
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#facc15';
    ctx.font = '700 13px Outfit, sans-serif';
    ctx.fillText(`Ahorro ${tasaAhorro}%`, centroX, centroY - 9);
    ctx.fillStyle = '#e5ddc0';
    ctx.font = '500 12px Outfit, sans-serif';
    ctx.fillText(`${transacciones.length} mov.`, centroX, centroY + 10);
  }

  // 6. RENDERIZADO DE LISTA Y PERSISTENCIA
  function renderizarTransacciones() {
    listaMovimientos.innerHTML = '';

    const visibles = transacciones.filter((t) => {
      const okTipo = filtroActual === 'todos' || t.tipo === filtroActual;
      const cat = (t.categoria || 'General').toLowerCase();
      const okTexto = !textoBusqueda || t.concepto.toLowerCase().includes(textoBusqueda) || cat.includes(textoBusqueda);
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

        li.innerHTML = `
          <div class="item-info">
            <strong>${t.concepto}</strong>
            <div class="item-meta">
              <span class="badge-cat">${t.categoria || 'General'}</span>
              <span>${t.fecha || 'Hoy'}</span>
            </div>
          </div>
          <div class="item-right">
            <strong class="monto-item">${signo}$${formatearMiles(t.monto)}</strong>
            <button type="button" class="btn-del-mov" data-delete-id="${t.id}" title="Eliminar movimiento">✕</button>
          </div>
        `;
        frag.appendChild(li);
      });
      listaMovimientos.appendChild(frag);
    }

    actualizarTotales();
    try { localStorage.setItem('transacciones', JSON.stringify(transacciones)); } catch (_) {}
  }

  // 7. REGISTRO DE NUEVA TRANSACCIÓN
  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const montoLimpio = parseInt(inputMonto.value.replace(/\D/g, ''), 10);
    if (!montoLimpio || montoLimpio <= 0) return;

    const hoy = new Date().toLocaleDateString('es-CO', { day: '2-digit', month: '2-digit' });
    transacciones.unshift({ // Agrega los movimientos más recientes primero
      id: Date.now(),
      concepto: inputConcepto.value.trim(),
      monto: montoLimpio,
      tipo: selectTipo.value,
      categoria: selectCategoria.value,
      fecha: hoy
    });

    estadoEl.textContent = '';
    renderizarTransacciones();
    formulario.reset();
  });

  // 8. DELEGACIÓN PARA FILTROS, BÚSQUEDA, ELIMINACIÓN, CSV Y LIMPIEZA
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
    const id = Number(btn.dataset.deleteId);
    transacciones = transacciones.filter((t) => t.id !== id);
    renderizarTransacciones();
  });

  // Exporta los movimientos actuales en formato CSV compatible con Excel/Sheets
  document.getElementById('btn-exportar').addEventListener('click', () => {
    if (transacciones.length === 0) {
      estadoEl.textContent = 'No hay movimientos para exportar.';
      return;
    }
    const filas = ['Fecha,Concepto,Categoria,Tipo,Monto'];
    transacciones.forEach((t) => {
      const safeConcept = `"${String(t.concepto).replace(/"/g, '""')}"`;
      filas.push(`${t.fecha || ''},${safeConcept},${t.categoria || 'General'},${t.tipo},${t.monto}`);
    });
    const blob = new Blob([filas.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'finanzas-curso.csv';
    link.click();
    URL.revokeObjectURL(url);
    estadoEl.textContent = '📥 Archivo finanzas-curso.csv exportado correctamente.';
  });

  // Limpia el historial completo con mensaje en pantalla
  document.getElementById('btn-limpiar').addEventListener('click', () => {
    if (transacciones.length === 0) return;
    transacciones = [];
    renderizarTransacciones();
    estadoEl.textContent = '🗑️ Historial de movimientos limpiado.';
  });

  // 9. INICIALIZACIÓN
  renderizarTransacciones();
})();
