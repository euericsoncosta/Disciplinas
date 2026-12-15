# Tabela de testes: Chamados de Suporte

Copie este arquivo para `docs/tabela-de-testes.md` do repositório da equipe. **A coluna «O que o contrato exige» é o resultado esperado** e vem do material: não mude.
Você preenche **«Ação» antes de rodar** (o que vai fazer na tela, passo a passo, com os valores) e depois **«Resultado obtido»** e **«Passou?»**.

Inclua, nas ações, os **casos de borda**: campo vazio, valor no limite e nos vizinhos, texto no lugar de número, API desligada e API pausada (`Ctrl + Z`).

## Chamados

| Item | O que o contrato exige | Ação (você escreve) | Resultado obtido | Passou? |
|---|---|---|---|---|
| C1 | A tela «Chamados» tem o título «Chamados». Enquanto a API não responde, mostra «Carregando chamados...». | | | |
| C2 | Mostra uma tabela (`<table>`) com as colunas «Título», «Solicitante», «Prioridade», «Situação» e «Atendente» e uma linha por chamado de `GET /api/chamados`, na ordem da API (a prioridade alta primeiro). A coluna «Prioridade» mostra «Alta», «Média» ou «Baixa»; a «Situação» mostra «Aberto», «Em atendimento» ou «Resolvido»; o «Atendente» mostra o nome de `atendido_por_nome`, ou «-» enquanto não houver atendente. | | | |
| C3 | Há a seleção «Filtrar por situação», com as opções «Todas», «Aberto», «Em atendimento» e «Resolvido», e o botão «Filtrar». Clicar em «Filtrar» pede `GET /api/chamados?status={valor}` (valores `aberto`, `em_atendimento` e `resolvido`) e mostra só os chamados devolvidos. Com «Todas», pede sem filtro. | | | |
| C4 | Se a lista vier vazia, mostra «Nenhum chamado encontrado.» no lugar das linhas. | | | |
| C5 | Se a API não responder, mostra «Não foi possível falar com a API. Ela está ligada?». Se responder um erro, mostra a mensagem que veio em `erro`. Em nenhum dos dois casos a tela fica em «Carregando chamados...». | | | |
| C6 | O botão «Novo chamado» abre o formulário, com o título «Novo chamado», as seleções «Solicitante», «Categoria» e «Prioridade», os campos «Título» e «Descrição» e os botões «Salvar» e «Cancelar». | | | |
| C7 | As seleções «Solicitante» e «Categoria» (`<select>`) começam em «Selecione o solicitante» e «Selecione a categoria» e, depois delas, trazem uma opção por item de `GET /api/solicitantes` e de `GET /api/categorias` (o nome), na ordem da API. A seleção «Prioridade» começa em «Selecione a prioridade» e traz «Baixa», «Média» e «Alta», e envia `baixa`, `media` ou `alta`. O formulário envia os ids escolhidos como números. | | | |
| C8 | Com o formulário vazio, «Salvar» mostra, uma por linha, as mensagens que a API devolveu em `detalhes` (por exemplo «O solicitante é obrigatório.», «O título é obrigatório.» e «A prioridade é obrigatória.»). O formulário continua aberto. | | | |
| C9 | Com dados certos, «Salvar» envia `POST /api/chamados`, mostra «Chamado cadastrado com sucesso.», fecha o formulário e a lista já mostra o novo chamado com a situação «Aberto» e o atendente «-». | | | |
| C10 | Enquanto espera a API, o botão «Salvar» fica desabilitado e com o texto «Salvando...». | | | |
| C11 | «Cancelar» (do formulário) fecha o formulário sem enviar nada à API e sem incluir chamado. Abrir «Novo chamado» de novo mostra os campos vazios. | | | |
| C12 | Se a API não responder ao salvar, mostra «Não foi possível falar com a API. Ela está ligada?» e o formulário continua aberto, com o que foi digitado. | | | |
| C13 | Cada chamado «Aberto» tem os botões «Iniciar atendimento» e «Excluir». Cada chamado «Em atendimento» tem só o botão «Resolver». O chamado «Resolvido» não tem botão de ação. | | | |
| C14 | «Iniciar atendimento» mostra, dentro da página, a pergunta «Iniciar o atendimento do chamado "{título}"?» com os botões «Confirmar atendimento» e «Voltar». Nada é enviado antes de confirmar. «Voltar» fecha a pergunta e nenhuma requisição é feita. | | | |
| C15 | «Confirmar atendimento» envia `PUT /api/chamados/{id}/atendimento`, mostra «Atendimento iniciado com sucesso.» e a linha passa a «Em atendimento», com o nome do atendente, sem recarregar a página. | | | |
| C16 | «Resolver» mostra, dentro da página, o campo «Solução» e os botões «Confirmar resolução» e «Voltar». Com o campo vazio, «Confirmar resolução» mostra a mensagem da API em `detalhes` («A solução é obrigatória.») e o campo continua aberto. | | | |
| C17 | Com a solução preenchida, «Confirmar resolução» envia `PUT /api/chamados/{id}/resolucao` com `solucao`, mostra «Chamado resolvido com sucesso.» e a linha passa a «Resolvido», sem botões de ação, mostrando o texto da solução na própria linha, sem recarregar a página. | | | |
| C18 | Se a API recusar a mudança de situação (409), por exemplo porque o chamado já foi iniciado por outra pessoa, a tela mostra a mensagem dela e o chamado continua na lista. | | | |
| C19 | «Excluir» mostra, dentro da página, a pergunta «Excluir o chamado "{título}"?» com os botões «Confirmar exclusão» e «Voltar». Nada é enviado antes de confirmar. | | | |
| C20 | «Confirmar exclusão» envia `DELETE /api/chamados/{id}`, mostra «Chamado excluído com sucesso.» e a linha some da lista. | | | |
| C21 | Se a API recusar a exclusão (409), a tela mostra a mensagem dela e o chamado continua na lista. | | | |
| C22 | Depois de qualquer ação, a lista continua respeitando o filtro escolhido em «Filtrar por situação». | | | |

