# Aula 08 – Correção da atividade

**Módulo 02 · Variáveis e tipos primitivos**

Esta aula é a correção da **[Aula 07 – Atividade: variáveis e tipos](../aula-07-atividade/)**. Não há arquivos novos: use a pasta da aula 07.

## Como vai ser a correção

1. Abra a sua pasta `aula-07-atividade` no VS Code e o `index.html` no navegador, com o console aberto.
2. Vamos resolver cada questão juntos, no projetor.
3. Compare com o seu `script.js` e corrija o que for preciso.
4. Salve e clique em **Executar**: o console deve mostrar todas as respostas e nenhuma mensagem vermelha.

## Confira no seu código

- [ ] Cada questão está logo abaixo do comentário com o mesmo número.
- [ ] As três perguntas usam `prompt` com pergunta clara e valor sugerido; a `idade` e o `matriculado` ficaram no código.
- [ ] Cada variável foi criada **uma vez só** com `let` ou `const`. Para mudar o valor, usa-se só o nome.
- [ ] Os nomes das variáveis não têm espaço nem acento.
- [ ] O nome da variável está escrito igual em todo o código, com as mesmas maiúsculas e minúsculas.
- [ ] Na concatenação, os espaços estão dentro das aspas.
- [ ] Na interpolação, o texto está entre **crases**, e cada variável dentro de `${ }`.
- [ ] Nas contas, foram usados os nomes das variáveis, não os números.
- [ ] O arquivo foi salvo antes de clicar em Executar.

## Erros mais comuns

| No console aparece | O que costuma ser |
|---|---|
| `SyntaxError: redeclaration of let nome` | A mesma variável foi criada duas vezes com `let` (com `const` a mensagem diz `redeclaration of const nome`). |
| `ReferenceError: nome is not defined` | O nome foi digitado diferente de onde a variável foi criada. |
| `ReferenceError: can't access lexical declaration 'idade' before initialization` | A variável foi usada **antes** da linha que a cria. |
| `TypeError: invalid assignment to const 'anoLetivo'` | Uma variável `const` recebeu um novo valor. Use `let` se o valor precisa mudar. |
| `SyntaxError: identifier starts immediately after numeric literal` | O nome da variável começa com número (`1nota`). |
| `ReferenceError: Prompt is not defined` | `prompt` foi escrito com `P` maiúsculo. |
| O console mostra `null` no lugar do nome, da turma ou da cidade | Você clicou em **Cancelar**: sem resposta, o `prompt` devolve `null`. |
| `${nome}` aparece escrito no console | Foram usadas aspas no lugar das crases. |
| `Aluno:Maria` sem espaço | Faltou o espaço dentro das aspas na concatenação. |
| Nada mudou na tela | O arquivo não foi salvo ou o botão Executar não foi clicado de novo. |

Próximo módulo: operadores matemáticos e saída no HTML.
