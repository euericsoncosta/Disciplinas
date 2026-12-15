# CONTRATO DA TELA: Reservas (parte 2: cole depois das regras gerais)

Estamos trabalhando na tela «Reservas». Faça só os itens do pedido de hoje.

## Endereços e campos da API desta tela
- GET /api/reservas?data=AAAA-MM-DD (lista; sem `data`, todas, por data e hora. Cada item tem: `id`, `status` («reservada» ou «cancelada»), `laboratorio_id`, `laboratorio_nome`, `turma_id`, `turma_nome`, `funcionario_id`, `funcionario_nome`, `data`, `hora_inicio`, `hora_fim`, `finalidade`)
- POST /api/reservas (cria; corpo JSON: `laboratorio_id` e `turma_id` (**números**, o id escolhido), `data` (texto «AAAA-MM-DD»), `hora_inicio` e `hora_fim` (texto «HH:MM»), `finalidade` (texto, até 100 caracteres); 201 com a reserva; 400 `{"erro", "detalhes"}` se faltar ou estiver errado; 409 `{"erro"}` se a turma não couber no laboratório ou se o horário já estiver ocupado)
- PUT /api/reservas/{id} (altera; mesmo corpo do POST; devolve a reserva alterada; 409 se a reserva já foi cancelada)
- PUT /api/reservas/{id}/cancelamento (cancela; sem corpo; devolve a reserva com `status` «cancelada»; 409 se já estava cancelada)
- DELETE /api/reservas/{id} (exclui; 204 sem corpo; 409 `{"erro"}` se a reserva ainda está ativa)
- GET /api/laboratorios (lista para a seleção «Laboratório»; cada item tem: `id`, `nome`, `localizacao`, `capacidade`)
- GET /api/turmas (lista para a seleção «Turma»; cada item tem: `id`, `nome`, `curso`, `quantidade_alunos`)

## O que precisa aparecer (textos entre «» são exatos)
### Reservas
- R1: A tela «Reservas» tem o título «Reservas». Enquanto a API não responde, mostra «Carregando reservas...».
- R2: Mostra uma tabela (`<table>`) com as colunas «Data», «Início», «Fim», «Laboratório», «Turma», «Finalidade» e «Situação» e uma linha por reserva de `GET /api/reservas`, na ordem da API. A coluna «Situação» mostra «Reservada» ou «Cancelada».
- R3: Há o campo «Filtrar por data» (texto, formato AAAA-MM-DD) e o botão «Filtrar». Clicar em «Filtrar» pede `GET /api/reservas?data={texto}` e mostra só as reservas devolvidas. Com o campo vazio, mostra todas.
- R4: Se a lista vier vazia, mostra «Nenhuma reserva encontrada.» no lugar das linhas.
- R5: Se a API não responder, mostra «Não foi possível falar com a API. Ela está ligada?». Se responder um erro, mostra a mensagem que veio em `erro`. Em nenhum dos dois casos a tela fica em «Carregando reservas...».
- R6: O botão «Nova reserva» abre o formulário, com o título «Nova reserva», as seleções «Laboratório» e «Turma», os campos de texto «Data», «Hora de início», «Hora de término» e «Finalidade» (começam vazios) e os botões «Salvar» e «Cancelar».
- R7: As seleções «Laboratório» e «Turma» (`<select>`) começam em «Selecione o laboratório» e «Selecione a turma» e, depois delas, trazem uma opção por item de `GET /api/laboratorios` e de `GET /api/turmas` (o nome), na ordem da API. O formulário envia o `id` escolhido, como número.
- R8: Com campos vazios, «Salvar» mostra, uma por linha, as mensagens que a API devolveu em `detalhes` (por exemplo «O laboratório é obrigatório.» e «A finalidade é obrigatória.»). O formulário continua aberto.
- R9: Com data ou hora em formato errado (por exemplo «12/03/2030» ou «8:00»), mostra as mensagens da API («A data deve estar no formato AAAA-MM-DD.» e «A hora de início deve estar no formato HH:MM (de 00:00 a 23:59).»).
- R10: Com horário inválido, mostra a mensagem da API: «A hora de término deve ser depois da hora de início.» (término igual ou antes do início), «O laboratório funciona das 07:00 às 22:00.» (fora do funcionamento) ou «A data da reserva não pode ser antes de hoje.» (data passada). O formulário continua aberto.
- R11: Se a turma tiver mais alunos do que o laboratório comporta, mostra a mensagem da API: «A turma "{turma}" tem {n} alunos e o laboratório "{laboratório}" comporta {m}.». O formulário continua aberto.
- R12: Se o laboratório já estiver reservado no horário (há sobreposição), mostra a mensagem da API: «O laboratório "{laboratório}" já está reservado em {data} das {início} às {fim} (turma "{turma}").». Terminar às 10:00 e começar às 10:00 não é conflito. O formulário continua aberto.
- R13: Com dados certos, «Salvar» envia `POST /api/reservas` (laboratório e turma como números), mostra «Reserva cadastrada com sucesso.», fecha o formulário e a lista já mostra a nova reserva com a situação «Reservada».
- R14: Enquanto espera a API, o botão «Salvar» fica desabilitado e com o texto «Salvando...».
- R15: «Cancelar» (do formulário) fecha o formulário sem enviar nada à API e sem incluir reserva. Abrir «Nova reserva» de novo mostra os campos vazios.
- R16: Se a API não responder ao salvar, mostra «Não foi possível falar com a API. Ela está ligada?» e o formulário continua aberto, com o que foi digitado.
- R17: Cada reserva com situação «Reservada» tem o botão «Editar». Ele abre o mesmo formulário, com o título «Editar reserva», os campos preenchidos e o laboratório e a turma atuais já selecionados. Reserva «Cancelada» não tem o botão «Editar».
- R18: «Salvar» na edição envia `PUT /api/reservas/{id}`, mostra «Reserva atualizada com sucesso.», fecha o formulário e a lista mostra os dados novos, sem recarregar a página. Salvar sem mudar nada também funciona (a reserva não conflita com ela mesma). Valem as mesmas mensagens de erro do cadastro. «Cancelar» fecha o formulário sem enviar nada.
- R19: Cada reserva «Reservada» tem o botão «Cancelar reserva». Ele mostra, dentro da página, a pergunta «Cancelar a reserva de {laboratório} em {data}?» com os botões «Confirmar cancelamento» e «Voltar». Nada é enviado antes de confirmar. «Voltar» fecha a pergunta e nenhuma requisição é feita.
- R20: «Confirmar cancelamento» envia `PUT /api/reservas/{id}/cancelamento`, mostra «Reserva cancelada com sucesso.» e a linha passa a «Cancelada», sem os botões «Editar» e «Cancelar reserva», sem recarregar a página.
- R21: Cada linha tem o botão «Excluir». Ele mostra, dentro da página, a pergunta «Excluir a reserva de {laboratório} em {data}?» com os botões «Confirmar exclusão» e «Voltar». Nada é enviado antes de confirmar.
- R22: «Confirmar exclusão» envia `DELETE /api/reservas/{id}`, mostra «Reserva excluída com sucesso.» e a linha some da lista. Se a reserva ainda estiver ativa, a API recusa (409) e a tela mostra a mensagem dela, «Esta reserva está ativa. Cancele a reserva antes de excluir.», e a reserva continua na lista.
