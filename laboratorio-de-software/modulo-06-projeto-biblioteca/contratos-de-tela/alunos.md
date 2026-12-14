# CONTRATO DA TELA: Alunos (parte 2: cole depois das regras gerais)

Estamos trabalhando na tela «Alunos». Faça só os itens da aula de hoje (coluna «Aula»). Confirmação de exclusão dentro da página, nunca `confirm`.

## Endereços e campos da API desta tela
- GET /api/alunos?busca=texto (lista; sem `busca`, todos. Cada item tem: `id`, `nome`, `matricula`, `email`, `curso`, `serie`)
- POST /api/alunos (cria; corpo JSON: `nome` (texto, obrigatório, até 100 caracteres); `matricula` (texto, obrigatório, até 20 caracteres); `curso` (texto, obrigatório, até 60 caracteres); `serie` (texto, obrigatório, até 20 caracteres); `email` (texto com e-mail válido, opcional); devolve 201 com o registro criado)
- PUT /api/alunos/{id} (altera; mesmo corpo do POST; devolve o registro alterado)
- DELETE /api/alunos/{id} (exclui; 204 sem corpo; 409 `{"erro"}` se houver empréstimos)

## O que precisa aparecer (textos entre «» são exatos)
### Alunos
- A1 (aula 37 em diante): A tela «Alunos» tem o título «Alunos». Enquanto a API não responde, mostra «Carregando alunos...».
- A2 (aula 37 em diante): Mostra uma tabela (`<table>`) com as colunas «Nome», «Matrícula», «E-mail», «Curso» e «Série» e uma linha por aluno de `GET /api/alunos`, na ordem que a API devolveu. Aluno sem e-mail mostra «—» na coluna «E-mail».
- A3 (aula 37 em diante): Há o campo «Buscar por nome ou matrícula» e o botão «Buscar». Clicar em «Buscar» pede `GET /api/alunos?busca={texto}` e mostra só os alunos devolvidos. Com o campo vazio, mostra todos.
- A4 (aula 37 em diante): Se a lista vier vazia (por exemplo, uma busca sem resultado), mostra «Nenhum aluno encontrado.» no lugar das linhas.
- A5 (aula 37 em diante): Se a API não responder, mostra «Não foi possível falar com a API. Ela está ligada?». Se responder um erro, mostra a mensagem que veio em `erro`. Em nenhum dos dois casos a tela fica em «Carregando alunos...».
- A6 (aula 38 em diante): O botão «Novo aluno» abre o formulário, com o título «Novo aluno», os campos «Nome», «Matrícula», «E-mail», «Curso» e «Série» (todos começam vazios) e os botões «Salvar» e «Cancelar».
- A7 (aula 38 em diante): Com campos obrigatórios vazios (ou o e-mail inválido), «Salvar» mostra, uma por linha, as mensagens que a API devolveu em `detalhes` (por exemplo «O nome é obrigatório.»). O formulário continua aberto com o que foi digitado e nenhum aluno é incluído.
- A8 (aula 38 em diante): Com matrícula ou e-mail de outro aluno, mostra a mensagem da API (`erro`): «Já existe um aluno com esta matrícula.» ou «Já existe um aluno com este e-mail.». O formulário continua aberto.
- A9 (aula 38 em diante): Com dados certos, «Salvar» envia `POST /api/alunos`, mostra «Aluno cadastrado com sucesso.», fecha o formulário e a lista já mostra o novo aluno, sem recarregar a página. O e-mail é opcional: sem ele, a linha mostra «—».
- A10 (aula 38 em diante): Enquanto espera a API, o botão «Salvar» fica desabilitado e com o texto «Salvando...».
- A11 (aula 38 em diante): «Cancelar» fecha o formulário sem enviar nada à API e sem incluir aluno. Abrir «Novo aluno» de novo mostra os campos vazios.
- A12 (aula 38 em diante): Se a API não responder ao salvar, mostra «Não foi possível falar com a API. Ela está ligada?» e o formulário continua aberto, com o que foi digitado.
- A13 (aula 39 em diante): Cada linha tem o botão «Editar». Ele abre o mesmo formulário, com o título «Editar aluno» e os campos já preenchidos com os dados daquele aluno (e-mail vazio fica em branco).
- A14 (aula 39 em diante): «Salvar» envia `PUT /api/alunos/{id}`, mostra «Aluno atualizado com sucesso.», fecha o formulário e a lista mostra os dados novos, sem recarregar a página. Salvar sem mudar nada também funciona (a matrícula do próprio aluno não conta como repetida).
- A15 (aula 39 em diante): «Cancelar» fecha o formulário sem enviar nada: a lista continua com os dados antigos.
- A16 (aula 39 em diante): Na edição valem as mesmas mensagens de erro do cadastro (campos vazios, matrícula ou e-mail de outro aluno, API desligada) e o formulário continua aberto.
- A17 (aula 40 em diante): Cada linha tem o botão «Excluir». Ele mostra, dentro da própria página (nunca uma janela do navegador), a pergunta «Excluir o aluno {nome}?» com os botões «Confirmar exclusão» e «Cancelar». Nada é enviado antes de confirmar.
- A18 (aula 40 em diante): «Cancelar» fecha a pergunta: o aluno continua na lista e nenhuma requisição `DELETE` é feita.
- A19 (aula 40 em diante): «Confirmar exclusão» envia `DELETE /api/alunos/{id}`, mostra «Aluno excluído com sucesso.» e o aluno some da lista, sem recarregar a página.
- A20 (aula 40 em diante): Se a API recusar (aluno com empréstimos: 409), mostra a mensagem da API, «Este aluno tem empréstimos registrados e não pode ser excluído.», e o aluno continua na lista.
