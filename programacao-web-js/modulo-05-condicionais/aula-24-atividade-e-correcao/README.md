# Aula 24 – Atividade e correção: switch

**Módulo 05 · Condicionais**

Atividade curta (metade da aula) sobre a [aula 23](../aula-23-switch-dias-semana/). Na outra metade, a correção.

## Atividade

1. Abra a pasta `aula-24-atividade-e-correcao` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. Use `switch` em todas as questões, com `break` e `default`.

### Enunciado

1. **Pedido na cantina:** `codigo` com o valor 2. Código 1: `"Pastel - R$ 6"`; 2: `"Suco - R$ 4.5"`; 3: `"Tapioca - R$ 7"`; outro: `"Código inválido"`. Caixa `pedidoLanchonete`.
2. **Calculadora:** `a` = 10, `b` = 4 e `operacao` = `"*"`. Com `switch (operacao)`, faça a conta para `"+"`, `"-"`, `"*"` e `"/"`. Caixa `calculadora`, formato `10 * 4 = ...`. Operação desconhecida: `"Operação inválida"`.
3. **Bimestre:** `mes` com o valor 5. Meses 2, 3 e 4: `"1º bimestre"`; 5, 6 e 7: `"2º bimestre"`; 8 e 9: `"3º bimestre"`; 10, 11 e 12: `"4º bimestre"`; 1: `"Férias"`; outro: `"Mês inválido"`. Use cases juntos. Caixa `bimestreDoMes`.

**Teste** trocando os valores, salvando e atualizando: códigos 1, 3 e 9; operações `"+"`, `"-"`, `"/"` e `"x"`; meses 1, 3, 8, 11 e 13.

## Correção

### Roteiro

1. Depois do tempo da atividade, abra o seu `script.js` e o `index.html` no navegador, com o console aberto.
2. Vamos resolver cada questão juntos, no projetor.
3. Compare com o seu código e corrija o que for preciso.
4. Troque os valores das variáveis e atualize a página para testar todos os casos: cada caixa deve mudar de acordo.

### Confira no seu código

- [ ] Cada `case` termina com `break` (exceto os que foram juntados de propósito).
- [ ] Há um `default` em cada `switch`.
- [ ] Os valores dos `case` têm o mesmo tipo da variável: na calculadora, os `case` são textos (`case "+":`).
- [ ] Teste **todos** os valores pedidos, inclusive os inválidos.

### Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Aparece o resultado do `case` de baixo | Faltou `break`. |
| Sempre cai no `default` | Tipo diferente entre a variável e o `case` (`case +` sem aspas, ou `"2"` no lugar de `2`). |
| Console: `Uncaught SyntaxError: Unexpected identifier '...'` | Faltaram os dois-pontos depois do valor do `case` (`case 2:`). |
| Console: `Uncaught SyntaxError: Unexpected token ':'` | Texto no `case` sem aspas, como `case +:`. O certo é `case "+":`. |

Próximo módulo: repetição (`while` e `for`).
