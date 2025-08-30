const leia = require("readline-sync");

let soma = 0;

do {
    let numero = leia.questionInt("Digite um numero: ");

    if (numero === 0) { 
        break;
    } else if (numero > 0) {
        soma += numero; 
    }
} while (true);

console.log("A soma dos números positivos é: " + soma);

