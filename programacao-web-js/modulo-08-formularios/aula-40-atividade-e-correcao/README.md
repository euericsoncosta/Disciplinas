# Aula 40 – Atividade e correção: formulários

**Módulo 08 · Formulários**

Atividade curta (metade da aula) sobre as aulas [37](../aula-37-form-e-input-text/), [38](../aula-38-email-password-number/) e [39](../aula-39-radio-data-file-textarea/). Na outra metade, a correção.

## Atividade

1. Abra a pasta `aula-40-atividade-e-correcao` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. O formulário está pronto. Escreva no `script.js` as duas funções chamadas pelos botões.

### Enunciado

1. **Conferir inscrição:** crie a função `conferirInscricao()`. Os campos são `nomeInscrito`, `emailInscrito`, `idadeInscrito` e as opções `turnoManha` e `turnoTarde`. Confira, **nesta ordem**, e mostre na caixa `resultado` a primeira mensagem que valer:
   - nome **ou** e-mail vazio: `Preencha nome e e-mail`;
   - idade vazia: `Preencha a idade`;
   - idade menor que 14 (converta com `Number()`): `Idade mínima: 14 anos`;
   - nenhum turno marcado: `Escolha um turno`;
   - tudo certo: `Inscrição confirmada: Ana, 16 anos, turno da manhã` (ou `turno da tarde`).
2. **Contar caracteres:** crie a função `contarObservacao()`, que lê a caixa de texto `motivo`. Na caixa `contagem`, mostre `Observação: 35 de 200 caracteres`. Se passar de 200, mostre `Observação muito longa: 230 de 200 caracteres`.

**Teste:** tudo vazio; só o nome; idade 13 e 14; sem turno; cada turno; observação curta e uma com mais de 200 caracteres.

## Correção

### Roteiro

1. Depois do tempo da atividade, abra o seu `script.js` e o `index.html` no navegador, com o console aberto.
2. Vamos resolver cada questão juntos, no projetor.
3. Compare com o seu código e corrija o que for preciso.
4. Faça todos os testes do enunciado, preenchendo os campos e clicando nos botões: cada mensagem deve aparecer no caso certo.

### Confira no seu código

- [ ] Os nomes das funções são **iguais** aos do `onclick` dos botões.
- [ ] Os campos são lidos **dentro** das funções.
- [ ] A idade é conferida vazia **antes** de converter com `Number()`.
- [ ] As condições estão na ordem pedida, encadeadas com `else if`, para aparecer só **uma** mensagem.
- [ ] O turno é lido com `.checked`, uma opção por vez.

### Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Ao clicar, o console mostra `Uncaught ReferenceError: conferirInscricao is not defined` | A função ainda não foi escrita, ou o nome no `script.js` é diferente do que está no `onclick` do botão. Maiúsculas e minúsculas contam. Abrir a página sem clicar não dá erro. |
| Com a idade vazia aparece `Idade mínima: 14 anos` | A idade foi convertida antes de conferir o vazio: `Number("")` dá `0`, que é menor que 14. |
| Só o nome preenchido já confirma a inscrição | Usou `&&` no lugar de `\|\|` na primeira condição: com `&&`, só avisa quando **os dois** estão vazios. |
| Aparece sempre `Escolha um turno` | Usou `.value` no lugar de `.checked`, ou o id da opção está errado. |
| Aparece sempre vazio | Os campos foram lidos fora da função, quando a página abriu. |

Próximo módulo: Git e GitHub.
