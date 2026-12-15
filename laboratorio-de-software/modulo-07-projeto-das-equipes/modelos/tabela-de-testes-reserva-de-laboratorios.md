# Tabela de testes: Reserva de Laboratórios

Copie este arquivo para `docs/tabela-de-testes.md` do repositório da equipe. **A coluna «O que o contrato exige» é o resultado esperado** e vem do material: não mude.
Você preenche **«Ação» antes de rodar** (o que vai fazer na tela, passo a passo, com os valores) e depois **«Resultado obtido»** e **«Passou?»**.

Inclua, nas ações, os **casos de borda**: campo vazio, valor no limite e nos vizinhos, texto no lugar de número, API desligada e API pausada (`Ctrl + Z`).

## Layout e painel

| Item | O que o contrato exige | Ação (você escreve) | Resultado obtido | Passou? |
|---|---|---|---|---|
| Y1 | Depois do login há um cabeçalho com o texto «Reservas de Laboratórios», «Olá, {nome}» e o botão «Sair». | | | |
| Y2 | Há um menu com os botões «Painel» e «Reservas». | | | |
| Y3 | Cada botão do menu troca a tela sem recarregar a página e mostra o título da tela («Painel», «Reservas»). | | | |
| Y4 | A primeira tela depois do login é o «Painel». | | | |
| P1 | A tela tem o título «Painel» e, enquanto a API não responde, mostra «Carregando painel...». | | | |
| P2 | Há um cartão para cada total: «Laboratórios», «Turmas», «Reservas ativas», «Reservas hoje», «Próximos 7 dias», «Canceladas». Cada cartão mostra o rótulo e o número. | | | |
| P3 | Os números são os de `GET /api/resumo` (laboratorios, turmas, ativas, hoje, proximos_7_dias, canceladas). | | | |
| P4 | Se a API não responder, o painel mostra «Não foi possível falar com a API. Ela está ligada?». | | | |
| P5 | Se a API responder um erro (por exemplo 500 com `{"erro": "..."}`), o painel mostra a mensagem que veio na resposta. | | | |

## Login e sessao

| Item | O que o contrato exige | Ação (você escreve) | Resultado obtido | Passou? |
|---|---|---|---|---|
| L1 | Ao abrir o sistema sem sessão aparece a tela de login: título «Entrar em Reservas de Laboratórios», campos com os rótulos «E-mail» e «Senha» (começam vazios) e o botão «Entrar». Não aparece menu. | | | |
| L2 | Com algum campo vazio, clicar em «Entrar» mostra «Informe o e-mail e a senha.» e não faz nenhuma requisição à API. | | | |
| L3 | Com e-mail ou senha errados, mostra «E-mail ou senha incorretos.» (a mensagem vem da API) e continua na tela de login. | | | |
| L4 | Com a API desligada, mostra «Não foi possível falar com a API. Ela está ligada?». | | | |
| L5 | Enquanto espera a resposta da API, o botão fica desabilitado e com o texto «Entrando...». | | | |
| L8 | O campo «Senha» não mostra o que é digitado. | | | |
| L9 | Depois de uma mensagem de erro, digitar os dados certos e entrar funciona, e a mensagem de erro some. | | | |
| S1 | Depois do login, recarregar a página (F5) continua dentro do sistema, sem pedir o login de novo. | | | |
| S2 | A sessão fica guardada só enquanto a aba existir (`sessionStorage`): uma aba nova abre no login, e nada fica em `localStorage`. | | | |
| S3 | O botão «Sair» volta ao login, mostra «Você saiu do sistema.», apaga o que foi guardado, e recarregar a página continua no login. | | | |
| S4 | Ao entrar e ao recarregar com sessão guardada, a tela confirma a sessão com `GET /api/perfil`. Toda requisição à API, menos o login, leva o cabeçalho `Authorization: Bearer <token>`. | | | |
| S5 | Se a API responder 401 «Sessão expirada. Faça login novamente.», a sessão é apagada, volta o login e a mensagem aparece nele. | | | |
| S6 | O mesmo vale para o 401 «Token inválido. Faça login novamente.». | | | |
| S7 | O token não aparece na tela nem no endereço da página. | | | |

## Reservas

