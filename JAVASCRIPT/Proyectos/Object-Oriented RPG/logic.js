// Modelo orientado a objetos para combate por turnos con invariantes estrictas
(function (root) {
  "use strict";

  // Define la clase Personaje para modelar entidades, estado y comportamiento de forma encapsulada.
  class Personaje {
    constructor(nombre, vidaMax, ataque) {
      // Prepara cleanName con el valor derivado de String(nombre || "").trim().
      const cleanName = String(nombre || "").trim();
      // Corta la ejecución temprana si falta cleanName) throw new Error("El nombre d para evitar referencias nulas.
      if (!cleanName) throw new Error("El nombre del personaje es obligatorio.");
      // Corta la ejecución temprana si falta Number.isFinite(vidaMax) || vidaMax <=  para evitar referencias nulas.
      if (!Number.isFinite(vidaMax) || vidaMax <= 0) throw new Error("La vida máxima debe ser > 0.");
      // Corta la ejecución temprana si falta Number.isFinite(ataque) || ataque < 0)  para evitar referencias nulas.
      if (!Number.isFinite(ataque) || ataque < 0) throw new Error("El ataque debe ser >= 0.");

      this.nombre = cleanName;
      this.vidaMax = vidaMax;
      this.vida = vidaMax;
      this.ataque = ataque;
      this.pociones = 2;
    }

    estaVivo() {
      // Entrega this.vida > 0 al invocador.
      return this.vida > 0;
    }

    recibirDanio(cantidad) {
      // Corta la ejecución temprana si falta Number.isFinite(cantidad) || cantidad < para evitar referencias nulas.
      if (!Number.isFinite(cantidad) || cantidad < 0) {
        // Lanza una excepción controlada para interrumpir el flujo con un diagnóstico claro.
        throw new Error("El daño debe ser un número >= 0.");
      }
      this.vida = Math.max(0, this.vida - cantidad);
      // Entrega this.vida al invocador.
      return this.vida;
    }

    atacar(objetivo) {
      // Corta la ejecución temprana si falta this.estaVivo() || !objetivo.estaVivo( para evitar referencias nulas.
      if (!this.estaVivo() || !objetivo.estaVivo()) {
        // Lanza una excepción controlada para interrumpir el flujo con un diagnóstico claro.
        throw new Error("El combate ya terminó.");
      }
      objetivo.recibirDanio(this.ataque);
      // Entrega `${this.nombre} golpea a ${objetivo.nombre}  al invocador.
      return `${this.nombre} golpea a ${objetivo.nombre} por ${this.ataque} de daño.`;
    }

    curar() {
      // Corta la ejecución temprana si falta this.estaVivo()) throw new Error("Un pe para evitar referencias nulas.
      if (!this.estaVivo()) throw new Error("Un personaje derrotado no puede curarse.");
      // Bifurca la lógica cuando se cumple (this.pociones <= 0) throw new Error("No qued).
      if (this.pociones <= 0) throw new Error("No quedan pociones.");
      this.pociones -= 1;
      // Valor numérico inicial cura (25) usado como punto de partida o límite.
      const cura = 25;
      this.vida = Math.min(this.vidaMax, this.vida + cura);
      // Entrega `${this.nombre} usa poción (+${cura} HP).` al invocador.
      return `${this.nombre} usa poción (+${cura} HP).`;
    }
  }

  // Constante api: construye el objeto de configuración o estado para Object-Oriented RPG.
  const api = { Personaje };
  // Compara valor y tipo sin coerción implícita (typeof module !== "undefined" && module.expo).
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.RpgLogic = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
// Exportación dual para navegador y Node.js
