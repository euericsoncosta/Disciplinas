# Aula 12 – Correção da atividade

**Módulo 03 · Operadores matemáticos e saída no HTML**

Esta aula é a correção da **[Aula 11 – Atividade: operadores e resultado na página](../aula-11-atividade/)**. Não há arquivos novos: use a pasta da aula 11.

## Como vai ser a correção

1. Abra a sua pasta `aula-11-atividade` no VS Code e o `index.html` no navegador, com o console aberto.
2. Vamos resolver cada questão juntos, no projetor.
3. Compare com o seu `script.js` e corrija o que for preciso.
4. Salve e clique em **Executar**: aceite os valores sugeridos (**OK**) e todas as caixas devem estar preenchidas e o console sem mensagens vermelhas. Depois teste de novo digitando outros valores.

## Confira no seu código

- [ ] Cada questão está logo abaixo do comentário com o mesmo número.
- [ ] Os dados estão em variáveis, e as contas usam os nomes das variáveis, não os resultados escritos à mão.
- [ ] Os números decimais usam **ponto** (`4.5`), não vírgula, no código e nas perguntas (a pergunta avisa: "use ponto").
- [ ] Tudo o que vem do `prompt` e entra numa conta passa por `Number(...)`. Há no máximo três `prompt` e todos têm valor sugerido.
- [ ] Onde a soma precisa acontecer antes da divisão ou da subtração, há **parênteses**.
- [ ] Cada resultado foi mostrado com a receita `document.getElementById("...").textContent = ...;`.
- [ ] O `id` dentro da receita está escrito exatamente como aparece na página, com as mesmas maiúsculas e minúsculas.
- [ ] As frases com variáveis usam **crases** e `${ }`.

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Console: `TypeError: can't access property "textContent", document.getElementById(...) is null` | O `id` usado no `script.js` não existe na página. Confira o `id` na própria página, letra por letra. As caixas que vêm depois ficam vazias, porque o script para no erro. |
| Console: `TypeError: document.getElementByID is not a function` | Erro de digitação na receita: o certo é `getElementById`. |
| Console: `SyntaxError: redeclaration of let nota1` (ou `const`, com o nome da variável repetida) | A mesma variável foi criada duas vezes com `let` ou `const`. Use outro nome. |
| A caixa fica vazia e não há erro no console | `textContent` foi escrito errado (ex.: `textcontent`). |
| Aparece `${...}` escrito na caixa | Foram usadas aspas no lugar das crases. |
| Aparece `NaN` na caixa | `NaN` quer dizer "não é um número": uma das variáveis da conta foi criada sem valor ou guarda um texto que não é número (ex.: `"seis"`). Na questão 7, também aparece quando a altura ou o peso foi digitado com **vírgula** (`1,75`). |
| A caixa `resto` mostra sempre `Resto de 47 por 2: 1`, mesmo digitando outro número | O `47` foi escrito no texto da frase em vez de vir da variável `numero`. Digitando `8`, o certo é `Resto de 8 por 2: 0`. |
| Aparece `IMC: Infinity` | A altura ficou vazia ou foi cancelada: `Number` vira `0`, e dividir por zero dá infinito. |
| A pergunta soma como texto (`Resto de 4747 ...`) ou o IMC dá um valor absurdo | Faltou `Number(...)` na resposta do `prompt`. |

Próximo módulo: comparação, operadores lógicos e ternário.
