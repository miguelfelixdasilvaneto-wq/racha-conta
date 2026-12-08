export function paraCentavos(REAIS) {
    return Math.round(REAIS * 100);
}

export function calcularGorjeta(subtotal, percentual = 10) {
    return Math.round(subtotal * percentual / 100);
}

export function formatarReais(centavos) {
    const REAIS = centavos / 100;
    return `R$ ${REAIS.toFixed(2).replace('.', ',')}`;
}

export function lerValor(texto) {
    const valor = texto
        .replace('R$', '')
        .trim()
        .replace(',', '.');

    const numero = Number(valor);

    if (!Number.isFinite(numero)) {
        return null;
    }

    return paraCentavos(numero);
}export function lerPessoas(texto) {
    const pessoas = Number(texto);

    if (!Number.isInteger(pessoas) || pessoas <= 0) {
        return null;
    }

    return pessoas;
}