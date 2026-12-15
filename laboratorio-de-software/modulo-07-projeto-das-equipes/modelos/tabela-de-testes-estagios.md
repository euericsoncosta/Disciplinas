# Tabela de testes: Estágios

Copie este arquivo para `docs/tabela-de-testes.md` do repositório da equipe. **A coluna «O que o contrato exige» é o resultado esperado** e vem do material: não mude.
Você preenche **«Ação» antes de rodar** (o que vai fazer na tela, passo a passo, com os valores) e depois **«Resultado obtido»** e **«Passou?»**.

Inclua, nas ações, os **casos de borda**: campo vazio, valor no limite e nos vizinhos, texto no lugar de número, API desligada e API pausada (`Ctrl + Z`).

## Candidaturas

| Item | O que o contrato exige | Ação (você escreve) | Resultado obtido | Passou? |
|---|---|---|---|---|
| E1 | A tela «Candidaturas» tem o título «Candidaturas». Enquanto a API não responde, mostra «Carregando candidaturas...». | | | |
| E2 | Mostra uma tabela (`<table>`) com as colunas «Aluno», «Vaga», «Empresa» e «Situação» e uma linha por candidatura de `GET /api/candidaturas`, na ordem da API. A coluna «Situação» mostra «Ativa», «Aprovada», «Recusada» ou «Cancelada». | | | |
| E3 | Há a seleção «Filtrar por situação», com as opções «Todas», «Ativa», «Aprovada», «Recusada» e «Cancelada», e o botão «Filtrar». Clicar em «Filtrar» pede `GET /api/candidaturas?status={valor}` (valores `ativa`, `aprovada`, `recusada` e `cancelada`) e mostra só as candidaturas devolvidas. Com «Todas», pede sem filtro. | | | |
| E4 | Se a lista vier vazia, mostra «Nenhuma candidatura encontrada.» no lugar das linhas. | | | |
| E5 | Se a API não responder, mostra «Não foi possível falar com a API. Ela está ligada?». Se responder um erro, mostra a mensagem que veio em `erro`. Em nenhum dos dois casos a tela fica em «Carregando candidaturas...». | | | |
| E6 | O botão «Nova candidatura» abre o formulário, com o título «Nova candidatura», as seleções «Aluno» e «Vaga» e os botões «Salvar» e «Cancelar». | | | |
| E7 | As seleções «Aluno» e «Vaga» (`<select>`) começam em «Selecione o aluno» e «Selecione a vaga» e, depois delas, trazem uma opção por item de `GET /api/alunos` (o nome) e de `GET /api/vagas` (o texto «{título} - {empresa}»), na ordem da API. O formulário envia o `id` escolhido, como número. | | | |
| E8 | Com as seleções vazias, «Salvar» mostra, uma por linha, as mensagens que a API devolveu em `detalhes` («O aluno é obrigatório.» e «A vaga é obrigatória.»). O formulário continua aberto. | | | |
| E9 | Se a vaga já foi preenchida, mostra a mensagem da API: «A vaga "{vaga}" já foi preenchida.». O formulário continua aberto. | | | |
| E10 | Se o aluno já se candidatou à vaga (candidatura ativa ou aprovada), mostra a mensagem da API: «O aluno "{aluno}" já se candidatou à vaga "{vaga}".». Quem teve a candidatura cancelada pode se candidatar de novo. O formulário continua aberto. | | | |
| E11 | Se o aluno já tem 3 candidaturas ativas, mostra a mensagem da API: «O aluno "{aluno}" já tem 3 candidaturas ativas. Cancele uma antes de se candidatar a outra vaga.». O formulário continua aberto. | | | |
| E12 | Com dados certos, «Salvar» envia `POST /api/candidaturas` (aluno e vaga como números), mostra «Candidatura cadastrada com sucesso.», fecha o formulário e a lista já mostra a nova candidatura com a situação «Ativa». | | | |
| E13 | Enquanto espera a API, o botão «Salvar» fica desabilitado e com o texto «Salvando...». | | | |
| E14 | «Cancelar» (do formulário) fecha o formulário sem enviar nada à API e sem incluir candidatura. Abrir «Nova candidatura» de novo mostra as seleções vazias. | | | |
| E15 | Se a API não responder ao salvar, mostra «Não foi possível falar com a API. Ela está ligada?» e o formulário continua aberto, com o que foi escolhido. | | | |
| E16 | Cada candidatura «Ativa» tem os botões «Aprovar» e «Cancelar candidatura». As outras situações não têm esses botões. «Aprovar» mostra, dentro da página, a pergunta «Aprovar a candidatura de {aluno} à vaga {vaga}?» com os botões «Confirmar aprovação» e «Voltar». Nada é enviado antes de confirmar. «Voltar» fecha a pergunta e nenhuma requisição é feita. | | | |
| E17 | «Confirmar aprovação» envia `PUT /api/candidaturas/{id}/aprovacao`, mostra «Candidatura aprovada com sucesso.» e a linha passa a «Aprovada». Se essa aprovação preencher a vaga, as outras candidaturas ativas à mesma vaga passam a «Recusada» (a lista mostra isso sem recarregar a página). | | | |
| E18 | Se a API recusar a aprovação porque a vaga já foi preenchida (409), a tela mostra a mensagem dela, «A vaga "{vaga}" já foi preenchida.», e a candidatura continua na lista. | | | |
| E19 | «Cancelar candidatura» mostra, dentro da página, a pergunta «Cancelar a candidatura de {aluno} à vaga {vaga}?» com os botões «Confirmar cancelamento» e «Voltar». Nada é enviado antes de confirmar. | | | |
| E20 | «Confirmar cancelamento» envia `PUT /api/candidaturas/{id}/cancelamento`, mostra «Candidatura cancelada com sucesso.» e a linha passa a «Cancelada», sem os botões «Aprovar» e «Cancelar candidatura», sem recarregar a página. | | | |
| E21 | Cada linha tem o botão «Excluir». Ele mostra, dentro da página, a pergunta «Excluir a candidatura de {aluno} à vaga {vaga}?» com os botões «Confirmar exclusão» e «Voltar». Nada é enviado antes de confirmar. | | | |
| E22 | «Confirmar exclusão» envia `DELETE /api/candidaturas/{id}`, mostra «Candidatura excluída com sucesso.» e a linha some da lista. Se a candidatura estiver ativa ou aprovada, a API recusa (409) e a tela mostra a mensagem dela, «Esta candidatura está ativa. Cancele a candidatura antes de excluir.» ou «Uma candidatura aprovada não pode ser excluída.», e a candidatura continua na lista. | | | |

