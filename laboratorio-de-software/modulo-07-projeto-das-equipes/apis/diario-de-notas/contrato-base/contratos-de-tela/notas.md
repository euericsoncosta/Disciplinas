# CONTRATO DA TELA: Notas (parte 2: cole depois das regras gerais)

Estamos trabalhando na tela «Notas». Faça só os itens do pedido de hoje.

## Endereços e campos da API desta tela
- GET /api/notas?disciplina_id=1 (lista; sem filtro, todas, na ordem do lançamento. Cada item tem: `id`, `aluno_id`, `aluno_nome`, `avaliacao_id`, `avaliacao_nome`, `peso`, `disciplina_id`, `disciplina_nome` e `valor` (a nota, um **número** como 7.5, com **ponto**))
- POST /api/notas (lança; corpo JSON: `aluno_id` e `avaliacao_id` (**números**, o id escolhido) e `valor` (**número**, de 0 a 10, com no máximo uma casa decimal, com ponto: 7.5); 201 com a nota; 400 `{"erro", "detalhes"}` se faltar ou estiver errado; 409 `{"erro"}` se o aluno já tem nota nessa avaliação)
- PUT /api/notas/{id} (altera; corpo JSON: só `valor`; devolve a nota; 400 se o valor estiver errado)
- DELETE /api/notas/{id} (exclui; 204 sem corpo)
- GET /api/alunos/{id}/boletim (o boletim do aluno: `{aluno_id, aluno_nome, disciplinas: [...]}`; cada disciplina tem `disciplina_id`, `disciplina_nome`, `soma_pesos`, `media` (número, ou nulo quando ainda não vale) e `situacao` («aprovado», «recuperacao», «reprovado», «em_andamento» ou «pesos_incompletos»))
- GET /api/alunos (lista para as seleções «Aluno» e «Aluno do boletim»; cada item tem: `id`, `nome`, `matricula`, `turma`)
- GET /api/avaliacoes (lista para a seleção «Avaliação»; cada item tem: `id`, `disciplina_id`, `disciplina_nome`, `nome`, `peso`)
- GET /api/disciplinas (lista para a seleção «Filtrar por disciplina»; cada item tem: `id`, `nome`, `professor`)

