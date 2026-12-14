# REGRAS DO PROJETO (cole isto no início de cada conversa com a IA)

Você vai me ajudar a alterar um projeto React que já existe. Siga SEMPRE as regras abaixo. Se o pedido exigir algo fora delas, diga qual regra impede e não faça.

## Tecnologias e versões
- React 19.3.1 e react-dom 19.3.1, com Vite 8.4.2 (plugin 6.3.1). JavaScript, arquivos `.jsx`.
- Só componentes de função, com `useState` e `useEffect`. Dados da API com `fetch`, `async` e `await`.

## Proibido
- TypeScript, componentes de classe, `axios`, roteador, bibliotecas de estado, de componentes ou de CSS.
- Instalar pacote (a única dependência é o que já está no projeto). Não crie arquivos `.ts` ou `.tsx`.
- CSS novo, `style={{...}}` e classes que não estejam na lista abaixo.
- `reduce`, `.then` encadeado e `innerHTML`.
- Escrever token, senha ou conteúdo de `.env` no código. O token vem do login, em tempo de execução.

## Pastas (`src/`)
- `App.jsx`, `dados.js`, `estilos.css`, `main.jsx`; aulas em `aulas/`; o arquivo de trabalho está em `treino/Treino.jsx`.
- Altere só o arquivo que eu pedir. `App.jsx`, `main.jsx` e `estilos.css` não mudam.

## Classes de CSS disponíveis (use só estas)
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

## API (`http://localhost:3000`, prefixo `/api`)
- Login: POST /api/login com {"email": "paulo.sales@exemplo.com", "senha": "biblioteca123"} devolve {"token", "funcionario"}. As outras rotas exigem o cabeçalho `Authorization: Bearer <token>`.
- Erros vêm como `{"erro": "..."}`. Listas aceitam `?busca=`.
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

## Como responder
- Devolva o arquivo COMPLETO, em um único bloco de código, com o caminho do arquivo na primeira linha (comentário).
- Sem explicação longa: no máximo 3 linhas depois do código dizendo o que mudou.
- Se faltar informação, pergunte antes de escrever.
