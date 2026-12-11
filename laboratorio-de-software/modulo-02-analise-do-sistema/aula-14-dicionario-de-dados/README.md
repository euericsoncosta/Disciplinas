# Aula 14 – Dicionário de dados

**Módulo 02 · Análise do sistema e API** · Tipo: aula

## Objetivo

Descrever cada coluna de cada tabela, com **tipo**, **tamanho**, se é
**obrigatória**, a **chave** e o significado, no dicionário de dados.

## O que você vai editar nesta aula

| Arquivo | O que fazer |
|---|---|
| `meu-laboratorio/aula-14.md` | cópia do [`exercicio.md`](exercicio.md) desta pasta, com as suas respostas |

## 1. Para que serve o dicionário

O modelo lógico diz **quais** colunas existem. O **dicionário de dados**
diz **como** cada uma é: que tipo de valor aceita, de que tamanho, se pode
ficar vazia e o que significa. Quem programa as telas consulta o
dicionário para saber, por exemplo, quantos caracteres cabem num campo.

## 2. Os tipos da disciplina

| Tipo | Guarda | Exemplo |
|---|---|---|
| `INT` | número inteiro | ano, quantidade, id |
| `VARCHAR(n)` | texto de até n caracteres | nome, e-mail, matrícula |
| `DECIMAL(p,c)` | número com c casas depois da vírgula, p dígitos no total | preço: `DECIMAL(6,2)` vai até 9999,99 |
| `DATE` | data | data de devolução |
| `DATETIME` | data e hora | quando o registro foi criado |
| `ENUM(...)` | um dos valores da lista | situação: `ENUM('agendado', 'emprestado', 'devolvido')` |

Escolhas que confundem:

- **Matrícula, ISBN e telefone são texto** (`VARCHAR`), mesmo só com números: ninguém faz conta com eles, e o zero do começo não pode sumir.
- **Dinheiro é `DECIMAL`**, nunca um número "com vírgula solta": o valor precisa ficar exato, centavo por centavo.
- **O tamanho** do `VARCHAR` vem do maior valor real, com folga: 100 caracteres para um nome completo, 20 para uma matrícula.

## 3. Obrigatório e chave

- **Obrigatório: sim** quer dizer que a coluna não pode ficar vazia (no SQL, `NOT NULL`). **Não** quer dizer que pode (`NULL`): o e-mail do aluno é opcional, e as datas do empréstimo dependem da situação.
- **Chave:** PK, FK (com a tabela para onde aponta) ou **único**. Coluna sem chave fica com a célula vazia.

## 4. Exemplo: o dicionário da Biblioteca

Abra o [dicionário de dados](../documentos-biblioteca/dicionario-de-dados.md)
e repare:

- uma seção por tabela, com uma linha por coluna, na mesma ordem do [modelo lógico](../documentos-biblioteca/modelo-logico.md);
- a descrição cita a regra de negócio quando existe uma (o ano vai de 1450 até o ano atual, RN13);
- o dicionário bate **exatamente** com o banco: na aula 15 você confere no MariaDB.

O modelo em branco está em
[`_modelo/documentos/dicionario-de-dados.md`](../../_modelo/documentos/dicionario-de-dados.md).

## Prática

1. Copie o [`exercicio.md`](exercicio.md) para a sua pasta `meu-laboratorio`, com o nome `aula-14.md`.
2. Use o seu modelo lógico da cantina (`aula-13.md`).
3. Preencha o dicionário das três tabelas pedidas.
4. Salve e guarde a pasta `meu-laboratorio` no fim da aula.

## Confira

- [ ] Cada tabela tem todas as colunas do seu modelo lógico, na mesma ordem.
- [ ] Preço está em `DECIMAL`, e matrícula em `VARCHAR`.
- [ ] Cada `VARCHAR` tem tamanho.
- [ ] As colunas que podem ficar vazias estão com "não".
- [ ] Cada FK diz para qual tabela aponta.

Próxima aula: o banco e a API rodando.
