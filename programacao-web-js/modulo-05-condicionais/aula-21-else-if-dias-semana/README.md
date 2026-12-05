# Aula 21 – if, else if e else: dias da semana

**Módulo 05 · Condicionais**

## Objetivo

Escolher entre **três ou mais** caminhos com `if`, `else if` e `else`, usando os dias da semana como exemplo, e terminar a eleição do grêmio com o caso de empate.

## Conceito

- **`else if`:** acrescenta mais uma condição. O JavaScript testa de cima para baixo e executa **só o primeiro** bloco cuja condição for `true`.
- **`else` final:** cobre "todos os outros casos". É onde fica o "Dia inválido".
- **Diferença para vários `if` (aula 17):** com vários `if` soltos, todos são testados; com `else if`, assim que um é verdadeiro, os outros são pulados.

```js
if (nota >= 9) {
  conceito = "A";
} else if (nota >= 7) {
  conceito = "B";      // só chega aqui se a nota for menor que 9
} else {
  conceito = "C";
}
```

- **Dias da semana:** 1 domingo, 2 segunda, 3 terça, 4 quarta, 5 quinta, 6 sexta, 7 sábado.
- O mesmo problema será resolvido com `switch` na [aula 23](../aula-23-switch-dias-semana/), para comparar os dois jeitos.

## Passo a passo

1. Abra a pasta `aula-21-else-if-dias-semana` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. No `script.js`, faça os passos 1 a 3.
3. **Teste com os dias 1, 3, 7 e 9** e com os votos 14 x 11, 9 x 11 e 12 x 12.

## Resultado esperado na página

| dia | `diaDaSemana` | `classificacaoDia` |
|:---:|---|---|
| 1 | Domingo | Fim de semana |
| 3 | Terça-feira | Dia de aula |
| 7 | Sábado | Fim de semana |
| 9 | Dia inválido | Dia inválido |

| Chapa A x Chapa B | `resultadoGremio` |
|:---:|---|
| 14 x 11 | Chapa A venceu |
| 9 x 11 | Chapa B venceu |
| 12 x 12 | Empate |

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Console: `Uncaught SyntaxError: Unexpected token 'else'` | Chave fechada no lugar errado: cada `else if` vem logo depois do `}` anterior. |
| Console: `Uncaught SyntaxError: Unexpected token '{'` | Foi escrito `elseif` ou `else If`. São duas palavras, em minúsculas: `else if`. |
| `if (dia === 1 || 7)` diz "Fim de semana" para qualquer dia | Cada lado do `||` precisa de uma comparação completa: `dia === 1 || dia === 7`. |
| Dia 0 aparece como "Dia de aula" | A faixa `dia >= 2 && dia <= 6` foi escrita com `||` no lugar de `&&`. |
