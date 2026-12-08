import fs from 'node:fs';
import {
    paraCentavos,
    calcularGorjeta,
    formatarReais,
    lerValor
} from '../regras/conta.js';

import pc from 'picocolors';

const texto = fs.readFileSync('src/data/conta.json', 'utf-8');
const conta = JSON.parse(texto);

console.log(pc.yellow('Racha-conta:'), conta.restaurante);
console.log('Pessoas na mesa:', conta.pessoas);
console.log('Itens na conta:', conta.itens.length);

console.table(conta.itens);

const subtotal = conta.itens.reduce(
    (total, item) => total + item.preco * item.quantidade,
    0
);

// Valor digitado no terminal
const valorDigitado = process.argv.slice(2).join(' ');

const subtotalCentavos = valorDigitado
    ? lerValor(valorDigitado)
    : paraCentavos(subtotal);

const gorjetaCentavos = calcularGorjeta(
    subtotalCentavos,
    conta.gorjeta
);

const totalCentavos = subtotalCentavos + gorjetaCentavos;

console.log('Subtotal:', formatarReais(subtotalCentavos));

console.log(
    `Gorjeta (${conta.gorjeta}%):`,
    formatarReais(gorjetaCentavos)
);

console.log('Total:', formatarReais(totalCentavos));

const parte = Math.floor(totalCentavos / conta.pessoas);
const sobra = totalCentavos % conta.pessoas;

console.log('Cada pessoa paga:', formatarReais(parte));
console.log('Centavos que sobram:', sobra);