| Item | O que o contrato exige | Ação (você escreve) | Resultado obtido | Passou? |
|---|---|---|---|---|
| R1 | A tela «Reservas» tem o título «Reservas». Enquanto a API não responde, mostra «Carregando reservas...». | | | |
| R2 | Mostra uma tabela (`<table>`) com as colunas «Data», «Início», «Fim», «Laboratório», «Turma», «Finalidade» e «Situação» e uma linha por reserva de `GET /api/reservas`, na ordem da API. A coluna «Situação» mostra «Reservada» ou «Cancelada». | | | |
| R3 | Há o campo «Filtrar por data» (texto, formato AAAA-MM-DD) e o botão «Filtrar». Clicar em «Filtrar» pede `GET /api/reservas?data={texto}` e mostra só as reservas devolvidas. Com o campo vazio, mostra todas. | | | |
| R4 | Se a lista vier vazia, mostra «Nenhuma reserva encontrada.» no lugar das linhas. | | | |
| R5 | Se a API não responder, mostra «Não foi possível falar com a API. Ela está ligada?». Se responder um erro, mostra a mensagem que veio em `erro`. Em nenhum dos dois casos a tela fica em «Carregando reservas...». | | | |
| R6 | O botão «Nova reserva» abre o formulário, com o título «Nova reserva», as seleções «Laboratório» e «Turma», os campos de texto «Data», «Hora de início», «Hora de término» e «Finalidade» (começam vazios) e os botões «Salvar» e «Cancelar». | | | |
| R7 | As seleções «Laboratório» e «Turma» (`<select>`) começam em «Selecione o laboratório» e «Selecione a turma» e, depois delas, trazem uma opção por item de `GET /api/laboratorios` e de `GET /api/turmas` (o nome), na ordem da API. O formulário envia o `id` escolhido, como número. | | | |
| R8 | Com campos vazios, «Salvar» mostra, uma por linha, as mensagens que a API devolveu em `detalhes` (por exemplo «O laboratório é obrigatório.» e «A finalidade é obrigatória.»). O formulário continua aberto. | | | |
| R9 | Com data ou hora em formato errado (por exemplo «12/03/2030» ou «8:00»), mostra as mensagens da API («A data deve estar no formato AAAA-MM-DD.» e «A hora de início deve estar no formato HH:MM (de 00:00 a 23:59).»). | | | |
| R10 | Com horário inválido, mostra a mensagem da API: «A hora de término deve ser depois da hora de início.» (término igual ou antes do início), «O laboratório funciona das 07:00 às 22:00.» (fora do funcionamento) ou «A data da reserva não pode ser antes de hoje.» (data passada). O formulário continua aberto. | | | |
| R11 | Se a turma tiver mais alunos do que o laboratório comporta, mostra a mensagem da API: «A turma "{turma}" tem {n} alunos e o laboratório "{laboratório}" comporta {m}.». O formulário continua aberto. | | | |
| R12 | Se o laboratório já estiver reservado no horário (há sobreposição), mostra a mensagem da API: «O laboratório "{laboratório}" já está reservado em {data} das {início} às {fim} (turma "{turma}").». Terminar às 10:00 e começar às 10:00 não é conflito. O formulário continua aberto. | | | |
| R13 | Com dados certos, «Salvar» envia `POST /api/reservas` (laboratório e turma como números), mostra «Reserva cadastrada com sucesso.», fecha o formulário e a lista já mostra a nova reserva com a situação «Reservada». | | | |
| R14 | Enquanto espera a API, o botão «Salvar» fica desabilitado e com o texto «Salvando...». | | | |
| R15 | «Cancelar» (do formulário) fecha o formulário sem enviar nada à API e sem incluir reserva. Abrir «Nova reserva» de novo mostra os campos vazios. | | | |
| R16 | Se a API não responder ao salvar, mostra «Não foi possível falar com a API. Ela está ligada?» e o formulário continua aberto, com o que foi digitado. | | | |
| R17 | Cada reserva com situação «Reservada» tem o botão «Editar». Ele abre o mesmo formulário, com o título «Editar reserva», os campos preenchidos e o laboratório e a turma atuais já selecionados. Reserva «Cancelada» não tem o botão «Editar». | | | |
| R18 | «Salvar» na edição envia `PUT /api/reservas/{id}`, mostra «Reserva atualizada com sucesso.», fecha o formulário e a lista mostra os dados novos, sem recarregar a página. Salvar sem mudar nada também funciona (a reserva não conflita com ela mesma). Valem as mesmas mensagens de erro do cadastro. «Cancelar» fecha o formulário sem enviar nada. | | | |
| R19 | Cada reserva «Reservada» tem o botão «Cancelar reserva». Ele mostra, dentro da página, a pergunta «Cancelar a reserva de {laboratório} em {data}?» com os botões «Confirmar cancelamento» e «Voltar». Nada é enviado antes de confirmar. «Voltar» fecha a pergunta e nenhuma requisição é feita. | | | |
| R20 | «Confirmar cancelamento» envia `PUT /api/reservas/{id}/cancelamento`, mostra «Reserva cancelada com sucesso.» e a linha passa a «Cancelada», sem os botões «Editar» e «Cancelar reserva», sem recarregar a página. | | | |
| R21 | Cada linha tem o botão «Excluir». Ele mostra, dentro da página, a pergunta «Excluir a reserva de {laboratório} em {data}?» com os botões «Confirmar exclusão» e «Voltar». Nada é enviado antes de confirmar. | | | |
| R22 | «Confirmar exclusão» envia `DELETE /api/reservas/{id}`, mostra «Reserva excluída com sucesso.» e a linha some da lista. Se a reserva ainda estiver ativa, a API recusa (409) e a tela mostra a mensagem dela, «Esta reserva está ativa. Cancele a reserva antes de excluir.», e a reserva continua na lista. | | | |

## Itens extras da equipe

Um por linha, **escrito pela equipe** (veja `docs/extras.md`). Preencha «ação» e «resultado esperado» **antes** de rodar.

| # | Extra | Ação | Resultado esperado | Resultado obtido | Passou? |
|---|---|---|---|---|---|
| E1 | | | | | |
| E2 | | | | | |
| E3 | | | | | |
