# Aula 18 – Atividade e correção: if

**Módulo 05 · Condicionais**

Atividade curta (metade da aula) sobre a [aula 17](../aula-17-if-algoritmo-de-votos/). Na outra metade, a correção.

## Atividade

1. Abra a pasta `aula-18-atividade-e-correcao` no VS Code e o `index.html` no navegador.
2. Use só `if` (sem `else`). Resolva cada questão no `script.js` e mostre o resultado na caixa indicada.
3. Em cada questão, **valide a entrada com a forma da aula 17** (as três linhas) e, depois de mostrar o resultado, escreva a mensagem de erro por cima.

### Enunciado

1. **Frequência:** pergunte `"Digite a frequência do aluno em % (exemplo 70):"` (sugerido `"70"`). Comece `situacao` com `"Frequência suficiente"` e use um `if`: frequência abaixo de 75 é `"Reprovado por falta"`. Caixa `situacaoAluno`, formato `Frequência ...%: ...`. Entrada inválida: `"Frequência inválida"`.
2. **Desconto por faixa:** pergunte `"Digite o valor da compra em reais (use ponto, exemplo 230):"` (sugerido `"230"`). Comece o desconto em 0. Use dois `if`: compra de 100 ou mais ganha 10%; compra de 200 ou mais ganha 20%. Calcule o valor final. Caixa `descontoCompra`, formato `Desconto: ...% | Valor final: R$ ...`. Entrada inválida: `"Compra inválida"`.
3. **Dia de laboratório:** pergunte `"Digite o dia da semana (exemplo terça):"` (sugerido `"terça"`) e guarde em `dia`. Comece a mensagem com `"Hoje a aula é na sala"`. Use um `if`: se o dia for `"terça"`, a mensagem passa a ser `"Hoje tem aula no laboratório"`. Caixa `laboratorio`. Entrada inválida (Cancelar ou vazio): `"Dia inválido"`.

**Teste** com **Executar de novo**: frequência 80, 75 e 74; compras de 150, 100, 99 e 200; dia `quarta`; e vírgula, vazio e Cancelar.

## Correção

### Roteiro

1. Depois do tempo da atividade, abra o seu `script.js` e o `index.html` no navegador.
2. Vamos resolver cada questão juntos, no projetor.
3. Compare com o seu código e corrija o que for preciso.
4. Teste todos os casos: digite outros valores nas janelas de pergunta, troque os valores escritos no código e clique em **Executar de novo**. Cada caixa deve mudar de acordo.

### Valores a testar (e o que deve aparecer)

| Questão | Digite | Caixa | Aparece |
|:---:|---|---|---|
| 1 | **OK** (70) | `situacaoAluno` | Frequência 70%: Reprovado por falta |
| 1 | 74 | `situacaoAluno` | Frequência 74%: Reprovado por falta |
| 1 | 75 (fronteira) | `situacaoAluno` | Frequência 75%: Frequência suficiente |
| 1 | 80 | `situacaoAluno` | Frequência 80%: Frequência suficiente |
| 1 | `70,5` | `situacaoAluno` | Frequência inválida |
| 2 | **OK** (230) | `descontoCompra` | Desconto: 20% \| Valor final: R$ 184 |
| 2 | 200 (fronteira) | `descontoCompra` | Desconto: 20% \| Valor final: R$ 160 |
| 2 | 150 | `descontoCompra` | Desconto: 10% \| Valor final: R$ 135 |
| 2 | 100 (fronteira) | `descontoCompra` | Desconto: 10% \| Valor final: R$ 90 |
| 2 | 99 | `descontoCompra` | Desconto: 0% \| Valor final: R$ 99 |
| 2 | vazio | `descontoCompra` | Compra inválida |
| 3 | **OK** (terça) | `laboratorio` | Hoje tem aula no laboratório |
| 3 | quarta | `laboratorio` | Hoje a aula é na sala |
| 3 | Terça (maiúscula) | `laboratorio` | Hoje a aula é na sala |
| 3 | **Cancelar** | `laboratorio` | Dia inválido |

### Confira no seu código

- [ ] Cada `if` tem a condição entre parênteses e o bloco entre chaves.
- [ ] A variável foi criada **antes** do `if`, com o valor padrão, e dentro do `if` só recebe o novo valor (sem `let`).
- [ ] Na questão 2, a ordem dos `if` faz diferença. Teste com 230, 150 e 80 e veja se o desconto fica certo nos três.
- [ ] Textos comparados com `===` estão escritos igual, com acento e minúsculas (`"terça"` é diferente de `"Terça"` e de `"terca"`).
- [ ] A validação usa as três linhas da aula 17 e a mensagem de erro vem **depois** do resultado normal.

### Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Console: `SyntaxError: missing ( before condition` | Faltaram os parênteses da condição: `if (nota >= 6) {`. |
| A caixa nunca muda e **não há erro** no console | Foi usado `let` de novo dentro do `if`. Isso cria **outra** variável, que só existe dentro das chaves. Dentro do bloco, escreva só o nome da variável. |
| Console: `SyntaxError: missing } in compound statement` | Falta fechar uma chave `}`. |
| A mensagem do laboratório nunca muda | O texto da comparação está diferente do texto da variável (acento, maiúscula). |
| Com 75% aparece "Reprovado por falta" | Foi usado `<=` no lugar de `<`. |

Próxima aula: `if` e `else`.
