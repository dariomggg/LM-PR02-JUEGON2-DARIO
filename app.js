const tabButtons = document.querySelectorAll(".tab-button");
const panels = document.querySelectorAll(".panel");

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const tabDestino = button.dataset.tab;

    tabButtons.forEach((btn) => btn.classList.remove("active"));
    panels.forEach((panel) => panel.classList.remove("active"));

    button.classList.add("active");
    document.getElementById(tabDestino).classList.add("active");
  });
});

const btnPiedra = document.getElementById("btnPiedra");
const btnPapel = document.getElementById("btnPapel");
const btnTijera = document.getElementById("btnTijera");
const btnReiniciarPPT = document.getElementById("btnReiniciarPPT");

const eleccionJugador = document.getElementById("eleccionJugador");
const eleccionMaquina = document.getElementById("eleccionMaquina");
const mensajePPT = document.getElementById("mensajePPT");

const totalPPT = document.getElementById("totalPPT");
const ganadasPPT = document.getElementById("ganadasPPT");
const perdidasPPT = document.getElementById("perdidasPPT");
const empatadasPPT = document.getElementById("empatadasPPT");
const listaHistorialPPT = document.getElementById("listaHistorialPPT");

function ObtenerJugada() {
  const opciones = ["Piedra", "Papel", "Tijera"];
  const inicioAleatorio = Math.random(Math.random() * opciones.length);
  return opciones[inicioAleatorio];
}

function calcularResultado(juegoJugador, juegoMaquina) {
  if (juegoJugador === juegoMaquina) {
    return "Ha sido un empate";
  }


if (
  (juegoJugador === "Tijera" && juegoMaquina === "Piedra") 
  (juegoJugador === "Papel" && juegoMaquina === "Piedra")
  (juegoJugador === "Tijera" && juegoMaquina === "Papel")
) 
{
  return "Has ganado";
}
  return "Has perdido";
}

function mostrarResultado(juegoJugador, juegoMaquina, resultado) {
  elegirJugador.textContent = juegoJugador;
  elegirMaquina.textContent = juegoMaquina;
}

if (resultado === "Ganada") {
  mensajePPT.textContent = "El ganador ha sido el jugador";
} else if (resultado === "Perdida") {
  mensajePPT.textContent = "El ganador ha sido la maquina";
} else {
  mensajePPT.textContent = "La partida ha sido un empate";
}

function mostrarEstadisticas() {
  let ganadas = 0;
  let perdidas = 0;
  let empates = 0;
}

