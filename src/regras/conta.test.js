
import {
    paraCentavos,
    calcularGorjeta,
    formatarReais,
    lerValor,
    lerPessoas,
    somarItens,
    dividirConta,
    formatarDataHora,
    montarRecibo
} from '../regras/conta.js';

describe('Testes das funções da conta', () => {

    test.each([
        [10, 1000],
        [25.50, 2550],
        [187.50, 18750]
    ])('paraCentavos(%s) deve retornar %s', (reais, esperado) => {
        expect(paraCentavos(reais)).toBe(esperado);
    });

    test.each([
        [10000, 10, 1000],
        [20000, 10, 2000],
        [15000, 15, 2250]
    ])('calcularGorjeta(%s, %s) deve retornar %s', (subtotal, percentual, esperado) => {
        expect(calcularGorjeta(subtotal, percentual)).toBe(esperado);
    });

    test.each([
        [1000, 'R$ 10,00'],
        [2550, 'R$ 25,50'],
        [18750, 'R$ 187,50']
    ])('formatarReais(%s) deve retornar %s', (centavos, esperado) => {
        expect(formatarReais(centavos)).toBe(esperado);
    });

    test.each([
        ['R$ 187,50', 18750],
        ['187,5', 18750],
        ['187.50', 18750],
        ['abc', null]
    ])('lerValor(%s) deve retornar %s', (texto, esperado) => {
        expect(lerValor(texto)).toBe(esperado);
    });

    test.each([
        ['4', 4],
        ['1', 1],
        ['0', null],
        ['-2', null],
        ['abc', null],
        ['2.5', null]
    ])('lerPessoas(%s) deve retornar %s', (texto, esperado) => {
        expect(lerPessoas(texto)).toBe(esperado);
    });

    test('somarItens deve somar os preços dos itens', () => {
        const itens = [
            { preco: 10, quantidade: 2 },
            { preco: 5, quantidade: 1 },
            { preco: 7.50, quantidade: 2 }
        ];

        expect(somarItens(itens)).toBe(4000);
    });

    test('dividirConta deve dividir igualmente', () => {
        expect(dividirConta(3000, 3)).toEqual([1000, 1000, 1000]);
    });

    test('dividirConta deve distribuir os centavos que sobram', () => {
        expect(dividirConta(1000, 3)).toEqual([334, 333, 333]);
    });

    test('formatarDataHora deve formatar uma data fixa', () => {
        const data = new Date(2026, 11, 8, 10, 30);

        expect(formatarDataHora(data)).toBe('08/12/2026, 10:30:00');
    });

    test('montarRecibo deve gerar o recibo corretamente', () => {
        const data = new Date(2026, 11, 8, 10, 30);

        const recibo = montarRecibo({
            restaurante: 'Cantina Bella Nonna',
            subtotal: 18750,
            gorjeta: 1875,
            total: 20625,
            pessoas: 4,
            partes: [5157, 5156, 5156, 5156],
            data
        });

        expect(recibo).toContain('Cantina Bella Nonna');
        expect(recibo).toContain('08/12/2026, 10:30:00');
        expect(recibo).toContain('R$ 206,25');
    });

});
