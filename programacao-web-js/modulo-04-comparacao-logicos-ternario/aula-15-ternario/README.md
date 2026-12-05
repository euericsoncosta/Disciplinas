# Aula 15 – Operador ternário

**Módulo 04 · Comparação, lógicos e ternário**

## Objetivo

Usar o operador ternário para escolher entre dois valores a partir de uma condição, com comparação e com operadores lógicos.

## Conceito

- **Sintaxe:** `condição ? valorSeVerdadeiro : valorSeFalso`
- Se a condição for `true`, o resultado é o valor depois do `?`. Se for `false`, é o valor depois do `:`.
- **Com comparação:** `idade >= 16 ? "Pode votar" : "Ainda não pode votar"`
- **Com lógicos:** `nota >= 6 && frequencia >= 75 ? "Aprovado" : "Reprovado"`
- **Par ou ímpar:** um número é par quando o resto da divisão por 2 é zero: `numero % 2 === 0 ? "par" : "ímpar"`.
- O ternário **escolhe um valor**. Ele é ótimo para decisões curtas, com duas saídas. Decisões maiores ficam para o `if`, no próximo módulo.

```js
let idade = 16;
let mensagem = idade >= 16 ? "Pode votar" : "Ainda não pode votar";
document.getElementById("resultado").textContent = mensagem;   // Pode votar
```

## Passo a passo

1. Abra a pasta `aula-15-ternario` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. No `script.js`, faça os passos 1 a 4.
3. No passo 5, teste cada caso trocando o valor da variável e atualizando a página.

## Resultado esperado na página

| Caixa (id) | Com os valores do roteiro | Teste do passo 5 |
|---|---|---|
| `voto` | `Pode votar` | idade 15: `Ainda não pode votar` |
| `parImpar` | `47 é ímpar` | numero 48: `48 é par` |
| `situacaoAluno` | `Aprovado` | nota 5: `Reprovado` |
| `descontoCompra` | `Desconto: 10%` | 50 sem cupom: `Desconto: 0%`; 50 com cupom: `Desconto: 10%` |

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Console: `Uncaught SyntaxError: Unexpected token ';'` | Faltou a parte do `:` (o valor para quando a condição é falsa). O ternário precisa das duas. |
| Aparece sempre o mesmo texto, para qualquer valor | A condição foi escrita com `=` (guardar) em vez de `===` (comparar). |
| `48 é ímpar` | A condição do par foi invertida, ou os dois valores foram trocados de lugar. |
