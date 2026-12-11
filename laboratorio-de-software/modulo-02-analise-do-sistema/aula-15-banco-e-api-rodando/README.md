# Aula 15 – Banco e API rodando

**Módulo 02 · Análise do sistema e API** · Tipo: roteiro

## Objetivo

Ver o banco da Biblioteca de verdade, no MariaDB: as tabelas do modelo
lógico, as colunas do dicionário de dados e os dados de exemplo, com
consultas `SELECT`. E conferir que o banco e a API mostram os mesmos
números.

## O que você vai editar nesta aula

Nenhum arquivo. Você só **consulta** o banco: nada do que você digitar
hoje muda os dados. Anote as respostas do "Confira" no caderno.

> **Antes de começar:** a API precisa estar instalada (aula 01). Se o
> laboratório apagou a pasta, refaça a parte 5 da aula 01.

## Parte 1 – Ligar a API com o banco do zero

No VS Code, abra a pasta `api-biblioteca` e o terminal. Recrie o banco,
para ter exatamente os dados de exemplo:

```bash
npm run banco
```

```text
Recriando o banco "biblioteca" em 127.0.0.1:3306...
Pronto! 3 funcionários, 12 alunos, 5 editoras, 15 livros e 10 empréstimos.
```

Depois, ligue a API e deixe esse terminal aberto:

```bash
npm start
```

```text
API da Biblioteca rodando em http://localhost:3000
Para parar, aperte Ctrl+C neste terminal.
```

## Parte 2 – Entrar no MariaDB

Abra um **segundo** terminal
(no VS Code, o botão **+** do terminal **(conferir na tela)**) e digite:

```bash
mariadb -u biblioteca -p biblioteca
```

O comando tem três partes: `-u biblioteca` é o **usuário**, `-p` pede a
**senha**, e o último `biblioteca` é o **banco**. Aparece:

```text
Enter password:
```

Digite a senha do banco que o professor passou (a mesma do `.env`) e
aperte Enter. **Nada aparece enquanto você digita**: é assim mesmo. Depois
de uma mensagem de boas-vindas, aparece o **prompt** do MariaDB:

```text
MariaDB [biblioteca]>
```

A partir daqui, você digita comandos de **SQL**, a linguagem dos bancos de
dados. Todo comando termina com **`;`** (ponto e vírgula).

## Parte 3 – As tabelas e as colunas

Liste as tabelas do banco:

```sql
SHOW TABLES;
```

```text
+----------------------+
| Tables_in_biblioteca |
+----------------------+
| alunos               |
| editoras             |
| emprestimos          |
| funcionarios         |
| livros               |
+----------------------+
5 rows in set (0.000 sec)
```

São as 5 tabelas do [modelo lógico](../documentos-biblioteca/modelo-logico.md).
A última linha diz quantas linhas vieram; o tempo entre parênteses muda a
cada vez.

Agora veja as colunas da tabela `livros`:

```sql
DESCRIBE livros;
```

```text
+------------+--------------+------+-----+---------------------+----------------+
| Field      | Type         | Null | Key | Default             | Extra          |
+------------+--------------+------+-----+---------------------+----------------+
| id         | int(11)      | NO   | PRI | NULL                | auto_increment |
| titulo     | varchar(150) | NO   |     | NULL                |                |
| autor      | varchar(100) | NO   |     | NULL                |                |
| isbn       | varchar(20)  | NO   | UNI | NULL                |                |
| ano        | int(11)      | NO   |     | NULL                |                |
| quantidade | int(11)      | NO   |     | NULL                |                |
| editora_id | int(11)      | NO   | MUL | NULL                |                |
| criado_em  | datetime     | NO   |     | current_timestamp() |                |
+------------+--------------+------+-----+---------------------+----------------+
8 rows in set (0.001 sec)
```

Compare com a tabela `livros` do
[dicionário de dados](../documentos-biblioteca/dicionario-de-dados.md):

| No `DESCRIBE` | No dicionário |
|---|---|
| `Type`: `int(11)`, `varchar(150)` | `INT`, `VARCHAR(150)` (o `11` é só a largura de exibição) |
| `Null`: `NO` | Obrigatório: sim |
| `Key`: `PRI` | PK |
| `Key`: `UNI` | único |
| `Key`: `MUL` | FK (a coluna aponta para outra tabela) |
| `Default`: `current_timestamp()` | "preenchida pelo banco" |
| `Extra`: `auto_increment` | "numerado pelo banco" |

## Parte 4 – Consultar com `SELECT`

O `SELECT` busca dados. A forma é:

```text
SELECT colunas FROM tabela WHERE condição ORDER BY coluna;
```

- depois do `SELECT`, as colunas que você quer ver, separadas por vírgula;
- depois do `FROM`, a tabela;
- o `WHERE` (opcional) escolhe as linhas; **texto vai entre aspas simples**;
- o `ORDER BY` (opcional) diz a ordem.

Os livros de uma autora:

```sql
SELECT titulo, ano FROM livros WHERE autor = 'Joana Prado';
```

```text
+-----------------------+------+
| titulo                | ano  |
+-----------------------+------+
| Contos do Litoral     | 2015 |
| Histórias da Jangada  | 2019 |
+-----------------------+------+
2 rows in set (0.000 sec)
```

