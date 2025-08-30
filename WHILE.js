const leia = require("readline-sync");

let contador_menor21 = 0;
let contador_maior50 = 0;

while (true) { // Loop infinito, parar apenas com break
    let idade = leia.questionInt("Digite a idade: ");

    if (idade < 0) { // Parar o loop se a idade for negativa
        break;
    }

    if (idade < 21) {
        contador_menor21++; // Incrementa contador de menores de 21
    } else if (idade > 50) {
        contador_maior50++; // Incrementa contador de maiores de 50
    }
}

// Mostrar o resultado após o loop terminar
console.log("Total de pessoas com menos de 21: " + contador_menor21);
console.log("Total de pessoas com mais de 50 anos: " + contador_maior50);
