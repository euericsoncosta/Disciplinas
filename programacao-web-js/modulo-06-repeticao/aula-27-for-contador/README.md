# Aula 27 – for: criando um contador

**Módulo 06 · Repetição**

## Objetivo

Usar o `for` para repetir um número conhecido de vezes, comparar com o `while` da [aula 25](../aula-25-while-contador/) e combinar o laço com um `if`.

## Conceito

- **`for (início; condição; passo) { ... }`:** junta em uma linha as três partes de um contador.
  - **início:** `let i = 1` (roda uma vez, antes de tudo);
  - **condição:** `i <= 10` (testada antes de cada volta);
  - **passo:** `i = i + 1` (roda no fim de cada volta).
- **`i`:** nome curto e tradicional para o contador do `for` (de *índice*). Pode ser qualquer nome.
- **`while` x `for`:** fazem a mesma coisa. Use `for` quando **sabe quantas voltas** serão (de 1 a 10, a tabuada) e `while` quando **depende de algo** que você não sabe antes (juntar até chegar na meta).
- **Laço com `if` dentro:** a cada volta, o `if` decide se aquela volta faz algo.

```js
// while (aula 25)                     // for (aula 27)
let i = 1;                             for (let i = 1; i <= 10; i = i + 1) {
while (i <= 10) {                        texto = texto + i + "\n";
  texto = texto + i + "\n";            }
  i = i + 1;
}
```

## Passo a passo

1. Abra a pasta `aula-27-for-contador` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. No `script.js`, faça os passos 1 a 3.
3. **Teste:** troque `numero` para 5 no passo 3.
4. No passo 4, pense: o passo do `for` pode ser `i = i + 2`.

## Resultado esperado na página

| Caixa (id) | Aparece |
|---|---|
| `contagem` | os números de 1 a 10, um por linha |
| `numerosPares` | `2 4 6 8 10 12 14 16 18 20` |
| `tabuadaDoNumero` | `8 x 1 = 8` até `8 x 10 = 80`, uma por linha (com 5: `5 x 1 = 5` até `5 x 10 = 50`) |

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Console: `Uncaught SyntaxError: Identifier 'i' has already been declared` ou `Unexpected token ')'` | Vírgula no lugar de ponto e vírgula no `for`: as três partes são separadas por **ponto e vírgula**. |
| A página trava | Passo do `for` no sentido errado (ex.: `i = i - 1` com `i <= 10`): laço infinito. Feche a aba, conserte e salve. |
| Aparecem os números de 1 a 20, não só os pares | O `if` ficou fora do laço, ou a condição do par está errada. |
| A contagem vai de 1 a 9 | Condição `i < 10` no lugar de `i <= 10`. |
