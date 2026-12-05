# Aula 26 – Atividade e correção: while

**Módulo 06 · Repetição**

Atividade curta (metade da aula) sobre a [aula 25](../aula-25-while-contador/). Na outra metade, a correção.

## Atividade

1. Abra a pasta `aula-26-atividade-e-correcao` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. Use `while` em todas as questões. Para várias linhas, junte o texto numa variável com `"\n"` e escreva na caixa depois do laço.

### Enunciado

1. **De 5 em 5:** com `while`, mostre 5, 10, 15, … até 50, um por linha. Caixa `cincoEmCinco`.
2. **Tabuada:** crie `numero` com o valor 7. Com `while`, mostre a tabuada de 1 a 10, uma linha por conta, no formato `7 x 1 = 7`. Caixa `tabuada`.
3. **Poupança da formatura:** a turma guarda 50 reais por mês e a meta é 600. Começando do zero, quantos meses até alcançar a meta? Use `while` (você não sabe de antemão quantas voltas serão). Caixa `mesesParaMeta`, formato `Meses para juntar R$ ...: ...`

**Teste:** tabuada do 3; meta de 625; guardando 80 por mês com meta de 600.

> Se a página travar, é laço infinito: feche a aba, conserte o laço no VS Code e salve antes de abrir de novo.

## Correção

### Roteiro

1. Depois do tempo da atividade, abra o seu `script.js` e o `index.html` no navegador, com o console aberto.
2. Vamos resolver cada questão juntos, no projetor.
3. Compare com o seu código e corrija o que for preciso.
4. Troque os valores das variáveis e atualize a página para testar todos os casos: cada caixa deve mudar de acordo.

### Confira no seu código

- [ ] Todo laço tem uma variável que muda **dentro** dele e faz a condição ficar falsa um dia.
- [ ] O texto é **acumulado** (`texto = texto + ...`) e escrito na caixa **depois** do laço.
- [ ] Na questão 3, a condição do `while` fala da **meta**, não de um número fixo de voltas.
- [ ] Os valores da questão 3 estão em variáveis, para o teste com outras metas funcionar.

### Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| A página trava | Laço infinito: o contador não muda, ou a condição nunca fica falsa. |
| Aparece só a última linha | O texto foi substituído em vez de acumulado. |
| A tabuada mostra `7 x 1 = 71` | Faltaram parênteses ou a conta ficou dentro do texto: com interpolação, `${numero * contador}`. |
| O número de meses vem um a mais ou um a menos | Contador começando do valor errado, ou `<=` no lugar de `<` na condição da meta. Teste à mão com uma meta pequena. |

Próxima aula: `for`.