Os alunos de um curso, em ordem de nome:

```sql
SELECT nome, curso, serie FROM alunos WHERE curso = 'Enfermagem' ORDER BY nome;
```

```text
+--------------------+------------+---------+
| nome               | curso      | serie   |
+--------------------+------------+---------+
| Carla Dias         | Enfermagem | 1º ano  |
| Fábio Nunes        | Enfermagem | 2º ano  |
| João Batista Melo  | Enfermagem | 3º ano  |
+--------------------+------------+---------+
3 rows in set (0.000 sec)
```

As palavras do SQL (`SELECT`, `FROM`, `WHERE`) podem ser escritas em
minúsculas também; na disciplina, ficam em maiúsculas para destacar.

## Parte 5 – Juntar duas tabelas com `JOIN`

A tabela `livros` guarda só o **id** da editora (`editora_id`, a chave
estrangeira). Para ver o **nome** da editora, junte as duas tabelas com
`JOIN`, dizendo no `ON` como uma linha se liga à outra:

```sql
SELECT livros.titulo, editoras.nome FROM livros JOIN editoras ON editoras.id = livros.editora_id WHERE editoras.cidade = 'Natal' ORDER BY livros.titulo;
```

```text
+-----------------------------+---------------------+
| titulo                      | nome                |
+-----------------------------+---------------------+
| Atlas do Ceará Imaginário   | Editora Vento Leste |
| Contos do Litoral           | Editora Vento Leste |
| Poemas do Sertão            | Editora Vento Leste |
+-----------------------------+---------------------+
3 rows in set (0.001 sec)
```

Com duas tabelas, cada coluna leva o nome da tabela na frente
(`livros.titulo`, `editoras.nome`), porque as duas tabelas têm colunas com
o mesmo nome (`id`, `nome`). O `ON editoras.id = livros.editora_id` é
exatamente a chave estrangeira do modelo lógico.

## Parte 6 – O banco e a API contam a mesma história

No VS Code, abra o `requisicoes.http`, clique em **Send Request** no login
e depois em **Resumo para o painel** **(conferir na tela)**. Na resposta
aparece, entre outros números:

```json
{
  "agendados": 2,
  "emprestados": 4,
  "atrasados": 2
}
```

(A resposta tem mais campos; aqui estão só estes três.) Confira os
agendados no banco:

```sql
SELECT id, status FROM emprestimos WHERE status = 'agendado';
```

```text
+----+----------+
| id | status   |
+----+----------+
|  9 | agendado |
| 10 | agendado |
+----+----------+
2 rows in set (0.000 sec)
```

Dois agendados, como a API disse. Agora clique em **Um livro pelo id**
(o livro 6). A resposta mostra `"quantidade": 1` e `"disponiveis": 0`. No
banco, a quantidade está na tabela `livros`, mas "disponíveis" **não** é
uma coluna: é calculado (regra RN14 do
[documento de requisitos](../documentos-biblioteca/requisitos.md)). Veja
os empréstimos desse livro:

```sql
SELECT id, aluno_id, status FROM emprestimos WHERE livro_id = 6;
```

```text
+----+----------+------------+
| id | aluno_id | status     |
+----+----------+------------+
|  7 |        9 | emprestado |
+----+----------+------------+
1 row in set (0.000 sec)
```

Um exemplar, emprestado: 1 − 1 = **0 disponíveis**, como a API disse.

## Parte 7 – Sair

No MariaDB, digite:

```sql
exit
```

```text
Bye
```

No terminal da API, aperte `Ctrl + C` para desligar.

## Erros comuns

| O que aparece | Causa | O que fazer |
|---|---|---|
| `ERROR 1045 (28000): Access denied for user 'biblioteca'@'localhost' (using password: YES)` | senha errada | rode o `mariadb` de novo e digite a senha com cuidado |
| `->` no começo da linha, e nada acontece | faltou o `;` no fim do comando | digite `;` e aperte Enter |
| `ERROR 1146 (42S02): Table 'biblioteca.livro' doesn't exist` | nome da tabela errado (aqui, `livro` sem o `s`) | confira o nome com `SHOW TABLES;` |
| `ERROR 1054 (42S22): Unknown column 'titullo' in 'SELECT'` | nome da coluna errado | confira as colunas com `DESCRIBE` |
| `ERROR 1064 (42000): You have an error in your SQL syntax; check the manual that corresponds to your MariaDB server version for the right syntax to use near 'Prado' at line 1` | texto sem aspas: `WHERE autor = Joana Prado` | escreva o texto entre aspas simples: `'Joana Prado'` |

## Confira

Responda no caderno:

- [ ] Quantas colunas tem a tabela `emprestimos`? (Use `DESCRIBE`.)
- [ ] Qual coluna da tabela `alunos` aceita ficar vazia? Bate com o dicionário de dados?
- [ ] Quais livros são da editora de Belém? (Use um `JOIN` como o da parte 5.)
- [ ] Quantos empréstimos têm o status `devolvido`? Bate com o campo `devolvidos` do resumo da API?

Próxima aula: documentação e endpoints da API.
