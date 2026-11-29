// Modelo orientado a objetos para combate por turnos con invariantes estrictas
(function (root) {
  "use strict";

  class Personaje {
    constructor(nombre, vidaMax, ataque) {
      const cleanName = String(nombre || "").trim();
      if (!cleanName) throw new Error("El nombre del personaje es obligatorio.");
      if (!Number.isFinite(vidaMax) || vidaMax <= 0) throw new Error("La vida máxima debe ser > 0.");
      if (!Number.isFinite(ataque) || ataque < 0) throw new Error("El ataque debe ser >= 0.");

      this.nombre = cleanName;
      this.vidaMax = vidaMax;
      this.vida = vidaMax;
      this.ataque = ataque;
      this.pociones = 2;
    }

    estaVivo() {
      return this.vida > 0;
    }

    recibirDanio(cantidad) {
      if (!Number.isFinite(cantidad) || cantidad < 0) {
        throw new Error("El daño debe ser un número >= 0.");
      }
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
