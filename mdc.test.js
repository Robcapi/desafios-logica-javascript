const { calcularMDC } = require('./mdc');

describe('Testes da Atividade 1 - Calcular MDC', () => {
    it('deve calcular corretamente o MDC de dois números (caso padrão 24 e 36)', () => {
        expect(calcularMDC(24, 36)).toBe(12);
    });

    it('deve retornar o próprio divisor quando um número é múltiplo do outro', () => {
        expect(calcularMDC(10, 5)).toBe(5);
    });

    it('deve retornar 1 para números primos entre si', () => {
        expect(calcularMDC(7, 3)).toBe(1);
    });
});