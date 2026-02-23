// Juego Piedra, Papel o Tijera

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("🎮 Bienvenido a Piedra, Papel o Tijera");
console.log("Escribe: piedra, papel o tijera");

rl.question("Tu elección: ", function(jugador) {

    jugador = jugador.toLowerCase();

    let opciones = ["piedra", "papel", "tijera"];
    let computadora = opciones[Math.floor(Math.random() * 3)];

    console.log("La computadora eligió:", computadora);

    if (jugador !== "piedra" && jugador !== "papel" && jugador !== "tijera") {
        console.log("Opción inválida");
    } 
    else if (jugador === computadora) {
        console.log("Empate!");
    } 
    else if (
        (jugador === "piedra" && computadora === "tijera") ||
        (jugador === "papel" && computadora === "piedra") ||
        (jugador === "tijera" && computadora === "papel")
    ) {
        console.log("¡Ganaste!");
    } 
    else {
        console.log("Perdiste!");
    }

    rl.close();
});