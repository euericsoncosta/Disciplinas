# Aula 16 – Exercício: endpoints da API da Biblioteca

- **Nome:** (seu nome)

Antes de começar, rode `npm run banco` para ter os dados de exemplo.
Teste **cada** pedido com o REST Client ou o `curl`.

## 1. Endpoints dos requisitos

Use a coluna "Na API" do documento de requisitos e o README da API.

| Requisito | Método e endereço | Status quando dá certo |
|---|---|---|
| RF04 listar os alunos | | |
| RF11 cadastrar um livro | | |
| RF16 registrar a retirada do empréstimo 9 | | |
| RF17 registrar a devolução do empréstimo 5 | | |
| RF18 excluir o empréstimo 1 | | |

## 2. Buscas

1. Que endereço lista só os empréstimos **atrasados**? Quais alunos estão atrasados?

   (resposta)

2. Procure os livros com `Joana` no título, no autor ou no ISBN. Quantos vieram, e quais?

   (resposta)

3. Escreva o `curl` que mostra a editora 2. Qual é o nome dela?

   (resposta)

## 3. Erros

Para cada pedido, anote o status e a mensagem (`erro`) da resposta, e a
regra de negócio do documento de requisitos que explica o erro.

| Pedido | Status | Mensagem | Regra |
|---|---|---|---|
| `GET /api/livros/abc` | | | |
| `GET /api/alunos/999` | | | |
| `DELETE /api/editoras/1` | | | |
| `POST /api/editoras` com o corpo `{"nome": "Editora Vento Leste", "cidade": "Natal"}` | | | |

## 4. Um cadastro

Cadastre um aluno **fictício** com `POST /api/alunos`. Copie aqui o corpo
que você enviou e a resposta. Depois, exclua esse aluno e anote o status.

```json

```

(status da exclusão)
