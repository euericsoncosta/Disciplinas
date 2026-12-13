# Aula 29 – Atividade em dupla ou trio: simulador de parcelamento

**Módulo 06 · Repetição**

Miniproblema em grupo que junta **variáveis, operadores, condicionais, repetição e a conferência do que foi digitado**. A correção é feita na [aula 30](../aula-30-correcao/).

## O problema

Uma loja de informática de Horizonte quer uma página que simule a compra de um notebook: preço à vista, total parcelado, valor de cada parcela e quanto o cliente paga a mais ao parcelar.

## Enunciado

1. **Entradas:** pergunte `"Digite o nome do produto (exemplo Notebook):"` (sugerido `"Notebook"`) em `produto`; `"Digite o preço em reais (use ponto, exemplo 2400):"` (sugerido `"2400"`) em `preco` (mínimo 1); e `"Digite o número de parcelas (exemplo 6):"` (sugerido `"6"`) em `numeroParcelas` (mínimo 1). Confira as três respostas com a forma das aulas 17 a 25. Se alguma for inválida, as quatro caixas mostram `Dados inválidos` e **nada é calculado**.
2. **Parte 1 · À vista (variáveis e operadores):** à vista, a loja dá 10% de desconto. Caixa `aVista`, formato `Notebook à vista: R$ ...`
3. **Parte 2 · Condição (condicionais):** até 3 parcelas, sem juros; de 4 a 10 parcelas, 5% de juros sobre o preço; mais de 10, não é permitido. Calcule o total parcelado. Caixa `condicao`, formato `6x com 5% de juros: total R$ ...` (ou `3x sem juros: total R$ ...`). Com mais de 10 parcelas, mostre `Parcelamento máximo: 10 vezes`.
4. **Parte 3 · Parcelas (repetição):** com um laço, liste cada parcela, uma por linha, no formato `Parcela 1: R$ ...`. Caixa `parcelas`.
5. **Parte 4 · Diferença:** mostre quanto o cliente paga a mais parcelando, em relação ao preço à vista. Caixa `diferencaPrecos`, formato `Parcelando, você paga R$ ... a mais`.

Com mais de 10 parcelas, as caixas `parcelas` e `diferencaPrecos` ficam **vazias**.

**Limite conhecido:** um número de parcelas com ponto (`6.5`) passa na conferência. Não vamos tratar isso.

### Testes obrigatórios

Montem no caderno o que **esperam** ver em cada caixa (façam as contas à mão) e depois digitem os valores nas janelas, clicando em **Executar de novo**. A tabela mostra o que **deve** aparecer:

| # | Digite (produto, preço, parcelas) | `aVista` | `condicao` | `parcelas` | `diferencaPrecos` |
|:---:|---|---|---|---|---|
| 1 | **OK**, **OK**, **OK** (os valores sugeridos) | Notebook à vista: R$ 2160 | 6x com 5% de juros: total R$ 2520 | 6 linhas `Parcela N: R$ 420` | Parcelando, você paga R$ 360 a mais |
| 2 | **OK**, **OK**, `3` | Notebook à vista: R$ 2160 | 3x sem juros: total R$ 2400 | 3 linhas `Parcela N: R$ 800` | Parcelando, você paga R$ 240 a mais |
| 3 | **OK**, **OK**, `4` | Notebook à vista: R$ 2160 | 4x com 5% de juros: total R$ 2520 | 4 linhas `Parcela N: R$ 630` | Parcelando, você paga R$ 360 a mais |
| 4 | **OK**, **OK**, `10` | Notebook à vista: R$ 2160 | 10x com 5% de juros: total R$ 2520 | 10 linhas `Parcela N: R$ 252` | Parcelando, você paga R$ 360 a mais |
| 5 | **OK**, **OK**, `11` | Notebook à vista: R$ 2160 | Parcelamento máximo: 10 vezes | vazia | vazia |
| 6 | **OK**, **OK**, `12` | Notebook à vista: R$ 2160 | Parcelamento máximo: 10 vezes | vazia | vazia |
| 7 | `Celular`, `1000`, `5` | Celular à vista: R$ 900 | 5x com 5% de juros: total R$ 1050 | 5 linhas `Parcela N: R$ 210` | Parcelando, você paga R$ 150 a mais |
| 8 | **OK**, **OK**, `1` | Notebook à vista: R$ 2160 | 1x sem juros: total R$ 2400 | `Parcela 1: R$ 2400` | Parcelando, você paga R$ 240 a mais |
| 9 | **OK**, **OK**, `0` | Dados inválidos | Dados inválidos | Dados inválidos | Dados inválidos |
| 10 | **OK**, **OK**, `6,5` ou `abc` ou vazio ou **Cancelar** | Dados inválidos | Dados inválidos | Dados inválidos | Dados inválidos |
| 11 | **OK**, `2400,50` ou **Cancelar**, **OK** | Dados inválidos | Dados inválidos | Dados inválidos | Dados inválidos |
| 12 | **Cancelar** (produto), **OK**, **OK** | Dados inválidos | Dados inválidos | Dados inválidos | Dados inválidos |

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

1. Abram a pasta `aula-29-atividade-em-grupo` no VS Code e o `index.html` no navegador. O console fica aberto (`F12`) só para ver erros.
2. Escrevam os nomes do grupo no topo do `script.js`.
3. Resolvam **uma parte de cada vez**: escrevam, salvem, cliquem em **Executar** e testem antes de passar para a próxima.
4. Usem só o que já foi visto até a aula 28. Cada resposta digitada é conferida **antes** de os cálculos e do laço rodarem.
