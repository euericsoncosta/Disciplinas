# Aula 41 – Atividade: Livros (parte 1)

**Módulo 06 · Projeto guiado Biblioteca** · Tipo: atividade

## Objetivo

**Atividade, sozinho:** fazer a IA escrever a tela «Livros»: **listar**, buscar e **cadastrar**, incluindo o campo «Editora» (lista de seleção com as editoras de `GET /api/editoras`) e os números como números.

## O que esta aula entrega do contrato de tela

Vale o [contrato de tela](../CONTRATO-DE-TELA.md). Itens que **passam a valer** hoje:

| Código | O que precisa existir |
|---|---|
| B1 | A tela «Livros» tem o título «Livros». Enquanto a API não responde, mostra «Carregando livros...». |
| B2 | Mostra uma tabela (`<table>`) com as colunas «Título», «Autor», «ISBN», «Ano», «Editora», «Quantidade» e «Disponíveis» e **uma linha por livro** de `GET /api/livros`, na ordem da API. A coluna «Editora» mostra o **nome** da editora (`editora_nome`), nunca o número. |
| B3 | Há o campo «Buscar por título, autor ou ISBN» e o botão «Buscar». Clicar em «Buscar» pede `GET /api/livros?busca={texto}` e mostra só os livros devolvidos. Com o campo vazio, mostra todos. |
| B4 | Se a lista vier vazia, mostra «Nenhum livro encontrado.» no lugar das linhas. |
| B5 | Se a API não responder, mostra «Não foi possível falar com a API. Ela está ligada?». Se responder um erro, mostra a mensagem que veio em `erro`. Em nenhum dos dois casos a tela fica em «Carregando livros...». |
| B6 | O botão «Novo livro» abre o formulário, com o título «Novo livro», os campos «Título», «Autor», «ISBN», «Ano» e «Quantidade» (começam vazios), a seleção «Editora» e os botões «Salvar» e «Cancelar». |
| B7 | O campo «Editora» é uma **lista de seleção** (`<select>`) com a primeira opção «Selecione a editora» (escolhida ao abrir) e, depois dela, **uma opção por editora** de `GET /api/editoras` (o nome da editora), na ordem da API. Se as editoras não puderem ser carregadas, mostra «Não foi possível falar com a API. Ela está ligada?». |
| B8 | Com campos vazios (ou sem escolher a editora), «Salvar» mostra, **uma por linha**, as mensagens que a API devolveu em `detalhes` (por exemplo «O título é obrigatório.» e «A editora é obrigatória.»). O formulário continua aberto, com o que foi digitado, e **nenhum livro** é incluído. |
| B9 | Com **ano** fora do intervalo (por exemplo 1000) ou **quantidade** negativa (por exemplo -1), mostra as mensagens da API: «O ano deve ser um número inteiro entre 1450 e {ano atual}.» e «A quantidade deve ser um número inteiro entre 0 e 999.». |
| B10 | Com ISBN de **outro livro**, mostra a mensagem da API: «Já existe um livro com este ISBN.». O formulário continua aberto. |
| B11 | Com dados certos, «Salvar» envia `POST /api/livros` (ano, quantidade e editora **como números**), mostra «Livro cadastrado com sucesso.», fecha o formulário e a lista já mostra o novo livro, com o **nome da editora escolhida** e «Disponíveis» igual à quantidade, sem recarregar a página. |
| B12 | Enquanto espera a API, o botão «Salvar» fica desabilitado e com o texto «Salvando...». |
| B13 | «Cancelar» fecha o formulário **sem enviar nada** à API e sem incluir livro. Abrir «Novo livro» de novo mostra os campos vazios. |
| B14 | Se a API não responder ao salvar, mostra «Não foi possível falar com a API. Ela está ligada?» e o formulário continua aberto, com o que foi digitado. |

## O que você vai editar nesta aula

| Arquivo | Quem escreve |
|---|---|
| `src/telas/Livros.jsx` | novo: a IA cria |
| `src/componentes/FormularioLivro.jsx` | novo: a IA cria (o nome é sugestão) |
| `src/servicos/api.js` | a IA altera (livros e editoras) |
| `src/App.jsx` | a IA altera (mostrar a tela «Livros») |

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

**1. A tela e a tabela**

> Tarefa: Crie `src/telas/Livros.jsx`: o título «Livros», o texto «Carregando livros...» enquanto espera `GET /api/livros`, e uma tabela com as colunas do contrato (a coluna «Editora» mostra o **nome**). Inclua a busca e as mensagens de lista vazia e de erro. Altere `src/App.jsx` e `src/servicos/api.js` no que for preciso.
> Formato: os arquivos que mudar, completos.

**2. O formulário**

> Tarefa: Crie `src/componentes/FormularioLivro.jsx` com os campos do contrato e o campo «Editora» como lista de seleção, que começa em «Selecione a editora» e traz as editoras de `GET /api/editoras`. `ano`, `quantidade` e `editora_id` vão como **números**.
> Formato: só esse arquivo e a função nova de `api.js`, completos.

**3. Enviar e mostrar as mensagens**

> Tarefa: Altere o formulário e `src/telas/Livros.jsx`: «Salvar» envia `POST /api/livros`, com o botão desabilitado e «Salvando...»; mostra uma mensagem por linha para `detalhes`, a mensagem de `erro` (ISBN repetido) e a de API desligada; ao dar certo, fecha, mostra «Livro cadastrado com sucesso.» e busca a lista de novo.
> Formato: os arquivos que mudar, completos.

## 2. Ler (antes de colar no projeto)

