# Aula 24 – Atividade e correção: switch

**Módulo 05 · Condicionais**

Atividade curta (metade da aula) sobre a [aula 23](../aula-23-switch-dias-semana/). Na outra metade, a correção.

## Atividade

1. Abra a pasta `aula-24-atividade-e-correcao` no VS Code e o `index.html` no navegador.
2. Use `switch` em todas as questões, com `break` e `default`.
3. Valide as entradas com a forma da aula 17 e escreva a mensagem de erro por cima do resultado.

### Enunciado

1. **Pedido na cantina:** pergunte `"Digite o código do pedido (1, 2 ou 3):"` (sugerido `"2"`) e guarde em `codigo`. Código 1: `"Pastel - R$ 6"`; 2: `"Suco - R$ 4.5"`; 3: `"Tapioca - R$ 7"`; outro número: `"Código inválido"`. Caixa `pedidoLanchonete`. Entrada que não é número: `"Digite um número"`.
2. **Calculadora:** `a` = 10 e `b` = 4 no código. Pergunte `"Digite a operação (+, -, * ou /):"` (sugerido `"*"`) e guarde em `operacao`. Com `switch (operacao)`, faça a conta para `"+"`, `"-"`, `"*"` e `"/"`. Caixa `calculadora`, formato `10 * 4 = ...`. Outra operação: `"Operação inválida"`. Cancelar ou vazio: `"Digite +, -, * ou /"`.
3. **Bimestre:** pergunte `"Digite o mês em número, de 1 a 12 (exemplo 5):"` (sugerido `"5"`) e guarde em `mes`. Meses 2, 3 e 4: `"1º bimestre"`; 5, 6 e 7: `"2º bimestre"`; 8 e 9: `"3º bimestre"`; 10, 11 e 12: `"4º bimestre"`; 1: `"Férias"`; outro número: `"Mês inválido"`. Use cases juntos. Caixa `bimestreDoMes`. Entrada que não é número: `"Digite um número"`.

**Teste** com **Executar de novo**: códigos 1, 3 e 9; operações `+`, `-`, `/` e `x`; meses 1, 2, 4, 5, 7, 8, 9, 10, 12 e 13; e vírgula, vazio e Cancelar.

## Correção

### Roteiro

1. Depois do tempo da atividade, abra o seu `script.js` e o `index.html` no navegador.
2. Vamos resolver cada questão juntos, no projetor.
3. Compare com o seu código e corrija o que for preciso.
4. Teste todos os casos: digite outros valores nas janelas de pergunta, troque os valores escritos no código e clique em **Executar de novo**. Cada caixa deve mudar de acordo.

### Valores a testar (e o que deve aparecer)

| Questão | Digite | Caixa | Aparece |
|:---:|---|---|---|
| 1 | **OK** (2) | `pedidoLanchonete` | Suco - R$ 4.5 |
| 1 | 1 | `pedidoLanchonete` | Pastel - R$ 6 |
| 1 | 3 | `pedidoLanchonete` | Tapioca - R$ 7 |
| 1 | 9 | `pedidoLanchonete` | Código inválido |
| 1 | `abc` | `pedidoLanchonete` | Digite um número |
| 2 | **OK** (`*`) | `calculadora` | 10 * 4 = 40 |
| 2 | `+` | `calculadora` | 10 + 4 = 14 |
| 2 | `-` | `calculadora` | 10 - 4 = 6 |
| 2 | `/` | `calculadora` | 10 / 4 = 2.5 |
| 2 | `x` | `calculadora` | Operação inválida |
| 2 | **Cancelar** | `calculadora` | Digite +, -, * ou / |
| 3 | **OK** (5) | `bimestreDoMes` | 2º bimestre |
| 3 | 1 | `bimestreDoMes` | Férias |
| 3 | 2 (fronteira) | `bimestreDoMes` | 1º bimestre |
| 3 | 4 (fronteira) | `bimestreDoMes` | 1º bimestre |
| 3 | 7 (fronteira) | `bimestreDoMes` | 2º bimestre |
| 3 | 8 (fronteira) | `bimestreDoMes` | 3º bimestre |
| 3 | 9 (fronteira) | `bimestreDoMes` | 3º bimestre |
| 3 | 10 (fronteira) | `bimestreDoMes` | 4º bimestre |
| 3 | 12 (fronteira) | `bimestreDoMes` | 4º bimestre |
| 3 | 13 | `bimestreDoMes` | Mês inválido |
| 3 | `5,5` | `bimestreDoMes` | Digite um número |

### Confira no seu código

- [ ] Cada `case` termina com `break` (exceto os que foram juntados de propósito).
- [ ] Há um `default` em cada `switch`.
- [ ] Os valores dos `case` têm o mesmo tipo da variável: na calculadora, os `case` são textos (`case "+":`); nos códigos e meses, são números (e a variável passou pelo `Number()`).
- [ ] Teste **todos** os valores pedidos, inclusive os inválidos.
- [ ] A validação usa a forma da aula 17 e a mensagem de erro vem **depois** do resultado normal.

### Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Aparece o resultado do `case` de baixo | Faltou `break`. |
| Sempre cai no `default` | Tipo diferente entre a variável e o `case` (`"2"` no lugar de `2`, por esquecer o `Number()`). |
| Console: `SyntaxError: missing : after case label` | Faltaram os dois-pontos depois do valor do `case` (`case 2:`). |
| Console: `SyntaxError: expected expression, got ':'` | `case +:` sem aspas. O certo é `case "+":`. |
| Console: `ReferenceError: x is not defined` | Texto no `case` sem aspas, como `case x:`: o JavaScript procura uma variável chamada `x`. |

## Resumo do Módulo 05

- `if`, `else`, `else if` e `switch` escolhem o caminho do programa; teste um valor de cada ramo e as **fronteiras**.
- Toda entrada digitada passa pela mesma validação (as três linhas da aula 17), com o aviso escrito **por cima** do resultado. É uma forma simplificada: o programa ainda calcula com o dado inválido antes de avisar. No módulo de funções você verá como conferir **antes** de usar.
- **Limites conhecidos da validação:** uma resposta só com espaços vira `0` e passa; um número com ponto onde se espera inteiro (`3.5`, `38.5`) também passa.

Próximo módulo: repetição (`while` e `for`).
