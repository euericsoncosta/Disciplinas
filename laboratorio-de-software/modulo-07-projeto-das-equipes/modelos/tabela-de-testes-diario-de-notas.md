# Tabela de testes: Diário de Notas

Copie este arquivo para `docs/tabela-de-testes.md` do repositório da equipe. **A coluna «O que o contrato exige» é o resultado esperado** e vem do material: não mude.
Você preenche **«Ação» antes de rodar** (o que vai fazer na tela, passo a passo, com os valores) e depois **«Resultado obtido»** e **«Passou?»**.

Inclua, nas ações, os **casos de borda**: campo vazio, valor no limite e nos vizinhos, texto no lugar de número, API desligada e API pausada (`Ctrl + Z`).

## Layout e painel

| Item | O que o contrato exige | Ação (você escreve) | Resultado obtido | Passou? |
|---|---|---|---|---|
| Y1 | Depois do login há um cabeçalho com o texto «Diário de Notas», «Olá, {nome}» e o botão «Sair». | | | |
| Y2 | Há um menu com os botões «Painel» e «Notas». | | | |
| Y3 | Cada botão do menu troca a tela sem recarregar a página e mostra o título da tela («Painel», «Notas»). | | | |
| Y4 | A primeira tela depois do login é o «Painel». | | | |
| P1 | A tela tem o título «Painel» e, enquanto a API não responde, mostra «Carregando painel...». | | | |
| P2 | Há um cartão para cada total: «Alunos», «Disciplinas», «Avaliações», «Notas lançadas», «Disciplinas com pesos incompletos», «Alunos sem nota». Cada cartão mostra o rótulo e o número. | | | |
| P3 | Os números são os de `GET /api/resumo` (alunos, disciplinas, avaliacoes, notas, pesos_incompletos, sem_nota). | | | |
| P4 | Se a API não responder, o painel mostra «Não foi possível falar com a API. Ela está ligada?». | | | |
| P5 | Se a API responder um erro (por exemplo 500 com `{"erro": "..."}`), o painel mostra a mensagem que veio na resposta. | | | |

## Login e sessao

| Item | O que o contrato exige | Ação (você escreve) | Resultado obtido | Passou? |
|---|---|---|---|---|
| L1 | Ao abrir o sistema sem sessão aparece a tela de login: título «Entrar em Diário de Notas», campos com os rótulos «E-mail» e «Senha» (começam vazios) e o botão «Entrar». Não aparece menu. | | | |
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

## Notas

