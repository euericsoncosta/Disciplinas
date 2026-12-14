# CONTRATO DA TELA: Livros (parte 2: cole depois das regras gerais)

Estamos trabalhando na tela «Livros». Faça só os itens da aula de hoje (coluna «Aula»). A seleção «Editora» é diferente dos campos de texto: confira o formato dos números no corpo.

## Endereços e campos da API desta tela
- GET /api/livros?busca=texto (lista; sem `busca`, todos. Cada item tem: `id`, `titulo`, `autor`, `isbn`, `ano`, `quantidade`, `editora_id`, `editora_nome`, `disponiveis`)
- POST /api/livros (cria; corpo JSON: `titulo` (texto, obrigatório, até 150 caracteres); `autor` (texto, obrigatório, até 100 caracteres); `isbn` (texto, obrigatório, até 20 caracteres); `ano` (**número inteiro**, de 1450 até o ano atual); `quantidade` (**número inteiro**, de 0 até 999); `editora_id` (**número inteiro**, o id; obrigatório); devolve 201 com o registro criado)
- PUT /api/livros/{id} (altera; mesmo corpo do POST; devolve o registro alterado)
- DELETE /api/livros/{id} (exclui; 204 sem corpo; 409 `{"erro"}` se houver empréstimos)
- GET /api/editoras (lista para a seleção «Editora»; cada item tem: `id`, `nome`, `cidade`; o formulário envia o `id` escolhido, como número, em `editora_id`)

## O que precisa aparecer (textos entre «» são exatos)
### Livros
- B1 (aula 41 em diante): A tela «Livros» tem o título «Livros». Enquanto a API não responde, mostra «Carregando livros...».
- B2 (aula 41 em diante): Mostra uma tabela (`<table>`) com as colunas «Título», «Autor», «ISBN», «Ano», «Editora», «Quantidade» e «Disponíveis» e uma linha por livro de `GET /api/livros`, na ordem da API. A coluna «Editora» mostra o nome da editora (`editora_nome`), nunca o número.
- B3 (aula 41 em diante): Há o campo «Buscar por título, autor ou ISBN» e o botão «Buscar». Clicar em «Buscar» pede `GET /api/livros?busca={texto}` e mostra só os livros devolvidos. Com o campo vazio, mostra todos.
- B4 (aula 41 em diante): Se a lista vier vazia, mostra «Nenhum livro encontrado.» no lugar das linhas.
- B5 (aula 41 em diante): Se a API não responder, mostra «Não foi possível falar com a API. Ela está ligada?». Se responder um erro, mostra a mensagem que veio em `erro`. Em nenhum dos dois casos a tela fica em «Carregando livros...».
- B6 (aula 41 em diante): O botão «Novo livro» abre o formulário, com o título «Novo livro», os campos «Título», «Autor», «ISBN», «Ano» e «Quantidade» (começam vazios), a seleção «Editora» e os botões «Salvar» e «Cancelar».
- B7 (aula 41 em diante): O campo «Editora» é uma lista de seleção (`<select>`) com a primeira opção «Selecione a editora» (escolhida ao abrir) e, depois dela, uma opção por editora de `GET /api/editoras` (o nome da editora), na ordem da API. Se as editoras não puderem ser carregadas, mostra «Não foi possível falar com a API. Ela está ligada?».
- B8 (aula 41 em diante): Com campos vazios (ou sem escolher a editora), «Salvar» mostra, uma por linha, as mensagens que a API devolveu em `detalhes` (por exemplo «O título é obrigatório.» e «A editora é obrigatória.»). O formulário continua aberto, com o que foi digitado, e nenhum livro é incluído.
- B9 (aula 41 em diante): Com ano fora do intervalo (por exemplo 1000) ou quantidade negativa (por exemplo -1), mostra as mensagens da API: «O ano deve ser um número inteiro entre 1450 e {ano atual}.» e «A quantidade deve ser um número inteiro entre 0 e 999.».
- B10 (aula 41 em diante): Com ISBN de outro livro, mostra a mensagem da API: «Já existe um livro com este ISBN.». O formulário continua aberto.
- B11 (aula 41 em diante): Com dados certos, «Salvar» envia `POST /api/livros` (ano, quantidade e editora como números), mostra «Livro cadastrado com sucesso.», fecha o formulário e a lista já mostra o novo livro, com o nome da editora escolhida e «Disponíveis» igual à quantidade, sem recarregar a página.
- B12 (aula 41 em diante): Enquanto espera a API, o botão «Salvar» fica desabilitado e com o texto «Salvando...».
- B13 (aula 41 em diante): «Cancelar» fecha o formulário sem enviar nada à API e sem incluir livro. Abrir «Novo livro» de novo mostra os campos vazios.
- B14 (aula 41 em diante): Se a API não responder ao salvar, mostra «Não foi possível falar com a API. Ela está ligada?» e o formulário continua aberto, com o que foi digitado.
- B15 (aula 42 em diante): Cada linha tem o botão «Editar». Ele abre o mesmo formulário, com o título «Editar livro», os campos preenchidos com os dados do livro e a editora atual já selecionada.
- B16 (aula 42 em diante): «Salvar» envia `PUT /api/livros/{id}`, mostra «Livro atualizado com sucesso.», fecha o formulário e a lista mostra os dados novos (inclusive a troca de editora), sem recarregar a página. Salvar sem mudar nada também funciona.
- B17 (aula 42 em diante): «Cancelar» fecha o formulário sem enviar nada: a lista continua com os dados antigos.
- B18 (aula 42 em diante): Na edição valem as mesmas mensagens de erro do cadastro e, além delas, a recusa de uma quantidade menor que os exemplares agendados ou emprestados: mostra a mensagem da API («A quantidade não pode ser menor que {n}, o número de exemplares agendados ou emprestados.»). O formulário continua aberto.
- B19 (aula 42 em diante): Cada linha tem o botão «Excluir». Ele mostra, dentro da página, a pergunta «Excluir o livro {título}?» com os botões «Confirmar exclusão» e «Cancelar». Nada é enviado antes de confirmar.
- B20 (aula 42 em diante): «Cancelar» fecha a pergunta: o livro continua na lista e nenhuma requisição `DELETE` é feita.
- B21 (aula 42 em diante): «Confirmar exclusão» envia `DELETE /api/livros/{id}`, mostra «Livro excluído com sucesso.» e o livro some da lista, sem recarregar a página.
- B22 (aula 42 em diante): Se a API recusar (livro com empréstimos: 409), mostra a mensagem da API, «Este livro tem empréstimos registrados e não pode ser excluído.», e o livro continua na lista.
