/* Object-Oriented RPG: dominio de personajes sin UI ni bibliotecas.
 * Responsabilidades: representar vida, ataque, cura y nivel de derrota; nunca modificar el DOM.
 * Exportación dual: navegador para la demostración, CommonJS para pruebas auxiliares. */
(function (root) {
  "use strict";
  // Cada instancia conserva atributos independientes y métodos que protegen sus invariantes.
  class Personaje {
    constructor(nombre, vidaMax, ataque) {
      const cleanName = typeof nombre === "string" ? nombre.trim() : ""; // Un nombre vacío o de otro tipo no identifica un personaje.
      if (!cleanName) throw new Error("El nombre del personaje es obligatorio.");
      if (!Number.isFinite(vidaMax) || vidaMax <= 0) throw new Error("La vida máxima debe ser > 0."); // Permite vida positiva finita, no Infinity.
      if (!Number.isFinite(ataque) || ataque < 0) throw new Error("El ataque debe ser >= 0."); // El daño no puede curar a un enemigo.
      this.nombre = cleanName; // Nombre para mensajes, no se interpreta como HTML.
      this.vidaMax = vidaMax; // Límite superior de la vida.
      this.vida = vidaMax; // Personaje recién creado comienza sano.
      this.ataque = ataque; // Daño nominal de sus golpes.
      this.pociones = 2; // Dos usos disponibles; no se repone hasta reiniciar.
    }
    estaVivo() {
      return this.vida > 0; // Cero representa derrota y bloquea nuevas acciones.
    }
    recibirDanio(cantidad) {
      if (!Number.isFinite(cantidad) || cantidad < 0) throw new Error("El daño debe ser un número >= 0."); // Rechaza daño inválido sin alterar el estado.
      this.vida = Math.max(0, this.vida - cantidad); // Recorta el golpe al mínimo cero sin valores negativos.
      return this.vida; // Devuelve el estado confirmado tras recibir el golpe.
    }
    atacar(objetivo) {
      if (!(objetivo instanceof Personaje) || objetivo === this) throw new Error("El objetivo debe ser otro personaje."); // Evita métodos inexistentes y turnos contra uno mismo.
      if (!this.estaVivo() || !objetivo.estaVivo()) throw new Error("El combate ya terminó."); // Ningún derrotado actúa ni recibe nuevos turnos.
      const before = objetivo.vida; // Conserva vida anterior para medir daño efectivo.
      objetivo.recibirDanio(this.ataque); // Aplica la regla de vida mínima del objetivo.
      const effective = before - objetivo.vida; // El golpe final no descuenta más vida de la disponible.
      return this.nombre + " golpea a " + objetivo.nombre + " por " + effective + " de daño."; // Describe cambio real, no solo ataque nominal.
    }
    curar() {
      if (!this.estaVivo()) throw new Error("Un personaje derrotado no puede curarse.");
      if (this.pociones <= 0) throw new Error("No quedan pociones."); // Bloquea la tercera carga.
      this.pociones -= 1; // Una acción de curación consume una poción, incluso si el personaje no está herido.
      const before = this.vida; // Distingue la capacidad nominal de la recuperación real.
      const cura = 25; // Cada poción puede recuperar como máximo 25 puntos de vida.
      this.vida = Math.min(this.vidaMax, this.vida + cura); // Nunca supera la vida máxima.
      return this.nombre + " usa poción (+" + (this.vida - before) + " HP)."; // Si quedaban 5 puntos o ninguno, anuncia 5 o 0.
    }
  }
  const api = { Personaje }; // Mantiene el contrato previo de la clase.
  if (typeof module !== "undefined" && module.exports) module.exports = api; // Uso auxiliar en pruebas.
  else root.RpgLogic = api; // Uso en el navegador sin importar paquetes.
})(typeof globalThis !== "undefined" ? globalThis : this);
