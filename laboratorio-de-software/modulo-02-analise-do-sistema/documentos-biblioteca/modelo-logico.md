# Modelo lógico: Sistema de Agendamento para Biblioteca

> Documento da Biblioteca, usado como exemplo no Módulo 02 (aula 13). Ele
> transforma o [modelo conceitual](modelo-conceitual.md) em **tabelas**,
> como estão no banco da API (`api-biblioteca/banco/biblioteca.sql`).

## 1. Como cada parte virou tabela

| No modelo conceitual | No modelo lógico |
|---|---|
| cada entidade | uma tabela, com o nome no plural e sem acento |
| cada atributo | uma coluna, com nome sem acento e com `_` no lugar do espaço |
| o identificador | continua **único** (`UNIQUE`), mas a chave primária é um código novo, `id`, que o banco numera sozinho |
| cada relacionamento 1 : N | uma **chave estrangeira** no lado N, apontando para o `id` do lado 1 |
| a data em que cada registro foi criado | uma coluna `criado_em` em todas as tabelas, preenchida pelo banco |

## 2. Tabelas

PK = chave primária; FK = chave estrangeira.

```text
funcionarios (id PK, nome, email, senha_hash, cargo, criado_em)
alunos       (id PK, nome, matricula, email, curso, serie, criado_em)
editoras     (id PK, nome, cidade, criado_em)
livros       (id PK, titulo, autor, isbn, ano, quantidade,
              editora_id FK → editoras.id, criado_em)
emprestimos  (id PK, aluno_id FK → alunos.id, livro_id FK → livros.id,
              funcionario_id FK → funcionarios.id, status,
              data_retirada_prevista, data_emprestimo,
              data_devolucao_prevista, data_devolucao, criado_em)
```

## 3. Chaves estrangeiras

| Tabela | Coluna | Aponta para | Vem do relacionamento |
|---|---|---|---|
| livros | editora_id | editoras.id | Editora publica Livro |
| emprestimos | aluno_id | alunos.id | Aluno faz Empréstimo |
| emprestimos | livro_id | livros.id | Livro está em Empréstimo |
| emprestimos | funcionario_id | funcionarios.id | Funcionário registra Empréstimo |

Uma chave estrangeira não deixa apagar o registro para o qual ela aponta.
É por isso que um aluno, um livro ou um funcionário com empréstimos não
pode ser excluído, e uma editora com livros também não (regras RN07, RN10,
RN12 e RN15 do [documento de requisitos](requisitos.md)).

## 4. Decisões

- A **senha** virou `senha_hash`: o banco guarda só o hash, nunca a senha (RNF02).
- A **situação** do empréstimo virou a coluna `status`, que só aceita `agendado`, `emprestado` ou `devolvido` (RN16).
- As quatro datas do empréstimo podem ficar vazias, porque cada situação usa só algumas delas:

| Situação | Datas preenchidas |
|---|---|
| agendado | data_retirada_prevista |
| emprestado | data_emprestimo, data_devolucao_prevista (e a data_retirada_prevista, se foi agendado antes) |
| devolvido | as anteriores e data_devolucao |

O tipo de cada coluna, o tamanho e se ela é obrigatória estão no
[dicionário de dados](dicionario-de-dados.md).
