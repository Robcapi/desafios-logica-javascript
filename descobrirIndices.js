function descobrirIndices(array) {
    if (array.length === 0) return "Array vazio";

    let indiceMaior = 0;
    let indiceMenor = 0;

    for (let i = 1; i < array.length; i++) {
        if (array[i] > array[indiceMaior]) {
            indiceMaior = i;
        }
        if (array[i] < array[indiceMenor]) {
            indiceMenor = i;
        }
    }

    return { indiceMaior, indiceMenor };
}

// Teste da função
const numeros = [15, 3, 9, 27, 4, 11];
const resultado = descobrirIndices(numeros);

console.log(`Array analisado: [${numeros}]`);
console.log(`Índice do MAIOR valor (${numeros[resultado.indiceMaior]}): ${resultado.indiceMaior}`);
console.log(`Índice do MENOR valor (${numeros[resultado.indiceMenor]}): ${resultado.indiceMenor}`);

module.exports = { descobrirIndices };