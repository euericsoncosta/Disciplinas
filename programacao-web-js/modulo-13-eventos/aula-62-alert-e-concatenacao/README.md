# Aula 62 – alert: texto, variável, concatenação e interpolação

**Módulo 13 · Eventos**

## Objetivo

Mostrar mensagens com `alert`: texto, variável, concatenação, interpolação e várias linhas; e entender por que o `alert` trava a página.

## Conceito

```js
alert("Bem-vindo à aula de JavaScript!");
```

O `alert` abre uma caixa do navegador com a mensagem e um botão **OK**. Dentro dos parênteses vai **um** valor:

```js
let nome = "Ana";
let turma = "2º ano";
let nota1 = 8;
let nota2 = 7;

alert("Bem-vindo!");                              // texto
alert(nome);                                      // variável
alert("Aluno: " + nome + " | Turma: " + turma);   // concatenação (aula 10)
alert(`Média de ${nome}: ${(nota1 + nota2) / 2}`);  // interpolação, com conta dentro do ${ }
alert("Material da aula:\n- Caderno\n- Caneta");   // \n quebra a linha
```

### O alert trava a página

Enquanto a caixa está aberta, a página fica **parada**: o resto do `script.js` só continua depois do **OK**, e não dá para clicar em nada na página. O passo 6 mostra isso: a caixa `depoisDoAlert` só é preenchida depois que você clica em OK.

Por isso o `alert` é **pouco usado em site de verdade**: interrompe a pessoa, trava a página e não dá para mudar a aparência da caixa. Sites mostram mensagens na própria página, como fazemos com `textContent`. Em aula, ele é ótimo para testar e para ver o valor de uma variável.

### Nesta aula, o alert aparece ao abrir a página

**Atenção, de propósito:** os `alert` desta aula ficam soltos no `script.js`, então aparecem **assim que a página abre** (e a cada `F5`), um depois do outro. É a única aula da disciplina em que isso acontece. Na [aula 63](../aula-63-botao-onclick-alert/), eles passam para dentro de funções e só aparecem quando a pessoa clica num botão.

Dica: depois de testar um passo, comente o `alert` dele com `//`. Assim você não precisa clicar em OK em todos a cada `F5`.

Quando aparecem várias caixas seguidas, o Chrome pode mostrar, dentro da própria caixa, uma opção para **impedir que a página crie mais caixas de diálogo** **(conferir no laboratório)**. Não marque essa opção. Se marcar sem querer, os próximos `alert` da página deixam de aparecer: feche a aba e abra o `index.html` de novo.

## Passo a passo

1. Abra a pasta `aula-62-alert-e-concatenacao` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. Faça os passos 1 a 6 do `script.js`. Depois de cada um: salve, `F5` e clique em OK nas caixas.
3. **Teste:** troque o nome e as notas; experimente `alert("Nota:", nota1)` com vírgula e veja o que aparece.

## Resultado esperado

Ao abrir a página (com todos os passos feitos), aparecem estas caixas de alert, nesta ordem:

| Passo | Texto da caixa |
|---|---|
| 1 | `Bem-vindo à aula de JavaScript!` |
| 2 | `Informática` |
| 3 | `Aluno: Ana \| Turma: 2º ano` |
| 4 | `Média de Ana: 7.5` |
| 5 | `Material da aula:`, `- Caderno` e `- Caneta`, em três linhas |
| 6 | `A página está parada até você clicar em OK` |

| Caixa da página (id) | Aparece |
|---|---|
| `antesDoAlert` | `Escrito ANTES do alert` (já aparece enquanto o último alert está aberto) |
| `depoisDoAlert` | `Escrito DEPOIS do alert` (só depois do OK) |

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Com `alert("Nota:", nota1)`, a caixa mostra só `Nota:` | O `alert` mostra só o **primeiro** valor; o que vem depois da vírgula é ignorado. Junte com `+` ou com `${ }`. |
| Console: `Uncaught ReferenceError: Alert is not defined` | `Alert` com A maiúsculo. O certo é `alert`, tudo minúsculo. |
| Console: `Uncaught SyntaxError: Invalid or unexpected token` | Faltou fechar as aspas do texto. |
| A caixa mostra `[object Object]` | Passou um objeto inteiro para o `alert` (aula 54). Mostre os atributos: `aluno.nome`. |
| A caixa mostra `Média de Ana: (nota1 + nota2) / 2` | A conta ficou fora do `${ }` e virou texto. Coloque a conta **dentro** das chaves. |
| As caixas aparecem toda vez que atualiza | Correto nesta aula: os `alert` estão soltos no arquivo. Comente os que já testou. |
