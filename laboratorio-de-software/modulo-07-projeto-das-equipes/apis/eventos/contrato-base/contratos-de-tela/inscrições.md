# CONTRATO DA TELA: Inscrições (parte 2: cole depois das regras gerais)

Estamos trabalhando na tela «Inscrições». Faça só os itens do pedido de hoje.

## Endereços e campos da API desta tela
- GET /api/inscricoes?status=espera (lista; sem `status`, todas, na ordem do cadastro. Cada item tem: `id`, `status` («confirmada», «espera» ou «cancelada»), `evento_id`, `evento_titulo`, `participante_id`, `participante_nome`, `funcionario_id`, `funcionario_nome` e `posicao_na_fila` (o número da vez na fila de espera do evento; nulo quando não está na espera))
- POST /api/inscricoes (inscreve; corpo JSON: `evento_id` e `participante_id` (**números**, o id escolhido); 201 com a inscrição, que nasce «confirmada» se o evento tem vaga ou «espera» se está lotado; 400 `{"erro", "detalhes"}` se faltar ou estiver errado; 409 `{"erro"}` se o participante já está inscrito no evento)
- PUT /api/inscricoes/{id}/cancelamento (cancela; sem corpo; devolve a inscrição «cancelada»; ao cancelar uma inscrição confirmada, a API promove o primeiro da fila de espera do evento; 409 `{"erro"}` se ela já foi cancelada)
- DELETE /api/inscricoes/{id} (exclui; 204 sem corpo; 409 `{"erro"}` se a inscrição não está cancelada)
- GET /api/eventos (lista para a seleção «Evento»; cada item tem: `id`, `titulo`, `local`, `data`, `vagas`, `confirmadas`, `na_espera`)
- GET /api/participantes (lista para a seleção «Participante»; cada item tem: `id`, `nome`, `vinculo`, `email`)

## O que precisa aparecer (textos entre «» são exatos)
### Inscrições
- V1: A tela «Inscrições» tem o título «Inscrições». Enquanto a API não responde, mostra «Carregando inscrições...».
- V2: Mostra uma tabela (`<table>`) com as colunas «Evento», «Participante», «Situação» e «Posição na fila» e uma linha por inscrição de `GET /api/inscricoes`, na ordem da API. A «Situação» mostra «Confirmada», «Na espera» ou «Cancelada». A «Posição na fila» mostra o número de `posicao_na_fila` quando a inscrição está na espera, e «-» nas outras.
- V3: Há a seleção «Filtrar por situação», com as opções «Todas», «Confirmada», «Na espera» e «Cancelada», e o botão «Filtrar». Clicar em «Filtrar» pede `GET /api/inscricoes?status={valor}` (valores `confirmada`, `espera` e `cancelada`) e mostra só as inscrições devolvidas. Com «Todas», pede sem filtro.
- V4: Se a lista vier vazia, mostra «Nenhuma inscrição encontrada.» no lugar das linhas.
- V5: Se a API não responder, mostra «Não foi possível falar com a API. Ela está ligada?». Se responder um erro, mostra a mensagem que veio em `erro`. Em nenhum dos dois casos a tela fica em «Carregando inscrições...».
- V6: O botão «Nova inscrição» abre o formulário, com o título «Nova inscrição», as seleções «Evento» e «Participante» e os botões «Salvar» e «Cancelar».
- V7: As seleções «Evento» e «Participante» (`<select>`) começam em «Selecione o evento» e «Selecione o participante» e, depois delas, trazem uma opção por item de `GET /api/eventos` (o título) e de `GET /api/participantes` (o nome), na ordem da API. O formulário envia o `id` escolhido, como número.
- V8: Com as seleções vazias, «Salvar» mostra, uma por linha, as mensagens que a API devolveu em `detalhes` («O evento é obrigatório.» e «O participante é obrigatório.»). O formulário continua aberto.
- V9: Se o participante já está inscrito no evento (inscrição confirmada ou na espera), mostra a mensagem da API: «O participante "{participante}" já está inscrito no evento "{evento}".». Quem cancelou pode se inscrever de novo. O formulário continua aberto.
- V10: Quando o evento tem vaga, «Salvar» envia `POST /api/inscricoes`, mostra «Inscrição confirmada com sucesso.», fecha o formulário e a lista já mostra a nova inscrição com a situação «Confirmada».
- V11: Quando o evento está lotado, a API devolve a inscrição com `status` «espera». Nesse caso a tela mostra «Evento lotado: o participante entrou na lista de espera.», fecha o formulário e a lista mostra a nova inscrição com a situação «Na espera» e a sua posição na fila.
- V12: Enquanto espera a API, o botão «Salvar» fica desabilitado e com o texto «Salvando...».
- V13: «Cancelar» (do formulário) fecha o formulário sem enviar nada à API e sem incluir inscrição. Abrir «Nova inscrição» de novo mostra as seleções vazias.
- V14: Se a API não responder ao salvar, mostra «Não foi possível falar com a API. Ela está ligada?» e o formulário continua aberto, com o que foi escolhido.
- V15: Cada inscrição «Confirmada» ou «Na espera» tem o botão «Cancelar inscrição» (e não tem «Excluir»). Cada inscrição «Cancelada» tem só o botão «Excluir».
- V16: «Cancelar inscrição» mostra, dentro da página, a pergunta «Cancelar a inscrição de {participante} no evento {evento}?» com os botões «Confirmar cancelamento» e «Voltar». Nada é enviado antes de confirmar. «Voltar» fecha a pergunta e nenhuma requisição é feita.
- V17: «Confirmar cancelamento» envia `PUT /api/inscricoes/{id}/cancelamento`, mostra «Inscrição cancelada com sucesso.» e a linha passa a «Cancelada», sem recarregar a página.
- V18: Depois de cancelar uma inscrição **confirmada**, a tela mostra a lista como a API devolve: o primeiro da fila de espera do evento aparece «Confirmada» (a promoção é feita pela API) e os outros da fila avançam uma posição.
- V19: Depois de cancelar uma inscrição **na espera**, ninguém é promovido: só as posições de quem estava atrás dela diminuem.
- V20: «Excluir» mostra, dentro da página, a pergunta «Excluir a inscrição de {participante} no evento {evento}?» com os botões «Confirmar exclusão» e «Voltar». Nada é enviado antes de confirmar.
- V21: «Confirmar exclusão» envia `DELETE /api/inscricoes/{id}`, mostra «Inscrição excluída com sucesso.» e a linha some da lista.
- V22: Se a API recusar o cancelamento ou a exclusão (409), a tela mostra a mensagem dela e a inscrição continua na lista.
