const { somarMultiplos } = require('./somarMultiplos');

describe('Testes da Atividade 3 - Somar Múltiplos de 5 ou 7', () => {
    it('deve retornar o valor exato da soma dos múltiplos abaixo de 1000', () => {
        expect(somarMultiplos()).toBe(156361);
    });

    it('deve retornar um valor do tipo número', () => {
        expect(typeof somarMultiplos()).toBe('number');
    });
});