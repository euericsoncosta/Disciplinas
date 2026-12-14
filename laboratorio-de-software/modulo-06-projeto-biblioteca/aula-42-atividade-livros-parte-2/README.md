# Aula 42 – Atividade: Livros (parte 2)

**Módulo 06 · Projeto guiado Biblioteca** · Tipo: atividade

## Objetivo

**Atividade, sozinho:** completar «Livros» com **editar** (editora atual selecionada) e **excluir** com confirmação na página, incluindo as recusas da API; fechar a **tabela de testes** e o **registro de pedidos**.

## O que esta aula entrega do contrato de tela

Vale o [contrato de tela](../CONTRATO-DE-TELA.md). Itens que **passam a valer** hoje:

| Código | O que precisa existir |
|---|---|
| B15 | Cada linha tem o botão «Editar». Ele abre o **mesmo formulário**, com o título «Editar livro», os campos preenchidos com os dados do livro e a **editora atual já selecionada**. |
| B16 | «Salvar» envia `PUT /api/livros/{id}`, mostra «Livro atualizado com sucesso.», fecha o formulário e a lista mostra os dados novos (inclusive a troca de editora), sem recarregar a página. Salvar sem mudar nada também funciona. |
| B17 | «Cancelar» fecha o formulário **sem enviar nada**: a lista continua com os dados antigos. |
| B18 | Na edição valem as mesmas mensagens de erro do cadastro e, além delas, a recusa de uma **quantidade menor que os exemplares agendados ou emprestados**: mostra a mensagem da API («A quantidade não pode ser menor que {n}, o número de exemplares agendados ou emprestados.»). O formulário continua aberto. |
| B19 | Cada linha tem o botão «Excluir». Ele mostra, **dentro da página**, a pergunta «Excluir o livro {título}?» com os botões «Confirmar exclusão» e «Cancelar». **Nada é enviado** antes de confirmar. |
| B20 | «Cancelar» fecha a pergunta: o livro continua na lista e nenhuma requisição `DELETE` é feita. |
| B21 | «Confirmar exclusão» envia `DELETE /api/livros/{id}`, mostra «Livro excluído com sucesso.» e o livro some da lista, sem recarregar a página. |
| B22 | Se a API recusar (livro com empréstimos: 409), mostra a mensagem da API, «Este livro tem empréstimos registrados e não pode ser excluído.», e o livro continua na lista. |

## O que você vai editar nesta aula

| Arquivo | Quem escreve |
|---|---|
| `src/telas/Livros.jsx` | a IA altera (editar e excluir) |
| `src/componentes/FormularioLivro.jsx` | a IA altera (aceitar um livro já existente) |
| `src/servicos/api.js` | a IA altera (editar e excluir) |

`package.json`, `vite.config.js`, `index.html`, `src/main.jsx`, `src/config.js` e `src/estilos.css`: **nunca**. Vieram prontos e a IA não pode mudá-los.

## Atividade avaliada: você faz **sozinho**

O ciclo é o mesmo das aulas 37 a 40 (pedir, ler, testar, corrigir, registrar, explicar), agora no cadastro de **Livros**. A diferença que o contrato destaca: a **editora** vem de uma lista (`GET /api/editoras`) e é escolhida em um campo de seleção; os números (`ano`, `quantidade`, `editora_id`) vão como números; a exclusão pode ser **recusada** quando o livro tem empréstimos.

Você pode pedir ajuda à IA **como nas aulas anteriores**, mas o código entregue e a **defesa oral** são seus. O professor **não** entrega código nestas aulas.

### O que você entrega (são as três coisas que o professor vai olhar)

| Entrega | O que é |
|---|---|
| 1. O projeto | a pasta do projeto com **todas** as telas e commits locais (um por marco) |
| 2. A tabela de testes preenchida | a tabela de **todos** os itens B1 a B22 (mais G1 e G2), com **ação, resultado esperado e resultado obtido**, no modelo da aula 32 |
| 3. O registro de pedidos | uma linha por pedido à IA, no modelo da aula 33 |

### Marcos (para você e o professor saberem em que ponto está)

| Marco | Entrega | Itens do contrato | Até quando | O que precisa funcionar |
|---|---|---|---|---|
| Marco 1 | Listar | B1 a B5 | até o meio da aula 41 | a tela «Livros» lista os livros, busca, mostra lista vazia e erro |
| Marco 2 | Cadastrar | B6 a B14 | fim da aula 41 | o formulário com a lista de editoras, as mensagens da API e a lista atualizada |
| Marco 3 | Editar | B15 a B18 | meio da aula 42 | o mesmo formulário preenchido, `PUT`, cancelar e a quantidade menor que a em uso |
| Marco 4 | Excluir e entregar | B19 a B22, G1, G2 | fim da aula 42 | exclusão confirmada na página, recusa da API; **tabela de testes preenchida** e **registro de pedidos** |

No fim de cada marco, **faça o commit** e **preencha as linhas da tabela de testes** daquele marco. O professor passa pela sala e anota quem já chegou em cada um.

## 1. Pedidos sugeridos à IA

Cole **no início da conversa** as regras gerais (`REGRAS-DO-PROJETO.md`) **e** o contrato desta tela ([`contratos-de-tela/livros.md`](../contratos-de-tela/livros.md)) e, em cada pedido, o **arquivo atual** (quando existir). Pedidos **pequenos, um por vez**. Estes são sugestão: você pode pedir de outro jeito, desde que o resultado cumpra o contrato.

