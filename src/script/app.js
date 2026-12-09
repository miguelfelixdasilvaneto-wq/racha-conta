
import {
    calcularGorjeta,
    lerValor,
    lerPessoas,
    somarItens,
    dividirConta,
    montarRecibo
} from '../regras/conta.js';

const restaurante = document.getElementById('restaurante');
const campoValor = document.getElementById('valor');
const campoPessoas = document.getElementById('pessoas');
const botaoCalcular = document.getElementById('calcular');
const mensagem = document.getElementById('mensagem');
const resultado = document.getElementById('resultado');

let conta;

async function carregarConta() {
    try {
        const resposta = await fetch('/src/data/conta.json');

        if (!resposta.ok) {
            throw new Error('Não foi possível carregar a conta.');
        }

        conta = await resposta.json();

        restaurante.textContent = conta.restaurante;
        campoValor.value = (somarItens(conta.itens) / 100)
            .toFixed(2)
            .replace('.', ',');
        campoPessoas.value = conta.pessoas;

    } catch (erro) {
        restaurante.textContent = 'Racha Conta';
        mensagem.textContent = erro.message;
    }
}

botaoCalcular.addEventListener('click', () => {
    mensagem.textContent = '';
    resultado.innerHTML = '';

    const subtotal = lerValor(campoValor.value);
    const pessoas = lerPessoas(campoPessoas.value);

    if (subtotal === null || subtotal <= 0) {
        mensagem.textContent = 'Digite um valor válido.';
        return;
    }

    if (pessoas === null) {
        mensagem.textContent = 'Digite uma quantidade válida de pessoas.';
        return;
    }

    const gorjeta = calcularGorjeta(
        subtotal,
        conta?.gorjeta ?? 10
    );

    const total = subtotal + gorjeta;
    const partes = dividirConta(total, pessoas);

    const recibo = montarRecibo({
        restaurante: conta?.restaurante ?? 'Racha Conta',
        subtotal,
        gorjeta,
        total,
        pessoas,
        partes
    });

    const pre = document.createElement('pre');
    pre.textContent = recibo;
    resultado.appendChild(pre);
});

carregarConta();
