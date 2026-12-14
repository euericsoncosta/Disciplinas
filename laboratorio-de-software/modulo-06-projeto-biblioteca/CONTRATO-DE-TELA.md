# Contrato de tela do projeto Biblioteca

Este documento diz **o que precisa existir na tela**, não como o código é escrito. Cada aluno recebe da IA um código diferente: o contrato é o que vale para todos. É a base da **tabela de testes** de cada aula e é o que o professor confere no seu verificador.

Para pedir à IA, **não cole este documento inteiro**: cole as [regras gerais](REGRAS-DO-PROJETO.md) e o **arquivo da tela** em que você está trabalhando, na pasta [`contratos-de-tela`](contratos-de-tela/) (com os endereços da API e os campos daquela tela).

Como ler: a coluna **Aula** diz desde quando o item vale. Textos entre «» são **exatos** (maiúsculas, acentos e pontuação). `{nome}`, `{título}` e `{id}` são os valores do registro (o nome do funcionário devolvido pela API, o título do livro, o id).

Este contrato vale até a aula 44.

## Tela: Login

| Código | O que precisa existir | Aula |
|---|---|---|
| L1 | Ao abrir o sistema sem sessão aparece a tela de login: título «Entrar na Biblioteca», campos com os rótulos «E-mail» e «Senha» (começam vazios) e o botão «Entrar». Não aparece menu. | 34 em diante |
| L2 | Com algum campo vazio, clicar em «Entrar» mostra «Informe o e-mail e a senha.» e **não faz nenhuma requisição** à API. | 34 em diante |
| L3 | Com e-mail ou senha errados, mostra «E-mail ou senha incorretos.» (a mensagem vem da API) e continua na tela de login. | 34 em diante |
| L4 | Com a API desligada, mostra «Não foi possível falar com a API. Ela está ligada?». | 34 em diante |
| L5 | Enquanto espera a resposta da API, o botão fica desabilitado e com o texto «Entrando...». | 34 em diante |
| L8 | O campo «Senha» não mostra o que é digitado. | 34 em diante |
| L9 | Depois de uma mensagem de erro, digitar os dados certos e entrar funciona, e a mensagem de erro some. | 34 em diante |

## Tela: Sessão

| Código | O que precisa existir | Aula |
|---|---|---|
| S1 | Depois do login, recarregar a página (F5) continua dentro do sistema, sem pedir o login de novo. | 35 em diante |
| S2 | A sessão fica guardada só enquanto a aba existir (`sessionStorage`): uma aba nova abre no login, e nada fica em `localStorage`. | 35 em diante |
| S3 | O botão «Sair» volta ao login, mostra «Você saiu do sistema.», apaga o que foi guardado, e recarregar a página continua no login. | 35 em diante |
| S4 | Ao entrar e ao recarregar com sessão guardada, a tela confirma a sessão com `GET /api/perfil`. **Toda** requisição à API, menos o login, leva o cabeçalho `Authorization: Bearer <token>`. | 35 em diante |
| S5 | Se a API responder 401 «Sessão expirada. Faça login novamente.», a sessão é apagada, volta o login e a mensagem aparece nele. | 35 em diante |
| S6 | O mesmo vale para o 401 «Token inválido. Faça login novamente.». | 35 em diante |
| S7 | O token não aparece na tela nem no endereço da página. | 35 em diante |

## Tela: Layout

| Código | O que precisa existir | Aula |
|---|---|---|
| Y1 | Depois do login há um cabeçalho com o texto «Biblioteca», «Olá, {nome}» e o botão «Sair». | 36 em diante |
| Y2 | Há um menu com os botões «Painel», «Alunos» e «Livros». | 36 em diante |
| Y3 | Cada botão do menu troca a tela **sem recarregar a página** e mostra o título da tela («Painel», «Alunos» ou «Livros»). | 36 em diante |
| Y4 | A primeira tela depois do login é o «Painel». | 36 em diante |

## Tela: Painel

| Código | O que precisa existir | Aula |
|---|---|---|
| P1 | A tela tem o título «Painel» e, enquanto a API não responde, mostra «Carregando painel...». | 36 em diante |
| P2 | Há um cartão para cada total: «Alunos», «Livros», «Exemplares», «Disponíveis», «Agendados», «Emprestados», «Atrasados», «Devolvidos». Cada cartão mostra o rótulo e o número. | 36 em diante |
| P3 | Os números são os de `GET /api/resumo` (alunos, livros, exemplares, disponiveis, agendados, emprestados, atrasados, devolvidos). | 36 em diante |
| P4 | Se a API não responder, o painel mostra «Não foi possível falar com a API. Ela está ligada?». | 36 em diante |
| P5 | Se a API responder um erro (por exemplo 500 com `{"erro": "..."}`), o painel mostra a mensagem que veio na resposta. | 36 em diante |

## Tela: Alunos

