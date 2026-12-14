# Respostas prontas de IA (material de treino)

São respostas **simuladas**, como as que uma IA poderia devolver. Servem para treinar a leitura e o teste, e funcionam mesmo quando o Gemini não abre. Nenhuma aula depende de a IA devolver um texto específico.

## Como usar uma resposta

1. Abra o arquivo `resposta-NN.md`. Leia primeiro o **pedido**.
2. Aplique a **lista de leitura** (`modelos/modelo-lista-de-leitura.md`) na resposta, **antes** de colar.
3. Copie o bloco de código inteiro. No VS Code, abra `meu-laboratorio/app-react/src/treino/Treino.jsx`, selecione tudo (`Ctrl + A`), cole (`Ctrl + V`) e salve (`Ctrl + S`).
4. No Firefox, abra o item **Treino** do menu e preencha a **tabela de testes** (`modelos/modelo-tabela-de-testes.md`).
5. Se achar um defeito, escreva o **pedido de correção** (`modelos/modelo-pedido-de-correcao.md`) e registre tudo no **registro de pedidos**.

Algumas respostas estão certas e outras não: **não diga qual é qual antes de testar**. Quando uma resposta usa a API, ligue-a antes (`npm run banco` e `npm start` na pasta `api-biblioteca`).

## Os pedidos

- **Pedido A:** Mostre a lista de todos os livros da API em cartões, com o título, o autor e os exemplares disponíveis. Mostre «Carregando livros...» enquanto busca e uma mensagem de erro se a API falhar. Altere só o arquivo `src/treino/Treino.jsx`.
- **Pedido B:** Mostre só os livros que têm exemplares disponíveis (use os dados de `src/dados.js`), em cartões com o título e o autor. Acima dos cartões, uma linha «N livros disponíveis». Altere só o arquivo `src/treino/Treino.jsx`.
- **Pedido D:** Na tela de livros (dados de `src/dados.js`), o cartão de um livro sem exemplares disponíveis deve ficar apagado e mostrar a palavra «Esgotado». Os outros cartões ficam como estão. Altere só o arquivo `src/treino/Treino.jsx`.
- **Pedido C:** Acrescente um campo «Buscar por título» que filtra os livros de `src/dados.js` enquanto a pessoa digita, sem diferenciar maiúsculas de minúsculas. Se nenhum livro combinar, mostre «Nenhum livro encontrado.». Altere só o arquivo `src/treino/Treino.jsx`.

## As respostas

| Resposta | Pedido | Aula em que é usada |
|---|---|---|
| [`resposta-01.md`](resposta-01.md) | A | 32 (obrigatória) |
| [`resposta-02.md`](resposta-02.md) | A | 32 (obrigatória) |
| [`resposta-03.md`](resposta-03.md) | B | 32 (obrigatória) |
| [`resposta-04.md`](resposta-04.md) | A | 32 (desafio) |
| [`resposta-05.md`](resposta-05.md) | C | 32 (obrigatória) |
| [`resposta-06.md`](resposta-06.md) | A | 32 (obrigatória) |
| [`resposta-07.md`](resposta-07.md) | A | 32 (desafio) |
| [`resposta-08.md`](resposta-08.md) | B | 32 (obrigatória) |
| [`resposta-09.md`](resposta-09.md) | A | 32 (desafio) |
| [`resposta-10.md`](resposta-10.md) | C | 32 (desafio) |
| [`resposta-11.md`](resposta-11.md) | A | 32 (desafio) |
| [`resposta-12.md`](resposta-12.md) | A | 32 (desafio) |
| [`resposta-13.md`](resposta-13.md) | A | 32 (desafio) |
| [`resposta-14.md`](resposta-14.md) | A | 32 (desafio) |
| [`resposta-15.md`](resposta-15.md) | D | 33 (tarefa) |
| [`resposta-16.md`](resposta-16.md) | D | 33 (tarefa) |
| [`resposta-17.md`](resposta-17.md) | D | 33 (tarefa) |
| [`resposta-18.md`](resposta-18.md) | D | 33 (tarefa) |
