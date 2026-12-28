/**
 * ============================================================================
 * MINI E-COMMERCE — LÓGICA DE CATÁLOGO, CARRITO, STOCK, ORDEN Y CUPÓN
 * Usa localStorage, Intl.NumberFormat y delegación de eventos con closest().
 * Depende de los controles de index.html y del CSS compartido de la academia.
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
    // Región persistente separada del feedback de compra; no se borra al filtrar.
    const storageEl = document.getElementById('cartStorage');

    // Estado de la aplicación
    let activeCategory = 'Todos'; // Categoría activa
    let searchTerm = ''; // Término de búsqueda actual
    let sortMode = 'default'; // Ordenamiento activo
    let discountRate = 0; // Tasa de descuento (0.10 con cupón DEV10)
    // Si una copia es incompatible, conserva el original y trabaja en memoria.
    let storageWritable = true;
    let cart = loadCart(); // Carga inicial desde localStorage

    // Comunica una limitación persistente y evita que una escritura silenciosa borre la copia existente.
    function protectStorage(message) {
        storageWritable = false;
        storageEl.textContent = message;
    }

    // Recupera únicamente una selección válida; el catálogo es la fuente autorizada para los demás campos.
    function loadCart() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            // Diferencia ausencia (null de getItem) de texto JSON "null" o vacío dañado.
            const stored = raw === null ? [] : JSON.parse(raw);
            if (!Array.isArray(stored)) throw new TypeError('Se esperaba una lista');
            const quantities = new Map(); // Una cantidad acumulada por ID de catálogo.
            let rejected = false;
            for (const item of stored) {
                // No convierte cadenas, fracciones ni números fuera de rango a cantidades.
                if (!item || !Number.isInteger(item.id) || !Number.isSafeInteger(item.qty) || item.qty <= 0) {
                    rejected = true;
                    continue;
                }
                const product = PRODUCTS.find((p) => p.id === item.id);
                if (!product) {
                    rejected = true;
                    continue;
                }
                const previous = quantities.get(product.id) || 0;
                // Unifica duplicados y limita cada suma al stock sin confiar en el objeto persistido.
                if (previous > 0 || item.qty > product.stock - previous ||
                    ['name', 'category', 'price', 'stock', 'img'].some(field => field in item && item[field] !== product[field])) {
                    rejected = true;
                }
                quantities.set(product.id, previous + Math.min(product.stock - previous, item.qty));
            }
            if (rejected) protectStorage('Se recuperaron unidades válidas de una copia incompatible; el original se conserva. Cambios solo en esta sesión.');
            // Devuelve objetos nuevos para nunca mutar los productos del catálogo.
            return [...quantities].map(([id, qty]) => ({ ...PRODUCTS.find((p) => p.id === id), qty }));
        } catch (_) {
            // JSON dañado o lectura denegada: vacío en memoria, sin borrar el almacenamiento.
            protectStorage('No se pudo recuperar el carrito. Cambios solo en esta sesión; no se sobrescribe la copia guardada.');
            return [];
        }
    }

    // Persiste solo transiciones del carrito, nunca el renderizado ni el cupón (es de sesión).
    function saveCart() {
        if (!storageWritable) return;
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
        } catch (_) {
            protectStorage('No se pudo guardar el carrito. Los cambios se mantienen solo en esta sesión.');
        }
    }

    // Calcula unidades aún seleccionables: las unidades del carrito son una reserva simulada.
    function getRemainingStock(product) {
        // find localiza la fila por ID; si no existe, el producto tiene cero unidades reservadas.
        const inCart = cart.find((it) => it.id === product.id)?.qty || 0;
        // Nunca presenta stock negativo.
        return Math.max(0, product.stock - inCart);
    }

    // Renderiza los productos filtrados y ordenados con su stock actualizado
    function renderCatalog() {
        // filter devuelve una colección nueva; sort no altera el catálogo original.
        const filtered = PRODUCTS.filter((p) => {
            // La opción Todos omite el filtro por categoría.
            const matchesCat = activeCategory === 'Todos' || p.category === activeCategory;
            // Compara nombre y búsqueda normalizados a minúsculas.
            const matchesText = p.name.toLowerCase().includes(searchTerm);
            // Ambos filtros deben coincidir.
            return matchesCat && matchesText;
        });

        // Aplica ordenamiento por precio si el usuario lo seleccionó
        if (sortMode === 'asc') filtered.sort((a, b) => a.price - b.price);
        else if (sortMode === 'desc') filtered.sort((a, b) => b.price - a.price);

        catalogEl.innerHTML = '';
        // Informa cuando la combinación de criterios no deja productos.
        if (filtered.length === 0) {
            catalogEl.innerHTML = '<p class="shop-empty">No hay productos que coincidan con tu búsqueda.</p>';
            // La vista vacía ya está completa; no construye tarjetas.
            return;
        }

        // Agrupa tarjetas fuera del DOM para insertar al final en una sola operación.
        const frag = document.createDocumentFragment();
        filtered.forEach((p) => {
            const left = getRemainingStock(p); // Stock restante real
            // article agrupa imagen, título, precio y acción de un producto.
            const card = document.createElement('article');
            card.className = 'prod-card';
            // Solo la estructura estática se interpreta como HTML. El catálogo contiene comillas en nombres.
            card.innerHTML = `
                <div class="prod-media"><img loading="lazy" alt="" /></div>
                <div class="prod-meta"><span class="prod-cat"></span><span class="prod-stock"></span></div>
                <h3></h3><div class="prod-price"></div>
                <button type="button" class="btn-add"></button>
            `;
            // Asignar las propiedades del nodo evita romper atributos al aparecer comillas.
            const image = card.querySelector('img');
            image.src = p.img;
            image.alt = p.name;
            card.querySelector('.prod-cat').textContent = p.category;
            card.querySelector('.prod-stock').textContent = left > 0 ? `Stock: ${left}` : 'Sin stock';
            card.querySelector('h3').textContent = p.name;
            card.querySelector('.prod-price').textContent = moneyFmt.format(p.price);
            const button = card.querySelector('.btn-add');
            button.dataset.addId = String(p.id);
            button.disabled = left === 0;
            button.textContent = left > 0 ? '➕ Agregar al carrito' : 'Stock agotado';
            button.setAttribute('aria-label', `${button.textContent}: ${p.name}`);
            frag.appendChild(card);
        });
        catalogEl.appendChild(frag);
    }

    // Renderiza el carrito y recalcula Subtotal, Descuento, IVA y Total
    function renderCart() {
        cartEl.innerHTML = '';

        if (cart.length === 0) {
            cartEl.innerHTML = '<p class="shop-empty">Tu carrito está vacío. Agrega productos del catálogo.</p>';
        } else {
            const frag = document.createDocumentFragment();
            cart.forEach((item) => {
                // Los campos ya son canónicos por construcción o por recuperación.
                const thumb = item.img;
                const maxStock = item.stock;
                const row = document.createElement('div');
                row.className = 'cart-row';
                // El HTML fijo define la estructura; los valores se insertan como texto o propiedades.
                row.innerHTML = `
                    <div class="cart-item-info">
                        <img class="cart-thumb" alt="" loading="lazy" />
                        <div><strong class="cart-item-name"></strong><small class="cart-item-price"></small></div>
                    </div>
                    <div class="qty-box">
                        <button type="button" class="qty-btn" data-action="dec">−</button>
                        <span></span>
                        <button type="button" class="qty-btn" data-action="inc">+</button>
                        <button type="button" class="qty-btn" data-action="del" title="Eliminar">✕</button>
                    </div>
                `;
                const image = row.querySelector('img');
                image.src = thumb;
                image.alt = item.name;
                row.querySelector('.cart-item-name').textContent = item.name;
                row.querySelector('.cart-item-price').textContent = `${moneyFmt.format(item.price)} c/u`;
                row.querySelector('.qty-box span').textContent = String(item.qty);
                // Cada control identifica explícitamente su producto para el lector de pantalla.
                for (const button of row.querySelectorAll('.qty-btn')) {
                    const action = button.dataset.action;
                    button.dataset.id = String(item.id);
                    button.setAttribute('aria-label', `${{ dec: 'Restar una unidad', inc: 'Sumar una unidad', del: 'Eliminar' }[action]}: ${item.name}`);
                    button.disabled = action === 'inc' && item.qty >= maxStock;
                }
                frag.appendChild(row);
            });
            cartEl.appendChild(frag);
        }

        // Cálculos de totales con .reduce()
        const totalUnits = cart.reduce((acc, it) => acc + it.qty, 0);
        // reduce suma el precio por cantidad de cada producto, sin cambiar las filas.
        const subtotal = cart.reduce((acc, it) => acc + it.price * it.qty, 0);
        // Redondea el descuento simulado al dólar entero.
        const discount = Math.round(subtotal * discountRate);
        // El IVA simulado se aplica al subtotal después del descuento.
        const taxableBase = Math.max(0, subtotal - discount);
        const tax = Math.round(taxableBase * 0.19); // IVA del 19%
        // El total suma la base descontada y el impuesto simulado.
        const total = taxableBase + tax;

        // Proyecta totales numéricos en formato local; textContent no interpreta HTML.
        countEl.textContent = String(totalUnits);
        // Actualiza el campo independiente del resumen.
        subEl.textContent = moneyFmt.format(subtotal);
        discRowEl.hidden = discount <= 0;
        // Actualiza el campo independiente del resumen.
        discEl.textContent = `-${moneyFmt.format(discount)}`;
        // Actualiza el campo independiente del resumen.
        taxEl.textContent = moneyFmt.format(tax);
        // Actualiza el campo independiente del resumen.
        totalEl.textContent = moneyFmt.format(total);
        renderCatalog(); // Actualiza botones y stock restante en el catálogo
    }

    // Agrega un producto respetando su stock máximo disponible
    function addToCart(productId) {
        // Busca datos canónicos por ID, no a partir del HTML.
        const prod = PRODUCTS.find((p) => p.id === productId);
        // La comprobación del modelo impide altas desconocidas y exceder stock aun sin el botón deshabilitado.
        if (!prod || getRemainingStock(prod) <= 0) return;
        // Mantiene una fila por ID.
        const existing = cart.find((it) => it.id === productId);
        // Si ya está en carrito, incrementa; si no, copia los datos canónicos.
        if (existing) existing.qty += 1;
        else cart.push({ ...prod, qty: 1 });
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        saveCart();
        msgEl.textContent = `${prod.name}: ${cart.find((it) => it.id === productId).qty} unidad(es) en el carrito.`;
        renderCart();
    }

    // Delegación de eventos en el catálogo para añadir productos
    catalogEl.addEventListener('click', (e) => {
        // closest permite localizar el botón incluso si se pulsa un descendiente.
        const btn = e.target.closest('[data-add-id]');
        // Un clic fuera del botón o en un control agotado no cambia el estado.
        if (!btn || btn.disabled) return;
        const id = Number(btn.dataset.addId);
        const hadFocus = document.activeElement === btn;
        addToCart(id);
        // Los botones se reconstruyen; el foco vuelve al equivalente o a restar unidades.
        if (hadFocus) (catalogEl.querySelector(`[data-add-id="${id}"]:not(:disabled)`) ||
            cartEl.querySelector(`[data-id="${id}"][data-action="dec"]`))?.focus();
    });

    // Delegación de eventos en el carrito para +, - y eliminar
    cartEl.addEventListener('click', (e) => {
        // Identifica la acción de cantidad o eliminación por su atributo data-action.
        const btn = e.target.closest('[data-action]');
        // Un clic fuera del botón o en un control agotado no cambia el estado.
        if (!btn || btn.disabled) return;
        // Lee el metadato HTML data-* asociado en id para decidir la variante a ejecutar.
        const id = Number(btn.dataset.id);
        // Lee el metadato HTML data-* asociado en action para decidir la variante a ejecutar.
        const action = btn.dataset.action;
        const hadFocus = document.activeElement === btn;
        // findIndex permite modificar o retirar la fila exacta; -1 indica que ya no existe.
        const idx = cart.findIndex((it) => it.id === id);
        // Ignora eventos sobre una fila inexistente.
        if (idx === -1) return;

        // La fila contiene el mismo stock canónico del catálogo.
        const maxStock = cart[idx].stock;
        // Incrementa solo si queda stock; decrementa y elimina al llegar a cero.
        if (action === 'inc' && cart[idx].qty < maxStock) cart[idx].qty += 1;
        else if (action === 'dec') {
            cart[idx].qty -= 1;
            // Una fila sin unidades deja de ser parte del carrito.
            if (cart[idx].qty <= 0) cart.splice(idx, 1);
        } else if (action === 'del') {
            cart.splice(idx, 1);
        } else return;
        saveCart();
        const remaining = cart.find(item => item.id === id);
        msgEl.textContent = remaining ? `${remaining.name}: ${remaining.qty} unidad(es).` : 'Producto retirado del carrito.';
        renderCart();
        if (hadFocus) (cartEl.querySelector(`[data-id="${id}"][data-action="${action}"]:not(:disabled)`) ||
            cartEl.querySelector(`[data-id="${id}"][data-action="dec"]`) ||
            catalogEl.querySelector(`[data-add-id="${id}"]:not(:disabled)`) || searchEl).focus();
    });

    // Delegación en píldoras de categoría
    catPillsEl.addEventListener('click', (e) => {
        // Localiza el filtro elegido dentro del grupo de botones.
        const btn = e.target.closest('[data-cat]');
        // Un clic en el espacio del grupo no cambia la categoría.
        if (!btn) return;
        activeCategory = btn.dataset.cat;
        // Sincroniza estilo y estado leído de cada filtro; solo uno queda activo.
        catPillsEl.querySelectorAll('.cat-btn').forEach((b) => {
            b.classList.toggle('active', b === btn);
            b.setAttribute('aria-pressed', String(b === btn));
        });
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
        // Normaliza el cupón para permitir minúsculas y espacios exteriores.
        const code = couponInputEl.value.trim().toUpperCase();
        // Solo DEV10 activa la tasa; otro valor retira la bonificación.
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
        discountRate = 0;
        couponInputEl.value = '';
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        msgEl.textContent = 'Carrito vacío; stock recuperado y cupón retirado.';
        saveCart();
        renderCart();
    });

    // Botón de finalizar compra simulada
    document.getElementById('btnCheckout').addEventListener('click', () => {
        // No simula un pedido vacío.
        if (cart.length === 0) {
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            msgEl.textContent = 'Agrega al menos 1 producto antes de finalizar.';
            // Mantiene el carrito sin cambios si no hay unidades.
            return;
        }
        // Conserva el total mostrado antes de reiniciar la simulación.
        const paid = totalEl.textContent;
        cart = [];
        discountRate = 0;
        couponInputEl.value = '';
        saveCart();
        renderCart();
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        msgEl.textContent = `✅ ¡Pedido confirmado por ${paid}! Gracias por tu compra.`;
    });

    // Primer render: no escribe en localStorage.
    renderCart();
})();