Aplique a lista de leitura da aula 32 e, **nesta aula em especial**:

- Tudo o que você aprendeu nas aulas 37 a 40, **para Livros**. Em especial:
- O campo «Editora» é um `<select>` com **uma primeira opção «Selecione a editora»** e uma opção por editora de `GET /api/editoras`?
- `ano`, `quantidade` e `editora_id` são enviados como **números**? (a API recusa texto)
- A tabela mostra o **nome** da editora (`editora_nome`) e não o número?
- Nenhuma janela do navegador e nenhuma classe de CSS que não exista?

## 3. Testar

Escreva o **resultado obtido** na sua tabela de testes (modelo da aula 32). Os casos abaixo são o mínimo, com os **casos de borda**:

| # | Ação | Resultado esperado | Item |
|---|---|---|---|
| 1 | Clicar em «Livros» | título «Livros», o campo «Buscar por título, autor ou ISBN» e o botão «Buscar»; «Carregando livros...» enquanto espera | B1 |
| 2 | Olhar a tabela | colunas «Título», «Autor», «ISBN», «Ano», «Editora», «Quantidade» e «Disponíveis»; a coluna «Editora» mostra o **nome** | B2 |
| 3 | Buscar por parte do título, por um autor e por um ISBN | só os livros que casam; com o campo vazio, todos | B3 |
| 4 | Buscar um texto que não existe | «Nenhum livro encontrado.» | B4 |
| 5 | Desligar a API e clicar em «Livros» | a mensagem de API desligada, **sem** «Carregando livros...» | B5 |
| 6 | Clicar em «Novo livro» | formulário «Novo livro» com os campos vazios e o campo «Editora» com «Selecione a editora» | B6 |
| 7 | Abrir a lista de editoras | a primeira opção é «Selecione a editora» e depois há uma opção por editora (5 no banco de exemplo), com o nome | B7 |
| 8 | Salvar com tudo vazio e sem editora | uma mensagem por linha, entre elas «O título é obrigatório.» e «A editora é obrigatória.» | B8 |
| 9 | Ano `1000` e quantidade `-1` (fronteiras) | «O ano deve ser um número inteiro entre 1450 e {ano atual}.» e «A quantidade deve ser um número inteiro entre 0 e 999.» | B9 |
| 10 | Usar o ISBN de um livro que já existe | «Já existe um livro com este ISBN.» | B10 |
| 11 | Cadastrar um livro certo, escolhendo uma editora | «Livro cadastrado com sucesso.», formulário fechado, o livro na lista com o **nome da editora** e «Disponíveis» igual à quantidade, sem recarregar | B11 |
| 12 | Pausar a API (`Ctrl + Z`) e clicar em «Salvar» | botão desabilitado com «Salvando...» | B12 |
| 13 | Preencher, «Cancelar» e abrir «Novo livro» de novo | nada enviado; campos vazios | B13 |
| 14 | Desligar a API e clicar em «Salvar» | a mensagem de API desligada; formulário aberto | B14 |

## 4. Corrigir

Os defeitos mais prováveis **nesta** etapa e como pedir a correção (uma coisa só por pedido):

| O que você vê | Pedido de correção |
|---|---|
| A coluna «Editora» mostra um número | «A coluna «Editora» deve mostrar o nome (`editora_nome`), não o `editora_id`. Mude só isso.» |
| A API recusa o cadastro com «O ano deve ser um número inteiro...» mesmo com ano certo | «`ano`, `quantidade` e `editora_id` devem ser enviados como números (`Number`), não como texto. Mude só isso.» |
| A lista de editoras vem sem a opção «Selecione a editora» | «O campo Editora deve começar com a opção «Selecione a editora». Mude só isso.» |
| As editoras são escritas no código | «As editoras devem vir de `GET /api/editoras`, não de uma lista escrita no código. Mude só isso.» |
| A IA usou uma classe de CSS que não existe | «A classe `x` não existe no CSS. Use só as classes da lista do REGRAS-DO-PROJETO.» |

## 5. Registrar

- O registro de pedidos é **uma das três entregas** da atividade. Uma linha por pedido: o que pediu, o que recebeu, o que testou, o que corrigiu.
- Marque em cada linha **qual item do contrato** (B1, B2...) o pedido tentava cumprir.
- Se alguém (colega ou professor) ajudou, escreva **quem e em quê**.

## 6. Explicar

Responda **com as suas palavras**, olhando o código que **você** entregou (é o treino da defesa oral):

1. Como o campo «Editora» consegue mostrar o **nome** e enviar o **número**? Mostre no código.
2. Por que `ano`, `quantidade` e `editora_id` precisam ser números ao enviar?
3. O que é diferente entre o cadastro de Livros e o de Alunos?

## 7. Guardar

Commit local, dentro da pasta do projeto:

```bash
git add .
git commit -m "Aula 41: livros, listar e cadastrar"
git log --oneline
```

Enviar para o GitHub é **recomendado**, mas não obrigatório hoje: se for enviar, siga a [folha de consulta do token](../../../programacao-web-js/modulo-09-git-e-github/folha-de-consulta-token.md) e **sempre** faça a limpeza do fim da aula (sair do GitHub, fechar a janela privativa, encerrar o cache de credenciais).

## Se você se perdeu

Parta do ponto de controle da aula 40 ([`fim-da-aula-40`](../pontos-de-controle/fim-da-aula-40/src)), que tem Alunos completo e «Livros» ainda em construção, como explica o [README dos pontos de controle](../pontos-de-controle/README.md).
