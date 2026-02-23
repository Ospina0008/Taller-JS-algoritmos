let cartas = [1,2,3,4,5,6,7,8,9,10,10,10,10];
let jugador  = 0;
let computadora = 1;
let puntosjugador = 0;
let puntoscomputadora = 0;
let turno = jugador;
let getcarta = () => {
    let carta = cartas[Math.floor(Math.random() * cartas.length)];
    return carta;
}
let suma = (carta) => {
    if (turno == jugador) {
        puntosjugador += carta;
    } else if (turno == computadora) {
        puntoscomputadora += carta;
    }
}
let mostrar = (puntos) => {
    if (turno == jugador) {
        console.log(`Jugador: ${puntos}`);
    } else if (turno == computadora) {
        console.log(`Computadora: ${puntos}`);
    }
}
if (turno == jugador) {
    let carta = getcarta();
    suma(carta);
    mostrar(puntosjugador);
}
let ronda = 1;
ronda++;
console.log ("ronda: " + ronda)
if (puntosjugador > 21) {
    console.log("Te pasaste de 21. Perdiste.");
}
let decision = "s";

while (decision === "s" && puntosjugador < 21) {

    let carta = getcarta();
    suma(carta);
    mostrar(puntosjugador);

    if (puntosjugador > 21) {
        console.log("Te pasaste de 21. Perdiste.");
        break;
    }
    decision = prompt("Quieres otra carta? (s/n)");
}
if (puntosjugador<=21) {
    turno = computadora;
    console.log("Turno de la computadora.");}

while (puntoscomputadora < 17) {
    let carta = getcarta();
    suma(carta);
    mostrar(puntoscomputadora);
}
if (puntoscomputadora> 21) {
    console.log("La computadora se pasó de 21. Ganaste.");
} else if (puntoscomputadora > puntosjugador) {
    console.log("La computadora gana.");    
}
else if (puntoscomputadora < puntosjugador) {
    console.log("Ganaste");
}
else if (puntosjugador == puntoscomputadora) {
    console.log("Empate, muy malo");
}
