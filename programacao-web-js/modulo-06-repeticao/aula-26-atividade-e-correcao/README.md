# Aula 26 – Atividade e correção: while

**Módulo 06 · Repetição**

Atividade curta (metade da aula) sobre a [aula 25](../aula-25-while-contador/). Na outra metade, a correção.

## Atividade

1. Abra a pasta `aula-26-atividade-e-correcao` no VS Code e o `index.html` no navegador. O console fica aberto (`F12`) só para você ver erros.
2. Use `while` em todas as questões. Em cada uma, **pergunte e confira antes do laço**, com o teto da aula 25: o laço só roda se a resposta for válida. Para várias linhas, junte o texto numa variável com `"\n"` e escreva na caixa depois do laço.

### Enunciado

1. **De 5 em 5:** pergunte `"Digite o limite (de 0 a 100, exemplo 50):"` (sugerido `"50"`). Com `while`, mostre 5, 10, 15, … até o limite, um por linha. Caixa `cincoEmCinco`. Entrada inválida: `"Limite inválido"`.
2. **Tabuada:** pergunte `"Digite o número da tabuada (de 0 a 100, exemplo 7):"` (sugerido `"7"`) e guarde em `numero`. Com `while`, mostre a tabuada de 1 a 10, uma linha por conta, no formato `7 x 1 = 7`. Caixa `tabuada`. Entrada inválida: `"Número inválido"`.
3. **Poupança da formatura:** a turma guarda 50 reais por mês (valor escrito no código). Pergunte a meta: `"Digite a meta em reais (de 0 a 10000, exemplo 600):"` (sugerido `"600"`). Começando do zero, quantos meses até alcançar a meta? Use `while` (você não sabe de antemão quantas voltas serão). Caixa `mesesParaMeta`, formato `Meses para juntar R$ ...: ...`. Entrada inválida: `"Meta inválida"`.

**Teste** com **Executar de novo**: limite 50, 52, 4, 0 e 101; tabuada do 3; meta de 625, 0 e 10001; e vírgula, vazio e Cancelar.

> Se a página travar, é laço infinito: feche a aba, conserte o laço no VS Code e salve antes de abrir de novo.

## Correção

### Roteiro

1. Depois do tempo da atividade, abra o seu `script.js` e o `index.html` no navegador.
2. Vamos resolver cada questão juntos, no projetor.
3. Compare com o seu código e corrija o que for preciso.
4. Teste todos os casos: digite outros valores nas janelas de pergunta, troque os valores escritos no código e clique em **Executar de novo**. Cada caixa deve mudar de acordo.

### Valores a testar (e o que deve aparecer)

| Questão | Digite | Caixa | Aparece |
|:---:|---|---|---|
| 1 | **OK** (50) | `cincoEmCinco` | 5, 10, 15, …, 50 (10 linhas) |
| 1 | `52` | `cincoEmCinco` | 5 a 50 (o 55 passaria do limite) |
| 1 | `4` | `cincoEmCinco` | vazia: o laço **não roda nenhuma vez** |
| 1 | `0` | `cincoEmCinco` | vazia |
| 1 | `100` | `cincoEmCinco` | 5 a 100 (20 linhas): o teto |
| 1 | `101`, `50,5`, `abc`, vazio ou **Cancelar** | `cincoEmCinco` | Limite inválido |
| 2 | **OK** (7) | `tabuada` | `7 x 1 = 7` até `7 x 10 = 70` |
| 2 | `3` | `tabuada` | `3 x 1 = 3` até `3 x 10 = 30` |
| 2 | `0` | `tabuada` | `0 x 1 = 0` até `0 x 10 = 0` |
| 2 | `abc`, vazio ou **Cancelar** | `tabuada` | Número inválido |
| 3 | **OK** (600) | `mesesParaMeta` | Meses para juntar R$ 600: 12 |
| 3 | `625` | `mesesParaMeta` | Meses para juntar R$ 625: 13 (o saldo passa da meta no 13º mês) |
| 3 | `0` | `mesesParaMeta` | Meses para juntar R$ 0: 0 (o laço não roda) |
| 3 | `10000` | `mesesParaMeta` | Meses para juntar R$ 10000: 200 |
| 3 | `10001`, `600,5`, vazio ou **Cancelar** | `mesesParaMeta` | Meta inválida |

Para testar a poupança com **80 por mês**, troque `guardadoPorMes` no código e clique em **Executar de novo** (meta 600 → 8 meses).

### Confira no seu código

- [ ] A pergunta e a validação vêm **antes** do laço, e o laço fica dentro do `if` da validação.
- [ ] Todo laço tem uma variável que muda **dentro** dele e faz a condição ficar falsa um dia.
- [ ] O texto é **acumulado** (`texto = texto + ...`) e escrito na caixa **depois** do laço.
- [ ] Na questão 3, a condição do `while` fala da **meta**, não de um número fixo de voltas.
- [ ] Nenhum `prompt` ficou dentro de um laço.

### Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| A página trava | Laço infinito: o contador não muda, ou a condição nunca fica falsa. |
| Aparece só a última linha | O texto foi substituído em vez de acumulado. |
| A tabuada mostra `7 x 1 = 71` | A conta ficou fora de `${...}`: com interpolação, `${numero * contador}`. |
| O número de meses vem um a mais ou um a menos | `<=` no lugar de `<` na condição da meta. Teste à mão com uma meta pequena. |
| Com `4` aparece "Limite inválido" | A validação está pedindo mais do que deveria (`quantos >= 5`, por exemplo). Com 4, o laço apenas não roda. |
| Com `101` o programa trava ou demora | Faltou o teto na validação, ou o laço roda antes de conferir. |

Próxima aula: `for`.
