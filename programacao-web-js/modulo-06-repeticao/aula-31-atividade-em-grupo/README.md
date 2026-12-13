# Aula 31 – Atividade em dupla ou trio: boletim e plano de recuperação

**Módulo 06 · Repetição**

Miniproblema em grupo que junta **variáveis, operadores, condicionais, repetição e a conferência do que foi digitado**. A correção é feita na [aula 32](../aula-32-correcao/).

## O problema

A coordenação da escola quer uma página que monte o boletim de um aluno do 2º ano de Informática: média, frequência, situação final e, para quem ficou em recuperação, um plano de atividades extras com cronograma.

## Enunciado

1. **Entradas:** crie `nome` (`"Ana"`), `totalAulas` (80) e `faltas` (12) no código. Pergunte as três notas: `"Digite a primeira nota (use ponto, exemplo 5):"` (sugerido `"5"`) em `nota1`; `"Digite a segunda nota (use ponto, exemplo 6):"` (sugerido `"6"`) em `nota2`; `"Digite a terceira nota (use ponto, exemplo 4):"` (sugerido `"4"`) em `nota3`. Cada nota vai de 0 a 10. Se alguma for inválida, as quatro caixas mostram `Dados inválidos` e **nada é calculado**.
2. **Parte 1 · Resumo (variáveis e operadores):** calcule a média e a frequência em porcentagem (aulas assistidas sobre o total, vezes 100). Caixa `resumo`, formato `Ana: média ... | frequência ...%`
3. **Parte 2 · Situação (condicionais):** frequência abaixo de 75%: `"Reprovado por falta"` (vale mesmo com média alta); senão, média 7 ou mais: `"Aprovado"`; média 4 ou mais: `"Recuperação"`; abaixo de 4: `"Reprovado"`. Caixa `situacaoAluno`.
4. **Parte 3 · Plano de recuperação (while):** só para quem está em recuperação. Cada atividade extra soma 0.5 na média. Descubra quantas atividades são necessárias para a média chegar a 7. Caixa `plano`, formato `Atividades extras necessárias: ...`. Para as outras situações: `Sem plano de recuperação`.
5. **Parte 4 · Cronograma (for):** para cada atividade extra da parte 3, uma linha no formato `Semana 1: atividade extra 1`. Caixa `cronogramaEstudos`. Sem atividades extras: `Sem atividades extras`.

**Limite conhecido:** uma nota só com espaços (`" "`) vira `0` e passa na conferência. Não vamos tratar isso.

### Testes obrigatórios

Montem no caderno o que **esperam** ver em cada caixa (façam as contas à mão) e depois digitem os valores nas janelas, clicando em **Executar de novo**. A tabela mostra o que **deve** aparecer. Nas linhas 9 e 10, troquem `faltas` no código antes de clicar:

| # | Digite (nota1, nota2, nota3) | `resumo` | `situacaoAluno` | `plano` | `cronogramaEstudos` |
|:---:|---|---|---|---|---|
| 1 | **OK**, **OK**, **OK** (5, 6 e 4) | Ana: média 5 \| frequência 85% | Recuperação | Atividades extras necessárias: 4 | `Semana 1` a `Semana 4` |
| 2 | `8`, `7`, `9` | Ana: média 8 \| frequência 85% | Aprovado | Sem plano de recuperação | Sem atividades extras |
| 3 | `2`, `3`, `4` | Ana: média 3 \| frequência 85% | Reprovado | Sem plano de recuperação | Sem atividades extras |
| 4 | `6`, `7`, `6.5` | Ana: média 6.5 \| frequência 85% | Recuperação | Atividades extras necessárias: 1 | `Semana 1: atividade extra 1` |
| 5 | `6`, `7`, `8` (média 7: fronteira) | Ana: média 7 \| frequência 85% | Aprovado | Sem plano de recuperação | Sem atividades extras |
| 6 | `3`, `4`, `5` (média 4: fronteira) | Ana: média 4 \| frequência 85% | Recuperação | Atividades extras necessárias: 6 | `Semana 1` a `Semana 6` |
| 7 | `0`, `0`, `0` | Ana: média 0 \| frequência 85% | Reprovado | Sem plano de recuperação | Sem atividades extras |
| 8 | `10`, `10`, `10` | Ana: média 10 \| frequência 85% | Aprovado | Sem plano de recuperação | Sem atividades extras |
| 9 | `8`, `7`, `9` com `faltas` = 30 no código | Ana: média 8 \| frequência 62.5% | Reprovado por falta | Sem plano de recuperação | Sem atividades extras |
| 10 | `8`, `7`, `9` com `faltas` = 20 no código (frequência 75%: fronteira) | Ana: média 8 \| frequência 75% | Aprovado | Sem plano de recuperação | Sem atividades extras |
| 11 | `11`, `7`, `9` (passou de 10) | Dados inválidos | Dados inválidos | Dados inválidos | Dados inválidos |
| 12 | `5`, `6,5`, `4` ou `abc` ou vazio ou **Cancelar** em uma nota | Dados inválidos | Dados inválidos | Dados inválidos | Dados inválidos |
| 13 | `-1`, `7`, `9` | Dados inválidos | Dados inválidos | Dados inválidos | Dados inválidos |

## Papéis sugeridos

| Papel | O que faz |
|---|---|
| **Piloto** | Digita no VS Code. Só digita o que o grupo combinou. |
| **Navegador** | Lê o enunciado em voz alta, confere nomes de variáveis, ids e formatos, e aponta erros. |
| **Testador** | Digita os valores da tabela de testes nas janelas de pergunta e anota se cada caixa mostrou o esperado. |

- **Trio:** um papel para cada pessoa. **Troquem de papel a cada parte.**
- **Dupla:** uma pessoa é piloto; a outra é navegadora e testadora. **Troquem a cada parte.**
- No fim, todos devem saber explicar qualquer parte do código.

## Como trabalhar

1. Abram a pasta `aula-31-atividade-em-grupo` no VS Code e o `index.html` no navegador. O console fica aberto (`F12`) só para ver erros.
2. Escrevam os nomes do grupo no topo do `script.js`.
3. Resolvam **uma parte de cada vez**: escrevam, salvem, cliquem em **Executar** e testem antes de passar para a próxima.
4. Usem só o que já foi visto até a aula 28. Se a página travar, é laço infinito: fechem a aba, consertem e salvem antes de abrir de novo.