## O que precisa aparecer (textos entre «» são exatos)
### Notas
- N1: A tela «Notas» tem o título «Notas». Enquanto a API não responde, mostra «Carregando notas...».
- N2: Mostra uma tabela (`<table>`) com as colunas «Aluno», «Disciplina», «Avaliação», «Peso» e «Nota» e uma linha por nota de `GET /api/notas`, na ordem da API. A coluna «Nota» mostra a nota **sempre com vírgula e uma casa decimal**: `8.5` aparece «8,5», `10` aparece «10,0» e `0` aparece «0,0».
- N3: Há a seleção «Filtrar por disciplina», com a opção «Todas» e uma opção por item de `GET /api/disciplinas` (o nome), e o botão «Filtrar». Clicar em «Filtrar» pede `GET /api/notas?disciplina_id={id}` e mostra só as notas devolvidas. Com «Todas», pede sem filtro.
- N4: Se a lista vier vazia, mostra «Nenhuma nota encontrada.» no lugar das linhas.
- N5: Se a API não responder, mostra «Não foi possível falar com a API. Ela está ligada?». Se responder um erro, mostra a mensagem que veio em `erro`. Em nenhum dos dois casos a tela fica em «Carregando notas...».
- N6: O botão «Nova nota» abre o formulário, com o título «Nova nota», as seleções «Aluno» e «Avaliação», o campo «Nota» e os botões «Salvar» e «Cancelar».
- N7: As seleções «Aluno» e «Avaliação» (`<select>`) começam em «Selecione o aluno» e «Selecione a avaliação» e, depois delas, trazem uma opção por item de `GET /api/alunos` (o nome) e de `GET /api/avaliacoes` (o texto «{disciplina} - {avaliação} (peso {peso})»), na ordem da API. O formulário envia o `id` escolhido, como número.
- N8: No campo «Nota» a pessoa digita com **vírgula ou ponto** (`7,5` ou `7.5`). A tela troca a vírgula por ponto e envia a nota como **número** (`7.5`), nunca como texto. Um texto que não é número (por exemplo `abc`) não é enviado: a tela mostra «Digite a nota com números, por exemplo 7,5 ou 7.5.» e o formulário continua aberto.
- N9: Com o formulário vazio, «Salvar» mostra, uma por linha, as mensagens que a API devolveu em `detalhes` («O aluno é obrigatório.», «A avaliação é obrigatória.» e «A nota é obrigatória.»). Nota fora de 0 a 10 ou com mais de uma casa decimal (por exemplo `11` ou `7,25`) mostra a mensagem da API: «A nota deve ser um número entre 0 e 10, com no máximo uma casa decimal.». O formulário continua aberto.
- N10: Se o aluno já tem nota na avaliação, mostra a mensagem da API: «O aluno "{aluno}" já tem nota na avaliação "{avaliação}". Altere a nota que já existe.». O formulário continua aberto.
- N11: Com dados certos, «Salvar» envia `POST /api/notas`, mostra «Nota lançada com sucesso.», fecha o formulário e a lista já mostra a nova nota, com a nota escrita com vírgula e uma casa decimal.
- N12: Enquanto espera a API, o botão «Salvar» fica desabilitado e com o texto «Salvando...».
- N13: «Cancelar» (do formulário) fecha o formulário sem enviar nada à API e sem incluir nota. Abrir «Nova nota» de novo mostra os campos vazios.
- N14: Se a API não responder ao salvar, mostra «Não foi possível falar com a API. Ela está ligada?» e o formulário continua aberto, com o que foi digitado.
- N15: Cada nota tem os botões «Alterar» e «Excluir».
- N16: «Alterar» abre, dentro da página, o campo «Nota» já preenchido com a nota atual (com vírgula e uma casa decimal) e os botões «Salvar alteração» e «Voltar». «Salvar alteração» envia `PUT /api/notas/{id}` só com `valor` (número, com ponto), mostra «Nota alterada com sucesso.» e a linha mostra a nota nova, sem recarregar a página. As mesmas regras do N8 e do N9 valem aqui.
- N17: «Excluir» mostra, dentro da página, a pergunta «Excluir a nota de {aluno} em {avaliação}?» com os botões «Confirmar exclusão» e «Voltar». Nada é enviado antes de confirmar. «Voltar» fecha a pergunta e nenhuma requisição é feita.
- N18: «Confirmar exclusão» envia `DELETE /api/notas/{id}`, mostra «Nota excluída com sucesso.» e a linha some da lista.
- N19: Abaixo da lista há a seção «Boletim do aluno», com a seleção «Aluno do boletim» (começa em «Selecione o aluno») e o botão «Ver boletim». Enquanto nenhum aluno foi escolhido, mostra «Escolha um aluno para ver o boletim.». «Ver boletim» pede `GET /api/alunos/{id}/boletim`.
- N20: O boletim é uma tabela com as colunas «Disciplina», «Soma dos pesos», «Média» e «Situação», uma linha por disciplina de `disciplinas`. A «Média» mostra o número com vírgula e uma casa decimal (`9.3` aparece «9,3»), ou «-» quando `media` é nulo. A «Situação» mostra «Aprovado», «Recuperação», «Reprovado», «Em andamento» ou «Pesos incompletos».
- N21: Quando a situação é «Pesos incompletos», a linha mostra também o aviso «Os pesos somam {soma} e não 100: a média ainda não vale.» (com o valor de `soma_pesos`).
- N22: Se um boletim está na tela, lançar, alterar ou excluir uma nota atualiza também o boletim (a média e a situação mudam sem a pessoa clicar em «Ver boletim» de novo).
