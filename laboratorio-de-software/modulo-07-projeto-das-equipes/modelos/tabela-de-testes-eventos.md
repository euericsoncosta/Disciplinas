# Tabela de testes: Eventos Escolares

Copie este arquivo para `docs/tabela-de-testes.md` do repositório da equipe. **A coluna «O que o contrato exige» é o resultado esperado** e vem do material: não mude.
Você preenche **«Ação» antes de rodar** (o que vai fazer na tela, passo a passo, com os valores) e depois **«Resultado obtido»** e **«Passou?»**.

Inclua, nas ações, os **casos de borda**: campo vazio, valor no limite e nos vizinhos, texto no lugar de número, API desligada e API pausada (`Ctrl + Z`).

## Inscrições

| Item | O que o contrato exige | Ação (você escreve) | Resultado obtido | Passou? |
|---|---|---|---|---|
| V1 | A tela «Inscrições» tem o título «Inscrições». Enquanto a API não responde, mostra «Carregando inscrições...». | | | |
| V2 | Mostra uma tabela (`<table>`) com as colunas «Evento», «Participante», «Situação» e «Posição na fila» e uma linha por inscrição de `GET /api/inscricoes`, na ordem da API. A «Situação» mostra «Confirmada», «Na espera» ou «Cancelada». A «Posição na fila» mostra o número de `posicao_na_fila` quando a inscrição está na espera, e «-» nas outras. | | | |
| V3 | Há a seleção «Filtrar por situação», com as opções «Todas», «Confirmada», «Na espera» e «Cancelada», e o botão «Filtrar». Clicar em «Filtrar» pede `GET /api/inscricoes?status={valor}` (valores `confirmada`, `espera` e `cancelada`) e mostra só as inscrições devolvidas. Com «Todas», pede sem filtro. | | | |
| V4 | Se a lista vier vazia, mostra «Nenhuma inscrição encontrada.» no lugar das linhas. | | | |
| V5 | Se a API não responder, mostra «Não foi possível falar com a API. Ela está ligada?». Se responder um erro, mostra a mensagem que veio em `erro`. Em nenhum dos dois casos a tela fica em «Carregando inscrições...». | | | |
| V6 | O botão «Nova inscrição» abre o formulário, com o título «Nova inscrição», as seleções «Evento» e «Participante» e os botões «Salvar» e «Cancelar». | | | |
| V7 | As seleções «Evento» e «Participante» (`<select>`) começam em «Selecione o evento» e «Selecione o participante» e, depois delas, trazem uma opção por item de `GET /api/eventos` (o título) e de `GET /api/participantes` (o nome), na ordem da API. O formulário envia o `id` escolhido, como número. | | | |
| V8 | Com as seleções vazias, «Salvar» mostra, uma por linha, as mensagens que a API devolveu em `detalhes` («O evento é obrigatório.» e «O participante é obrigatório.»). O formulário continua aberto. | | | |
| V9 | Se o participante já está inscrito no evento (inscrição confirmada ou na espera), mostra a mensagem da API: «O participante "{participante}" já está inscrito no evento "{evento}".». Quem cancelou pode se inscrever de novo. O formulário continua aberto. | | | |
| V10 | Quando o evento tem vaga, «Salvar» envia `POST /api/inscricoes`, mostra «Inscrição confirmada com sucesso.», fecha o formulário e a lista já mostra a nova inscrição com a situação «Confirmada». | | | |
| V11 | Quando o evento está lotado, a API devolve a inscrição com `status` «espera». Nesse caso a tela mostra «Evento lotado: o participante entrou na lista de espera.», fecha o formulário e a lista mostra a nova inscrição com a situação «Na espera» e a sua posição na fila. | | | |
| V12 | Enquanto espera a API, o botão «Salvar» fica desabilitado e com o texto «Salvando...». | | | |
| V13 | «Cancelar» (do formulário) fecha o formulário sem enviar nada à API e sem incluir inscrição. Abrir «Nova inscrição» de novo mostra as seleções vazias. | | | |
| V14 | Se a API não responder ao salvar, mostra «Não foi possível falar com a API. Ela está ligada?» e o formulário continua aberto, com o que foi escolhido. | | | |
| V15 | Cada inscrição «Confirmada» ou «Na espera» tem o botão «Cancelar inscrição» (e não tem «Excluir»). Cada inscrição «Cancelada» tem só o botão «Excluir». | | | |
| V16 | «Cancelar inscrição» mostra, dentro da página, a pergunta «Cancelar a inscrição de {participante} no evento {evento}?» com os botões «Confirmar cancelamento» e «Voltar». Nada é enviado antes de confirmar. «Voltar» fecha a pergunta e nenhuma requisição é feita. | | | |
| V17 | «Confirmar cancelamento» envia `PUT /api/inscricoes/{id}/cancelamento`, mostra «Inscrição cancelada com sucesso.» e a linha passa a «Cancelada», sem recarregar a página. | | | |
| V18 | Depois de cancelar uma inscrição **confirmada**, a tela mostra a lista como a API devolve: o primeiro da fila de espera do evento aparece «Confirmada» (a promoção é feita pela API) e os outros da fila avançam uma posição. | | | |
| V19 | Depois de cancelar uma inscrição **na espera**, ninguém é promovido: só as posições de quem estava atrás dela diminuem. | | | |
| V20 | «Excluir» mostra, dentro da página, a pergunta «Excluir a inscrição de {participante} no evento {evento}?» com os botões «Confirmar exclusão» e «Voltar». Nada é enviado antes de confirmar. | | | |
| V21 | «Confirmar exclusão» envia `DELETE /api/inscricoes/{id}`, mostra «Inscrição excluída com sucesso.» e a linha some da lista. | | | |
| V22 | Se a API recusar o cancelamento ou a exclusão (409), a tela mostra a mensagem dela e a inscrição continua na lista. | | | |