| Código | O que precisa existir | Aula |
|---|---|---|
| A1 | A tela «Alunos» tem o título «Alunos». Enquanto a API não responde, mostra «Carregando alunos...». | 37 em diante |
| A2 | Mostra uma tabela (`<table>`) com as colunas «Nome», «Matrícula», «E-mail», «Curso» e «Série» e **uma linha por aluno** de `GET /api/alunos`, na ordem que a API devolveu. Aluno sem e-mail mostra «—» na coluna «E-mail». | 37 em diante |
| A3 | Há o campo «Buscar por nome ou matrícula» e o botão «Buscar». Clicar em «Buscar» pede `GET /api/alunos?busca={texto}` e mostra só os alunos devolvidos. Com o campo vazio, mostra todos. | 37 em diante |
| A4 | Se a lista vier vazia (por exemplo, uma busca sem resultado), mostra «Nenhum aluno encontrado.» no lugar das linhas. | 37 em diante |
| A5 | Se a API não responder, mostra «Não foi possível falar com a API. Ela está ligada?». Se responder um erro, mostra a mensagem que veio em `erro`. Em nenhum dos dois casos a tela fica em «Carregando alunos...». | 37 em diante |
| A6 | O botão «Novo aluno» abre o formulário, com o título «Novo aluno», os campos «Nome», «Matrícula», «E-mail», «Curso» e «Série» (todos começam vazios) e os botões «Salvar» e «Cancelar». | 38 em diante |
| A7 | Com campos obrigatórios vazios (ou o e-mail inválido), «Salvar» mostra, **uma por linha**, as mensagens que a API devolveu em `detalhes` (por exemplo «O nome é obrigatório.»). O formulário continua aberto com o que foi digitado e **nenhum aluno** é incluído. | 38 em diante |
| A8 | Com matrícula ou e-mail de outro aluno, mostra a mensagem da API (`erro`): «Já existe um aluno com esta matrícula.» ou «Já existe um aluno com este e-mail.». O formulário continua aberto. | 38 em diante |
| A9 | Com dados certos, «Salvar» envia `POST /api/alunos`, mostra «Aluno cadastrado com sucesso.», **fecha o formulário** e a lista já mostra o novo aluno, **sem recarregar a página**. O e-mail é opcional: sem ele, a linha mostra «—». | 38 em diante |
| A10 | Enquanto espera a API, o botão «Salvar» fica desabilitado e com o texto «Salvando...». | 38 em diante |
| A11 | «Cancelar» fecha o formulário **sem enviar nada** à API e sem incluir aluno. Abrir «Novo aluno» de novo mostra os campos vazios. | 38 em diante |
| A12 | Se a API não responder ao salvar, mostra «Não foi possível falar com a API. Ela está ligada?» e o formulário continua aberto, com o que foi digitado. | 38 em diante |
| A13 | Cada linha tem o botão «Editar». Ele abre o **mesmo formulário**, com o título «Editar aluno» e os campos já preenchidos com os dados daquele aluno (e-mail vazio fica em branco). | 39 em diante |
| A14 | «Salvar» envia `PUT /api/alunos/{id}`, mostra «Aluno atualizado com sucesso.», fecha o formulário e a lista mostra os dados novos, sem recarregar a página. Salvar **sem mudar nada** também funciona (a matrícula do próprio aluno não conta como repetida). | 39 em diante |
| A15 | «Cancelar» fecha o formulário **sem enviar nada**: a lista continua com os dados antigos. | 39 em diante |
| A16 | Na edição valem as mesmas mensagens de erro do cadastro (campos vazios, matrícula ou e-mail de **outro** aluno, API desligada) e o formulário continua aberto. | 39 em diante |
| A17 | Cada linha tem o botão «Excluir». Ele mostra, **dentro da própria página** (nunca uma janela do navegador), a pergunta «Excluir o aluno {nome}?» com os botões «Confirmar exclusão» e «Cancelar». **Nada é enviado** antes de confirmar. | 40 em diante |
| A18 | «Cancelar» fecha a pergunta: o aluno continua na lista e nenhuma requisição `DELETE` é feita. | 40 em diante |
| A19 | «Confirmar exclusão» envia `DELETE /api/alunos/{id}`, mostra «Aluno excluído com sucesso.» e o aluno some da lista, sem recarregar a página. | 40 em diante |
| A20 | Se a API recusar (aluno com empréstimos: 409), mostra a mensagem da API, «Este aluno tem empréstimos registrados e não pode ser excluído.», e o aluno continua na lista. | 40 em diante |

## Tela: Livros

