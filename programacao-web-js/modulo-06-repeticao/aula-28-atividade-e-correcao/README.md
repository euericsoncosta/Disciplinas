# Aula 28 – Atividade e correção: for

**Módulo 06 · Repetição**

Atividade curta (metade da aula) sobre a [aula 27](../aula-27-for-contador/). Na outra metade, a correção.

## Atividade

1. Abra a pasta `aula-28-atividade-e-correcao` no VS Code e o `index.html` no navegador. O console fica aberto (`F12`) só para você ver erros.
2. Use `for` em todas as questões. Nas questões 1 e 3, **pergunte e confira antes do laço**, com o teto da aula 25.

### Enunciado

1. **Lançamento do foguete da Mostra Científica:** pergunte `"Digite de quanto começa a contagem (de 0 a 100, exemplo 10):"` (sugerido `"10"`) e guarde em `inicio`. Com `for`, mostre a contagem de `inicio` até 1, um número por linha, e depois `Lançamento!`. Caixa `regressiva`. Entrada inválida: `"Contagem inválida"`.
2. **Números ímpares:** com `for`, mostre os ímpares de 1 a 30 (valores escritos no código) na mesma linha, separados por espaço. Caixa `numerosImpares`.
3. **Múltiplos de 3:** pergunte `"Digite o limite da soma (de 0 a 100, exemplo 30):"` (sugerido `"30"`) e guarde em `limite`. Com `for` e `if`, some os números de 1 até o limite que são múltiplos de 3. Caixa `somaNumeros`, formato `Soma dos múltiplos de 3 até ...: ...`. Entrada inválida: `"Limite inválido"`.

**Teste** com **Executar de novo**: na questão 1, início 10, 1, 0 e 101; na questão 3, limite 30, 15, 2, 0 e 101; e vírgula, vazio e Cancelar.

## Correção

### Roteiro

1. Depois do tempo da atividade, abra o seu `script.js` e o `index.html` no navegador.
2. Vamos resolver cada questão juntos, no projetor.
3. Compare com o seu código e corrija o que for preciso.
4. Teste todos os casos: digite outros valores nas janelas de pergunta, troque os valores escritos no código e clique em **Executar de novo**. Cada caixa deve mudar de acordo.

### Valores a testar (e o que deve aparecer)

| Questão | Digite | Caixa | Aparece |
|:---:|---|---|---|
| 1 | **OK** (10) | `regressiva` | 10, 9, …, 1 (um por linha) e `Lançamento!` |
| 1 | `1` | `regressiva` | `1` e `Lançamento!` |
| 1 | `0` | `regressiva` | só `Lançamento!` (o laço **não roda**) |
| 1 | `101`, `10,5`, `abc`, vazio ou **Cancelar** | `regressiva` | Contagem inválida |
| 2 | (sem pergunta) | `numerosImpares` | `1 3 5 7 9 11 13 15 17 19 21 23 25 27 29` |
| 3 | **OK** (30) | `somaNumeros` | Soma dos múltiplos de 3 até 30: 165 |
| 3 | `15` | `somaNumeros` | Soma dos múltiplos de 3 até 15: 45 |
| 3 | `2` | `somaNumeros` | Soma dos múltiplos de 3 até 2: 0 (nenhum múltiplo: o `if` nunca é verdadeiro) |
| 3 | `0` | `somaNumeros` | Soma dos múltiplos de 3 até 0: 0 (o laço não roda) |
| 3 | `101`, `abc`, vazio ou **Cancelar** | `somaNumeros` | Limite inválido |

### Confira no seu código

- [ ] As três partes do `for` estão separadas por ponto e vírgula.
- [ ] Na contagem regressiva, o início, a condição e o passo "andam para trás" juntos.
- [ ] A frase final da questão 1 é juntada **depois** do laço, uma vez só.
- [ ] Na questão 3, o `if` está **dentro** do `for` e a soma começa em 0.
- [ ] Nas questões 1 e 3, o laço fica dentro do `if` da validação.

### Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| A página trava | O passo vai no sentido contrário da condição (ex.: começa em 10, condição `i >= 1` e passo `i = i + 1`). Feche a aba, conserte e salve. |
| A caixa da contagem fica vazia, sem erro | A condição já começa falsa (ex.: começa em 10 com condição `i <= 1`): o laço nem roda. |
| `Lançamento!` aparece 10 vezes | A frase foi juntada dentro do laço. |
| A soma dá um valor muito grande | O `if` ficou de fora, e todos os números foram somados. |
| Com início `0` aparece "Contagem inválida" | A validação está recusando o zero: com `0`, o laço apenas não roda. |

Próximas aulas: atividades em dupla ou trio.
