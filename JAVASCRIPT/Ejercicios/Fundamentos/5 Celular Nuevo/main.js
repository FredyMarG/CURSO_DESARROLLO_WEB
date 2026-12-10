/**
 * EJERCICIO: modelado de celulares normales y de gama alta (herencia).
 * Se listan en tablas HTML y se prueban métodos como encendido, fotos y video.
 */

// Obtiene la referencia DOM (mobiles) para leer o actualizar su estado en la interfaz.
let mobiles = document.getElementById("mobile"),
    func = document.getElementById("func"),
    altag = document.getElementById("altag"),
    sol = document.getElementById("main-sol")
    
    class Celular{ // Define clase
        /** Guarda las características físicas y de hardware del teléfono */
        constructor(color,peso, tamaño, rdc,ram){
            this.color = color,
            this.peso = peso,
            this.tamaño  = tamaño,
            this.resolucionDeCamara = rdc,
            this.memoriaRam = ram,
            this.encendido = false
        }

    /** Alterna encendido/apagado y devuelve un mensaje descriptivo */
        presionarBotonEncendido(){
            let estado; // Declara e inicializa variable local
            if (this.encendido === false) { // Evalúa condición lógica
                estado = "Celular Encendido";
                this.encendido = true;
            } else {
                estado = "Celular Apagado";
                this.encendido = false;
            }
            return estado; // Retorna el resultado de la función
        }

        /** Solicita reinicio si el equipo está encendido (ojo: usa asignación = en la condición) */
        reiniciar(){
            if (this.encendido = true) { // Evalúa condición lógica
                // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
                return "Reiniciando el Celular"
            }else{
                return "El celular esta apagado"; // Retorna el resultado de la función
            }
        }
        
        /** Mensaje simulado de captura de foto con la resolución configurada */
        tomarFoto(){
            return `Foto tomada en una resolución de ${this.resolucionDeCamara}`; // Retorna el resultado de la función
        }

        /** Mensaje simulado de grabación de video */
        grabarVideo(){
            return `Grabando video en ${this.resolucionDeCamara}`; // Retorna el resultado de la función
        }
        /** Resumen HTML con color, peso, tamaño, cámara y RAM */
        mobileInfo(){
            // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
            return `
            Color: <b>${this.color}</b><br>
            Peso: <b>${this.peso}</b><br>
            Tamaño: <b>${this.tamaño}</b><br>
            resolución de Video: <b>${this.resolucionDeCamara}</b><br>
            Memoria Ram: <b>${this.memoriaRam}</b><br>
            `;
        }
    }

    /** Extiende Celular con cámara extra y funciones premium */
    class CelularAltaGama extends Celular{ // Define clase
        constructor(color,peso,tamaño,rdc,ram,rdce){
            super(color,peso,tamaño,rdc,ram);
            this.resolucionDeCamaraExtra = rdce;
        }
        grabarVideoLento(){
            return `Tiene Video en Cámara Lenta`; // Retorna el resultado de la función
        }
        reconocimientoFacial(){
            // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
            return "Tiene Reconocimiento Facial"
        }
        infoAltaGama(){
            // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
            return this.mobileInfo() + `Resolución de cámara extra: <b>${this.resolucionDeCamaraExtra}</b>`
        }
    }

celular = [
    new Celular("rojo","150g","5'", "HD","1GB"),
    new Celular("negro","155g","5.4'", "Full HD","2GB"),
    new Celular("blanco","146g","5.9'", "Full HD","2GB")
]

celag = [
    new CelularAltaGama("Rojo", "130g", "5.2'","3GB","4K","Full HD"),
    new CelularAltaGama("Negro", "140g", "6'","4GB","4K"," HD"),
    new CelularAltaGama("Azul", "136g", "5.5'", "16G", "8K","Full HD")
]

/**
 * Rellena las tablas del DOM con datos de celulares básicos y de gama alta.
 */
function mostrar(){ // Define función reutilizable
    for (let i = 0; i < celular.length; i++) { // Itera sobre elementos o rango
        mobiles.innerHTML += `<tr>
                        <td>${i+1}</td>
                        <td>${celular[i].color}</td>
                        <td>${celular[i].peso}</td>
                        <td>${celular[i].tamaño}</td>
                        <td>${celular[i].resolucionDeCamara}</td>
                        <td>${celular[i].memoriaRam}</td>
                    </tr>`
        func.innerHTML += `<tr>
                        <td>${i+1}</td>
                        <td>${celular[i].presionarBotonEncendido()}</td>
                        <td>${celular[i].reiniciar()}</td>
                        <td>${celular[i].presionarBotonEncendido()}</td>
                        <td>${celular[i].tomarFoto()}</td>
                        <td>${celular[i].grabarVideo()}</td>
                    </tr>`
    }

    for (let i = 0; i < celag.length; i++) { // Itera sobre elementos o rango
        altag.innerHTML += ` <tr>
                            <td>${i+1}</td>
                            <td>${celag[i].color}</td>
                            <td>${celag[i].peso}</td>
                            <td>${celag[i].tamaño}</td>
                            <td>${celag[i].resolucionDeCamara}</td>
                            <td>${celag[i].memoriaRam}</td>
                            <td>${celag[i].reconocimientoFacial()}</td>
                            <td>${celag[i].resolucionDeCamaraExtra}</td>
                            <td>${celag[i].grabarVideoLento()}</td>
                        </tr>`
    }
    sol.style.display = "block"
}
