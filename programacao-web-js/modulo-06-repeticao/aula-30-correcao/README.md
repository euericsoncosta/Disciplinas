# Aula 30 – Correção da atividade em grupo

**Módulo 06 · Repetição**

Esta aula é a correção da **[Aula 29 – Atividade em dupla ou trio: simulador de parcelamento](../aula-29-atividade-em-grupo/)**. Não há arquivos novos: use a pasta da aula 29.

## Como vai ser a correção

1. Cada grupo abre a sua pasta `aula-29-atividade-em-grupo` e a tabela de testes do caderno.
2. Vamos resolver parte por parte no projetor. A cada parte, os grupos comparam com o próprio código.
3. Rodamos juntos os testes obrigatórios: 6, 3, 10 e 12 parcelas.
4. Alguns grupos apresentam a parte de que mais gostaram ou a que deu mais trabalho.

## Confira no código do grupo

- [ ] Os dados estão em variáveis no começo, e trocar `numeroParcelas` ou `preco` muda todas as caixas.
- [ ] O desconto e os juros são calculados com as variáveis, não com valores escritos à mão.
- [ ] As faixas da parte 2 estão certas nas fronteiras: teste 3, 4, 10 e 11 parcelas.
- [ ] O laço lista exatamente `numeroParcelas` linhas.
- [ ] Com mais de 10 parcelas, as caixas `parcelas` e `diferencaPrecos` ficam vazias.
- [ ] A tabela de testes do caderno bate com o que a página mostrou.

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Com 12 parcelas aparecem parcelas de `R$ 0` | O laço não está protegido pela condição de no máximo 10 parcelas. |
| Com 4 parcelas aparece "sem juros" | Fronteira errada na condição (`<= 4` no lugar de `<= 3`, por exemplo). |
| A página trava | Laço infinito: o contador do laço não muda ou muda no sentido errado. |
| Valor da parcela com muitas casas decimais | Normal com alguns preços: o arredondamento ainda não foi visto. |

## Autoavaliação do grupo

Cada grupo responde no caderno:

1. Qual parte foi mais difícil? Por quê?
2. Que erro vocês cometeram e como descobriram?
3. Os papéis foram trocados? Todos sabem explicar todas as partes?
