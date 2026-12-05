# Aula 16 – Atividade e correção: comparação, lógicos e ternário

**Módulo 04 · Comparação, lógicos e ternário**

Atividade curta (metade da aula) sobre as aulas [13](../aula-13-operadores-de-comparacao/), [14](../aula-14-operadores-logicos/) e [15](../aula-15-ternario/). Na outra metade, a correção.

## Atividade

1. Abra a pasta `aula-16-atividade-e-correcao` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. Resolva cada questão no `script.js`, logo abaixo do comentário com o mesmo número, e mostre cada resultado na caixa indicada.

### Enunciado

1. **Senha:** crie `senhaDigitada` e `senhaCorreta`, as duas com `"horizonte2026"`. Mostre se são iguais (use `===`). Caixa `senha`, formato `Senha correta: ...`
2. **== e ===:** crie `idadeTexto` com `"16"` (texto) e `idadeNumero` com `16` (número). Compare as duas com `==` e com `===`. Caixa `comparacao`, formato `Com ==: ... | Com ===: ...`
3. **Estágio:** pode fazer estágio quem tem 16 anos ou mais **e** está cursando Informática. Crie `idade` (17) e `cursandoInformatica` (`true`). Caixa `estagio`, formato `Pode fazer estágio: ...`
4. **Resultado da média:** notas 6 e 7. Calcule a média e use o **ternário**: média 7 ou mais é `"Aprovado"`; abaixo de 7, `"Em recuperação"`. Caixa `resultado`, formato `Média ...: ...`
5. **Entrada no laboratório:** entra quem tem crachá **ou** está acompanhado de um professor. Crie `temCracha` (`false`) e `acompanhadoProfessor` (`true`). Use o **ternário** para mostrar `"Entrada liberada"` ou `"Entrada negada"` na caixa `laboratorio`.

Ao terminar, **teste**: troque os valores das variáveis (outra senha, idade 15, outras notas, crachá `true`…) e confira se as caixas mudam corretamente.

## Correção

### Roteiro

1. Depois do tempo da atividade, abra o seu `script.js` e o `index.html` no navegador, com o console aberto.
2. Vamos resolver cada questão juntos, no projetor.
3. Compare com o seu código e corrija o que for preciso.
4. Troque os valores das variáveis e atualize a página para testar todos os casos: cada caixa deve mudar de acordo.

### Confira no seu código

- [ ] Comparações usam `===` e `!==` (exceto onde a questão pede `==`).
- [ ] Cada lado de um `&&` ou `||` é uma comparação completa.
- [ ] O ternário tem as três partes: condição, `?` valor, `:` valor.
- [ ] A média foi calculada com parênteses antes de comparar.
- [ ] Os textos das caixas usam crases e `${ }`.

### Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Console: `Uncaught SyntaxError: Unexpected token '<'` | `=<` no lugar de `<=`. |
| Aparece na caixa um texto estranho com `=>` | `=>` no lugar de `>=`: não dá erro, mas não compara. |
| Console: `Uncaught SyntaxError: Unexpected token '>='` | Um dos lados do `&&` ou do `\|\|` está incompleto. |
| Console: `Uncaught SyntaxError: Unexpected token ';'` | Ternário sem a parte do `:`. |
| A caixa mostra sempre o mesmo resultado, mesmo trocando os valores | `=` (guardar) no lugar de `===` (comparar), ou o valor foi escrito à mão em vez de vir da comparação. |
| Console: `Uncaught TypeError: Cannot set properties of null (setting 'textContent')` | O `id` usado no `script.js` não existe na página. |

Próximo módulo: condicionais (`if`, `else`, `else if` e `switch`).
