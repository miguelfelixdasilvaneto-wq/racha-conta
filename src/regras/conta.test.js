import {
  paraCentavos,
  calcularGorjeta,
  formatarReais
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
    [1000, 'R$ 10.00'],
    [2550, 'R$ 25.50'],
    [18750, 'R$ 187.50']
  ])('formatarReais(%s) deve retornar %s', (centavos, esperado) => {
    expect(formatarReais(centavos)).toBe(esperado);
  });

});