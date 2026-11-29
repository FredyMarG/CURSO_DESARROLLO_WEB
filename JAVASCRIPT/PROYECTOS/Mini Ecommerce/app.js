/**
 * ============================================================================
 * MINI E-COMMERCE — LÓGICA DE CATÁLOGO, CARRITO Y PERSISTENCIA
 * Usa localStorage, Intl.NumberFormat y delegación de eventos con closest().
 * Comentado línea por línea en español.
 * ============================================================================
 */
(() => {
    'use strict'; // Activa modo estricto

    // Clave única en localStorage para persistir el carrito entre recargas
    const STORAGE_KEY = 'curso_mini_ecommerce_cart_v1';

    // Catálogo base de productos tecnológicos
    const PRODUCTS = [
        { id: 1, name: 'Teclado Mecánico RGB', category: 'Periféricos', price: 89 },
        { id: 2, name: 'Mouse Inalámbrico Pro', category: 'Periféricos', price: 54 },
        { id: 3, name: 'Monitor IPS 27" QHD', category: 'Pantallas', price: 279 },
        { id: 4, name: 'Monitor Curvo 34"', category: 'Pantallas', price: 420 },
        { id: 5, name: 'SSD NVMe 1 TB Gen4', category: 'Almacenamiento', price: 95 },
        { id: 6, name: 'SSD Externo USB-C 2 TB', category: 'Almacenamiento', price: 149 }
    ];

    // Formateador de moneda USD legible con Intl.NumberFormat
    const moneyFmt = new Intl.NumberFormat('es-CO', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0
    });

    // Referencias a elementos del DOM
    const catalogEl = document.getElementById('catalogGrid'); // Rejilla de productos
    const cartEl = document.getElementById('cartItems'); // Lista del carrito
    const countEl = document.getElementById('cartCount'); // Contador total de unidades
    const subEl = document.getElementById('sumSub'); // Subtotal
    const taxEl = document.getElementById('sumTax'); // IVA 19%
    const totalEl = document.getElementById('sumTotal'); // Total final
    const msgEl = document.getElementById('checkoutMsg'); // Mensaje de compra
    const searchEl = document.getElementById('searchInput'); // Buscador en vivo
    const catPillsEl = document.getElementById('catPills'); // Contenedor de categorías

    // Estado de la aplicación
    let activeCategory = 'Todos'; // Categoría activa
    let searchTerm = ''; // Término de búsqueda actual
    let cart = loadCart(); // Carga inicial desde localStorage

    // Lee el carrito guardado en localStorage de forma segura
    function loadCart() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            return raw ? JSON.parse(raw) : []; // Parsea arreglo o inicia vacío
        } catch (_) {
            return []; // Respaldo si localStorage no está disponible
        }
    }

    // Guarda el estado actual del carrito en localStorage
    function saveCart() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
        } catch (_) {}
    }

    // Renderiza los productos que coinciden con la categoría y búsqueda actuales
    function renderCatalog() {
        const filtered = PRODUCTS.filter((p) => {
            const matchesCat = activeCategory === 'Todos' || p.category === activeCategory;
            const matchesText = p.name.toLowerCase().includes(searchTerm);
            return matchesCat && matchesText;
        });

        catalogEl.innerHTML = ''; // Limpia catálogo previo
        if (filtered.length === 0) {
            catalogEl.innerHTML = '<p style="color:#e5ddc0;">No hay productos que coincidan con tu búsqueda.</p>';
            return;
        }

        const frag = document.createDocumentFragment(); // Fragmento para un único repintado
        filtered.forEach((p) => {
            const card = document.createElement('article'); // Tarjeta de producto
            card.className = 'prod-card';
            card.innerHTML = `
                <span class="prod-cat">${p.category}</span>
                <h3>${p.name}</h3>
                <div class="prod-price">${moneyFmt.format(p.price)}</div>
                <button type="button" class="btn-add" data-add-id="${p.id}">➕ Agregar al carrito</button>
            `;
            frag.appendChild(card);
        });
        catalogEl.appendChild(frag);
    }

    // Renderiza los ítems del carrito y recalcula Subtotal, IVA y Total
    function renderCart() {
        cartEl.innerHTML = ''; // Limpia vista previa

        if (cart.length === 0) {
            cartEl.innerHTML = '<p style="color:#e5ddc0;font-size:.9rem;">Tu carrito está vacío. Agrega productos del catálogo.</p>';
        } else {
            const frag = document.createDocumentFragment();
            cart.forEach((item) => {
                const row = document.createElement('div'); // Fila del carrito
                row.className = 'cart-row';
                row.innerHTML = `
                    <div>
                        <strong style="font-size:.9rem;display:block;">${item.name}</strong>
                        <small style="color:#facc15;">${moneyFmt.format(item.price)} c/u</small>
                    </div>
                    <div class="qty-box">
                        <button type="button" class="qty-btn" data-action="dec" data-id="${item.id}">-</button>
                        <span>${item.qty}</span>
                        <button type="button" class="qty-btn" data-action="inc" data-id="${item.id}">+</button>
                        <button type="button" class="qty-btn" data-action="del" data-id="${item.id}" title="Eliminar">✕</button>
                    </div>
                `;
                frag.appendChild(row);
            });
            cartEl.appendChild(frag);
        }

        // Totales calculados con .reduce()
        const totalUnits = cart.reduce((acc, it) => acc + it.qty, 0);
        const subtotal = cart.reduce((acc, it) => acc + it.price * it.qty, 0);
        const tax = Math.round(subtotal * 0.19); // IVA del 19%
        const total = subtotal + tax;

        countEl.textContent = String(totalUnits);
        subEl.textContent = moneyFmt.format(subtotal);
        taxEl.textContent = moneyFmt.format(tax);
        totalEl.textContent = moneyFmt.format(total);
        saveCart(); // Persiste cambios automáticamente
    }

    // Agrega un producto o incrementa su cantidad si ya existe en el carrito
    function addToCart(productId) {
        const prod = PRODUCTS.find((p) => p.id === productId);
        if (!prod) return;
        const existing = cart.find((it) => it.id === productId);
        if (existing) existing.qty += 1;
        else cart.push({ ...prod, qty: 1 });
        msgEl.textContent = ''; // Limpia mensaje previo de compra
        renderCart();
    }

    // Delegación de eventos en el catálogo para añadir productos
    catalogEl.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-add-id]');
        if (!btn) return;
        addToCart(Number(btn.dataset.addId));
    });

    // Delegación de eventos en el carrito para +, - y eliminar
    cartEl.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-action]');
        if (!btn) return;
        const id = Number(btn.dataset.id);
        const action = btn.dataset.action;
        const idx = cart.findIndex((it) => it.id === id);
        if (idx === -1) return;

        if (action === 'inc') cart[idx].qty += 1;
        else if (action === 'dec') {
            cart[idx].qty -= 1;
            if (cart[idx].qty <= 0) cart.splice(idx, 1); // Quita si llega a 0
        } else if (action === 'del') {
            cart.splice(idx, 1); // Elimina por completo
        }
        renderCart();
    });

    // Delegación en píldoras de categoría
    catPillsEl.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-cat]');
        if (!btn) return;
        activeCategory = btn.dataset.cat;
        catPillsEl.querySelectorAll('.cat-btn').forEach((b) => b.classList.toggle('active', b === btn));
        renderCatalog();
    });

    // Búsqueda instantánea al escribir
    searchEl.addEventListener('input', () => {
        searchTerm = searchEl.value.trim().toLowerCase();
        renderCatalog();
    });

    // Botón para vaciar todo el carrito
    document.getElementById('btnClearCart').addEventListener('click', () => {
        cart = [];
        msgEl.textContent = '';
        renderCart();
    });

    // Botón de finalizar compra simulada
    document.getElementById('btnCheckout').addEventListener('click', () => {
        if (cart.length === 0) {
            msgEl.textContent = 'Agrega al menos 1 producto antes de finalizar.';
            return;
        }
        const paid = totalEl.textContent;
        cart = [];
        renderCart();
        msgEl.textContent = `✅ ¡Pedido confirmado por ${paid}! Gracias por tu compra.`;
    });

    // Inicializa catálogo y carrito al cargar la página
    renderCatalog();
    renderCart();
})();
