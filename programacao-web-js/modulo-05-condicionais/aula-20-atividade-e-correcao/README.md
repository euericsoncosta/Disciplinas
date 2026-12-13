# Aula 20 – Atividade e correção: if e else

**Módulo 05 · Condicionais**

Atividade curta (metade da aula) sobre a [aula 19](../aula-19-if-e-else/). Na outra metade, a correção.

## Atividade

1. Abra a pasta `aula-20-atividade-e-correcao` no VS Code e o `index.html` no navegador.
2. Use `if` e `else` em todas as questões. Mostre cada resultado na caixa indicada.
3. Nas três perguntas, **valide a entrada com a forma da aula 17** e escreva a mensagem de erro por cima do resultado.

### Enunciado

1. **Situação:** pergunte `"Digite a primeira nota (use ponto, exemplo 6):"` (sugerido `"6"`); a segunda nota é 7 e fica no código. Calcule a média. Com `if`/`else`: média 7 ou mais é `"Aprovado"`, senão `"Recuperação"`. Caixa `situacaoAluno`, formato `Média ...: ...`. Entrada inválida: `"Nota inválida"`.
2. **Par ou ímpar:** pergunte `"Digite um número inteiro de 0 para cima (exemplo 38):"` (sugerido `"38"`). Com `if`/`else` e o resto da divisão. Caixa `parImpar`, formato `... é par` ou `... é ímpar`. Entrada inválida: `"Número inválido"`.
3. **Pagamento na cantina:** o lanche custou 13.5 (no código). Pergunte `"Digite quanto o aluno pagou em reais (use ponto, exemplo 10):"` (sugerido `"10"`). Se o valor pago cobre o lanche, mostre `Troco: R$ ...`; senão, `Faltam R$ ...`. Caixa `pagamento`. Entrada inválida: `"Pagamento inválido"`.
4. **Acesso ao sistema da escola:** `senhaCorreta` é `"horizonte2026"` e `senhaDigitada` é `"horizonte2025"` (os dois no código, sem pergunta). Mostre `"Acesso liberado"` ou `"Senha incorreta"` na caixa `acesso`.

**Teste** com **Executar de novo**: notas 8, 7 e 6.9; números 41 e 0; aluno pagando 20 e 13.5; no código, senha digitada igual à correta; e vírgula, vazio e Cancelar.

## Correção

### Roteiro

1. Depois do tempo da atividade, abra o seu `script.js` e o `index.html` no navegador.
2. Vamos resolver cada questão juntos, no projetor.
3. Compare com o seu código e corrija o que for preciso.
4. Teste todos os casos: digite outros valores nas janelas de pergunta, troque os valores escritos no código e clique em **Executar de novo**. Cada caixa deve mudar de acordo.

### Valores a testar (e o que deve aparecer)

| Questão | Digite | Caixa | Aparece |
|:---:|---|---|---|
| 1 | **OK** (6) | `situacaoAluno` | Média 6.5: Recuperação |
| 1 | 8 | `situacaoAluno` | Média 7.5: Aprovado |
| 1 | 7 (fronteira) | `situacaoAluno` | Média 7: Aprovado |
| 1 | 6.9 | `situacaoAluno` | Média 6.95: Recuperação |
| 1 | `7,5` | `situacaoAluno` | Nota inválida |
| 2 | **OK** (38) | `parImpar` | 38 é par |
| 2 | 41 | `parImpar` | 41 é ímpar |
| 2 | 0 | `parImpar` | 0 é par |
| 2 | abc | `parImpar` | Número inválido |
| 3 | **OK** (10) | `pagamento` | Faltam R$ 3.5 |
| 3 | 20 | `pagamento` | Troco: R$ 6.5 |
| 3 | 13.5 (fronteira) | `pagamento` | Troco: R$ 0 |
| 3 | **Cancelar** | `pagamento` | Pagamento inválido |
| 4 | no código, senha igual | `acesso` | Acesso liberado |
| 4 | senha diferente | `acesso` | Senha incorreta |

### Confira no seu código

- [ ] Cada questão tem um `if` e um `else`, e **teste os dois caminhos** de cada uma.
- [ ] O `else` não tem condição e vem logo depois do `}` do `if`.
- [ ] A média foi calculada com parênteses.
- [ ] Na questão 3, a conta do troco e a conta do que falta são diferentes. Confira qual valor vem primeiro em cada subtração.
- [ ] As senhas são comparadas com `===`.
- [ ] A validação usa as três linhas da aula 17 e a mensagem de erro vem **depois** do resultado normal.

### Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Console: `SyntaxError: expected expression, got keyword 'else'` | Algo entre o `}` do `if` e o `else`, ou chave fechada no lugar errado. |
| Aparece um valor negativo, como `R$ -3.5` | A subtração está na ordem invertida. |
| `41 é par` | A condição do par está invertida ou os textos do `if` e do `else` foram trocados. |
| A caixa mostra sempre o mesmo texto | `=` no lugar de `===` na condição. |
| Número `38.5` aparece como `38.5 é ímpar` | A validação só confere que é um número, não que é inteiro. Não vamos tratar isso aqui. |

Próxima aula: `if`, `else if` e `else`.
