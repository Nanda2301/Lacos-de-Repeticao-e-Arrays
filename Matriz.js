const leia = require("readline-sync");

//Cria uma matriz 3x3 vazia
let matriz = [];

//Ler os elementos da matriz
for (let i = 0; i < 3; i++) {
    matriz[i] = []; // cria uma linha
    for (let j = 0; j < 3; j++) {
        matriz[i][j] = leia.questionInt(`Digite o elemento [${i}][${j}]: `);
    }
}

//Isso vai armazenar somas
let somaPrincipal = 0;
let somaSecundario = 0;

console.log("Diagonal Principal: ");
for (let i = 0; i < 3; i++) {
    console.log(matriz[i][i]);
    somaPrincipal += matriz[i][i];
}

console.log("Diagonal Secundária: ");
for (let i = 0; i < 3; i++) {
    console.log(matriz[i][2 - i]);
    somaSecundario += matriz[i][2 - i];
}

//Mostrar as somas
console.log("Soma da diagonal principal: " + somaPrincipal);
console.log("Soma da diagonal secundária: " + somaSecundario);
