# Aula 31 – Atividade em dupla ou trio: boletim e plano de recuperação

**Módulo 06 · Repetição**

Miniproblema em grupo que junta **variáveis, operadores, condicionais e repetição**. A correção é feita na [aula 32](../aula-32-correcao/).

## O problema

A coordenação da escola quer uma página que monte o boletim de um aluno do 2º ano de Informática: média, frequência, situação final e, para quem ficou em recuperação, um plano de atividades extras com cronograma.

## Enunciado

1. **Parte 1 · Resumo (variáveis e operadores):** crie `nome` (`"Ana"`), `nota1` (5), `nota2` (6), `nota3` (4), `totalAulas` (80) e `faltas` (12). Calcule a média e a frequência em porcentagem (aulas assistidas sobre o total, vezes 100). Caixa `resumo`, formato `Ana: média ... | frequência ...%`
2. **Parte 2 · Situação (condicionais):** frequência abaixo de 75%: `"Reprovado por falta"` (vale mesmo com média alta); senão, média 7 ou mais: `"Aprovado"`; média 4 ou mais: `"Recuperação"`; abaixo de 4: `"Reprovado"`. Caixa `situacao`.
3. **Parte 3 · Plano de recuperação (while):** só para quem está em recuperação. Cada atividade extra soma 0.5 na média. Descubra quantas atividades são necessárias para a média chegar a 7. Caixa `plano`, formato `Ana precisa de ... atividades extras para chegar a 7`. Para as outras situações: `Sem plano de recuperação`.
4. **Parte 4 · Cronograma (for):** para cada atividade extra da parte 3, uma linha no formato `Semana 1: atividade extra 1`. Caixa `cronograma`. Sem atividades extras: `Sem atividades extras`.

### Testes obrigatórios

Montem no caderno uma tabela com o que **esperam** ver em cada caixa (façam as contas à mão) e depois confiram na página:

- os valores do enunciado (notas 5, 6 e 4; 12 faltas);
- notas 8, 7 e 9;
- notas 8, 7 e 9 com 30 faltas;
- notas 2, 3 e 4;
- notas 6, 7 e 6.5;
- outro aluno, com nome e notas à escolha do grupo.

## Papéis sugeridos

| Papel | O que faz |
|---|---|
| **Piloto** | Digita no VS Code. Só digita o que o grupo combinou. |
| **Navegador** | Lê o enunciado em voz alta, confere nomes de variáveis, ids e formatos, e aponta erros. |
| **Testador** | Prepara a tabela de testes no caderno, troca os valores das variáveis e anota se cada caixa mostrou o esperado. |

- **Trio:** um papel para cada pessoa. **Troquem de papel a cada parte.**
- **Dupla:** uma pessoa é piloto; a outra é navegadora e testadora. **Troquem a cada parte.**
- No fim, todos devem saber explicar qualquer parte do código.

## Como trabalhar

1. Abram a pasta `aula-31-atividade-em-grupo` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. Escrevam os nomes do grupo no topo do `script.js`.
3. Resolvam **uma parte de cada vez**: escrevam, salvem, atualizem e testem antes de passar para a próxima.
4. Usem só o que já foi visto até a aula 28. Se a página travar, é laço infinito: fechem a aba, consertem e salvem antes de abrir de novo.
