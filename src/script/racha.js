import fs from 'node:fs';
import {
    paraCentavos,
    calcularGorjeta,
    formatarReais,
    lerValor,
    lerPessoas,
    somarItens,
    dividirConta,
    montarRecibo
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
    const partes = dividirConta(totalCentavos, pessoas);

    const recibo = montarRecibo({
        restaurante: conta.restaurante,
        subtotal: subtotalCentavos,
        gorjeta: gorjetaCentavos,
        total: totalCentavos,
        pessoas,
        partes
    });

    console.log('\n' + recibo);
}