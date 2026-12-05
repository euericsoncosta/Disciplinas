# Aula 19 – if e else: melhorando o algoritmo de votos

**Módulo 05 · Condicionais**

## Objetivo

Usar `if` e `else` para escolher entre dois caminhos, melhorando o algoritmo de votos da [aula 17](../aula-17-if-algoritmo-de-votos/).

## Conceito

- **`else`:** é o "senão". O bloco do `if` roda quando a condição é `true`; o bloco do `else` roda quando é `false`. **Sempre um dos dois roda.**

```js
let situacao = "";
if (nota >= 6) {
  situacao = "Aprovado";
} else {
  situacao = "Reprovado";
}
```

- **Condição com Boolean:** se a variável já é `true` ou `false`, ela pode ser a própria condição: `if (votou) { ... }`.
- **Limite do if/else:** são só **dois** caminhos. Quando há três ou mais (como vitória da A, vitória da B ou empate), um `if`/`else` só não basta. Na aula 21 vem o `else if`.

## Passo a passo

1. Abra a pasta `aula-19-if-e-else` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. Veja que o `script.js` já vem com o algoritmo da aula 17: as três primeiras caixas já aparecem preenchidas.
3. Faça os passos 1 a 3 da parte **MELHORIAS DA AULA 19**.
4. **Teste:** idade 15 e 16; `votou` `true` e `false`; votos 14 x 11 e 11 x 14.

## Resultado esperado na página

Com os valores do roteiro (idade 16, votos 14 x 11, votou `true`):

| Caixa (id) | Aparece |
|---|---|
| `situacaoEleitor` | Pode votar |
| `tipoEleitor` | Voto facultativo |
| `resultadoGremio` | Chapa A venceu |
| `presenca` | Presença registrada |
| `maioria` | Chapa A tem maioria |

Testes:

| Troca | Caixa | Aparece |
|---|---|---|
| idade 15 | `situacaoEleitor` | Ainda não pode votar |
| votou `false` | `presenca` | Ausência: justifique em até 60 dias |
| votos 11 x 14 | `maioria` | Chapa A não tem maioria |
| votos 11 x 14 | `resultadoGremio` | Chapa B venceu |

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Console: `Uncaught SyntaxError: Unexpected token 'else'` | Há algo entre o `}` do `if` e o `else`, ou o `else` ficou sem `if`. O `else` vem logo depois do `}`. |
| Console: `Uncaught SyntaxError: Identifier 'situacaoVoto' has already been declared` | A variável foi criada duas vezes com `let`. Altere a linha que já existe, não crie outra. |
| Console: `Uncaught SyntaxError: Unexpected token '{'` | Foi escrita uma condição no `else`, como `else (idade < 16) {`. O `else` **não tem condição**: ele cobre todos os outros casos. |
