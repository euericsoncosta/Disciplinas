# Aula 13 – Modelagem lógica

**Módulo 02 · Análise do sistema e API** · Tipo: aula

## Objetivo

Transformar o modelo conceitual em **tabelas**, com **chave primária** e
**chave estrangeira**, do jeito que o banco de dados guarda.

## O que você vai editar nesta aula

| Arquivo | O que fazer |
|---|---|
| `meu-laboratorio/aula-13.md` | cópia do [`exercicio.md`](exercicio.md) desta pasta, com as suas respostas |

## 1. Tabela, linha e coluna

No banco de dados, cada entidade vira uma **tabela**. Cada **linha** é um
registro (um aluno, um livro) e cada **coluna** é um atributo:

| id | nome | matricula | curso |
|:---:|---|---|---|
| 1 | Ana Souza | 2026001 | Informática |
| 2 | Bruno Lima | 2026002 | Informática |

(Dados fictícios, da tabela `alunos` da Biblioteca.)

## 2. Chave primária e chave estrangeira

- **Chave primária (PK):** a coluna que identifica cada linha, sem repetir e sem ficar vazia. Na disciplina, é sempre um código `id` que o banco numera sozinho. O identificador do modelo conceitual (a matrícula, o ISBN) continua sem repetir, como **único**.
- **Chave estrangeira (FK):** uma coluna que guarda o `id` de uma linha de **outra** tabela. É assim que as tabelas se ligam. O banco não deixa a FK apontar para um `id` que não existe, nem apagar uma linha para a qual alguma FK aponta.

## 3. Do conceitual para o lógico

| No modelo conceitual | No modelo lógico |
|---|---|
| entidade | tabela, com nome no plural, sem acento, em minúsculas |
| atributo | coluna, sem acento, com `_` no lugar do espaço |
| identificador | coluna **única**; a PK é o `id` |
| relacionamento 1 : N | FK no lado **N**, apontando para o `id` do lado 1 |
| relacionamento N : N | uma **tabela de ligação**, com uma FK para cada lado e as informações do relacionamento |
| relacionamento 1 : 1 | FK em um dos lados, marcada como única |

Por que a FK fica no lado N? Em "Editora publica Livro", cada livro tem
**uma** editora: cabe numa coluna `editora_id` do livro. Uma editora tem
**vários** livros: não cabe numa coluna só da editora.

## 4. A notação da disciplina

Cada tabela numa linha, com as colunas entre parênteses. PK e FK marcadas:

```text
alunos        (id PK, nome, matricula)
clubes        (id PK, nome, dia_da_semana)
participacoes (id PK, aluno_id FK → alunos.id, clube_id FK → clubes.id,
               data_entrada)
```

Esse é o exemplo da aula 12: "Aluno **participa de** Clube" (N : N) virou a
tabela de ligação `participacoes`, com uma FK para cada lado e a data de
entrada, que era a informação do relacionamento.

## 5. Exemplo: o modelo lógico da Biblioteca

Abra o [modelo lógico](../documentos-biblioteca/modelo-logico.md) e
repare:

- as **5 tabelas**, uma para cada entidade do modelo conceitual;
- as **4 chaves estrangeiras**, uma para cada relacionamento 1 : N, todas no lado N (em `livros` e em `emprestimos`);
- as decisões: a senha virou `senha_hash`, a situação virou `status` com três valores possíveis, e as datas que dependem da situação podem ficar vazias.

Na aula 15 você vai ver essas tabelas de verdade, no MariaDB.

## Prática

1. Copie o [`exercicio.md`](exercicio.md) para a sua pasta `meu-laboratorio`, com o nome `aula-13.md`.
2. Use o seu modelo conceitual da cantina (`aula-12.md`).
3. Escreva as tabelas e a lista de chaves estrangeiras.
4. Salve e guarde a pasta `meu-laboratorio` no fim da aula.

## Confira

- [ ] Cada entidade virou uma tabela, com nome no plural e sem acento.
- [ ] Cada tabela tem `id PK`.
- [ ] Cada relacionamento 1 : N virou uma FK no lado N.
- [ ] O N : N virou uma tabela de ligação, com duas FK e a informação do relacionamento.
- [ ] Nenhuma coluna guarda o que pode ser calculado.

Próxima aula: dicionário de dados.
