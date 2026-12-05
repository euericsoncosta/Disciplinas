# Aula 80 – Tira-dúvidas: desafios opcionais

**Módulo 17 · Hospedagem e GitHub Pages**

## Objetivo

Praticar o conteúdo da disciplina em três desafios **opcionais**, do básico ao mais difícil, usando só o que já vimos. É também uma aula de tira-dúvidas: traga as perguntas que sobraram da [aula 79](../aula-79-tira-duvidas-revisao/).

## Como fazer

1. Abra a pasta desta aula no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. Faça os desafios na ordem, logo abaixo dos comentários numerados do `script.js`.
3. Só passe para o próximo nível quando o anterior funcionar sem erro no console.

## Nível 1 · básico: tabuada

**Questão 1.** `gerarTabuada()`, ligada ao botão `botaoTabuada`: lê o campo `campoTabuada` e mostra a tabuada do número em `resultadoTabuada`, uma linha por multiplicação, de 1 a 10 (`7 x 1 = 7`). Campo vazio, número fora de 1 a 10 ou texto que não é número: `Digite um número de 1 a 10`.

Revise: `.value` e `Number()` (aulas 37 e 38), `for` (aula 27), `"\n"` (aula 25) e a validação com `NaN` (aula 71).

| Ação | Resultado esperado |
|---|---|
| Número `7` | 10 linhas, de `7 x 1 = 7` até `7 x 10 = 70` |
| Campo vazio, `0`, `11` ou `abc` | `Digite um número de 1 a 10` |

## Nível 2 · intermediário: boletim

O vetor `boletim` já está no `script.js`, com quatro alunos fictícios.

**Questão 2.** `situacao(nota)`: **devolve** (`return`) `Aprovado` para nota 6 ou mais, e `Recuperação` para menos de 6.

**Questão 3.** `mostrarBoletim()`, ligada ao botão `botaoBoletim`:

- em `resultadoBoletim`, uma linha por aluno: `Ana: 8 – Aprovado`;
- em `resumoBoletim`: `Média: 7.25 | Maior nota: 9.5 (Carla) | Aprovados: 3`.

Calcule tudo com o vetor (sem escrever os números no código): se o vetor mudar, o resultado muda junto.

Revise: funções com `return` (aula 34), vetor de objetos com `for of` (aula 59), `if` (aula 17).

| Ação | Resultado esperado |
|---|---|
| Clicar em **Calcular boletim** | `Ana: 8 – Aprovado`, `Bruno: 5.5 – Recuperação`, `Carla: 9.5 – Aprovado`, `Davi: 6 – Aprovado`, e o resumo acima |

## Nível 3 · desafio: votação

O objeto `votos` já está no `script.js`: `{ HTML: 0, CSS: 0, JavaScript: 0 }`.

**Questão 4.** `registrarVoto(opcao)`: soma 1 no atributo da opção, com colchetes (`votos[opcao]`, como no `for in` da aula 58), e chama `mostrarVotacao()`. Crie `votarHtml()`, `votarCss()` e `votarJavaScript()`, que chamam `registrarVoto` com o nome da opção, e ligue cada uma ao seu botão.

**Questão 5.** `mostrarVotacao()`:

- em `resultadoVotacao`, com `for in`, uma linha por opção: `HTML: 2 votos`;
- em `vencedorVotacao`: `Nenhum voto ainda` (sem votos), `Empate` (duas ou mais opções com o maior número de votos) ou `Mais votada: HTML`;
- destaca (classe `destaque`) só o item da lista `listaOpcoes` cujo texto é o da mais votada; com empate ou sem votos, nenhum item fica destacado.

Chame `mostrarVotacao()` no fim do arquivo.

**Questão 6.** `zerarVotacao()`, ligada ao botão `botaoZerar`: volta todos os votos para 0, com `for in`, e mostra a votação de novo.

Revise: `for in` e colchetes (aula 58), eventos (aula 63), `querySelectorAll` e `classList` (aulas 67 e 68), o projeto de cadastro (módulo 15).

| Ação | Resultado esperado |
|---|---|
| Abrir a página | `HTML: 0 votos`, `CSS: 0 votos`, `JavaScript: 0 votos`; `Nenhum voto ainda`; nada destacado |
| 2 votos em HTML e 1 em JavaScript | `Mais votada: HTML`; só `HTML` destacado na lista |
| Mais 1 voto em JavaScript | `Empate`; nada destacado |
| Zerar | volta ao estado do começo |

## Resultado esperado

Os níveis que você fez funcionando, sem erro no console, com os resultados das tabelas. Os desafios são **opcionais** e não valem nota.
