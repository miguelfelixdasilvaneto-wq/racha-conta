import {
  paraCentavos,
  calcularGorjeta,
  formatarReais,
  lerValor,
  lerPessoas,
  somarItens,
  dividirConta
} from './conta.js';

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

});