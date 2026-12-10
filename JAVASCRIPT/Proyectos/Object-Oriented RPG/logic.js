// Modelo orientado a objetos para combate por turnos con invariantes estrictas
(function (root) {
  "use strict";

  // Define la clase Personaje para modelar entidades, estado y comportamiento de forma encapsulada.
  class Personaje {
    constructor(nombre, vidaMax, ataque) {
      // Normaliza el texto en cleanName mediante String(nombre || "").trim().
      const cleanName = String(nombre || "").trim();
      // Valida la ausencia o falsedad de cleanName) throw new Error("El nombre del pe para cortar el flujo de forma segura.
      if (!cleanName) throw new Error("El nombre del personaje es obligatorio.");
      // Valida la ausencia o falsedad de Number.isFinite(vidaMax) || vidaMax <= 0) th para cortar el flujo de forma segura.
      if (!Number.isFinite(vidaMax) || vidaMax <= 0) throw new Error("La vida máxima debe ser > 0.");
      // Valida la ausencia o falsedad de Number.isFinite(ataque) || ataque < 0) throw para cortar el flujo de forma segura.
      if (!Number.isFinite(ataque) || ataque < 0) throw new Error("El ataque debe ser >= 0.");

      this.nombre = cleanName;
      this.vidaMax = vidaMax;
      this.vida = vidaMax;
      this.ataque = ataque;
      this.pociones = 2;
    }

    estaVivo() {
      // Retorna this.vida > 0 como salida de la función actual.
      return this.vida > 0;
    }

    recibirDanio(cantidad) {
      // Valida la ausencia o falsedad de Number.isFinite(cantidad) || cantidad < 0 para cortar el flujo de forma segura.
      if (!Number.isFinite(cantidad) || cantidad < 0) {
        // Propaga el error (new Error("El daño debe ser un número >= 0.")) para que lo capture el bloque try/catch superior.
        throw new Error("El daño debe ser un número >= 0.");
      }
      this.vida = Math.max(0, this.vida - cantidad);
      // Retorna this.vida como salida de la función actual.
      return this.vida;
    }

    atacar(objetivo) {
      // Valida la ausencia o falsedad de this.estaVivo() || !objetivo.estaVivo( para cortar el flujo de forma segura.
      if (!this.estaVivo() || !objetivo.estaVivo()) {
        // Propaga el error (new Error("El combate ya terminó.")) para que lo capture el bloque try/catch superior.
        throw new Error("El combate ya terminó.");
      }
      objetivo.recibirDanio(this.ataque);
      // Retorna `${this.nombre} golpea a ${objetivo.nombre} por ${th… como salida de la función actual.
      return `${this.nombre} golpea a ${objetivo.nombre} por ${this.ataque} de daño.`;
    }

    curar() {
      // Valida la ausencia o falsedad de this.estaVivo()) throw new Error("Un persona para cortar el flujo de forma segura.
      if (!this.estaVivo()) throw new Error("Un personaje derrotado no puede curarse.");
      // Evalúa la condición (this.pociones <= 0) throw new Error("No quedan pocio…) para decidir la rama de ejecución.
      if (this.pociones <= 0) throw new Error("No quedan pociones.");
      this.pociones -= 1;
      // Inicializa cura con el valor 25 (referencia inmutable) en Object-Oriented RPG.
      const cura = 25;
      this.vida = Math.min(this.vidaMax, this.vida + cura);
      // Retorna `${this.nombre} usa poción (+${cura} HP).` como salida de la función actual.
      return `${this.nombre} usa poción (+${cura} HP).`;
    }
  }

  // Constante api: construye el objeto de configuración o estado para Object-Oriented RPG.
  const api = { Personaje };
  // Verifica el tipo en tiempo de ejecución (typeof module !== "undefined" && module.exports) para evitar errores de tipo.
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.RpgLogic = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
// Exportación dual para navegador y Node.js
