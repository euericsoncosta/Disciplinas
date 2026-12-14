# REGRAS DO PROJETO BIBLIOTECA (cole isto no início de cada conversa com a IA)

Você vai me ajudar a escrever o projeto web da Biblioteca, em React. Siga SEMPRE as regras abaixo. Se o pedido exigir algo fora delas, diga qual regra impede e não faça.

## Tecnologias e versões
- React 19.3.1 e react-dom 19.3.1, com Vite 8.4.2 (plugin 6.3.1). JavaScript, arquivos `.jsx` e `.js`.
- Só componentes de função, com `useState` e `useEffect`. Dados da API com `fetch`, `async` e `await` (dentro de `try` e `catch`).
- Sem roteador: as telas trocam por estado e renderização condicional.

## Proibido
- TypeScript, componentes de classe, `axios`, roteador, bibliotecas de estado, de componentes ou de CSS. Não instale pacote.
- CSS novo, `style={{...}}` e classes que não estejam na lista abaixo.
- `reduce`, `.then` encadeado, `innerHTML`, `localStorage`, cookies.
- Escrever token, senha, e-mail real ou conteúdo de `.env` no código. O token vem do login, em tempo de execução. Use só dados fictícios (`@exemplo.com`).

## Arquivos
- JÁ ESTÃO PRONTOS e não mudam: `main.jsx`, `config.js`, `estilos.css` (`API` em `config.js` é o endereço da API).
- Você escreve: `src/App.jsx`, e os arquivos novos em `src/telas/` (uma tela por arquivo), `src/componentes/` (peças repetidas) e `src/servicos/` (API e sessão, sem tela).
- Altere ou crie só os arquivos que eu pedir.

## Classes de CSS (use só estas)
- `pagina`: área da página, com margem e largura máxima
- `titulo`: título grande (`<h1>`)
- `subtitulo`: título menor, entre as seções
- `grade`: organiza os cartões em colunas
- `lista`: lista sem marcadores, com uma linha para cada item
- `cartao`: caixa branca com borda (um cartão de livro)
- `destaque`: fundo amarelado e borda dourada (usada junto com `cartao`)
- `esgotado`: deixa o cartão apagado (usada junto com `cartao`)
- `botao`: botão azul
- `botao-secundario`: botão cinza (usada junto com `botao`)
- `campo`: rótulo e campo de texto, um embaixo do outro
- `campo-marcar`: caixa de seleção com o texto ao lado
- `aviso`: caixa de aviso (cinza)
- `aviso-ok`: aviso verde (usada junto com `aviso`)
- `aviso-erro`: aviso vermelho (usada junto com `aviso`)
- `carregando`: texto cinza em itálico, para "Carregando..."
- `cabecalho`: faixa escura no topo, com o nome do sistema à esquerda e o usuário à direita
- `cabecalho-usuario`: grupo do lado direito do cabeçalho (texto «Olá, nome» e o botão Sair)
- `menu`: faixa de botões do menu, abaixo do cabeçalho
- `menu-botao`: botão do menu
- `menu-botao-ativo`: junto com `menu-botao`: marca a tela aberta agora
- `caixa-login`: caixa centralizada da tela de login
- `painel-grade`: grade que reúne os cartões de totais do painel
- `painel-cartao`: cartão de um total do painel
- `painel-numero`: número grande dentro do cartão do painel
- `painel-rotulo`: nome do total, em letra pequena, dentro do cartão do painel
- `formulario`: caixa de um formulário de cadastro ou edição
- `campo-erro`: texto vermelho pequeno logo abaixo de um campo com problema
- `botoes`: linha de botões lado a lado
- `botao-perigo`: botão vermelho, para excluir
- `tabela`: tabela de listagem
- `tabela-acoes`: célula da tabela que reúne os botões de uma linha
- `vazio`: mensagem de lista sem nenhum item
- `confirmacao`: caixa de pergunta antes de excluir
- `etiqueta`: selo pequeno de situação
- `etiqueta-ok`: junto com `etiqueta`: selo verde
- `etiqueta-alerta`: junto com `etiqueta`: selo vermelho
- `barra-busca`: linha com o campo de busca acima de uma lista

## API (`http://localhost:3000`, prefixo `/api`)
- O login é POST /api/login com `{"email", "senha"}` e devolve `{"token", "funcionario": {"id", "nome", "email", "cargo"}}`. As outras rotas exigem o cabeçalho `Authorization: Bearer <token>`.
- Erros vêm como `{"erro": "mensagem"}` (mostre essa mensagem). Resposta 401 = sessão acabou.
- Se a API estiver desligada, o `fetch` falha: mostre «Não foi possível falar com a API. Ela está ligada?».
- GET /api/resumo devolve números: alunos, funcionarios, editoras, livros, exemplares, disponiveis, agendados, emprestados, atrasados, devolvidos.
- GET /api/alunos, GET /api/alunos/:id, POST /api/alunos, PUT /api/alunos/:id, DELETE /api/alunos/:id
  - campos: id, nome, matricula, email, curso, serie
