
# Racha Conta 🍕

Aplicação desenvolvida para dividir a conta de um restaurante entre as pessoas da mesa, calcular a gorjeta e distribuir os centavos restantes.

O projeto possui uma aplicação em JavaScript com execução pelo terminal e uma interface web interativa.

## Tecnologias utilizadas

- JavaScript
- Node.js
- HTML5
- CSS3
- Vite
- Jest
- Babel
- Picocolors

## Como instalar

Instale as dependências do projeto:

```bash
npm install
```

## Como executar pelo terminal

```bash
npm run racha
```

Para informar o valor da conta e a quantidade de pessoas:

```bash
npm run racha -- "187,50" 4
```

## Como executar a interface web

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Depois, abra no navegador:

```text
http://localhost:5173/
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
- Interface web interativa.
- Preenchimento automático dos dados do restaurante.
- Cálculo da divisão diretamente pela página web.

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

## Interface web

A aplicação também possui uma interface web para realizar os cálculos de maneira simples e prática.

![Interface do Racha Conta](./screenshot.png)

## Autor

Miguel
