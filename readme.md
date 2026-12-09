
# Racha Conta

Aplicação desenvolvida para dividir a conta de um restaurante entre as pessoas da mesa, calcular a gorjeta e distribuir os centavos restantes.

## Tecnologias utilizadas

- JavaScript
- Node.js
- Jest
- Babel
- Picocolors

## Como instalar

```bash
npm install
```

## Como executar

```bash
npm run racha
```

Para informar o valor da conta e a quantidade de pessoas:

```bash
npm run racha -- "187,50" 4
```

## Como executar os testes

```bash
npm test
```

O projeto possui 24 testes automatizados.

## Funcionalidades

- Soma dos itens da conta.
- Cálculo automático da gorjeta.
- Divisão da conta entre as pessoas.
- Distribuição dos centavos restantes.
- Validação dos valores informados.
- Geração de recibo com data e horário.

## Exemplo de recibo

```text
===== RECIBO =====
Cantina Bella Nonna
Subtotal: R$ 187,50
Gorjeta: R$ 18,75
Total: R$ 206,25
Pessoas: 4

Divisão:
Pessoa 1: R$ 51,57
Pessoa 2: R$ 51,56
Pessoa 3: R$ 51,56
Pessoa 4: R$ 51,56
==================
```

## Autor

Miguel
