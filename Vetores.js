const leia = require("readline-sync");

vetor = [2, 5, 1, 3, 4, 9, 7, 8, 10, 6];
let procurar = leia.questionInt("Digite um numero: ");
let local = -1;

for (i = 0; i < vetor.length; i++) {
    if (vetor [i] === procurar) {
        local = i;
        break;
    }
}

if (local !== -1) {
    console.log("Numero encontrado na poisção: ", local);
} else {
    console.log("Não foi encontrado!");
}