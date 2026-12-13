# Aula 13 – Operadores de comparação

**Módulo 04 · Comparação, lógicos e ternário**

## Objetivo

Comparar valores com os oito operadores de comparação, entender que toda comparação responde `true` ou `false` e saber a diferença entre `==` e `===`.

## Conceito

- **Operador de comparação:** compara dois valores e responde com um **Boolean**: `true` ou `false`.

| Operador | Pergunta | Exemplo | Resultado |
|:---:|---|---|---|
| `>` | é maior? | `7 > 6` | `true` |
| `<` | é menor? | `7 < 6` | `false` |
| `>=` | é maior ou igual? | `16 >= 16` | `true` |
| `<=` | é menor ou igual? | `16 <= 15` | `false` |
| `==` | é igual (só o valor)? | `"5" == 5` | `true` |
| `===` | é igual no valor **e** no tipo? | `"5" === 5` | `false` |
| `!=` | é diferente (só o valor)? | `"5" != 5` | `false` |
| `!==` | é diferente no valor **ou** no tipo? | `"5" !== 5` | `true` |

- **`==` x `===`:** o `==` converte os tipos antes de comparar, então o texto `"5"` e o número `5` são considerados iguais. O `===` compara também o tipo: String não é igual a Number. **Use sempre `===` e `!==`**: eles não fazem conversão escondida.
- **Atenção:** `=` (um sinal) **guarda** um valor na variável. `===` (três sinais) **compara**. São coisas diferentes.
- **Guardar o resultado:** o resultado de uma comparação pode ir para uma variável: `let aprovado = nota >= 6;`.

```js
let nota = 7;
let aprovado = nota >= 6;
document.getElementById("resultado").textContent = `Aprovado: ${aprovado}`;   // Aprovado: true
```

## Passo a passo

1. Abra a pasta `aula-13-operadores-de-comparacao` no VS Code e o `index.html` no navegador. Os resultados aparecem nas caixas da página; o console fica aberto (`F12`) para você ver erros.
2. No `script.js`, faça os passos 1 a 4, salvando (`Ctrl + S`) e clicando em **Executar** a cada passo. Monte os textos com interpolação, usando as variáveis.
3. No passo 5, **teste**: troque os valores das variáveis, salve e clique em **Executar de novo**. As caixas mudam sozinhas.
4. Nesta aula os valores ficam escritos no código **de propósito**: o foco é entender cada operador, e digitar cada valor numa janela só atrapalharia.

## Resultado esperado na página

| Caixa (id) | Com os valores do roteiro | Com `nota = 5` e `idade = 15` |
|---|---|---|
| `maior` | `7 > 6: true` | `5 > 6: false` |
| `menor` | `7 < 6: false` | `5 < 6: true` |
| `maiorIgual` | `16 >= 16: true` | `15 >= 16: false` |
| `menorIgual` | `16 <= 15: false` | `15 <= 15: true` |
| `igualDuplo` | `"5" == 5: true` | (não muda) |
| `igualTriplo` | `"5" === 5: false` | (não muda) |
| `diferente` | `"5" != 5: false` | (não muda) |
| `diferenteEstrito` | `"5" !== 5: true` | (não muda) |

Com `numeroTexto = "6"`, o valor também fica diferente: `==` e `===` dão `false`, `!=` e `!==` dão `true`.

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Console: `SyntaxError: expected expression, got '<'` | Foi escrito `=<` no lugar de `<=`. O sinal de igual vem **depois**: `<=` e `>=`. |
| Aparece na caixa um texto estranho, como `nota => mediaMinima` | Foi escrito `=>` no lugar de `>=`. O JavaScript não mostra erro, mas não compara nada. |
| A comparação deu um número ou texto, e não `true`/`false` | Foi usado `=` (guardar) no lugar de `===` (comparar). |
| Console: `TypeError: can't access property "textContent", document.getElementById(...) is null` | O `id` escrito no `script.js` não existe na página. Confira letra por letra. |