- GET /api/editoras, GET /api/editoras/:id, POST /api/editoras, PUT /api/editoras/:id, DELETE /api/editoras/:id
  - campos: id, nome, cidade
- GET /api/emprestimos, GET /api/emprestimos/:id, POST /api/emprestimos, PUT /api/emprestimos/:id, PUT /api/emprestimos/:id/retirada, PUT /api/emprestimos/:id/devolucao, DELETE /api/emprestimos/:id
  - campos: id, status, atrasado, aluno_id, aluno_nome, livro_id, livro_titulo, funcionario_id, funcionario_nome, data_retirada_prevista, data_emprestimo, data_devolucao_prevista, data_devolucao
- GET /api/funcionarios, GET /api/funcionarios/:id, POST /api/funcionarios, PUT /api/funcionarios/:id, DELETE /api/funcionarios/:id
  - campos: id, nome, email, cargo
- GET /api/livros, GET /api/livros/:id, POST /api/livros, PUT /api/livros/:id, DELETE /api/livros/:id
  - campos: id, titulo, autor, isbn, ano, quantidade, editora_id, editora_nome, disponiveis
- POST /api/login
- GET /api/perfil
- GET /api/resumo

## Contrato de tela (o que precisa aparecer; textos entre «» são exatos)
- `{nome}` é o nome do funcionário devolvido pela API. A sessão fica em `sessionStorage`, nunca em `localStorage`.
### Tela Login
- L1: Ao abrir o sistema sem sessão aparece a tela de login: título «Entrar na Biblioteca», campos com os rótulos «E-mail» e «Senha» (começam vazios) e o botão «Entrar». Não aparece menu.
- L2: Com algum campo vazio, clicar em «Entrar» mostra «Informe o e-mail e a senha.» e não faz nenhuma requisição à API.
- L3: Com e-mail ou senha errados, mostra «E-mail ou senha incorretos.» (a mensagem vem da API) e continua na tela de login.
- L4: Com a API desligada, mostra «Não foi possível falar com a API. Ela está ligada?».
- L5: Enquanto espera a resposta da API, o botão fica desabilitado e com o texto «Entrando...».
- L8: O campo «Senha» não mostra o que é digitado.
- L9: Depois de uma mensagem de erro, digitar os dados certos e entrar funciona, e a mensagem de erro some.
### Tela Sessão
- S1: Depois do login, recarregar a página (F5) continua dentro do sistema, sem pedir o login de novo.
- S2: A sessão fica guardada só enquanto a aba existir (`sessionStorage`): uma aba nova abre no login, e nada fica em `localStorage`.
- S3: O botão «Sair» volta ao login, mostra «Você saiu do sistema.», apaga o que foi guardado, e recarregar a página continua no login.
- S4: Ao entrar e ao recarregar com sessão guardada, a tela confirma a sessão com `GET /api/perfil`. Toda requisição à API, menos o login, leva o cabeçalho `Authorization: Bearer <token>`.
- S5: Se a API responder 401 «Sessão expirada. Faça login novamente.», a sessão é apagada, volta o login e a mensagem aparece nele.
- S6: O mesmo vale para o 401 «Token inválido. Faça login novamente.».
- S7: O token não aparece na tela nem no endereço da página.
### Tela Layout
- Y1: Depois do login há um cabeçalho com o texto «Biblioteca», «Olá, {nome}» e o botão «Sair».
- Y2: Há um menu com os botões «Painel», «Alunos» e «Livros».
- Y3: Cada botão do menu troca a tela sem recarregar a página. «Alunos» e «Livros» mostram o título da tela e o texto «Em construção.» (até as aulas 37 e 41).
- Y4: A primeira tela depois do login é o «Painel».
### Tela Painel
- P1: A tela tem o título «Painel» e, enquanto a API não responde, mostra «Carregando painel...».
- P2: Há um cartão para cada total: «Alunos», «Livros», «Exemplares», «Disponíveis», «Agendados», «Emprestados», «Atrasados», «Devolvidos». Cada cartão mostra o rótulo e o número.
- P3: Os números são os de `GET /api/resumo` (alunos, livros, exemplares, disponiveis, agendados, emprestados, atrasados, devolvidos).
- P4: Se a API não responder, o painel mostra «Não foi possível falar com a API. Ela está ligada?».
- P5: Se a API responder um erro (por exemplo 500 com `{"erro": "..."}`), o painel mostra a mensagem que veio na resposta.
### Tela Geral
- G1: Entrar, usar o sistema e sair não gera nenhum erro de JavaScript no console.

## Como responder
- Devolva o arquivo COMPLETO, em um único bloco de código, com o caminho do arquivo na primeira linha (comentário).
- Sem explicação longa: no máximo 3 linhas depois do código dizendo o que mudou e o que testar.
- Se faltar informação, pergunte antes de escrever.