## Layout e painel

| Item | O que o contrato exige | Ação (você escreve) | Resultado obtido | Passou? |
|---|---|---|---|---|
| Y1 | Depois do login há um cabeçalho com o texto «Eventos Escolares», «Olá, {nome}» e o botão «Sair». | | | |
| Y2 | Há um menu com os botões «Painel» e «Inscrições». | | | |
| Y3 | Cada botão do menu troca a tela sem recarregar a página e mostra o título da tela («Painel», «Inscrições»). | | | |
| Y4 | A primeira tela depois do login é o «Painel». | | | |
| P1 | A tela tem o título «Painel» e, enquanto a API não responde, mostra «Carregando painel...». | | | |
| P2 | Há um cartão para cada total: «Eventos», «Participantes», «Inscrições confirmadas», «Na lista de espera», «Canceladas», «Eventos lotados». Cada cartão mostra o rótulo e o número. | | | |
| P3 | Os números são os de `GET /api/resumo` (eventos, participantes, confirmadas, na_espera, canceladas, lotados). | | | |
| P4 | Se a API não responder, o painel mostra «Não foi possível falar com a API. Ela está ligada?». | | | |
| P5 | Se a API responder um erro (por exemplo 500 com `{"erro": "..."}`), o painel mostra a mensagem que veio na resposta. | | | |

## Login e sessao

| Item | O que o contrato exige | Ação (você escreve) | Resultado obtido | Passou? |
|---|---|---|---|---|
| L1 | Ao abrir o sistema sem sessão aparece a tela de login: título «Entrar em Eventos Escolares», campos com os rótulos «E-mail» e «Senha» (começam vazios) e o botão «Entrar». Não aparece menu. | | | |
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

## Itens extras da equipe

Um por linha, **escrito pela equipe** (veja `docs/extras.md`). Preencha «ação» e «resultado esperado» **antes** de rodar.

| # | Extra | Ação | Resultado esperado | Resultado obtido | Passou? |
|---|---|---|---|---|---|
| E1 | | | | | |
| E2 | | | | | |
| E3 | | | | | |
