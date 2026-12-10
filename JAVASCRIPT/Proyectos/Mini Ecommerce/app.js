/**
 * ============================================================================
 * MINI E-COMMERCE — LÓGICA DE CATÁLOGO, CARRITO, STOCK, ORDEN Y CUPÓN
 * Usa localStorage, Intl.NumberFormat y delegación de eventos con closest().
 * Comentado línea por línea en español.
 * ============================================================================
 */
(() => {
    'use strict'; // Activa modo estricto

    // Clave única en localStorage para persistir el carrito entre recargas
    const STORAGE_KEY = 'curso_mini_ecommerce_cart_v1';

    // Catálogo base de productos tecnológicos con stock e ilustración SVG dedicada
    const PRODUCTS = [
        { id: 1, name: 'Teclado Mecánico RGB', category: 'Periféricos', price: 89, stock: 5, img: 'img/teclado.svg' },
        { id: 2, name: 'Mouse Inalámbrico Pro', category: 'Periféricos', price: 54, stock: 6, img: 'img/mouse.svg' },
        { id: 3, name: 'Monitor IPS 27" QHD', category: 'Pantallas', price: 279, stock: 3, img: 'img/monitor-qhd.svg' },
        { id: 4, name: 'Monitor Curvo 34"', category: 'Pantallas', price: 420, stock: 2, img: 'img/monitor-curvo.svg' },
        { id: 5, name: 'SSD NVMe 1 TB Gen4', category: 'Almacenamiento', price: 95, stock: 7, img: 'img/ssd-nvme.svg' },
        { id: 6, name: 'SSD Externo USB-C 2 TB', category: 'Almacenamiento', price: 149, stock: 4, img: 'img/ssd-externo.svg' }
    ];

    // Formateador de moneda USD legible con Intl.NumberFormat
    const moneyFmt = new Intl.NumberFormat('es-CO', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0
    });

    // Referencias a elementos del DOM
    const catalogEl = document.getElementById('catalogGrid');
    // Obtiene la referencia DOM (cartEl) para leer o actualizar su estado en la interfaz.
    const cartEl = document.getElementById('cartItems');
    // Obtiene la referencia DOM (countEl) para leer o actualizar su estado en la interfaz.
    const countEl = document.getElementById('cartCount');
    // Obtiene la referencia DOM (subEl) para leer o actualizar su estado en la interfaz.
    const subEl = document.getElementById('sumSub');
    // Obtiene la referencia DOM (discRowEl) para leer o actualizar su estado en la interfaz.
    const discRowEl = document.getElementById('discountRow');
    // Obtiene la referencia DOM (discEl) para leer o actualizar su estado en la interfaz.
    const discEl = document.getElementById('sumDisc');
    // Obtiene la referencia DOM (taxEl) para leer o actualizar su estado en la interfaz.
    const taxEl = document.getElementById('sumTax');
    // Obtiene la referencia DOM (totalEl) para leer o actualizar su estado en la interfaz.
    const totalEl = document.getElementById('sumTotal');
    // Obtiene la referencia DOM (msgEl) para leer o actualizar su estado en la interfaz.
    const msgEl = document.getElementById('checkoutMsg');
    // Obtiene la referencia DOM (searchEl) para leer o actualizar su estado en la interfaz.
    const searchEl = document.getElementById('searchInput');
    // Obtiene la referencia DOM (sortEl) para leer o actualizar su estado en la interfaz.
    const sortEl = document.getElementById('sortSelect');
    // Obtiene la referencia DOM (catPillsEl) para leer o actualizar su estado en la interfaz.
    const catPillsEl = document.getElementById('catPills');
    // Obtiene la referencia DOM (couponInputEl) para leer o actualizar su estado en la interfaz.
    const couponInputEl = document.getElementById('couponInput');

    // Estado de la aplicación
    let activeCategory = 'Todos'; // Categoría activa
    let searchTerm = ''; // Término de búsqueda actual
    let sortMode = 'default'; // Ordenamiento activo
    let discountRate = 0; // Tasa de descuento (0.10 con cupón DEV10)
    let cart = loadCart(); // Carga inicial desde localStorage

    // Lee el carrito guardado en localStorage de forma segura
    function loadCart() {
        // Protege las operaciones propensas a fallos dentro de un bloque try para capturar excepciones.
        try {
            // Recupera datos persistidos en localStorage para inicializar raw.
            const raw = localStorage.getItem(STORAGE_KEY);
            // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
            return raw ? JSON.parse(raw) : [];
        } catch (_) {
            // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
            return [];
        }
    }

    // Guarda el estado actual del carrito en localStorage
    function saveCart() {
        // Protege las operaciones propensas a fallos dentro de un bloque try para capturar excepciones.
        try {
            // Persiste el estado actualizado en localStorage bajo la clave correspondiente.
            localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
        } catch (_) {}
    }

    // Calcula unidades disponibles restantes de un producto según lo que ya está en el carrito
    function getRemainingStock(product) {
        // Declara la constante inCart con su valor inicial para utilizarla en este bloque lógico.
        const inCart = cart.find((it) => it.id === product.id)?.qty || 0;
        // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
        return Math.max(0, product.stock - inCart);
    }

    // Renderiza los productos filtrados y ordenados con su stock actualizado
    function renderCatalog() {
        // Declara la constante filtered con su valor inicial para utilizarla en este bloque lógico.
        const filtered = PRODUCTS.filter((p) => {
            // Declara la constante matchesCat con su valor inicial para utilizarla en este bloque lógico.
            const matchesCat = activeCategory === 'Todos' || p.category === activeCategory;
            // Declara la constante matchesText con su valor inicial para utilizarla en este bloque lógico.
            const matchesText = p.name.toLowerCase().includes(searchTerm);
            // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
            return matchesCat && matchesText;
        });

        // Aplica ordenamiento por precio si el usuario lo seleccionó
        if (sortMode === 'asc') filtered.sort((a, b) => a.price - b.price);
        else if (sortMode === 'desc') filtered.sort((a, b) => b.price - a.price);

        catalogEl.innerHTML = '';
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (filtered.length === 0) {
            catalogEl.innerHTML = '<p style="color:#e5ddc0;">No hay productos que coincidan con tu búsqueda.</p>';
            // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
            return;
        }

        // Declara la constante frag con su valor inicial para utilizarla en este bloque lógico.
        const frag = document.createDocumentFragment();
        filtered.forEach((p) => {
            const left = getRemainingStock(p); // Stock restante real
            // Crea dinámicamente un elemento DOM en card para insertarlo sin inyectar HTML inseguro.
            const card = document.createElement('article');
            card.className = 'prod-card';
            card.innerHTML = `
                <div class="prod-media">
                    <img src="${p.img}" alt="${p.name}" loading="lazy" />
                </div>
                <div class="prod-meta">
                    <span class="prod-cat">${p.category}</span>
                    <span class="prod-stock">${left > 0 ? `Stock: ${left}` : 'Sin stock'}</span>
                </div>
                <h3>${p.name}</h3>
                <div class="prod-price">${moneyFmt.format(p.price)}</div>
                <button type="button" class="btn-add" data-add-id="${p.id}" ${left === 0 ? 'disabled' : ''}>
                    ${left > 0 ? '➕ Agregar al carrito' : 'Stock agotado'}
                </button>
            `;
            frag.appendChild(card);
        });
        catalogEl.appendChild(frag);
    }

    // Renderiza el carrito y recalcula Subtotal, Descuento, IVA y Total
    function renderCart() {
        cartEl.innerHTML = '';

        if (cart.length === 0) {
            cartEl.innerHTML = '<p style="color:#e5ddc0;font-size:.9rem;">Tu carrito está vacío. Agrega productos del catálogo.</p>';
        } else {
            const frag = document.createDocumentFragment();
            cart.forEach((item) => {
                const prod = PRODUCTS.find((p) => p.id === item.id);
                const thumb = prod?.img || item.img || '';
                const maxStock = prod?.stock ?? 99;
                const row = document.createElement('div');
                row.className = 'cart-row';
                row.innerHTML = `
                    <div class="cart-item-info">
                        <img class="cart-thumb" src="${thumb}" alt="${item.name}" loading="lazy" />
                        <div>
                            <strong style="font-size:.9rem;display:block;">${item.name}</strong>
                            <small style="color:#facc15;">${moneyFmt.format(item.price)} c/u</small>
                        </div>
                    </div>
                    <div class="qty-box">
                        <button type="button" class="qty-btn" data-action="dec" data-id="${item.id}">-</button>
                        <span>${item.qty}</span>
                        <button type="button" class="qty-btn" data-action="inc" data-id="${item.id}" ${item.qty >= maxStock ? 'disabled' : ''}>+</button>
                        <button type="button" class="qty-btn" data-action="del" data-id="${item.id}" title="Eliminar">✕</button>
                    </div>
                `;
                frag.appendChild(row);
            });
            cartEl.appendChild(frag);
        }

        // Cálculos de totales con .reduce()
        const totalUnits = cart.reduce((acc, it) => acc + it.qty, 0);
        // Declara la constante subtotal con su valor inicial para utilizarla en este bloque lógico.
        const subtotal = cart.reduce((acc, it) => acc + it.price * it.qty, 0);
        // Declara la constante discount con su valor inicial para utilizarla en este bloque lógico.
        const discount = Math.round(subtotal * discountRate);
        // Declara la constante taxableBase con su valor inicial para utilizarla en este bloque lógico.
        const taxableBase = Math.max(0, subtotal - discount);
        const tax = Math.round(taxableBase * 0.19); // IVA del 19%
        // Declara la constante total con su valor inicial para utilizarla en este bloque lógico.
        const total = taxableBase + tax;

        // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
        countEl.textContent = String(totalUnits);
        // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
        subEl.textContent = moneyFmt.format(subtotal);
        discRowEl.hidden = discount <= 0;
        // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
        discEl.textContent = `-${moneyFmt.format(discount)}`;
        // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
        taxEl.textContent = moneyFmt.format(tax);
        // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
        totalEl.textContent = moneyFmt.format(total);
        saveCart();
        renderCatalog(); // Actualiza botones y stock restante en el catálogo
    }

    // Agrega un producto respetando su stock máximo disponible
    function addToCart(productId) {
        // Declara la constante prod con su valor inicial para utilizarla en este bloque lógico.
        const prod = PRODUCTS.find((p) => p.id === productId);
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (!prod || getRemainingStock(prod) <= 0) return;
        // Declara la constante existing con su valor inicial para utilizarla en este bloque lógico.
        const existing = cart.find((it) => it.id === productId);
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (existing) existing.qty += 1;
        else cart.push({ ...prod, qty: 1 });
        // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
        msgEl.textContent = '';
        renderCart();
    }

    // Delegación de eventos en el catálogo para añadir productos
    catalogEl.addEventListener('click', (e) => {
        // Declara la constante btn con su valor inicial para utilizarla en este bloque lógico.
        const btn = e.target.closest('[data-add-id]');
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (!btn || btn.disabled) return;
        addToCart(Number(btn.dataset.addId));
    });

    // Delegación de eventos en el carrito para +, - y eliminar
    cartEl.addEventListener('click', (e) => {
        // Declara la constante btn con su valor inicial para utilizarla en este bloque lógico.
        const btn = e.target.closest('[data-action]');
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (!btn || btn.disabled) return;
        // Declara la constante id con su valor inicial para utilizarla en este bloque lógico.
        const id = Number(btn.dataset.id);
        // Declara la constante action con su valor inicial para utilizarla en este bloque lógico.
        const action = btn.dataset.action;
        // Declara la constante idx con su valor inicial para utilizarla en este bloque lógico.
        const idx = cart.findIndex((it) => it.id === id);
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (idx === -1) return;

        // Declara la constante maxStock con su valor inicial para utilizarla en este bloque lógico.
        const maxStock = PRODUCTS.find((p) => p.id === id)?.stock ?? 99;
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (action === 'inc' && cart[idx].qty < maxStock) cart[idx].qty += 1;
        else if (action === 'dec') {
            cart[idx].qty -= 1;
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (cart[idx].qty <= 0) cart.splice(idx, 1);
        } else if (action === 'del') {
            cart.splice(idx, 1);
        }
        renderCart();
    });

    // Delegación en píldoras de categoría
    catPillsEl.addEventListener('click', (e) => {
        // Declara la constante btn con su valor inicial para utilizarla en este bloque lógico.
        const btn = e.target.closest('[data-cat]');
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (!btn) return;
        activeCategory = btn.dataset.cat;
        // Actualiza las clases CSS del elemento para reflejar visualmente su nuevo estado.
        catPillsEl.querySelectorAll('.cat-btn').forEach((b) => b.classList.toggle('active', b === btn));
        renderCatalog();
    });

    // Búsqueda y ordenamiento en vivo
    searchEl.addEventListener('input', () => {
        searchTerm = searchEl.value.trim().toLowerCase();
        renderCatalog();
    });
    // Registra el manejador del evento "change" sobre sortEl para responder a la interacción sin bloquear el hilo.
    sortEl.addEventListener('change', () => {
        sortMode = sortEl.value;
        renderCatalog();
    });

    // Validación del cupón promocional DEV10 (-10%)
    document.getElementById('btnApplyCoupon').addEventListener('click', () => {
        // Declara la constante code con su valor inicial para utilizarla en este bloque lógico.
        const code = couponInputEl.value.trim().toUpperCase();
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (code === 'DEV10') {
            discountRate = 0.1;
            // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
            msgEl.textContent = '🎟️ Cupón DEV10 aplicado: 10% de descuento.';
        } else {
            discountRate = 0;
            // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
            msgEl.textContent = code ? '❌ Cupón inválido. Prueba con DEV10.' : '';
        }
        renderCart();
    });

    // Botón para vaciar todo el carrito
    document.getElementById('btnClearCart').addEventListener('click', () => {
        cart = [];
        // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
        msgEl.textContent = '';
        renderCart();
    });

    // Botón de finalizar compra simulada
    document.getElementById('btnCheckout').addEventListener('click', () => {
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (cart.length === 0) {
            // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
            msgEl.textContent = 'Agrega al menos 1 producto antes de finalizar.';
            // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
            return;
        }
        // Declara la constante paid con su valor inicial para utilizarla en este bloque lógico.
        const paid = totalEl.textContent;
        cart = [];
        discountRate = 0;
        couponInputEl.value = '';
        renderCart();
        // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
        msgEl.textContent = `✅ ¡Pedido confirmado por ${paid}! Gracias por tu compra.`;
    });

    // Inicializa carrito (que a su vez renderiza el catálogo con stock sincronizado)
    renderCart();
})();
