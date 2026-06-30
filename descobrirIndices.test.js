const { descobrirIndices } = require('./descobrirIndices');

describe('Testes da Atividade 2 - Descobrir Índices (Maior e Menor)', () => {
    it('deve retornar os índices corretos do maior e menor valor em um array padrão', () => {
        const numeros = [15, 3, 9, 27, 4, 11];
        expect(descobrirIndices(numeros)).toEqual({ indiceMaior: 3, indiceMenor: 1 });
    });

    it('deve retornar "Array vazio" se a lista passada estiver sem elementos', () => {
        expect(descobrirIndices([])).toBe("Array vazio");
    });

    it('deve retornar índice 0 para ambos se o array tiver apenas um elemento', () => {
        expect(descobrirIndices([42])).toEqual({ indiceMaior: 0, indiceMenor: 0 });
    });
});