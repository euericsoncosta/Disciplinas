# CONTRATO DA TELA: Chamados (parte 2: cole depois das regras gerais)

Estamos trabalhando na tela «Chamados». Faça só os itens do pedido de hoje.

## Endereços e campos da API desta tela
- GET /api/chamados?status=aberto (lista; sem `status`, todos, com a prioridade «alta» primeiro. Cada item tem: `id`, `status` («aberto», «em_atendimento» ou «resolvido»), `prioridade` («baixa», «media» ou «alta»), `titulo`, `descricao`, `solucao` (nulo até resolver), `solicitante_id`, `solicitante_nome`, `categoria_id`, `categoria_nome`, `atendido_por` e `atendido_por_nome` (nulos até iniciar o atendimento))
- POST /api/chamados (cria; corpo JSON: `solicitante_id` e `categoria_id` (**números**, o id escolhido), `titulo`, `descricao` e `prioridade`; 201 com o chamado, que nasce «aberto»; 400 `{"erro", "detalhes"}` se faltar ou estiver errado)
- PUT /api/chamados/{id}/atendimento (inicia o atendimento; sem corpo; devolve o chamado «em_atendimento»; 409 `{"erro"}` se ele não está aberto)
- PUT /api/chamados/{id}/resolucao (resolve; corpo JSON: `solucao`; devolve o chamado «resolvido»; 409 `{"erro"}` se ele não está em atendimento; 400 `{"erro", "detalhes"}` se faltar a solução)
- DELETE /api/chamados/{id} (exclui; 204 sem corpo; 409 `{"erro"}` se o chamado não está aberto)
- GET /api/solicitantes (lista para a seleção «Solicitante»; cada item tem: `id`, `nome`, `setor`, `ramal`)
- GET /api/categorias (lista para a seleção «Categoria»; cada item tem: `id`, `nome`, `descricao`)

## O que precisa aparecer (textos entre «» são exatos)
### Chamados
- C1: A tela «Chamados» tem o título «Chamados». Enquanto a API não responde, mostra «Carregando chamados...».
- C2: Mostra uma tabela (`<table>`) com as colunas «Título», «Solicitante», «Prioridade», «Situação» e «Atendente» e uma linha por chamado de `GET /api/chamados`, na ordem da API (a prioridade alta primeiro). A coluna «Prioridade» mostra «Alta», «Média» ou «Baixa»; a «Situação» mostra «Aberto», «Em atendimento» ou «Resolvido»; o «Atendente» mostra o nome de `atendido_por_nome`, ou «-» enquanto não houver atendente.
- C3: Há a seleção «Filtrar por situação», com as opções «Todas», «Aberto», «Em atendimento» e «Resolvido», e o botão «Filtrar». Clicar em «Filtrar» pede `GET /api/chamados?status={valor}` (valores `aberto`, `em_atendimento` e `resolvido`) e mostra só os chamados devolvidos. Com «Todas», pede sem filtro.
- C4: Se a lista vier vazia, mostra «Nenhum chamado encontrado.» no lugar das linhas.
- C5: Se a API não responder, mostra «Não foi possível falar com a API. Ela está ligada?». Se responder um erro, mostra a mensagem que veio em `erro`. Em nenhum dos dois casos a tela fica em «Carregando chamados...».
- C6: O botão «Novo chamado» abre o formulário, com o título «Novo chamado», as seleções «Solicitante», «Categoria» e «Prioridade», os campos «Título» e «Descrição» e os botões «Salvar» e «Cancelar».
- C7: As seleções «Solicitante» e «Categoria» (`<select>`) começam em «Selecione o solicitante» e «Selecione a categoria» e, depois delas, trazem uma opção por item de `GET /api/solicitantes` e de `GET /api/categorias` (o nome), na ordem da API. A seleção «Prioridade» começa em «Selecione a prioridade» e traz «Baixa», «Média» e «Alta», e envia `baixa`, `media` ou `alta`. O formulário envia os ids escolhidos como números.
- C8: Com o formulário vazio, «Salvar» mostra, uma por linha, as mensagens que a API devolveu em `detalhes` (por exemplo «O solicitante é obrigatório.», «O título é obrigatório.» e «A prioridade é obrigatória.»). O formulário continua aberto.
- C9: Com dados certos, «Salvar» envia `POST /api/chamados`, mostra «Chamado cadastrado com sucesso.», fecha o formulário e a lista já mostra o novo chamado com a situação «Aberto» e o atendente «-».
- C10: Enquanto espera a API, o botão «Salvar» fica desabilitado e com o texto «Salvando...».
- C11: «Cancelar» (do formulário) fecha o formulário sem enviar nada à API e sem incluir chamado. Abrir «Novo chamado» de novo mostra os campos vazios.
- C12: Se a API não responder ao salvar, mostra «Não foi possível falar com a API. Ela está ligada?» e o formulário continua aberto, com o que foi digitado.
- C13: Cada chamado «Aberto» tem os botões «Iniciar atendimento» e «Excluir». Cada chamado «Em atendimento» tem só o botão «Resolver». O chamado «Resolvido» não tem botão de ação.
- C14: «Iniciar atendimento» mostra, dentro da página, a pergunta «Iniciar o atendimento do chamado "{título}"?» com os botões «Confirmar atendimento» e «Voltar». Nada é enviado antes de confirmar. «Voltar» fecha a pergunta e nenhuma requisição é feita.
- C15: «Confirmar atendimento» envia `PUT /api/chamados/{id}/atendimento`, mostra «Atendimento iniciado com sucesso.» e a linha passa a «Em atendimento», com o nome do atendente, sem recarregar a página.
- C16: «Resolver» mostra, dentro da página, o campo «Solução» e os botões «Confirmar resolução» e «Voltar». Com o campo vazio, «Confirmar resolução» mostra a mensagem da API em `detalhes` («A solução é obrigatória.») e o campo continua aberto.
- C17: Com a solução preenchida, «Confirmar resolução» envia `PUT /api/chamados/{id}/resolucao` com `solucao`, mostra «Chamado resolvido com sucesso.» e a linha passa a «Resolvido», sem botões de ação, mostrando o texto da solução na própria linha, sem recarregar a página.
- C18: Se a API recusar a mudança de situação (409), por exemplo porque o chamado já foi iniciado por outra pessoa, a tela mostra a mensagem dela e o chamado continua na lista.
- C19: «Excluir» mostra, dentro da página, a pergunta «Excluir o chamado "{título}"?» com os botões «Confirmar exclusão» e «Voltar». Nada é enviado antes de confirmar.
- C20: «Confirmar exclusão» envia `DELETE /api/chamados/{id}`, mostra «Chamado excluído com sucesso.» e a linha some da lista.
- C21: Se a API recusar a exclusão (409), a tela mostra a mensagem dela e o chamado continua na lista.
- C22: Depois de qualquer ação, a lista continua respeitando o filtro escolhido em «Filtrar por situação».