**1. Editar**

> Tarefa: Altere o formulário e `src/telas/Livros.jsx`: cada linha ganha «Editar», que abre o formulário «Editar livro» com os dados e a **editora atual selecionada**; «Salvar» envia `PUT /api/livros/{id}` e mostra «Livro atualizado com sucesso.».
> Formato: os arquivos que mudar, completos.

**2. Excluir com confirmação na página**

> Tarefa: Altere `src/telas/Livros.jsx`: cada linha ganha «Excluir», que mostra **na página** «Excluir o livro {título}?» com «Confirmar exclusão» e «Cancelar». O `DELETE` não tem corpo na resposta de sucesso. Mostre «Livro excluído com sucesso.».
> Formato: os arquivos que mudar, completos.

**3. As recusas da API**

> Tarefa: Altere o que for preciso para mostrar a mensagem da API quando a exclusão for recusada (livro com empréstimos) e quando a quantidade for menor que a em uso, **sem** fechar o formulário no segundo caso.
> Formato: os arquivos que mudar, completos.

## 2. Ler (antes de colar no projeto)

Aplique a lista de leitura da aula 32 e, **nesta aula em especial**:

- Ao abrir «Editar», a **editora atual** já vem selecionada?
- A recusa de **quantidade menor** que a em uso mostra a mensagem da API?
- A pergunta de exclusão está **dentro da página** e usa o **título** do livro?
- Depois de editar ou excluir, a lista é buscada de novo?

## 3. Testar

Escreva o **resultado obtido** na sua tabela de testes (modelo da aula 32). Os casos abaixo são o mínimo, com os **casos de borda**:

| # | Ação | Resultado esperado | Item |
|---|---|---|---|
| 1 | Clicar em «Editar» numa linha | formulário «Editar livro» com os campos preenchidos e a **editora atual já selecionada** | B15 |
| 2 | Trocar a editora e salvar | «Livro atualizado com sucesso.» e a linha mostra a editora nova, sem recarregar | B16 |
| 3 | Salvar sem mudar nada (fronteira) | funciona | B16 |
| 4 | Mudar o título e clicar em «Cancelar» | nada enviado; título antigo na lista | B17 |
| 5 | Editar o livro «Introdução à Enfermagem» (3 exemplares, 1 emprestado) e pôr quantidade `0` | a mensagem da API: «A quantidade não pode ser menor que {n}, o número de exemplares agendados ou emprestados.» | B18 |
| 6 | Clicar em «Excluir» numa linha | «Excluir o livro {título}?» **na página**, com «Confirmar exclusão» e «Cancelar»; nada enviado | B19 |
| 7 | Clicar em «Cancelar» | o livro continua e não houve `DELETE` | B20 |
| 8 | Cadastrar um livro de teste e excluí-lo | «Livro excluído com sucesso.» e some da lista, sem recarregar | B21 |
| 9 | Excluir um livro que tem empréstimos | «Este livro tem empréstimos registrados e não pode ser excluído.» e o livro continua | B22 |
| 10 | Procurar `confirm(`, `alert(` e `prompt(` no código | nenhum resultado | G2 |
| 11 | Conferir o Console | nenhum erro em vermelho | G1 |

## 4. Corrigir

Os defeitos mais prováveis **nesta** etapa e como pedir a correção (uma coisa só por pedido):

| O que você vê | Pedido de correção |
|---|---|
| Ao editar, a editora aparece em «Selecione a editora» | «Ao editar, a editora atual do livro deve vir selecionada. Inicialize o campo a partir de `editora_id`. Mude só isso.» |
| Trocar a editora não muda na lista | «Ao salvar a edição, envie o `editora_id` escolhido (como número) e busque a lista de novo. Mude só isso.» |
| A recusa de quantidade menor não aparece | «Quando a API recusar, mostre a mensagem que veio em `erro`. Mude só isso.» |
| Excluir um livro com empréstimos parece funcionar (mas ele volta ao atualizar) | «Só mostre «Livro excluído com sucesso.» quando a API responder sucesso; se recusar, mostre a mensagem dela e mantenha o livro. Mude só isso.» |

## 5. Registrar

- Continue o **mesmo** registro de pedidos da aula 41.
- Preencha a **tabela de testes** de Livros com o **resultado obtido** de cada caso, **antes** de pedir ajuda.
- Anote os itens do contrato que **não** ficaram prontos, sem esconder.

## 6. Explicar

Responda **com as suas palavras**, olhando o código que **você** entregou (é o treino da defesa oral):

1. Como o formulário sabe qual editora selecionar ao editar?
2. O que a API responde quando a quantidade é menor que a em uso? Onde essa mensagem aparece?
3. Qual parte do código você mudaria para o professor pedir mais um campo (por exemplo «Edição»)?

## 7. Guardar

Commit local, dentro da pasta do projeto:

```bash
git add .
git commit -m "Aula 42: livros, editar e excluir"
git log --oneline
```

Enviar para o GitHub é **recomendado**, mas não obrigatório hoje: se for enviar, siga a [folha de consulta do token](../../../programacao-web-js/modulo-09-git-e-github/folha-de-consulta-token.md) e **sempre** faça a limpeza do fim da aula (sair do GitHub, fechar a janela privativa, encerrar o cache de credenciais).

## Se você se perdeu

Livros é atividade avaliada e **não tem ponto de controle**. Releia a tabela de testes da aula 41, procure o **primeiro** caso que falha e peça **uma** correção por vez. Se travar, fale com o professor.
