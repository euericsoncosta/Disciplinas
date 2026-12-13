# Aula 16 – Atividade e correção: comparação, lógicos e ternário

**Módulo 04 · Comparação, lógicos e ternário**

Atividade curta (metade da aula) sobre as aulas [13](../aula-13-operadores-de-comparacao/), [14](../aula-14-operadores-logicos/) e [15](../aula-15-ternario/). Na outra metade, a correção.

## Atividade

1. Abra a pasta `aula-16-atividade-e-correcao` no VS Code e o `index.html` no navegador. Os resultados aparecem nas caixas da página; o console fica aberto (`F12`) para você ver erros.
2. Resolva cada questão no `script.js`, logo abaixo do comentário com o mesmo número, e mostre cada resultado na caixa indicada. Salve (`Ctrl + S`) e clique em **Executar** depois de cada questão.

### Enunciado

1. **Senha:** crie `senhaCorreta` com `"horizonte2026"` e `senhaDigitada` com o que a pessoa digitar (pergunta `"Digite a senha:"`, valor sugerido `"horizonte2026"`). Mostre se são iguais (use `===`). Caixa `senha`, formato `Senha correta: ...`
2. **== e ===:** crie `idadeTexto` com `"16"` (texto) e `idadeNumero` com `16` (número). Compare as duas com `==` e com `===`. Caixa `comparacao`, formato `Com ==: ... | Com ===: ...`
3. **Estágio:** pode fazer estágio quem tem 16 anos ou mais **e** está cursando Informática. Pergunte a `idade` (`"Digite sua idade em anos (exemplo 17):"`, valor sugerido `"17"`, convertida com `Number()`) e crie `cursandoInformatica` (`true`). Caixa `estagio`, formato `Pode fazer estágio: ...`
4. **Resultado da média:** pergunte a primeira nota (`"Digite a primeira nota (use ponto, exemplo 6):"`, valor sugerido `"6"`, convertida com `Number()`); a segunda nota é `7`, escrita no código. Calcule a média e use o **ternário**: média 7 ou mais é `"Aprovado"`; abaixo de 7, `"Em recuperação"`. Caixa `resultado`, formato `Média ...: ...`
5. **Entrada no laboratório:** entra quem tem crachá **ou** está acompanhado de um professor. Crie `temCracha` (`false`) e `acompanhadoProfessor` (`true`). Use o **ternário** para mostrar `"Entrada liberada"` ou `"Entrada negada"` na caixa `laboratorio`.

Ao terminar, **teste**: clique em **Executar de novo** e digite outros valores (outra senha, idade 15, outra nota), e troque os valores escritos no código (crachá `true`…). Confira se as caixas mudam corretamente.

### Valores sugeridos e o que esperar

Com **OK** nas três janelas:

| Caixa | Resultado |
|---|---|
| `senha` | `Senha correta: true` |
| `comparacao` | `Com ==: true \| Com ===: false` |
| `estagio` | `Pode fazer estágio: true` |
| `resultado` | `Média 6.5: Em recuperação` |
| `laboratorio` | `Entrada liberada` |

Casos para testar (digite nas janelas):

| Entrada | Caixa | Resultado |
|---|---|---|
| senha `abc` | `senha` | `Senha correta: false` |
| **Cancelar** na senha | `senha` | `Senha correta: false` |
| idade 16 (fronteira) | `estagio` | `Pode fazer estágio: true` |
| idade 15 | `estagio` | `Pode fazer estágio: false` |
| idade `16,5` (vírgula) | `estagio` | `Pode fazer estágio: false` (o `NaN` nunca é maior ou igual a 16) |
| primeira nota 7 (fronteira: média 7) | `resultado` | `Média 7: Aprovado` |
| primeira nota 8 | `resultado` | `Média 7.5: Aprovado` |
| primeira nota `6,5` (vírgula) | `resultado` | `Média NaN: Em recuperação` |

## Correção

### Roteiro

1. Depois do tempo da atividade, abra o seu `script.js` e o `index.html` no navegador.
2. Vamos resolver cada questão juntos, no projetor.
3. Compare com o seu código e corrija o que for preciso.
4. Teste todos os casos: digite outros valores nas janelas de pergunta, troque os valores escritos no código e clique em **Executar de novo**. Cada caixa deve mudar de acordo.

### Confira no seu código

- [ ] Comparações usam `===` e `!==` (exceto onde a questão pede `==`).
- [ ] Cada lado de um `&&` ou `||` é uma comparação completa.
- [ ] O ternário tem as três partes: condição, `?` valor, `:` valor.
- [ ] A média foi calculada com parênteses antes de comparar.
- [ ] O que veio do `prompt` e entra em conta ou comparação de número foi convertido com `Number()`.
- [ ] Os textos das caixas usam crases e `${ }`.

### Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Console: `SyntaxError: expected expression, got '<'` | `=<` no lugar de `<=`. |
| Aparece na caixa um texto estranho com `=>` | `=>` no lugar de `>=`: não dá erro, mas não compara. |
| Console: `SyntaxError: expected expression, got '>='` | Um dos lados do `&&` ou do `\|\|` está incompleto. |
| Console: `SyntaxError: missing : in conditional expression` | Ternário sem a parte do `:`. |
| A caixa mostra sempre o mesmo resultado, mesmo trocando os valores | `=` (guardar) no lugar de `===` (comparar), ou o valor foi escrito à mão em vez de vir da comparação. |
| Console: `TypeError: can't access property "textContent", document.getElementById(...) is null` | O `id` usado no `script.js` não existe na página. |
| A questão 4 dá `Média 33.5: Aprovado` com a primeira nota 6 | A nota veio do `prompt` e não foi convertida: `"6" + 7` junta os textos (`"67"`). Use `Number()`. |

Próximo módulo: condicionais (`if`, `else`, `else if` e `switch`).
