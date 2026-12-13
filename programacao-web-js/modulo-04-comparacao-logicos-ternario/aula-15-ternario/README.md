# Aula 15 – Operador ternário

**Módulo 04 · Comparação, lógicos e ternário**

## Objetivo

Usar o operador ternário para escolher entre dois valores a partir de uma condição, com comparação e com operadores lógicos, usando valores que a pessoa digita.

## Conceito

- **Sintaxe:** `condição ? valorSeVerdadeiro : valorSeFalso`
- Se a condição for `true`, o resultado é o valor depois do `?`. Se for `false`, é o valor depois do `:`.
- **Com comparação:** `idade >= 16 ? "Pode votar" : "Ainda não pode votar"`
- **Com lógicos:** `nota >= 6 && frequencia >= 75 ? "Aprovado" : "Reprovado"`
- **Par ou ímpar:** um número é par quando o resto da divisão por 2 é zero: `numero % 2 === 0 ? "par" : "ímpar"`.
- O ternário **escolhe um valor**. Ele é ótimo para decisões curtas, com duas saídas. Decisões maiores ficam para o `if`, no próximo módulo.
- **Valores digitados:** `Number(prompt("pergunta", "valor sugerido"))` pergunta e já converte o texto em número (aula 09). Lembre: o `prompt` sempre devolve texto.

```js
let idade = Number(prompt("Digite sua idade em anos (exemplo 16):", "16"));
let mensagem = idade >= 16 ? "Pode votar" : "Ainda não pode votar";
document.getElementById("resultado").textContent = mensagem;   // Pode votar
```

## Passo a passo

1. Abra a pasta `aula-15-ternario` no VS Code e o `index.html` no navegador. Os resultados aparecem nas caixas da página; o console fica aberto (`F12`) para você ver erros.
2. No `script.js`, faça os passos 1 a 4, salvando (`Ctrl + S`) e clicando em **Executar** a cada passo. Nos passos 1, 2 e 3 uma janela de pergunta aparece: **OK** aceita o valor sugerido, ou apague e digite o seu.
3. No passo 5, **teste** cada ramo: clique em **Executar de novo** e digite os valores indicados. Os passos 4 e 5 também pedem trocar valores escritos no código.
4. O passo 4 mantém os valores no código (`valorCompra` e `temCupom`) porque o foco é o `||`.

## Resultado esperado na página

Aceitando os valores sugeridos (**OK** nas três janelas):

| Caixa (id) | Com os valores sugeridos | Teste do passo 5 |
|---|---|---|
| `voto` | `Pode votar` | idade 15: `Ainda não pode votar` |
| `parImpar` | `47 é ímpar` | número 48: `48 é par` |
| `situacaoAluno` | `Aprovado` | nota 5: `Reprovado` |
| `descontoCompra` | `Desconto: 10%` | 50 sem cupom: `Desconto: 0%`; 50 com cupom: `Desconto: 10%` |

Valores na fronteira (o que acontece no limite da condição):

| Entrada | Caixa | Resultado |
|---|---|---|
| idade 16 | `voto` | `Pode votar` |
| idade 15 | `voto` | `Ainda não pode votar` |
| nota 6 | `situacaoAluno` | `Aprovado` |
| nota 5.9 | `situacaoAluno` | `Reprovado` |

## Erros comuns na entrada

O programa ainda não sabe **validar** o que a pessoa digitou (isso vem com o `if`, na aula 17). Por isso, entradas fora do esperado dão resultados que parecem estranhos, **sem nenhuma mensagem de erro**:

| O que a pessoa faz | Caixa | O que aparece | Por quê |
|---|---|---|---|
| idade `16,5` (vírgula) | `voto` | `Ainda não pode votar` | `Number("16,5")` dá `NaN`; qualquer comparação com `NaN` é `false`. |
| idade `abc` | `voto` | `Ainda não pode votar` | `Number("abc")` também dá `NaN`. |
| idade vazia (**OK** sem digitar) | `voto` | `Ainda não pode votar` | O texto vazio vira `0`. |
| **Cancelar** na idade | `voto` | `Ainda não pode votar` | `null` vira `0` no `Number()`. |
| número `7,5` | `parImpar` | `NaN é ímpar` | `NaN % 2` não é `0`. |
| número vazio | `parImpar` | `0 é par` | O vazio vira `0`. |
| nota `7,5` (vírgula) | `situacaoAluno` | `Reprovado` | `NaN >= 6` é `false`: a nota 7,5 parece reprovada. Use ponto: `7.5`. |
| **Cancelar** na nota | `situacaoAluno` | `Reprovado` | `null` vira `0`. |

> **O programa parou de perguntar?** Foi a caixa de impedir novas janelas do Firefox (veja a [aula 05](../../modulo-02-variaveis-e-tipos/aula-05-variaveis/README.md#o-programa-parou-de-perguntar)). Feche a aba e abra a página de novo.

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Console: `SyntaxError: missing : in conditional expression` | Faltou a parte do `:` (o valor para quando a condição é falsa). O ternário precisa das duas. |
| `48 é ímpar` | A condição do par foi invertida, ou os dois valores foram trocados de lugar. |
| Console: `ReferenceError: number is not defined` | `Number` foi escrito com letra minúscula. Ele começa com maiúscula. |
