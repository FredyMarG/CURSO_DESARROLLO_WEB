/** Screen/scroll de página y contenedor, con ampliación opcional de IntersectionObserver. Depende de scroll.html. */
const screenStats = document.getElementById("screenStats"); // Tabla de lecturas reales.
const observerStatus = document.getElementById("observerStatus"); // Estado de intersección anunciado.
const scrollContainer = document.getElementById("scrollContainer"); // Raíz del observador, no la página.
const targetCard = document.getElementById("targetCard"); // Tarjeta cuya fracción visible se mide.
const seccionObjetivo = document.getElementById("seccionObjetivo"); // Destino de scrollIntoView.
const values = new Map(); // Conserva nodos para no reconstruir las filas en cada scroll.
function renderStats() {
    const data = [
        ["screen.width × height (px CSS)", screen.width + " × " + screen.height],
        ["screen.availWidth × availHeight", screen.availWidth + " × " + screen.availHeight],
        ["screen.colorDepth (reportado)", screen.colorDepth + " bits"],
        ["window.innerWidth × innerHeight", window.innerWidth + " × " + window.innerHeight],
        ["window.scrollX, scrollY", Math.round(window.scrollX) + ", " + Math.round(window.scrollY)]
    ];
    for (const [key, value] of data) {
        if (!values.has(key)) { // Crea cada fila solamente al inicializar.
            const row = document.createElement("div");
            row.className = "kv-item";
            const label = document.createElement("span");
            label.textContent = key;
            const output = document.createElement("strong");
            values.set(key, output);
            row.append(label, output);
            screenStats.appendChild(row);
        }
        const output = values.get(key);
        if (output.textContent !== value) output.textContent = value; // Solo cambia texto al variar medida.
    }
}
window.addEventListener("scroll", renderStats, {passive: true}); // Lee coordenada real de ventana.
window.addEventListener("resize", renderStats); // Actualiza viewport al cambiar tamaño.
renderStats();
const behavior = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"; // Respeta preferencia actual.
document.getElementById("btnScrollBottom").addEventListener("click", () => {
    seccionObjetivo.scrollIntoView({behavior: behavior(), block: "center"}); // Pide desplazar a un nodo existente.
});
document.getElementById("btnScrollTop").addEventListener("click", () => {
    window.scrollTo({top: 0, behavior: behavior()}); // Pide coordenada absoluta de página.
});
if (typeof IntersectionObserver === "function") { // La medición básica no depende del adelanto M52.
    const io = new IntersectionObserver(entries => {
        for (const entry of entries) {
            const visible = entry.isIntersecting && entry.intersectionRatio >= 0.4; // Exige al menos 40 %, no contacto.
            targetCard.classList.toggle("visible", visible); // Estado visual coherente con el umbral.
            observerStatus.className = visible ? "output ok" : "output";
            observerStatus.textContent = visible ? "Estado: al menos 40 % visible en el contenedor" : "Estado: menos del 40 % visible";
        }
    }, {root: scrollContainer, threshold: 0.4}); // Mide fracción de tarjeta respecto al contenedor.
    io.observe(targetCard);
} else {
    observerStatus.textContent = "IntersectionObserver no disponible; puedes medir scrollTop manualmente.";
}
