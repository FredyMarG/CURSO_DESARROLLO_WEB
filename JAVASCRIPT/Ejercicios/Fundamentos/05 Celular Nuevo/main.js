/**
 * EJERCICIO: modelado de celulares normales y de gama alta (herencia).
 * Se listan en tablas HTML y se prueban métodos como encendido, fotos y video.
 */

// Las tres tablas separan especificaciones, secuencia de uso y capacidades premium.
let mobiles = document.getElementById("mobile"),
    func = document.getElementById("func"),
    altag = document.getElementById("altag"),
    sol = document.getElementById("main-sol")
    
    class Celular{ // Cada objeto tendrá especificaciones y estado propios.
        /** Guarda las características físicas y de hardware del teléfono */
        constructor(color,peso, tamaño, rdc,ram,resolucionPantalla){
            this.color = color; // Acabado del equipo.
            this.peso = peso; // Peso ficticio para comparar modelos.
            this.tamaño  = tamaño; // Diagonal en pulgadas: no equivale a resolución.
            this.resolucionPantalla = resolucionPantalla; // Dimensiones en píxeles del ejemplo simulado.
            this.resolucionDeCamara = rdc; // Capacidad de captura, distinta de la pantalla.
            this.memoriaRam = ram; // Memoria de trabajo del modelo.
            this.encendido = false; // Cada celular empieza apagado.
        }

    /** Alterna encendido/apagado y devuelve un mensaje descriptivo */
        presionarBotonEncendido(){
            let estado; // El mensaje se decide según la transición realizada.
            if (this.encendido === false) { // Al pulsar desde apagado, pasa a encendido.
                estado = "Celular Encendido";
                this.encendido = true;
            } else {
                estado = "Celular Apagado";
                this.encendido = false;
            }
            return estado; // Retorna el resultado de la función
        }

        /** Solicita reinicio si el equipo está encendido */
        reiniciar(){
            if (this.encendido === true) { // Evalúa condición lógica
                // Entrega "Reiniciando el Celular" al invocador.
                return "Reiniciando el Celular"
            }else{
                return "El celular esta apagado"; // Retorna el resultado de la función
            }
        }
        
        /** Mensaje simulado de captura de foto con la resolución configurada */
        tomarFoto(){
            if (!this.encendido) return "El celular está apagado"; // Impide usar la cámara apagada.
            return `Foto tomada en una resolución de ${this.resolucionDeCamara}`; // Retorna el resultado de la función
        }

        /** Mensaje simulado de grabación de video */
        grabarVideo(){
            if (!this.encendido) return "El celular está apagado"; // Impide grabar con el equipo apagado.
            return `Grabando video en ${this.resolucionDeCamara}`; // Retorna el resultado de la función
        }
        /** Resumen HTML con color, peso, tamaño, cámara y RAM */
        mobileInfo(){
            // Resumen HTML para datos ficticios; no interpolar entrada del usuario sin escapar.
            return `
            Color: <b>${this.color}</b><br>
            Peso: <b>${this.peso}</b><br>
            Tamaño: <b>${this.tamaño}</b><br>
            Resolución de pantalla: <b>${this.resolucionPantalla}</b><br>
            resolución de Video: <b>${this.resolucionDeCamara}</b><br>
            Memoria Ram: <b>${this.memoriaRam}</b><br>
            `;
        }
    }

    /** Extiende Celular con cámara extra y funciones premium */
    class CelularAltaGama extends Celular{ // Hereda el mismo estado y las operaciones básicas.
        constructor(color,peso,tamaño,rdc,ram,rdce,resolucionPantalla){
            super(color,peso,tamaño,rdc,ram,resolucionPantalla); // Inicializa primero la clase base.
            this.resolucionDeCamaraExtra = rdce; // Especificación adicional de la subclase.
        }
        grabarVideoLento(){
            if (!this.encendido) return "El celular está apagado"; // Reutiliza la misma precondición que grabarVideo.
            return "Grabando video en cámara lenta (simulación)"; // Representa la acción, no acceso a cámara real.
        }
        reconocimientoFacial(){
            if (!this.encendido) return "El celular está apagado"; // La demostración requiere energía.
            return "Reconocimiento facial simulado"; // No usa una cámara ni datos biométricos.
        }
        infoAltaGama(){
            // Reutiliza las especificaciones de la clase base y agrega la segunda cámara.
            return this.mobileInfo() + `Resolución de cámara extra: <b>${this.resolucionDeCamaraExtra}</b>`
        }
    }

