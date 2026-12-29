/**
 * EJERCICIO: simulación de una "tienda de apps" con clase App.
 * Cada app puede instalarse, abrirse, cerrarse y desinstalarse; se listan en una tabla.
 */

// Tabla de fichas y panel de resultados: la clase no depende de la vista.
let mobile = document.getElementById("mobile"),
    sol = document.getElementById("main-sol")
/** Representa una aplicación móvil con estado de instalación y ejecución */
class App { // Cada instancia representa una aplicación independiente.
    constructor(descargas, puntuacion, peso) {
        /** Número de descargas, estrellas y peso; banderas de estado de la app */
        this.descargas = descargas; // Dato visual para comparar popularidad.
        this.puntuacion = puntuacion; // Valoración ficticia del catálogo.
        this.peso = peso; // Tamaño de descarga publicado.
        this.iniciada = false; // Una app recién creada no se está ejecutando.
        this.instalada = false; // Tampoco está disponible para ejecutar hasta instalarla.
    }
    /** Marca la app como instalada si aún no lo estaba */
    instalar(){
        if (this.instalada === false) { // Solo la transición de no instalada a instalada es válida.
            this.instalada = true;
            return "App Instalada Correctamente"; // Retorna el resultado de la función
        }
        return "La app ya está instalada.";
    }
    /** Quita la instalación si la app estaba instalada */
    desinstalar(){
        if (this.instalada === true) { // Solo se puede retirar una app instalada.
            this.instalada = false;
            this.iniciada = false; // Desinstalar también detiene la ejecución.
            return "App Desinstalada Correctamente"; // Retorna el resultado de la función
        }
        return "La app no está instalada.";
    }
    /** Inicia la app solo si está instalada y no estaba en ejecución */
    abrir(){
        if (this.iniciada === false && this.instalada === true) { // Exige instalación y evita una doble apertura.
            this.iniciada = true;
            return "App Iniciada"; // Retorna el resultado de la función
        }
        return this.instalada ? "La app ya está abierta." : "Instala la app primero.";   
    }
    /** Cierra la app si estaba abierta e instalada */
    cerrar(){
        if (this.iniciada === true && this.instalada === true) { // Cierra solo una app que está ejecutándose.
            this.iniciada = false;
            return "App Cerrada"; // Retorna el resultado de la función
        }
        return this.instalada ? "La app ya está cerrada." : "Instala la app primero.";
    }
    /** Devuelve un resumen HTML con descargas, puntuación y peso */
    appInfo(){
        // Formatea datos de demostración estáticos; no interpolar datos externos sin escapar.
        return `
        Descargas: <b>${this.descargas}</b><br>
        Puntuación: <b>${this.puntuacion}</b><br>
        Peso: <b>${this.peso}</b><br>
        `;
    }
}

/**
 * Crea varias instancias de App, las recorre y escribe filas en la tabla del DOM.
 */
function mostrar(){ // Define función reutilizable
    mobile.textContent = ''; // Evita duplicar filas al repetir la demostración.
    // Variable app: inicializa el arreglo de elementos ([).
    let app = [
        new App("1.000", "5 estrellas", "900mb"),
        new App("5.000", "4 estrellas", "400mb"),
        new App("10000", "3 estrellas", "100mb"),
        new App("23.000", "4.5 estrellas", "1GB"),
        new App("900", "2.9 estrella", "250mb"),
        new App("17", "4.8 estrellas", "522mb"),
        new App("42.856", "3.7 estrellas", "723mb")]

        for (let i = 0; i < app.length; i++) { // Itera sobre elementos o rango
            mobile.innerHTML += `<tr>
                            <td>App ${i + 1} · ${app[i].descargas}</td>
                            <td>${app[i].puntuacion}</td>
                            <td>${app[i].peso}</td>
                            <td class="academy-feedback-success">${app[i].instalar()}</td>
                            <td class="academy-feedback-success">${app[i].abrir()}</td>
                            <td class="academy-feedback-success">${app[i].cerrar()}</td>
                            <td class="academy-feedback-success">${app[i].desinstalar()}</td>
                        </tr>`;
        }

    const ejemplo = app[0]; // La primera app quedó desinstalada al finalizar la secuencia.
    document.getElementById("estado-app").textContent = "Prueba después de desinstalar: " + ejemplo.abrir(); // Verifica una acción inválida.
    sol.style.display = "block"; // Expone las siete fichas y la prueba negativa.
}
