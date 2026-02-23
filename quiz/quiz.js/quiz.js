const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let preguntas = [
    {
        pregunta: "¿Cuántos jugadores tiene un equipo en el campo?",
        respuesta: "11"
    },
    {
        pregunta: "¿Cada cuánto se juega un Mundial de fútbol?",
        respuesta: "4"
    },
    {
        pregunta: "¿Quién ganó el Mundial 2022?",
        respuesta: "argentina"
    },
    {
        pregunta: "¿En qué país se jugó el Mundial 2014?",
        respuesta: "brasil"
    },
    {
        pregunta: "¿Qué jugador es conocido como CR7?",
        respuesta: "cristiano ronaldo"
    }
];

let puntos = 0;
let indice = 0;

function hacerPregunta() {
    if (indice < preguntas.length) {
        rl.question(preguntas[indice].pregunta + " ", function(res) {
            
            if (res.toLowerCase() === preguntas[indice].respuesta) {
                console.log(" Correcto!");
                puntos++;
            } else {
                console.log(" Incorrecto. La respuesta era:", preguntas[indice].respuesta);
            }

            indice++;
            hacerPregunta();
        });
    } else {
        console.log("\n Juego terminado");
        console.log("Tu puntaje fue:", puntos, "de", preguntas.length);
        rl.close();
    }
}

hacerPregunta();