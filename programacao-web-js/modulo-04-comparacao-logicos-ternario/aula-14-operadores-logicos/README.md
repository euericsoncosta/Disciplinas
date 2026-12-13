# Aula 14 – Operadores lógicos e tabela verdade

**Módulo 04 · Comparação, lógicos e ternário**

## Objetivo

Juntar duas ou mais comparações com os operadores lógicos `&&`, `||` e `!` e prever o resultado usando a tabela verdade.

## Conceito

- **`&&` (E):** o resultado é `true` só quando **os dois lados** são `true`.
- **`||` (OU):** o resultado é `true` quando **pelo menos um** dos lados é `true`.
- **`!` (NÃO):** inverte o valor: `!true` é `false` e `!false` é `true`.
- **Combinando com comparação:** cada lado do `&&` ou do `||` costuma ser uma comparação completa: `nota >= 6 && frequencia >= 75`.

### Tabela verdade

| A | B | `A && B` | `A \|\| B` |
|:---:|:---:|:---:|:---:|
| true | true | true | true |
| true | false | false | true |
| false | true | false | true |
| false | false | false | false |

| A | `!A` |
|:---:|:---:|
| true | false |
| false | true |

```js
let nota = 7;
let frequencia = 80;
let aprovado = nota >= 6 && frequencia >= 75;   // true && true → true
```

## Passo a passo

1. Abra a pasta `aula-14-operadores-logicos` no VS Code e o `index.html` no navegador. Os resultados aparecem nas caixas da página; o console fica aberto (`F12`) para você ver erros.
2. No `script.js`, faça os passos 1 a 4, salvando (`Ctrl + S`) e clicando em **Executar** a cada passo.
3. No passo 1, troque os valores de `a` e `b`, clique em **Executar de novo** e confira as quatro linhas da tabela verdade.
4. No passo 5, teste os casos indicados, trocando os valores no código e clicando em **Executar de novo**.
5. Os valores ficam escritos no código **de propósito**: o foco é a tabela verdade, e digitar cada valor numa janela só atrapalharia.

## Resultado esperado na página

| Caixa (id) | Com os valores do roteiro |
|---|---|
| `eLogico` | `true && false = false` |
| `ouLogico` | `true \|\| false = true` |
| `naoLogico` | `!true = false` |
| `resultadoAprovacao` | `Aprovado: true` |
| `direitoMeiaEntrada` | `Meia-entrada: true` |
| `laboratorio` | `Pode usar o laboratório: false` |

Testes do passo 5:

| Valores | Caixa | Resultado |
|---|---|---|
| nota 5, frequência 80 | `resultadoAprovacao` | `Aprovado: false` |
| nota 7, frequência 60 | `resultadoAprovacao` | `Aprovado: false` |
| idade 20, estudante `true` | `direitoMeiaEntrada` | `Meia-entrada: true` |
| idade 20, estudante `false` | `direitoMeiaEntrada` | `Meia-entrada: false` |
| laboratorioOcupado `false` | `laboratorio` | `Pode usar o laboratório: true` |

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Console: `SyntaxError: expected expression, got '>='` | Faltou um lado da comparação, como em `nota >= 6 && >= 75`. Cada lado precisa ser completo: `nota >= 6 && frequencia >= 75`. |
| Aparece `0` ou `1` em vez de `true` ou `false` | Foi usado só um `&` (ou só um `\|`). O E tem **dois**: `&&`; o OU tem **dois**: `\|\|`. |
| O resultado ficou o contrário do esperado | Troca entre `&&` e `\|\|`. Leia em voz alta: "nota boa **E** frequência boa". |
