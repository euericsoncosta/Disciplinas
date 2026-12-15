# CONTRATO DA TELA: Candidaturas (parte 2: cole depois das regras gerais)

Estamos trabalhando na tela «Candidaturas». Faça só os itens do pedido de hoje.

## Endereços e campos da API desta tela
- GET /api/candidaturas?status=ativa (lista; sem `status`, todas, na ordem do cadastro. Cada item tem: `id`, `status` («ativa», «aprovada», «recusada» ou «cancelada»), `aluno_id`, `aluno_nome`, `vaga_id`, `vaga_titulo`, `empresa_id`, `empresa_nome`, `funcionario_id`, `funcionario_nome`)
- POST /api/candidaturas (cria; corpo JSON: `aluno_id` e `vaga_id` (**números**, o id escolhido); 201 com a candidatura; 400 `{"erro", "detalhes"}` se faltar ou estiver errado; 409 `{"erro"}` se a vaga já foi preenchida, se o aluno já se candidatou a ela ou se já tem 3 candidaturas ativas)
- PUT /api/candidaturas/{id}/aprovacao (aprova; sem corpo; devolve a candidatura com `status` «aprovada»; 409 `{"erro"}` se ela não está ativa ou se a vaga já foi preenchida)
- PUT /api/candidaturas/{id}/cancelamento (cancela; sem corpo; devolve a candidatura com `status` «cancelada»; 409 `{"erro"}` se ela não está ativa)
- DELETE /api/candidaturas/{id} (exclui; 204 sem corpo; 409 `{"erro"}` se a candidatura está ativa ou aprovada)
- GET /api/alunos (lista para a seleção «Aluno»; cada item tem: `id`, `nome`, `matricula`, `curso`, `habilidades`)
- GET /api/vagas (lista para a seleção «Vaga»; cada item tem: `id`, `empresa_id`, `empresa_nome`, `titulo`, `habilidades`, `quantidade`, `aprovadas`, `status` («aberta» ou «preenchida»))

## O que precisa aparecer (textos entre «» são exatos)
### Candidaturas
- E1: A tela «Candidaturas» tem o título «Candidaturas». Enquanto a API não responde, mostra «Carregando candidaturas...».
- E2: Mostra uma tabela (`<table>`) com as colunas «Aluno», «Vaga», «Empresa» e «Situação» e uma linha por candidatura de `GET /api/candidaturas`, na ordem da API. A coluna «Situação» mostra «Ativa», «Aprovada», «Recusada» ou «Cancelada».
- E3: Há a seleção «Filtrar por situação», com as opções «Todas», «Ativa», «Aprovada», «Recusada» e «Cancelada», e o botão «Filtrar». Clicar em «Filtrar» pede `GET /api/candidaturas?status={valor}` (valores `ativa`, `aprovada`, `recusada` e `cancelada`) e mostra só as candidaturas devolvidas. Com «Todas», pede sem filtro.
- E4: Se a lista vier vazia, mostra «Nenhuma candidatura encontrada.» no lugar das linhas.
- E5: Se a API não responder, mostra «Não foi possível falar com a API. Ela está ligada?». Se responder um erro, mostra a mensagem que veio em `erro`. Em nenhum dos dois casos a tela fica em «Carregando candidaturas...».
- E6: O botão «Nova candidatura» abre o formulário, com o título «Nova candidatura», as seleções «Aluno» e «Vaga» e os botões «Salvar» e «Cancelar».
- E7: As seleções «Aluno» e «Vaga» (`<select>`) começam em «Selecione o aluno» e «Selecione a vaga» e, depois delas, trazem uma opção por item de `GET /api/alunos` (o nome) e de `GET /api/vagas` (o texto «{título} - {empresa}»), na ordem da API. O formulário envia o `id` escolhido, como número.
- E8: Com as seleções vazias, «Salvar» mostra, uma por linha, as mensagens que a API devolveu em `detalhes` («O aluno é obrigatório.» e «A vaga é obrigatória.»). O formulário continua aberto.
- E9: Se a vaga já foi preenchida, mostra a mensagem da API: «A vaga "{vaga}" já foi preenchida.». O formulário continua aberto.
- E10: Se o aluno já se candidatou à vaga (candidatura ativa ou aprovada), mostra a mensagem da API: «O aluno "{aluno}" já se candidatou à vaga "{vaga}".». Quem teve a candidatura cancelada pode se candidatar de novo. O formulário continua aberto.
- E11: Se o aluno já tem 3 candidaturas ativas, mostra a mensagem da API: «O aluno "{aluno}" já tem 3 candidaturas ativas. Cancele uma antes de se candidatar a outra vaga.». O formulário continua aberto.
- E12: Com dados certos, «Salvar» envia `POST /api/candidaturas` (aluno e vaga como números), mostra «Candidatura cadastrada com sucesso.», fecha o formulário e a lista já mostra a nova candidatura com a situação «Ativa».
- E13: Enquanto espera a API, o botão «Salvar» fica desabilitado e com o texto «Salvando...».
- E14: «Cancelar» (do formulário) fecha o formulário sem enviar nada à API e sem incluir candidatura. Abrir «Nova candidatura» de novo mostra as seleções vazias.
- E15: Se a API não responder ao salvar, mostra «Não foi possível falar com a API. Ela está ligada?» e o formulário continua aberto, com o que foi escolhido.
- E16: Cada candidatura «Ativa» tem os botões «Aprovar» e «Cancelar candidatura». As outras situações não têm esses botões. «Aprovar» mostra, dentro da página, a pergunta «Aprovar a candidatura de {aluno} à vaga {vaga}?» com os botões «Confirmar aprovação» e «Voltar». Nada é enviado antes de confirmar. «Voltar» fecha a pergunta e nenhuma requisição é feita.
- E17: «Confirmar aprovação» envia `PUT /api/candidaturas/{id}/aprovacao`, mostra «Candidatura aprovada com sucesso.» e a linha passa a «Aprovada». Se essa aprovação preencher a vaga, as outras candidaturas ativas à mesma vaga passam a «Recusada» (a lista mostra isso sem recarregar a página).
- E18: Se a API recusar a aprovação porque a vaga já foi preenchida (409), a tela mostra a mensagem dela, «A vaga "{vaga}" já foi preenchida.», e a candidatura continua na lista.
- E19: «Cancelar candidatura» mostra, dentro da página, a pergunta «Cancelar a candidatura de {aluno} à vaga {vaga}?» com os botões «Confirmar cancelamento» e «Voltar». Nada é enviado antes de confirmar.
- E20: «Confirmar cancelamento» envia `PUT /api/candidaturas/{id}/cancelamento`, mostra «Candidatura cancelada com sucesso.» e a linha passa a «Cancelada», sem os botões «Aprovar» e «Cancelar candidatura», sem recarregar a página.
- E21: Cada linha tem o botão «Excluir». Ele mostra, dentro da página, a pergunta «Excluir a candidatura de {aluno} à vaga {vaga}?» com os botões «Confirmar exclusão» e «Voltar». Nada é enviado antes de confirmar.
- E22: «Confirmar exclusão» envia `DELETE /api/candidaturas/{id}`, mostra «Candidatura excluída com sucesso.» e a linha some da lista. Se a candidatura estiver ativa ou aprovada, a API recusa (409) e a tela mostra a mensagem dela, «Esta candidatura está ativa. Cancele a candidatura antes de excluir.» ou «Uma candidatura aprovada não pode ser excluída.», e a candidatura continua na lista.