| Código | O que precisa existir | Aula |
|---|---|---|
| B1 | A tela «Livros» tem o título «Livros». Enquanto a API não responde, mostra «Carregando livros...». | 41 em diante |
| B2 | Mostra uma tabela (`<table>`) com as colunas «Título», «Autor», «ISBN», «Ano», «Editora», «Quantidade» e «Disponíveis» e **uma linha por livro** de `GET /api/livros`, na ordem da API. A coluna «Editora» mostra o **nome** da editora (`editora_nome`), nunca o número. | 41 em diante |
| B3 | Há o campo «Buscar por título, autor ou ISBN» e o botão «Buscar». Clicar em «Buscar» pede `GET /api/livros?busca={texto}` e mostra só os livros devolvidos. Com o campo vazio, mostra todos. | 41 em diante |
| B4 | Se a lista vier vazia, mostra «Nenhum livro encontrado.» no lugar das linhas. | 41 em diante |
| B5 | Se a API não responder, mostra «Não foi possível falar com a API. Ela está ligada?». Se responder um erro, mostra a mensagem que veio em `erro`. Em nenhum dos dois casos a tela fica em «Carregando livros...». | 41 em diante |
| B6 | O botão «Novo livro» abre o formulário, com o título «Novo livro», os campos «Título», «Autor», «ISBN», «Ano» e «Quantidade» (começam vazios), a seleção «Editora» e os botões «Salvar» e «Cancelar». | 41 em diante |
| B7 | O campo «Editora» é uma **lista de seleção** (`<select>`) com a primeira opção «Selecione a editora» (escolhida ao abrir) e, depois dela, **uma opção por editora** de `GET /api/editoras` (o nome da editora), na ordem da API. Se as editoras não puderem ser carregadas, mostra «Não foi possível falar com a API. Ela está ligada?». | 41 em diante |
| B8 | Com campos vazios (ou sem escolher a editora), «Salvar» mostra, **uma por linha**, as mensagens que a API devolveu em `detalhes` (por exemplo «O título é obrigatório.» e «A editora é obrigatória.»). O formulário continua aberto, com o que foi digitado, e **nenhum livro** é incluído. | 41 em diante |
| B9 | Com **ano** fora do intervalo (por exemplo 1000) ou **quantidade** negativa (por exemplo -1), mostra as mensagens da API: «O ano deve ser um número inteiro entre 1450 e {ano atual}.» e «A quantidade deve ser um número inteiro entre 0 e 999.». | 41 em diante |
| B10 | Com ISBN de **outro livro**, mostra a mensagem da API: «Já existe um livro com este ISBN.». O formulário continua aberto. | 41 em diante |
| B11 | Com dados certos, «Salvar» envia `POST /api/livros` (ano, quantidade e editora **como números**), mostra «Livro cadastrado com sucesso.», fecha o formulário e a lista já mostra o novo livro, com o **nome da editora escolhida** e «Disponíveis» igual à quantidade, sem recarregar a página. | 41 em diante |
| B12 | Enquanto espera a API, o botão «Salvar» fica desabilitado e com o texto «Salvando...». | 41 em diante |
| B13 | «Cancelar» fecha o formulário **sem enviar nada** à API e sem incluir livro. Abrir «Novo livro» de novo mostra os campos vazios. | 41 em diante |
| B14 | Se a API não responder ao salvar, mostra «Não foi possível falar com a API. Ela está ligada?» e o formulário continua aberto, com o que foi digitado. | 41 em diante |
| B15 | Cada linha tem o botão «Editar». Ele abre o **mesmo formulário**, com o título «Editar livro», os campos preenchidos com os dados do livro e a **editora atual já selecionada**. | 42 em diante |
| B16 | «Salvar» envia `PUT /api/livros/{id}`, mostra «Livro atualizado com sucesso.», fecha o formulário e a lista mostra os dados novos (inclusive a troca de editora), sem recarregar a página. Salvar sem mudar nada também funciona. | 42 em diante |
| B17 | «Cancelar» fecha o formulário **sem enviar nada**: a lista continua com os dados antigos. | 42 em diante |
| B18 | Na edição valem as mesmas mensagens de erro do cadastro e, além delas, a recusa de uma **quantidade menor que os exemplares agendados ou emprestados**: mostra a mensagem da API («A quantidade não pode ser menor que {n}, o número de exemplares agendados ou emprestados.»). O formulário continua aberto. | 42 em diante |
| B19 | Cada linha tem o botão «Excluir». Ele mostra, **dentro da página**, a pergunta «Excluir o livro {título}?» com os botões «Confirmar exclusão» e «Cancelar». **Nada é enviado** antes de confirmar. | 42 em diante |
| B20 | «Cancelar» fecha a pergunta: o livro continua na lista e nenhuma requisição `DELETE` é feita. | 42 em diante |
| B21 | «Confirmar exclusão» envia `DELETE /api/livros/{id}`, mostra «Livro excluído com sucesso.» e o livro some da lista, sem recarregar a página. | 42 em diante |
| B22 | Se a API recusar (livro com empréstimos: 409), mostra a mensagem da API, «Este livro tem empréstimos registrados e não pode ser excluído.», e o livro continua na lista. | 42 em diante |

## Tela: Geral

| Código | O que precisa existir | Aula |
|---|---|---|
| G1 | Entrar, usar o sistema e sair não gera nenhum erro de JavaScript no console. | 34 em diante |
| G2 | O sistema **nunca** abre janelas do navegador (`alert`, `confirm`, `prompt`): todos os avisos e perguntas aparecem dentro da página. | 37 em diante |

## Dados de teste

Use o login de exemplo que está no README da API (`laboratorio-de-software/api-biblioteca/README.md`). **Digite à mão** no campo; não escreva o e-mail nem a senha no código e não os cole na conversa com a IA.
