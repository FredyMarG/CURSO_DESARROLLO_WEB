// Modelo orientado a objetos para combate por turnos con invariantes estrictas
(function (root) {
  "use strict";

  // Define la clase Personaje para modelar entidades, estado y comportamiento de forma encapsulada.
  class Personaje {
    constructor(nombre, vidaMax, ataque) {
      // Declara la constante cleanName con su valor inicial para utilizarla en este bloque lógico.
      const cleanName = String(nombre || "").trim();
      // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
      if (!cleanName) throw new Error("El nombre del personaje es obligatorio.");
      // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
      if (!Number.isFinite(vidaMax) || vidaMax <= 0) throw new Error("La vida máxima debe ser > 0.");
      // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
      if (!Number.isFinite(ataque) || ataque < 0) throw new Error("El ataque debe ser >= 0.");

      this.nombre = cleanName;
      this.vidaMax = vidaMax;
      this.vida = vidaMax;
      this.ataque = ataque;
      this.pociones = 2;
    }

    estaVivo() {
      // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
      return this.vida > 0;
    }

    recibirDanio(cantidad) {
      // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
      if (!Number.isFinite(cantidad) || cantidad < 0) {
        // Lanza un error explícito para señalar una condición inválida al bloque llamador.
        throw new Error("El daño debe ser un número >= 0.");
      }
      this.vida = Math.max(0, this.vida - cantidad);
      // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
      return this.vida;
    }

    atacar(objetivo) {
      // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
      if (!this.estaVivo() || !objetivo.estaVivo()) {
        // Lanza un error explícito para señalar una condición inválida al bloque llamador.
        throw new Error("El combate ya terminó.");
      }
      objetivo.recibirDanio(this.ataque);
      // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
      return `${this.nombre} golpea a ${objetivo.nombre} por ${this.ataque} de daño.`;
    }

    curar() {
      // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
      if (!this.estaVivo()) throw new Error("Un personaje derrotado no puede curarse.");
      // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
      if (this.pociones <= 0) throw new Error("No quedan pociones.");
      this.pociones -= 1;
      // Declara la constante cura con su valor inicial para utilizarla en este bloque lógico.
      const cura = 25;
      this.vida = Math.min(this.vidaMax, this.vida + cura);
      // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
      return `${this.nombre} usa poción (+${cura} HP).`;
    }
  }

  // Declara la constante api con su valor inicial para utilizarla en este bloque lógico.
  const api = { Personaje };
  // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.RpgLogic = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
// Exportación dual para navegador y Node.js
