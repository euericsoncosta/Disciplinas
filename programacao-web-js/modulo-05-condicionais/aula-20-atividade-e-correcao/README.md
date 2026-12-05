# Aula 20 – Atividade e correção: if e else

**Módulo 05 · Condicionais**

Atividade curta (metade da aula) sobre a [aula 19](../aula-19-if-e-else/). Na outra metade, a correção.

## Atividade

1. Abra a pasta `aula-20-atividade-e-correcao` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. Use `if` e `else` em todas as questões. Mostre cada resultado na caixa indicada.

### Enunciado

1. **Situação:** notas 6 e 7. Calcule a média. Com `if`/`else`: média 7 ou mais é `"Aprovado"`, senão `"Recuperação"`. Caixa `situacaoAluno`, formato `Média ...: ...`
2. **Par ou ímpar:** `numero` com o valor 38. Com `if`/`else` e o resto da divisão. Caixa `parImpar`, formato `... é par` ou `... é ímpar`
3. **Pagamento na cantina:** o lanche custou 13.5 e o aluno deu 10. Se o valor pago cobre o lanche, mostre `Troco: R$ ...`; senão, `Faltam R$ ...`. Caixa `pagamento`.
4. **Acesso ao sistema da escola:** `senhaCorreta` é `"horizonte2026"` e `senhaDigitada` é `"horizonte2025"`. Mostre `"Acesso liberado"` ou `"Senha incorreta"` na caixa `acesso`.

**Teste** trocando os valores, salvando e atualizando: notas 8 e 7; número 41; aluno pagando 20; senha digitada igual à correta.

## Correção

### Roteiro

1. Depois do tempo da atividade, abra o seu `script.js` e o `index.html` no navegador, com o console aberto.
2. Vamos resolver cada questão juntos, no projetor.
3. Compare com o seu código e corrija o que for preciso.
4. Troque os valores das variáveis e atualize a página para testar todos os casos: cada caixa deve mudar de acordo.

### Confira no seu código

- [ ] Cada questão tem um `if` e um `else`, e **teste os dois caminhos** de cada uma.
- [ ] O `else` não tem condição e vem logo depois do `}` do `if`.
- [ ] A média foi calculada com parênteses.
- [ ] Na questão 3, a conta do troco e a conta do que falta são diferentes. Confira qual valor vem primeiro em cada subtração.
- [ ] As senhas são comparadas com `===`.

### Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Console: `Uncaught SyntaxError: Unexpected token 'else'` | Algo entre o `}` do `if` e o `else`, ou chave fechada no lugar errado. |
| Aparece um valor negativo, como `R$ -3.5` | A subtração está na ordem invertida. |
| `41 é par` | A condição do par está invertida ou os textos do `if` e do `else` foram trocados. |
| A caixa mostra sempre o mesmo texto | `=` no lugar de `===` na condição. |

Próxima aula: `if`, `else if` e `else`.
