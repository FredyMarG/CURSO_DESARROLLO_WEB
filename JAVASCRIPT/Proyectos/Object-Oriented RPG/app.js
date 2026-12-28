/* Object-Oriented RPG: adaptador DOM preparado para practicar la clase Personaje.
 * Depende de logic.js y de los elementos semánticos index.html; no exige DOM en la evaluación de Fundamentos. */
"use strict";
(() => {
  const { Personaje } = window.RpgLogic; // Utiliza el modelo único de dominio.
  let hero, enemy; // Se crean nuevas instancias al iniciar y reiniciar.
  const by = id => document.getElementById(id); // Identificadores declarados en HTML.
  const logEl = by("battleLog"); // Historial de acciones accesible en orden cronológico.
  const result = by("battleStatus"); // Estado terminal o turno actual.
  const btnAttack = by("btnAttack"); // Acción de atacar.
  const btnHeal = by("btnHeal"); // Acción de curar con poción.
  const btnReset = by("btnReset"); // Siempre permite iniciar otro combate.
  function addLog(message) {
    const entry = document.createElement("li"); // Una entrada semántica por acción real.
    entry.textContent = message; // Los nombres y mensajes son texto seguro.
    logEl.append(entry); // Las nuevas entradas aparecen al final, compatible con role=log.
    logEl.scrollTop = logEl.scrollHeight; // Mantiene el último turno visible sin mover el foco de teclado.
  }
  function render() {
    const heroBar = by("heroHpBar"), enemyBar = by("enemyHpBar"); // Progress nativo expresa vida numérica, sin estilos inline.
    heroBar.max = hero.vidaMax; heroBar.value = hero.vida; // La plataforma dibuja el porcentaje y expone el valor.
    enemyBar.max = enemy.vidaMax; enemyBar.value = enemy.vida;
    by("heroStats").textContent = "HP: " + hero.vida + "/" + hero.vidaMax + " · Ataque: " + hero.ataque + " · Pociones: " + hero.pociones;
    by("enemyStats").textContent = "HP: " + enemy.vida + "/" + enemy.vidaMax + " · Ataque: " + enemy.ataque;
    const ended = !hero.estaVivo() || !enemy.estaVivo(); // Solo hay turno si ambos siguen vivos.
    btnAttack.disabled = ended; // Un resultado terminal impide otros ataques.
    btnHeal.disabled = ended || hero.pociones <= 0; // No habilita curación si no hay consumibles.
    result.textContent = !hero.estaVivo() ? "Derrota. Reinicia el combate." : !enemy.estaVivo() ? "Victoria. Reinicia para otro combate." : "Tu turno.";
  }
  function init() {
    hero = new Personaje("Heroína", 100, 22); // Valores iniciales reproducibles.
    enemy = new Personaje("Bug Ancestral", 90, 16);
    logEl.replaceChildren(); // Reinicia únicamente las entradas de la batalla.
    addLog("Comienza el combate por turnos.");
    render(); // Estado inicial y controles habilitados.
  }
  function turn(button, player) {
    if (button.disabled) return; // También protege llamadas originadas por código.
    try {
      addLog(player()); // El modelo devuelve el cambio de vida realmente aplicado.
      if (enemy.estaVivo() && hero.estaVivo()) addLog(enemy.atacar(hero)); // Solo hay respuesta enemiga si la batalla continúa.
    } catch (error) {
      addLog("Error: " + error.message); // Una acción inválida no otorga un turno adicional.
    }
    render(); // Actualiza progreso, mensajes y controles según estado actual.
    if (button.disabled) (btnAttack.disabled ? btnReset : btnAttack).focus(); // Recupera foco cuando desaparece una acción habilitada.
  }
  btnAttack.addEventListener("click", () => turn(btnAttack, () => hero.atacar(enemy))); // Inicia el turno de ataque.
  btnHeal.addEventListener("click", () => turn(btnHeal, () => hero.curar())); // Inicia un turno consumiendo una poción.
  btnReset.addEventListener("click", () => { init(); btnReset.focus(); }); // El reinicio no desplaza el foco arbitrariamente.
  init(); // Render inicial sin acciones del estudiante ni persistencia.
})();
