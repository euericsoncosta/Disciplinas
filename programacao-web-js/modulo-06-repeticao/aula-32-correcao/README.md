# Aula 32 – Correção da atividade em grupo

**Módulo 06 · Repetição**

Esta aula é a correção da **[Aula 31 – Atividade em dupla ou trio: boletim e plano de recuperação](../aula-31-atividade-em-grupo/)**. Não há arquivos novos: use a pasta da aula 31.

## Como vai ser a correção

1. Cada grupo abre a sua pasta `aula-31-atividade-em-grupo` e a tabela de testes do `README.md` da aula 31.
2. Vamos resolver parte por parte no projetor. A cada parte, os grupos comparam com o próprio código.
3. Rodamos juntos os testes digitando os valores da tabela, um de cada situação: recuperação, aprovado, reprovado, reprovado por falta (trocando `faltas` no código), as fronteiras (média 7 e 4, frequência 75%) e as entradas inválidas.
4. Alguns grupos apresentam a parte de que mais gostaram ou a que deu mais trabalho.

## Confira no código do grupo

- [ ] As três notas são conferidas (de 0 a 10) **antes** de qualquer cálculo; com dado inválido, as quatro caixas mostram `Dados inválidos`.
- [ ] Os dados fixos (`nome`, `totalAulas`, `faltas`) estão em variáveis no começo, e trocar `faltas` muda todas as caixas.
- [ ] A frequência é a porcentagem de **presença**, não de faltas.
- [ ] A frequência é verificada **antes** da média na parte 2.
- [ ] As fronteiras funcionam: frequência exatamente 75%, média exatamente 7 e exatamente 4.
- [ ] O laço da parte 3 termina, e só roda para quem está em recuperação.
- [ ] O cronograma tem exatamente uma linha por atividade extra.
- [ ] Nenhum `prompt` ficou dentro de um laço.
- [ ] A tabela de testes bate com o que a página mostrou nas 13 linhas.

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Aluno com 30 faltas aparece "Aprovado" | A média foi testada antes da frequência. |
| A frequência aparece como 15% | Foi calculada a porcentagem de faltas, não de presença. |
| A página trava | O `while` da parte 3 não muda a média (ou o contador) dentro do laço. |
| Aparece plano de recuperação para aluno aprovado | Faltou a condição que limita a parte 3 a quem está em recuperação. |
| Com a nota `11` o programa calcula normalmente | Faltou o teto de 10 na conferência da nota. |
| Com **Cancelar** a média vem `0` e o aluno aparece "Reprovado" | Faltou conferir `!== null`: o `Number(null)` é `0`. |

## Autoavaliação do grupo

Cada grupo responde no caderno:

1. Qual parte foi mais difícil? Por quê?
2. Que erro vocês cometeram e como descobriram?
3. Os papéis foram trocados? Todos sabem explicar todas as partes?
