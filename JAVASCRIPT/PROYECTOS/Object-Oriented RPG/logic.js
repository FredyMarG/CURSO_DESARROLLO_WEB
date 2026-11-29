// Modelo orientado a objetos para combate por turnos
/**
 * Modelo POO del RPG por turnos (JS Junior)
 * Demuestra clases, encapsulamiento de HP e invariantes de combate.
 */
(function (root) {
  "use strict";

  class Personaje {
    constructor(nombre, vidaMax, ataque) {
      this.nombre = nombre;
      this.vidaMax = vidaMax;
      this.vida = vidaMax;
      this.ataque = ataque;
      this.pociones = 2;
    }

    estaVivo() {
      return this.vida > 0;
    }

    recibirDanio(cantidad) {
      if (!Number.isFinite(cantidad) || cantidad < 0) return 0;
      this.vida = Math.max(0, this.vida - cantidad);
      return this.vida;
    }

    atacar(objetivo) {
      if (!this.estaVivo() || !objetivo.estaVivo()) {
        throw new Error("El combate ya terminó.");
      }
      objetivo.recibirDanio(this.ataque);
      return `${this.nombre} golpea a ${objetivo.nombre} por ${this.ataque} de daño.`;
    }

    curar() {
      if (!this.estaVivo()) throw new Error("Un personaje derrotado no puede curarse.");
      if (this.pociones <= 0) throw new Error("No quedan pociones.");
      this.pociones -= 1;
      const cura = 25;
      this.vida = Math.min(this.vidaMax, this.vida + cura);
      return `${this.nombre} usa poción (+${cura} HP).`;
    }
  }

  const api = { Personaje };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.RpgLogic = api;
})(typeof globalThis !== "undefined" ? globalThis : this);

// Exportación dual para navegador y Node.js