## Layout e painel

| Item | O que o contrato exige | Ação (você escreve) | Resultado obtido | Passou? |
|---|---|---|---|---|
| Y1 | Depois do login há um cabeçalho com o texto «Chamados de Suporte», «Olá, {nome}» e o botão «Sair». | | | |
| Y2 | Há um menu com os botões «Painel» e «Chamados». | | | |
| Y3 | Cada botão do menu troca a tela sem recarregar a página e mostra o título da tela («Painel», «Chamados»). | | | |
| Y4 | A primeira tela depois do login é o «Painel». | | | |
| P1 | A tela tem o título «Painel» e, enquanto a API não responde, mostra «Carregando painel...». | | | |
| P2 | Há um cartão para cada total: «Solicitantes», «Categorias», «Chamados abertos», «Em atendimento», «Resolvidos», «Urgentes». Cada cartão mostra o rótulo e o número. | | | |
| P3 | Os números são os de `GET /api/resumo` (solicitantes, categorias, abertos, em_atendimento, resolvidos, urgentes). | | | |
| P4 | Se a API não responder, o painel mostra «Não foi possível falar com a API. Ela está ligada?». | | | |
| P5 | Se a API responder um erro (por exemplo 500 com `{"erro": "..."}`), o painel mostra a mensagem que veio na resposta. | | | |

## Login e sessao

| Item | O que o contrato exige | Ação (você escreve) | Resultado obtido | Passou? |
|---|---|---|---|---|
| L1 | Ao abrir o sistema sem sessão aparece a tela de login: título «Entrar em Chamados de Suporte», campos com os rótulos «E-mail» e «Senha» (começam vazios) e o botão «Entrar». Não aparece menu. | | | |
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
