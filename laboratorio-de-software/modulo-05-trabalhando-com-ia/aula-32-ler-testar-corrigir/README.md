# Aula 32 – Ler, testar e corrigir o que a IA escreveu

**Módulo 05 · Trabalhando com IA** · Tipo: aula

## Objetivo

Aplicar uma **lista de leitura** e uma **tabela de testes** a uma resposta de IA, achar o defeito e escrever o **pedido de correção** certo, sem depender do Gemini.

## O que você vai editar nesta aula

| Arquivo | O que fazer |
|---|---|
| `meu-laboratorio/app-react/src/treino/Treino.jsx` | **só este arquivo**: cole nele, inteira, cada resposta pronta |
| `src/dados.js`, `src/estilos.css`, `src/App.jsx` | **não edite** |

Se o menu do seu `app-react` **não** tem o item **Treino**, copie de novo, da pasta `modulo-04-base-do-react/app-react`, o arquivo `src/App.jsx` e a pasta `src/treino` para o seu projeto (não copie `node_modules`).

Tenha à mão: `modelos/modelo-lista-de-leitura.md`, `modelos/modelo-tabela-de-testes.md`, `modelos/modelo-pedido-de-correcao.md` e o `REGRAS-DO-PROJETO.md`. A API precisa estar ligada para as respostas que a usam.

## 1. Lista de leitura (antes de colar)

Seis perguntas, na ordem. Se alguma resposta for **não**, o código **não entra** no projeto: escreva o pedido de correção.

| # | Pergunta | Como conferir |
|---|---|---|
| 1 | Usa só o que o projeto permite? | olhe os `import` (só `react` e arquivos do projeto), procure `class` e tipos de TypeScript |
| 2 | Cada nome em `className` existe? | compare com a lista de classes do `REGRAS-DO-PROJETO.md` |
| 3 | Cada endereço `/api/...` e cada campo `livro.algo` existe? | compare com a lista de endereços e campos |
| 4 | Mexe só no que o pedido descreve? | procure botão, link ou tela que você não pediu |
| 5 | Tem token, senha ou dado pessoal escritos no código? | procure `token`, `senha`, `Bearer` com texto fixo |
| 6 | Eu consigo explicar cada bloco? | se não, pergunte à IA **como tutora** ou não use o bloco |

A lista de leitura acha o que dá para ver **lendo**. Há defeitos que só aparecem **testando**: por isso existe a etapa seguinte.

## 2. Tabela de testes (depois de colar)

Escreva a ação e o resultado esperado **antes** de rodar. Inclua o caso normal, o vazio, **os valores de fronteira** e o erro.

Exemplo, para o pedido "mostrar o preço total de lanches de R$ 4,50, com 10% de desconto quando a quantidade for maior que 5":

| # | Ação | Resultado esperado |
|---|---|---|
| 1 | digitar 1 unidade | R$ 4,50 |
| 2 | digitar 5 unidades (fronteira: ainda sem desconto) | R$ 22,50 |
| 3 | digitar 6 unidades (fronteira: primeiro com desconto) | R$ 24,30 |
| 4 | digitar 0 unidades | R$ 0,00 |
| 5 | digitar campo vazio | uma mensagem pedindo a quantidade, sem "NaN" na tela |
| 6 | digitar texto no lugar de número ("abc") | uma mensagem pedindo um número, sem "NaN" na tela |

Repare em 5 e 6: o defeito mais comum está **na fronteira**, e só aparece se você testar o valor certo.

## 3. Do erro ao pedido de correção

Quando algo der errado, **copie a mensagem** e monte o pedido com as quatro partes do molde (`modelos/modelo-pedido-de-correcao.md`):

| Parte | Exemplo |
|---|---|
| O que eu fiz | colei o arquivo e abri o item Treino |
| O que eu esperava | o preço de 5 unidades sem desconto |
| O que aconteceu | com 5 unidades apareceu R$ 20,25 |
| Pedido | corrija só a condição do desconto; não mude mais nada; devolva o arquivo completo |

Pedido ruim: "não funcionou, arruma". Pedido bom: **uma coisa só**, com a mensagem ou o número que você viu.

A mensagem do Vite mostra o **caminho da pasta no computador**: se ele tiver o seu nome, apague essa parte antes de colar na IA.

## 4. Quando parar de insistir

Comece uma **conversa nova**, com o `REGRAS-DO-PROJETO.md` e um pedido **menor**, quando:

- três pedidos de correção seguidos não melhoraram;
- a IA começou a mexer no que já estava certo;
- a resposta ficou maior e mais confusa do que a anterior.

Antes de colar uma resposta nova, **guarde a anterior**: copie o conteúdo do `Treino.jsx` para um arquivo de texto de reserva na pasta `meu-laboratorio`.

## 5. Prática com as respostas prontas

Para cada resposta, nesta ordem: leia o pedido, aplique a **lista de leitura**, cole no `Treino.jsx`, faça a **tabela de testes**, e, se houver defeito, escreva o **pedido de correção** e anote tudo no registro de pedidos.

- **Obrigatórias:** respostas 01, 02, 03, 05, 06, 08.
- **Desafio** (se sobrar tempo): respostas 04, 07, 09, 10, 11, 12, 13, 14.

As respostas estão em [`respostas-prontas`](../respostas-prontas/README.md). Não decida pelo "jeito" da resposta: **certas e erradas têm o mesmo tom**.

## Onde olhar quando a página não aparece ou aparece errada

| Onde | O que mostra |
|---|---|
| **Sobreposição vermelha** do Vite, em cima da página | erros de escrita e de importação, com o **arquivo, a linha e a coluna** |
| **Console** do Firefox (`Ctrl + Shift + K`) **(conferir na tela)** | erros de execução e avisos; o aviso de arquivo que "não carregou" costuma vir junto com a sobreposição, e o motivo está nela |
| **A própria página** | a API responde com `{ "erro": "..." }` e a tela mostra essa mensagem num aviso |

Copie a mensagem **inteira** para o pedido de correção. A mensagem mostra **o nome que está no código**: se você usar outro nome, ela mostra o seu.

## Para explicar com as suas palavras

1. Por que um código que "funciona" ainda pode estar errado?
2. Por que a tabela de testes precisa de um valor de fronteira?
3. O que você escreve num pedido de correção, e o que **não** escreve?

**Onde isso aparece no projeto (módulo 06):** no projeto da Biblioteca, cada tela que a IA escrever passa pela lista de leitura e pela tabela de testes antes de entrar, e o pedido de correção é o que você mais vai escrever.
