# Aula 17 – Atividade: login, token e agendamento

- **Nome:** (seu nome)
- **Data de hoje (AAAA-MM-DD):** (data)

Antes de começar, rode `npm run banco`. Use o login do auxiliar de
biblioteca: e-mail `paulo.sales@exemplo.com`, senha `biblioteca123`
(dados fictícios, só para uso local).

## Parte A – Login e token

1. Faça o login com o e-mail e a senha acima. Qual é o nome e o cargo do funcionário? Guarde o token.
2. Peça `GET /api/perfil` **sem** o token.
3. Peça `GET /api/perfil` com o token estragado (um `x` na frente).

| Passo | Pedido (método e endereço) | Status | O que a resposta mostrou | Regra |
|:---:|---|:---:|---|---|
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |

## Parte B – Agendamento, retirada e devolução

Use o token do passo 1 em todos os pedidos.

4. Veja o livro 13. Quantos exemplares ele tem, e quantos estão disponíveis?
5. Agende o livro 13 para o aluno 6, com a retirada prevista para **amanhã**. Anote o `id` do empréstimo criado, o `status` e o `funcionario_nome`.
6. Veja o livro 13 de novo. Quantos estão disponíveis agora?
7. Tente agendar o livro 6 para o aluno 6, para amanhã.
8. Tente agendar o livro 13 para o aluno 6, para **ontem**.
9. Registre a retirada do empréstimo do passo 5. Anote o `status`, a `data_emprestimo` e a `data_devolucao_prevista`.
10. Tente excluir o empréstimo do passo 5.
11. Registre a devolução do empréstimo do passo 5. Anote o `status` e a `data_devolucao`.
12. Liste os empréstimos atrasados. Quantos são, e de quais alunos?

| Passo | Pedido (método e endereço) | Status | O que a resposta mostrou | Regra |
|:---:|---|:---:|---|---|
| 4 | | | | |
| 5 | | | | |
| 6 | | | | |
| 7 | | | | |
| 8 | | | | |
| 9 | | | | |
| 10 | | | | |
| 11 | | | | |
| 12 | | | | |

## Pergunta final

No passo 6, o número de disponíveis mudou, mas o livro ainda está na
estante. Por que o sistema conta esse exemplar como ocupado? Que problema
do briefing isso resolve?

(resposta)
