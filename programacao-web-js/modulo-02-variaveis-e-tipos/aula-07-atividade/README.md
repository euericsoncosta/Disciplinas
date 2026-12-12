# Aula 07 – Atividade: variáveis e tipos

**Módulo 02 · Variáveis e tipos primitivos**

Atividade sobre as aulas [05](../aula-05-variaveis/) e [06](../aula-06-tipos-primitivos/). A correção é feita na [aula 08](../aula-08-correcao/).

## Como entregar

1. Abra a pasta `aula-07-atividade` no VS Code e o `index.html` no navegador, com o console aberto (`F12` → aba **Console**). Na questão 1 vão aparecer três janelas de pergunta: aceite o valor sugerido (**OK**) ou digite o seu.
2. Resolva cada questão no `script.js`, logo abaixo do comentário com o mesmo número.
3. Salve (`Ctrl + S`) e atualize a página (`F5`) depois de cada questão.
4. Use só o que vimos até agora: `console.log`, `prompt`, `let`, `const`, String, Number, Boolean, `typeof`, concatenação, interpolação e contas com `+`, `-` e `*`.

## Enunciado

1. **Cadastro:** crie `nome`, `turma` e `cidade` guardando o que a pessoa digitar (pergunte com `prompt`, sempre com um valor sugerido e com a pergunta dizendo o que digitar) e crie `idade` (número) e `matriculado` com valores escritos no código. Mostre uma ficha de cinco linhas usando **concatenação**, no formato `Nome: Maria`.
2. **Ficha em uma linha:** com as mesmas variáveis, mostre uma única frase usando **interpolação**, no formato `Maria, 16 anos, 2º ano de Informática, Horizonte`.
3. **Tipos:** mostre o tipo de cada variável da questão 1 com `typeof`.
4. **Loja:** crie variáveis para o produto `"Mouse"`, o preço `35` e a quantidade `2`. Crie uma variável `total` com a conta. Mostre, com interpolação: `2 x Mouse = R$ 70`.
5. **Estágio:** crie `horasPorDia` (6), `diasPorSemana` (5) e `horasSemana` com a conta. Mostre `Horas por semana: 30`. Na mesma semana o estagiário fez 4 horas extras: atualize `horasSemana` e mostre `Com horas extras: 34`.
6. **let ou const?** Crie `nomeEscola` (o nome da escola nunca muda) e `livrosEmprestados` (começa em 2 e muda), escolhendo a palavra certa para cada uma. Depois mude `livrosEmprestados` para 3 e mostre as duas variáveis.
7. **Encontre os erros:** no `script.js` há duas linhas com erro (7a e 7b), desativadas com `//`. Ative **uma de cada vez**, leia o erro no console e corrija a linha.
8. **Soma que não soma:** no `script.js` já existe um código que deveria mostrar a soma de duas notas (15), mas mostra `78`. Explique o motivo em um comentário e corrija o código.

> Nas questões 4 e 5, a conta deve ser feita pelo JavaScript com as variáveis: escreva a conta usando os nomes, não o resultado.
