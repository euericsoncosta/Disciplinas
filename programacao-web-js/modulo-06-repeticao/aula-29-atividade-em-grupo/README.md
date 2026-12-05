# Aula 29 – Atividade em dupla ou trio: simulador de parcelamento

**Módulo 06 · Repetição**

Miniproblema em grupo que junta **variáveis, operadores, condicionais e repetição**. A correção é feita na [aula 30](../aula-30-correcao/).

## O problema

Uma loja de informática de Horizonte quer uma página que simule a compra de um notebook: preço à vista, total parcelado, valor de cada parcela e quanto o cliente paga a mais ao parcelar.

## Enunciado

1. **Parte 1 · À vista (variáveis e operadores):** crie `produto` (`"Notebook"`), `preco` (2400) e `numeroParcelas` (6). À vista, a loja dá 10% de desconto. Caixa `aVista`, formato `Notebook à vista: R$ ...`
2. **Parte 2 · Condição (condicionais):** até 3 parcelas, sem juros; de 4 a 10 parcelas, 5% de juros sobre o preço; mais de 10, não é permitido. Calcule o total parcelado. Caixa `condicao`, formato `6x com 5% de juros: total R$ ...` (ou `3x sem juros: total R$ ...`). Com mais de 10 parcelas, mostre `Parcelamento máximo: 10 vezes`.
3. **Parte 3 · Parcelas (repetição):** com um laço, liste cada parcela, uma por linha, no formato `Parcela 1: R$ ...`. Caixa `parcelas`.
4. **Parte 4 · Diferença:** mostre quanto o cliente paga a mais parcelando, em relação ao preço à vista. Caixa `diferencaPrecos`, formato `Parcelando, você paga R$ ... a mais`.

Com mais de 10 parcelas, as caixas `parcelas` e `diferencaPrecos` ficam **vazias**.

### Testes obrigatórios

Montem no caderno uma tabela com o que **esperam** ver em cada caixa (façam as contas à mão) e depois confiram na página:

- 6 parcelas (os valores do enunciado);
- 3 parcelas;
- 10 parcelas;
- 12 parcelas;
- outro produto e outro preço, à escolha do grupo.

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

1. Abram a pasta `aula-29-atividade-em-grupo` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. Escrevam os nomes do grupo no topo do `script.js`.
3. Resolvam **uma parte de cada vez**: escrevam, salvem, atualizem e testem antes de passar para a próxima.
4. Usem só o que já foi visto até a aula 28.
