# Aula 28 – Atividade e correção: for

**Módulo 06 · Repetição**

Atividade curta (metade da aula) sobre a [aula 27](../aula-27-for-contador/). Na outra metade, a correção.

## Atividade

1. Abra a pasta `aula-28-atividade-e-correcao` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. Use `for` em todas as questões.

### Enunciado

1. **Lançamento do foguete da Mostra Científica:** com `for`, mostre a contagem de 10 até 1, um número por linha, e depois `Lançamento!`. Caixa `regressiva`.
2. **Números ímpares:** com `for`, mostre os ímpares de 1 a 30 na mesma linha, separados por espaço. Caixa `numerosImpares`.
3. **Múltiplos de 3:** crie `limite` com o valor 30. Com `for` e `if`, some os números de 1 até o limite que são múltiplos de 3. Caixa `somaNumeros`, formato `Soma dos múltiplos de 3 até ...: ...`

**Teste:** na questão 3, troque o limite para 15.

## Correção

### Roteiro

1. Depois do tempo da atividade, abra o seu `script.js` e o `index.html` no navegador, com o console aberto.
2. Vamos resolver cada questão juntos, no projetor.
3. Compare com o seu código e corrija o que for preciso.
4. Troque os valores das variáveis e atualize a página para testar todos os casos: cada caixa deve mudar de acordo.

### Confira no seu código

- [ ] As três partes do `for` estão separadas por ponto e vírgula.
- [ ] Na contagem regressiva, o início, a condição e o passo "andam para trás" juntos.
- [ ] A frase final da questão 1 é juntada **depois** do laço, uma vez só.
- [ ] Na questão 3, o `if` está **dentro** do `for` e a soma começa em 0.

### Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| A página trava | O passo vai no sentido contrário da condição (ex.: começa em 10, condição `i >= 1` e passo `i = i + 1`). Feche a aba, conserte e salve. |
| A caixa da contagem fica vazia, sem erro | A condição já começa falsa (ex.: começa em 10 com condição `i <= 1`): o laço nem roda. |
| `Lançamento!` aparece 10 vezes | A frase foi juntada dentro do laço. |
| A soma dá um valor muito grande | O `if` ficou de fora, e todos os números foram somados. |

Próximas aulas: atividades em dupla ou trio.
