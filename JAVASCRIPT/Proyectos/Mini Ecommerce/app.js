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
    // Referencia el nodo 'cartItems' en cartEl para leer entradas o reflejar cambios en pantalla.
    const cartEl = document.getElementById('cartItems');
    // Referencia el nodo 'cartCount' en countEl para leer entradas o reflejar cambios en pantalla.
    const countEl = document.getElementById('cartCount');
    // Referencia el nodo 'sumSub' en subEl para leer entradas o reflejar cambios en pantalla.
    const subEl = document.getElementById('sumSub');
    // Referencia el nodo 'discountRow' en discRowEl para leer entradas o reflejar cambios en pantalla.
    const discRowEl = document.getElementById('discountRow');
    // Referencia el nodo 'sumDisc' en discEl para leer entradas o reflejar cambios en pantalla.
    const discEl = document.getElementById('sumDisc');
    // Referencia el nodo 'sumTax' en taxEl para leer entradas o reflejar cambios en pantalla.
    const taxEl = document.getElementById('sumTax');
    // Referencia el nodo 'sumTotal' en totalEl para leer entradas o reflejar cambios en pantalla.
    const totalEl = document.getElementById('sumTotal');
    // Referencia el nodo 'checkoutMsg' en msgEl para leer entradas o reflejar cambios en pantalla.
    const msgEl = document.getElementById('checkoutMsg');
    // Referencia el nodo 'searchInput' en searchEl para leer entradas o reflejar cambios en pantalla.
    const searchEl = document.getElementById('searchInput');
    // Referencia el nodo 'sortSelect' en sortEl para leer entradas o reflejar cambios en pantalla.
    const sortEl = document.getElementById('sortSelect');
    // Referencia el nodo 'catPills' en catPillsEl para leer entradas o reflejar cambios en pantalla.
    const catPillsEl = document.getElementById('catPills');
    // Referencia el nodo 'couponInput' en couponInputEl para leer entradas o reflejar cambios en pantalla.
    const couponInputEl = document.getElementById('couponInput');

    // Estado de la aplicación
    let activeCategory = 'Todos'; // Categoría activa
    let searchTerm = ''; // Término de búsqueda actual
    let sortMode = 'default'; // Ordenamiento activo
    let discountRate = 0; // Tasa de descuento (0.10 con cupón DEV10)
    let cart = loadCart(); // Carga inicial desde localStorage

    // Lee el carrito guardado en localStorage de forma segura
    function loadCart() {
        // Ejecuta el bloque crítico dentro de try para capturar excepciones sin detener la aplicación en Mini Ecommerce.
        try {
            // Recupera datos persistidos en localStorage para inicializar raw.
            const raw = localStorage.getItem(STORAGE_KEY);
            // Deserializa la cadena JSON recibida a objetos o arreglos manipulables en memoria.
            return raw ? JSON.parse(raw) : [];
        } catch (_) {
            // Entrega [] al invocador.
            return [];
        }
    }

    // Guarda el estado actual del carrito en localStorage
    function saveCart() {
        // Ejecuta el bloque crítico dentro de try para capturar excepciones sin detener la aplicación en Mini Ecommerce.
        try {
            // Persiste el estado actualizado en localStorage bajo la clave correspondiente.
            localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
        } catch (_) {}
    }

    // Encapsula la operación getRemainingStock a partir de (product).
    function getRemainingStock(product) {
        // Constante inCart: almacena la función flecha que procesa esta acción en Mini Ecommerce.
        const inCart = cart.find((it) => it.id === product.id)?.qty || 0;
        // Entrega Math.max(0, product.stock - inCart) al invocador.
        return Math.max(0, product.stock - inCart);
    }

    // Renderiza los productos filtrados y ordenados con su stock actualizado
    function renderCatalog() {
        // Constante filtered: almacena la función flecha que procesa esta acción en Mini Ecommerce.
        const filtered = PRODUCTS.filter((p) => {
            // Prepara matchesCat con el valor derivado de activeCategory === 'Todos' || p.category ===….
            const matchesCat = activeCategory === 'Todos' || p.category === activeCategory;
            // Prepara matchesText con el valor derivado de p.name.toLowerCase().includes(searchTerm).
            const matchesText = p.name.toLowerCase().includes(searchTerm);
            // Entrega matchesCat && matchesText al invocador.
            return matchesCat && matchesText;
        });

        // Aplica ordenamiento por precio si el usuario lo seleccionó
        if (sortMode === 'asc') filtered.sort((a, b) => a.price - b.price);
        else if (sortMode === 'desc') filtered.sort((a, b) => b.price - a.price);

        catalogEl.innerHTML = '';
        // Compara valor y tipo sin coerción implícita (filtered.length === 0).
        if (filtered.length === 0) {
            catalogEl.innerHTML = '<p style="color:#e5ddc0;">No hay productos que coincidan con tu búsqueda.</p>';
            // Sale de la función sin ejecutar acciones adicionales.
            return;
        }

        // Prepara frag con el valor derivado de document.createDocumentFragment().
        const frag = document.createDocumentFragment();
        filtered.forEach((p) => {
            const left = getRemainingStock(p); // Stock restante real
            // Prepara card con el valor derivado de document.createElement('article').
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
        // Constante subtotal: almacena la función flecha que procesa esta acción en Mini Ecommerce.
        const subtotal = cart.reduce((acc, it) => acc + it.price * it.qty, 0);
        // Calcula discount aplicando operaciones numéricas nativas de Math.
        const discount = Math.round(subtotal * discountRate);
        // Calcula taxableBase aplicando operaciones numéricas nativas de Math.
        const taxableBase = Math.max(0, subtotal - discount);
        const tax = Math.round(taxableBase * 0.19); // IVA del 19%
        // Prepara total con el valor derivado de taxableBase + tax.
        const total = taxableBase + tax;

        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        countEl.textContent = String(totalUnits);
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        subEl.textContent = moneyFmt.format(subtotal);
        discRowEl.hidden = discount <= 0;
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        discEl.textContent = `-${moneyFmt.format(discount)}`;
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        taxEl.textContent = moneyFmt.format(tax);
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        totalEl.textContent = moneyFmt.format(total);
        saveCart();
        renderCatalog(); // Actualiza botones y stock restante en el catálogo
    }

    // Agrega un producto respetando su stock máximo disponible
    function addToCart(productId) {
        // Constante prod: almacena la función flecha que procesa esta acción en Mini Ecommerce.
        const prod = PRODUCTS.find((p) => p.id === productId);
        // Corta la ejecución temprana si falta prod || getRemainingStock(prod) <= 0 para evitar referencias nulas.
        if (!prod || getRemainingStock(prod) <= 0) return;
        // Constante existing: almacena la función flecha que procesa esta acción en Mini Ecommerce.
        const existing = cart.find((it) => it.id === productId);
        // Bifurca la lógica cuando se cumple (existing).
        if (existing) existing.qty += 1;
        else cart.push({ ...prod, qty: 1 });
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        msgEl.textContent = '';
        renderCart();
    }

    // Delegación de eventos en el catálogo para añadir productos
    catalogEl.addEventListener('click', (e) => {
        // Prepara btn con el valor derivado de e.target.closest('[data-add-id]').
        const btn = e.target.closest('[data-add-id]');
        // Corta la ejecución temprana si falta btn || btn.disabled para evitar referencias nulas.
        if (!btn || btn.disabled) return;
        addToCart(Number(btn.dataset.addId));
    });

    // Delegación de eventos en el carrito para +, - y eliminar
    cartEl.addEventListener('click', (e) => {
        // Prepara btn con el valor derivado de e.target.closest('[data-action]').
        const btn = e.target.closest('[data-action]');
        // Corta la ejecución temprana si falta btn || btn.disabled para evitar referencias nulas.
        if (!btn || btn.disabled) return;
        // Lee el metadato HTML data-* asociado en id para decidir la variante a ejecutar.
        const id = Number(btn.dataset.id);
        // Lee el metadato HTML data-* asociado en action para decidir la variante a ejecutar.
        const action = btn.dataset.action;
        // Constante idx: almacena la función flecha que procesa esta acción en Mini Ecommerce.
        const idx = cart.findIndex((it) => it.id === id);
        // Compara valor y tipo sin coerción implícita (idx === -1).
        if (idx === -1) return;

        // Constante maxStock: almacena la función flecha que procesa esta acción en Mini Ecommerce.
        const maxStock = PRODUCTS.find((p) => p.id === id)?.stock ?? 99;
        // Compara valor y tipo sin coerción implícita (action === 'inc' && cart[idx].qty < maxStock).
        if (action === 'inc' && cart[idx].qty < maxStock) cart[idx].qty += 1;
        else if (action === 'dec') {
            cart[idx].qty -= 1;
            // Bifurca la lógica cuando se cumple (cart[idx].qty <= 0) cart.splice(idx, 1).
            if (cart[idx].qty <= 0) cart.splice(idx, 1);
        } else if (action === 'del') {
            cart.splice(idx, 1);
        }
        renderCart();
    });

    // Delegación en píldoras de categoría
    catPillsEl.addEventListener('click', (e) => {
        // Prepara btn con el valor derivado de e.target.closest('[data-cat]').
        const btn = e.target.closest('[data-cat]');
        // Corta la ejecución temprana si falta btn para evitar referencias nulas.
        if (!btn) return;
        activeCategory = btn.dataset.cat;
        // Ejecuta esta operación dentro del flujo interactivo (catPillsEl.querySelectorAll('.cat-btn').forE).
        catPillsEl.querySelectorAll('.cat-btn').forEach((b) => b.classList.toggle('active', b === btn));
        renderCatalog();
    });

    // Búsqueda y ordenamiento en vivo
    searchEl.addEventListener('input', () => {
        searchTerm = searchEl.value.trim().toLowerCase();
        renderCatalog();
    });
    // Escucha el evento "change" en sortEl para actualizar el estado y la vista ante la interacción.
    sortEl.addEventListener('change', () => {
        sortMode = sortEl.value;
        renderCatalog();
    });

    // Validación del cupón promocional DEV10 (-10%)
    document.getElementById('btnApplyCoupon').addEventListener('click', () => {
        // Captura el valor actual ingresado en el control para procesarlo en code.
        const code = couponInputEl.value.trim().toUpperCase();
        // Compara valor y tipo sin coerción implícita (code === 'DEV10').
        if (code === 'DEV10') {
            discountRate = 0.1;
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            msgEl.textContent = '🎟️ Cupón DEV10 aplicado: 10% de descuento.';
        } else {
            discountRate = 0;
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            msgEl.textContent = code ? '❌ Cupón inválido. Prueba con DEV10.' : '';
        }
        renderCart();
    });

    // Botón para vaciar todo el carrito
    document.getElementById('btnClearCart').addEventListener('click', () => {
        cart = [];
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        msgEl.textContent = '';
        renderCart();
    });

    // Botón de finalizar compra simulada
    document.getElementById('btnCheckout').addEventListener('click', () => {
        // Compara valor y tipo sin coerción implícita (cart.length === 0).
        if (cart.length === 0) {
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            msgEl.textContent = 'Agrega al menos 1 producto antes de finalizar.';
            // Sale de la función sin ejecutar acciones adicionales.
            return;
        }
        // Prepara paid con el valor derivado de totalEl.textContent.
        const paid = totalEl.textContent;
        cart = [];
        discountRate = 0;
        couponInputEl.value = '';
        renderCart();
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        msgEl.textContent = `✅ ¡Pedido confirmado por ${paid}! Gracias por tu compra.`;
    });

    // Ejecuta esta operación dentro del flujo interactivo (renderCart();).
    renderCart();
})();
