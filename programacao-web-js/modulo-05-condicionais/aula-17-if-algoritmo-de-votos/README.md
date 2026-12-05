# Aula 17 – Condição if: algoritmo de votos

**Módulo 05 · Condicionais**

## Objetivo

Usar o `if` para executar um trecho de código só quando uma condição for verdadeira, montando um algoritmo que diz se uma pessoa pode votar, qual é o tipo de voto dela e quem venceu a eleição do grêmio.

## Conceito

- **`if`:** executa o bloco entre `{ }` **somente** se a condição for `true`. Se for `false`, o bloco é pulado.
- **Valor padrão + if:** um jeito comum de decidir é começar a variável com um valor e trocá-lo dentro do `if`:

```js
let situacao = "Reprovado";
if (nota >= 6) {
  situacao = "Aprovado";
}
```

- **Vários ifs:** quando há várias faixas, cada uma ganha o seu `if`. Cuidado para as faixas **não se sobreporem**.
- **Regra do voto no Brasil (Constituição):** menos de 16 anos não vota; 16 e 17 anos, facultativo; de 18 a 70 anos, obrigatório; mais de 70 anos, facultativo.
- **Entrada:** os dados ficam em variáveis no `script.js`. Para testar outro caso, **troque o valor, salve e atualize a página**.

## Passo a passo

1. Abra a pasta `aula-17-if-algoritmo-de-votos` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. No `script.js`, faça os passos 1 a 3.
3. **Teste com 15, 16, 18, 70 e 71 anos**: troque o valor de `idade`, salve e atualize a cada troca.
4. Teste também os votos `9 x 11` e `12 x 12`.

## Resultado esperado na página

| idade | `situacaoEleitor` | `tipoEleitor` |
|:---:|---|---|
| 15 | Ainda não pode votar | Não vota |
| 16 | Pode votar | Voto facultativo |
| 18 | Pode votar | Voto obrigatório |
| 70 | Pode votar | Voto obrigatório |
| 71 | Pode votar | Voto facultativo |

| Chapa A x Chapa B | `resultadoGremio` |
|:---:|---|
| 14 x 11 | Chapa A venceu |
| 9 x 11 | Chapa B venceu |
| 12 x 12 | Empate |

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Console: `Uncaught SyntaxError: Unexpected identifier 'idade'` | Faltaram os parênteses da condição: o certo é `if (idade >= 16) {`. |
| Console: `Uncaught SyntaxError: Unexpected end of input` | Faltou fechar uma chave `}`. Cada `{` precisa do seu `}`. |
| A caixa mostra sempre o mesmo texto, para qualquer idade | A condição usa `=` (guardar) no lugar de `===` ou `>=`. |
| Com 17 anos aparece "Voto obrigatório" | As faixas se sobrepõem ou o limite está errado (`>` no lugar de `>=`). Confira os limites de cada `if`. |
| A caixa `tipoEleitor` fica vazia | Nenhum `if` foi verdadeiro para aquela idade: falta uma faixa. |
