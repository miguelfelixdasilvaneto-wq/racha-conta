import fs from 'node:fs';
import {
    paraCentavos,
    calcularGorjeta,
    formatarReais,
    lerValor,
    lerPessoas
} from '../regras/conta.js';

import pc from 'picocolors';

const texto = fs.readFileSync('src/data/conta.json', 'utf-8');
const conta = JSON.parse(texto);

console.log(pc.yellow('Racha-conta:'), conta.restaurante);
console.log('Itens na conta:', conta.itens.length);

console.table(conta.itens);

const subtotal = conta.itens.reduce(
    (total, item) => total + item.preco * item.quantidade,
    0
);

const argumentos = process.argv.slice(2);

const subtotalCentavos = argumentos.length >= 1
    ? lerValor(argumentos[0])
    : paraCentavos(subtotal);

const pessoas = argumentos.length >= 2
    ? lerPessoas(argumentos[1])
    : lerPessoas(String(conta.pessoas));

if (subtotalCentavos === null) {
    console.log(pc.red('Erro: valor digitado inválido.'));
} else if (pessoas === null) {
    console.log(pc.red('Erro: quantidade de pessoas inválida.'));
} else {
    const gorjetaCentavos = calcularGorjeta(
        subtotalCentavos,
        conta.gorjeta
    );

    const totalCentavos = subtotalCentavos + gorjetaCentavos;

    console.log('Pessoas na mesa:', pessoas);
    console.log('Subtotal:', formatarReais(subtotalCentavos));
    console.log(`Gorjeta (${conta.gorjeta}%):`, formatarReais(gorjetaCentavos));
    console.log('Total:', formatarReais(totalCentavos));

    const parte = Math.floor(totalCentavos / pessoas);
    const sobra = totalCentavos % pessoas;

    console.log('Cada pessoa paga:', formatarReais(parte));
    console.log('Centavos que sobram:', sobra);
}