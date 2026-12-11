# Dicionário de dados: Sistema de Agendamento para Biblioteca

> Documento da Biblioteca, usado como exemplo no Módulo 02 (aula 14). Ele
> descreve cada coluna de cada tabela do [modelo lógico](modelo-logico.md),
> exatamente como está no banco (`api-biblioteca/banco/biblioteca.sql`).

- **Banco:** `biblioteca` (MariaDB)
- **Tipos usados:** `INT` (número inteiro), `VARCHAR(n)` (texto de até n caracteres), `DATE` (data), `DATETIME` (data e hora), `ENUM(...)` (um dos valores da lista)
- **Chave:** PK = chave primária; FK = chave estrangeira; único = não se repete entre as linhas
- **Obrigatório:** sim = `NOT NULL` (não pode ficar vazio); não = `NULL` (pode ficar vazio)

## funcionarios

Quem usa o sistema.

| Coluna | Tipo | Obrigatório | Chave | Descrição |
|---|---|:---:|---|---|
| id | INT | sim | PK | código do funcionário, numerado pelo banco |
| nome | VARCHAR(100) | sim | | nome completo |
| email | VARCHAR(100) | sim | único | e-mail de login, em minúsculas (RN09) |
| senha_hash | VARCHAR(100) | sim | | hash bcrypt da senha; a senha nunca é guardada (RNF02) |
| cargo | VARCHAR(60) | sim | | cargo; não muda as permissões (RN01) |
| criado_em | DATETIME | sim | | data e hora do cadastro, preenchida pelo banco |

## alunos

Quem pega livros emprestados.

| Coluna | Tipo | Obrigatório | Chave | Descrição |
|---|---|:---:|---|---|
| id | INT | sim | PK | código do aluno, numerado pelo banco |
| nome | VARCHAR(100) | sim | | nome completo |
| matricula | VARCHAR(20) | sim | único | matrícula na escola (RN06) |
| email | VARCHAR(100) | não | único | e-mail, em minúsculas; opcional (RN06) |
| curso | VARCHAR(60) | sim | | curso técnico, por exemplo Informática |
| serie | VARCHAR(20) | sim | | série, por exemplo 1º ano |
| criado_em | DATETIME | sim | | data e hora do cadastro, preenchida pelo banco |

## editoras

| Coluna | Tipo | Obrigatório | Chave | Descrição |
|---|---|:---:|---|---|
| id | INT | sim | PK | código da editora, numerado pelo banco |
| nome | VARCHAR(100) | sim | único | nome da editora (RN11) |
| cidade | VARCHAR(60) | sim | | cidade da editora |
| criado_em | DATETIME | sim | | data e hora do cadastro, preenchida pelo banco |

## livros

Cada linha é um título; a quantidade diz quantos exemplares a biblioteca tem.

| Coluna | Tipo | Obrigatório | Chave | Descrição |
|---|---|:---:|---|---|
| id | INT | sim | PK | código do livro, numerado pelo banco |
| titulo | VARCHAR(150) | sim | | título do livro |
| autor | VARCHAR(100) | sim | | autor ou autora |
| isbn | VARCHAR(20) | sim | único | código ISBN (RN13) |
| ano | INT | sim | | ano de publicação, de 1450 até o ano atual (RN13) |
| quantidade | INT | sim | | número de exemplares, de 0 a 999 (RN13, RN14) |
| editora_id | INT | sim | FK → editoras.id | editora que publica o livro |
| criado_em | DATETIME | sim | | data e hora do cadastro, preenchida pelo banco |

## emprestimos

Um livro para um aluno, do agendamento até a devolução (RN16).

| Coluna | Tipo | Obrigatório | Chave | Descrição |
|---|---|:---:|---|---|
| id | INT | sim | PK | código do empréstimo, numerado pelo banco |
| aluno_id | INT | sim | FK → alunos.id | aluno que pegou ou vai pegar o livro |
| livro_id | INT | sim | FK → livros.id | livro emprestado ou agendado |
| funcionario_id | INT | sim | FK → funcionarios.id | funcionário que registrou o empréstimo |
| status | ENUM('agendado', 'emprestado', 'devolvido') | sim | | situação do empréstimo |
| data_retirada_prevista | DATE | não | | dia em que o aluno vai buscar o livro; só existe se foi agendado (RN19) |
| data_emprestimo | DATE | não | | dia em que o livro saiu (RN20) |
| data_devolucao_prevista | DATE | não | | dia combinado para devolver (RN20, RN23) |
| data_devolucao | DATE | não | | dia em que o livro voltou (RN22) |
| criado_em | DATETIME | sim | | data e hora do cadastro, preenchida pelo banco |