| Item | O que o contrato exige | Ação (você escreve) | Resultado obtido | Passou? |
|---|---|---|---|---|
| N1 | A tela «Notas» tem o título «Notas». Enquanto a API não responde, mostra «Carregando notas...». | | | |
| N2 | Mostra uma tabela (`<table>`) com as colunas «Aluno», «Disciplina», «Avaliação», «Peso» e «Nota» e uma linha por nota de `GET /api/notas`, na ordem da API. A coluna «Nota» mostra a nota **sempre com vírgula e uma casa decimal**: `8.5` aparece «8,5», `10` aparece «10,0» e `0` aparece «0,0». | | | |
| N3 | Há a seleção «Filtrar por disciplina», com a opção «Todas» e uma opção por item de `GET /api/disciplinas` (o nome), e o botão «Filtrar». Clicar em «Filtrar» pede `GET /api/notas?disciplina_id={id}` e mostra só as notas devolvidas. Com «Todas», pede sem filtro. | | | |
| N4 | Se a lista vier vazia, mostra «Nenhuma nota encontrada.» no lugar das linhas. | | | |
| N5 | Se a API não responder, mostra «Não foi possível falar com a API. Ela está ligada?». Se responder um erro, mostra a mensagem que veio em `erro`. Em nenhum dos dois casos a tela fica em «Carregando notas...». | | | |
| N6 | O botão «Nova nota» abre o formulário, com o título «Nova nota», as seleções «Aluno» e «Avaliação», o campo «Nota» e os botões «Salvar» e «Cancelar». | | | |
| N7 | As seleções «Aluno» e «Avaliação» (`<select>`) começam em «Selecione o aluno» e «Selecione a avaliação» e, depois delas, trazem uma opção por item de `GET /api/alunos` (o nome) e de `GET /api/avaliacoes` (o texto «{disciplina} - {avaliação} (peso {peso})»), na ordem da API. O formulário envia o `id` escolhido, como número. | | | |
| N8 | No campo «Nota» a pessoa digita com **vírgula ou ponto** (`7,5` ou `7.5`). A tela troca a vírgula por ponto e envia a nota como **número** (`7.5`), nunca como texto. Um texto que não é número (por exemplo `abc`) não é enviado: a tela mostra «Digite a nota com números, por exemplo 7,5 ou 7.5.» e o formulário continua aberto. | | | |
| N9 | Com o formulário vazio, «Salvar» mostra, uma por linha, as mensagens que a API devolveu em `detalhes` («O aluno é obrigatório.», «A avaliação é obrigatória.» e «A nota é obrigatória.»). Nota fora de 0 a 10 ou com mais de uma casa decimal (por exemplo `11` ou `7,25`) mostra a mensagem da API: «A nota deve ser um número entre 0 e 10, com no máximo uma casa decimal.». O formulário continua aberto. | | | |
| N10 | Se o aluno já tem nota na avaliação, mostra a mensagem da API: «O aluno "{aluno}" já tem nota na avaliação "{avaliação}". Altere a nota que já existe.». O formulário continua aberto. | | | |
| N11 | Com dados certos, «Salvar» envia `POST /api/notas`, mostra «Nota lançada com sucesso.», fecha o formulário e a lista já mostra a nova nota, com a nota escrita com vírgula e uma casa decimal. | | | |
| N12 | Enquanto espera a API, o botão «Salvar» fica desabilitado e com o texto «Salvando...». | | | |
| N13 | «Cancelar» (do formulário) fecha o formulário sem enviar nada à API e sem incluir nota. Abrir «Nova nota» de novo mostra os campos vazios. | | | |
| N14 | Se a API não responder ao salvar, mostra «Não foi possível falar com a API. Ela está ligada?» e o formulário continua aberto, com o que foi digitado. | | | |
| N15 | Cada nota tem os botões «Alterar» e «Excluir». | | | |
| N16 | «Alterar» abre, dentro da página, o campo «Nota» já preenchido com a nota atual (com vírgula e uma casa decimal) e os botões «Salvar alteração» e «Voltar». «Salvar alteração» envia `PUT /api/notas/{id}` só com `valor` (número, com ponto), mostra «Nota alterada com sucesso.» e a linha mostra a nota nova, sem recarregar a página. As mesmas regras do N8 e do N9 valem aqui. | | | |
| N17 | «Excluir» mostra, dentro da página, a pergunta «Excluir a nota de {aluno} em {avaliação}?» com os botões «Confirmar exclusão» e «Voltar». Nada é enviado antes de confirmar. «Voltar» fecha a pergunta e nenhuma requisição é feita. | | | |
| N18 | «Confirmar exclusão» envia `DELETE /api/notas/{id}`, mostra «Nota excluída com sucesso.» e a linha some da lista. | | | |
| N19 | Abaixo da lista há a seção «Boletim do aluno», com a seleção «Aluno do boletim» (começa em «Selecione o aluno») e o botão «Ver boletim». Enquanto nenhum aluno foi escolhido, mostra «Escolha um aluno para ver o boletim.». «Ver boletim» pede `GET /api/alunos/{id}/boletim`. | | | |
| N20 | O boletim é uma tabela com as colunas «Disciplina», «Soma dos pesos», «Média» e «Situação», uma linha por disciplina de `disciplinas`. A «Média» mostra o número com vírgula e uma casa decimal (`9.3` aparece «9,3»), ou «-» quando `media` é nulo. A «Situação» mostra «Aprovado», «Recuperação», «Reprovado», «Em andamento» ou «Pesos incompletos». | | | |

## Itens extras da equipe

Um por linha, **escrito pela equipe** (veja `docs/extras.md`). Preencha «ação» e «resultado esperado» **antes** de rodar.

| # | Extra | Ação | Resultado esperado | Resultado obtido | Passou? |
|---|---|---|---|---|---|
| E1 | | | | | |
| E2 | | | | | |
| E3 | | | | | |