## Layout e painel

| Item | O que o contrato exige | Ação (você escreve) | Resultado obtido | Passou? |
|---|---|---|---|---|
| Y1 | Depois do login há um cabeçalho com o texto «Estágios», «Olá, {nome}» e o botão «Sair». | | | |
| Y2 | Há um menu com os botões «Painel» e «Candidaturas». | | | |
| Y3 | Cada botão do menu troca a tela sem recarregar a página e mostra o título da tela («Painel», «Candidaturas»). | | | |
| Y4 | A primeira tela depois do login é o «Painel». | | | |
| P1 | A tela tem o título «Painel» e, enquanto a API não responde, mostra «Carregando painel...». | | | |
| P2 | Há um cartão para cada total: «Alunos», «Empresas», «Vagas abertas», «Vagas preenchidas», «Candidaturas ativas», «Aprovações». Cada cartão mostra o rótulo e o número. | | | |
| P3 | Os números são os de `GET /api/resumo` (alunos, empresas, vagas_abertas, vagas_preenchidas, ativas, aprovadas). | | | |
| P4 | Se a API não responder, o painel mostra «Não foi possível falar com a API. Ela está ligada?». | | | |
| P5 | Se a API responder um erro (por exemplo 500 com `{"erro": "..."}`), o painel mostra a mensagem que veio na resposta. | | | |

## Login e sessao

| Item | O que o contrato exige | Ação (você escreve) | Resultado obtido | Passou? |
|---|---|---|---|---|
| L1 | Ao abrir o sistema sem sessão aparece a tela de login: título «Entrar em Estágios», campos com os rótulos «E-mail» e «Senha» (começam vazios) e o botão «Entrar». Não aparece menu. | | | |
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
