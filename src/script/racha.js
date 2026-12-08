import fs from 'node:fs';
import {
    paraCentavos,
    calcularGorjeta,
    formatarReais,
    lerValor,
    lerPessoas,
    somarItens,
    dividirConta
} from '../regras/conta.js';

import pc from 'picocolors';

const texto = fs.readFileSync('src/data/conta.json', 'utf-8');
const conta = JSON.parse(texto);

console.log(pc.yellow('Racha-conta:'), conta.restaurante);
console.log('Itens na conta:', conta.itens.length);

console.table(conta.itens);

const argumentos = process.argv.slice(2);

const subtotalCentavos = argumentos.length >= 1
    ? lerValor(argumentos[0])
    : somarItens(conta.itens);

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

    const partes = dividirConta(totalCentavos, pessoas);

    console.log('\nParte de cada pessoa:');

    for (let i = 0; i < partes.length; i++) {
        console.log(`Pessoa ${i + 1}: ${formatarReais(partes[i])}`);
    }
}