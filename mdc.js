// Função para calcular o Máximo Divisor Comum (MDC)
function calcularMDC(a, b) {
    while (b !== 0) {
        let resto = a % b;
        a = b;
        b = resto;
    }
    return a;
}

// Teste da função
const num1 = 24;
const num2 = 36;
console.log(`O MDC entre ${num1} e ${num2} é: ${calcularMDC(num1, num2)}`);

module.exports = { calcularMDC };