const celular = [
    new Celular("rojo","150g","5'", "HD","1GB","720 × 1280"),
    new Celular("negro","155g","5.4'", "Full HD","2GB","1080 × 1920"),
    new Celular("blanco","146g","5.9'", "Full HD","2GB","1080 × 1920")
]

const celag = [
    new CelularAltaGama("Rojo", "130g", "5.2'","4K","3GB","Full HD","1080 × 2160"),
    new CelularAltaGama("Negro", "140g", "6'","4K","4GB"," HD","1440 × 2560"),
    new CelularAltaGama("Azul", "136g", "5.5'", "8K", "16GB","Full HD","1440 × 3200")
]

/**
 * Rellena las tablas del DOM con datos de celulares básicos y de gama alta.
 */
function mostrar(){ // Define función reutilizable
    mobiles.textContent = ''; // Evita duplicar filas al repetir la demostración.
    func.textContent = '';
    altag.textContent = '';
    for (let i = 0; i < celular.length; i++) { // Itera sobre elementos o rango
        mobiles.innerHTML += `<tr>
                        <td>${i+1}</td>
                        <td>${celular[i].color}</td>
                        <td>${celular[i].peso}</td>
                        <td>${celular[i].tamaño} / ${celular[i].resolucionPantalla}</td>
                        <td>${celular[i].resolucionDeCamara}</td>
                        <td>${celular[i].memoriaRam}</td>
                    </tr>`
        // Ejecuta las acciones en orden: la cámara necesita que el celular siga encendido.
        const encender = celular[i].presionarBotonEncendido();
        const reinicio = celular[i].reiniciar();
        const foto = celular[i].tomarFoto();
        const video = celular[i].grabarVideo();
        const apagar = celular[i].presionarBotonEncendido();
        func.innerHTML += `<tr>
                        <td>${i+1}</td>
                        <td>${encender}</td>
                        <td>${reinicio}</td>
                        <td>${apagar}</td>
                        <td>${foto}</td>
                        <td>${video}</td>
                    </tr>`
    }

    for (let i = 0; i < celag.length; i++) { // Itera sobre elementos o rango
        // La subclase hereda el encendido; las operaciones extra solo se ejecutan mientras está encendida.
        celag[i].presionarBotonEncendido();
        const facial = celag[i].reconocimientoFacial();
        const lento = celag[i].grabarVideoLento();
        celag[i].presionarBotonEncendido(); // Restaura apagado para repetir sin alterar el estado de partida.
        altag.innerHTML += ` <tr>
                            <td>${i+1}</td>
                            <td>${celag[i].color}</td>
                            <td>${celag[i].peso}</td>
                            <td>${celag[i].tamaño} / ${celag[i].resolucionPantalla}</td>
                            <td>${celag[i].resolucionDeCamara}</td>
                            <td>${celag[i].memoriaRam}</td>
                            <td>${facial}</td>
                            <td>${celag[i].resolucionDeCamaraExtra}</td>
                            <td>${lento}</td>
                        </tr>`
    }
    const rechazo = celag[0].grabarVideoLento(); // Tras apagar, la misma operación rechaza el uso.
    document.getElementById("estado-premium").textContent = "Prueba tras apagar: " + rechazo + ".";
    sol.style.display = "block"; // Expone las tres comparaciones terminadas.
}
