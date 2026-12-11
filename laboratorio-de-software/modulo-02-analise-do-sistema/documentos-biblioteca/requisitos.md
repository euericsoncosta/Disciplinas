# Documento de requisitos: Sistema de Agendamento para Biblioteca

> Documento da Biblioteca, usado como exemplo no Módulo 02. Ele descreve
> **exatamente** o que a [API da Biblioteca](../../api-biblioteca/) faz:
> cada regra daqui é cumprida pela API, e cada mensagem que a API mostra
> está aqui. Todos os dados são **fictícios**.

- **Sistema:** Sistema de Agendamento para Biblioteca
- **Baseado em:** [briefing](briefing.md) com a bibliotecária
- **Versão:** 1

## Sumário

1. [Usuários](#1-usuários)
2. [Requisitos funcionais](#2-requisitos-funcionais)
3. [Requisitos não funcionais](#3-requisitos-não-funcionais)
4. [Regras de negócio](#4-regras-de-negócio)
5. [Casos de uso](#5-casos-de-uso)

## 1. Usuários

| Usuário | Quem é | O que faz no sistema |
|---|---|---|
| Funcionário | bibliotecária, auxiliar de biblioteca, coordenadora | tudo: cadastros, agendamentos, empréstimos, devoluções, painel |

O **aluno** não usa o sistema: ele pede no balcão, e o funcionário
registra.

## 2. Requisitos funcionais

O que o sistema **faz**. A coluna "Na API" mostra a rota que cumpre cada
requisito (a aula 16 explica como ler uma rota).

| Código | O sistema deve permitir... | Na API |
|---|---|---|
| RF01 | entrar com e-mail e senha | `POST /api/login` |
| RF02 | ver os dados do funcionário que está logado | `GET /api/perfil` |
| RF03 | ver os números do painel: alunos, funcionários, editoras, livros, exemplares, disponíveis, agendados, emprestados, atrasados e devolvidos | `GET /api/resumo` |
| RF04 | listar os alunos em ordem de nome, procurando por nome ou matrícula | `GET /api/alunos` |
| RF05 | ver, cadastrar, alterar e excluir um aluno | `GET /api/alunos/:id`, `POST /api/alunos`, `PUT /api/alunos/:id`, `DELETE /api/alunos/:id` |
| RF06 | listar os funcionários em ordem de nome, procurando por nome ou e-mail | `GET /api/funcionarios` |
| RF07 | ver, cadastrar, alterar e excluir um funcionário | `GET /api/funcionarios/:id`, `POST /api/funcionarios`, `PUT /api/funcionarios/:id`, `DELETE /api/funcionarios/:id` |
| RF08 | listar as editoras em ordem de nome, procurando por nome ou cidade | `GET /api/editoras` |
| RF09 | ver, cadastrar, alterar e excluir uma editora | `GET /api/editoras/:id`, `POST /api/editoras`, `PUT /api/editoras/:id`, `DELETE /api/editoras/:id` |
| RF10 | listar os livros em ordem de título, com a editora e os exemplares disponíveis, procurando por título, autor ou ISBN | `GET /api/livros` |
| RF11 | ver, cadastrar, alterar e excluir um livro | `GET /api/livros/:id`, `POST /api/livros`, `PUT /api/livros/:id`, `DELETE /api/livros/:id` |
| RF12 | listar os empréstimos em ordem de cadastro, procurando por nome do aluno ou título do livro e filtrando pela situação (agendado, emprestado, devolvido ou atrasado) | `GET /api/emprestimos` |
| RF13 | ver um empréstimo | `GET /api/emprestimos/:id` |
| RF14 | agendar a retirada de um livro, ou emprestar na hora | `POST /api/emprestimos` |
| RF15 | alterar um agendamento, ou o prazo de um empréstimo | `PUT /api/emprestimos/:id` |
| RF16 | registrar a retirada de um livro agendado | `PUT /api/emprestimos/:id/retirada` |
| RF17 | registrar a devolução | `PUT /api/emprestimos/:id/devolucao` |
| RF18 | cancelar um agendamento, ou excluir um empréstimo já devolvido | `DELETE /api/emprestimos/:id` |

## 3. Requisitos não funcionais

**Como** o sistema funciona.

| Código | Requisito |
|---|---|
| RNF01 | Só funcionários logados usam o sistema. Depois do login, cada pedido leva o token no cabeçalho `Authorization: Bearer <token>`. O token vale **8 horas**. |
| RNF02 | A senha é guardada com hash (bcrypt), nunca em texto, e nunca aparece nas respostas. |
| RNF03 | Os dados vão e voltam em JSON. Todo erro tem a chave `erro`; erro de validação tem também a lista `detalhes`, com um item para cada problema. |
| RNF04 | Datas no formato `AAAA-MM-DD`. "Hoje" é a data do relógio do banco de dados. |
| RNF05 | As telas rodam no navegador, em `http://localhost:5173` ou `http://127.0.0.1:5173` (o endereço do projeto React dos módulos 04 a 06). Pelo navegador, só esses endereços podem chamar a API. |
| RNF06 | Roda nos computadores do laboratório: Linux Mint, Node.js 22 ou mais novo e MariaDB. |
| RNF07 | As mensagens são em português e dizem o que fazer. |
| RNF08 | Os dados de exemplo são fictícios; e-mails de exemplo terminam em `@exemplo.com`. |

## 4. Regras de negócio

Cada regra diz o que o sistema aceita e o que ele recusa. As tabelas
mostram o **status** da resposta (aula 16) e a **mensagem** exata. Quando
a mensagem fica dentro de "Dados inválidos.", ela vem na lista `detalhes`;
o sistema mostra todos os problemas de uma vez.

### RN01 – Todos os funcionários podem tudo

Qualquer funcionário logado usa todas as funções. O cargo (bibliotecária,
auxiliar, coordenadora) é só uma informação: não muda o que a pessoa pode
fazer.

### RN02 – Login

E-mail e senha são obrigatórios. Se um dos dois estiver errado, a mensagem
não diz qual, para não ajudar quem tenta adivinhar.

| Situação | Status | Mensagem |
|---|:---:|---|
| e-mail vazio | 400 | `O e-mail é obrigatório.` |
| e-mail sem o formato nome@dominio | 400 | `O e-mail não é válido.` |
| e-mail com mais de 100 caracteres | 400 | `O e-mail deve ter no máximo 100 caracteres.` |
| senha vazia | 400 | `A senha é obrigatória.` |
| e-mail que não existe ou senha errada | 401 | `E-mail ou senha incorretos.` |

### RN03 – Token

| Situação | Status | Mensagem |
|---|:---:|---|
| pedido sem o cabeçalho `Authorization` | 401 | `Token não enviado. Faça login e envie o cabeçalho Authorization: Bearer <token>.` |
| token inventado ou alterado | 401 | `Token inválido. Faça login novamente.` |
| token com mais de 8 horas | 401 | `Sessão expirada. Faça login novamente.` |
| o funcionário do token foi excluído | 401 | `O funcionário deste token não existe mais. Faça login novamente.` |

### RN04 – Regras de todos os pedidos

| Situação | Status | Mensagem |
|---|:---:|---|
| dados com problema (os problemas vêm em `detalhes`) | 400 | `Dados inválidos.` |
| id do endereço que não é número inteiro maior que zero (por exemplo, `/api/alunos/abc`) | 400 | `O id deve ser um número inteiro maior que zero.` |
| corpo do pedido que não é JSON válido | 400 | `O corpo da requisição não é um JSON válido.` |
| corpo do pedido com mais de 100 kB | 413 | `O corpo da requisição é grande demais.` |
| endereço que não existe | 404 | `Rota não encontrada: <método> <endereço>` |
| dado repetido que passou pelas outras conferências | 409 | `Já existe um cadastro com estes dados.` |
| exclusão de um registro usado em outra tabela que passou pelas outras conferências | 409 | `Este registro está em uso e não pode ser excluído.` |
| problema no servidor | 500 | `Erro interno no servidor. Veja a mensagem no terminal da API.` |

Se o MariaDB estiver desligado, o status também é 500, e a mensagem
começa com `Erro interno no servidor.` e explica o problema (a tabela de
erros da aula 01 mostra cada caso). Nos textos dos cadastros e no e-mail do login, os espaços do começo e do
fim são tirados antes de conferir e de guardar.

### RN05 – Dados do aluno

| Situação | Status | Mensagem |
|---|:---:|---|
| nome vazio | 400 | `O nome é obrigatório.` |
| nome com mais de 100 caracteres | 400 | `O nome deve ter no máximo 100 caracteres.` |
| matrícula vazia | 400 | `A matrícula é obrigatória.` |
| matrícula com mais de 20 caracteres | 400 | `A matrícula deve ter no máximo 20 caracteres.` |
| e-mail (opcional) sem o formato nome@dominio | 400 | `O e-mail não é válido.` |
| e-mail com mais de 100 caracteres | 400 | `O e-mail deve ter no máximo 100 caracteres.` |
| curso vazio | 400 | `O curso é obrigatório.` |
| curso com mais de 60 caracteres | 400 | `O curso deve ter no máximo 60 caracteres.` |
| série vazia | 400 | `A série é obrigatória.` |
| série com mais de 20 caracteres | 400 | `A série deve ter no máximo 20 caracteres.` |
| aluno que não existe | 404 | `Aluno não encontrado.` |

### RN06 – Aluno sem repetição

A matrícula não se repete. O e-mail é opcional, mas, se existir, também
não se repete. O e-mail é guardado em letras minúsculas.

| Situação | Status | Mensagem |
|---|:---:|---|
| matrícula de outro aluno | 409 | `Já existe um aluno com esta matrícula.` |
| e-mail de outro aluno | 409 | `Já existe um aluno com este e-mail.` |

### RN07 – Excluir aluno

Um aluno que aparece em algum empréstimo (de qualquer situação, até
devolvido) não pode ser excluído.

| Situação | Status | Mensagem |
|---|:---:|---|
| aluno com empréstimos | 409 | `Este aluno tem empréstimos registrados e não pode ser excluído.` |

### RN08 – Dados do funcionário

No cadastro, a senha é obrigatória. Na alteração, a senha é opcional: só
muda se for enviada.

| Situação | Status | Mensagem |
|---|:---:|---|
| nome vazio | 400 | `O nome é obrigatório.` |
| nome com mais de 100 caracteres | 400 | `O nome deve ter no máximo 100 caracteres.` |
| e-mail vazio | 400 | `O e-mail é obrigatório.` |
| e-mail sem o formato nome@dominio | 400 | `O e-mail não é válido.` |
| e-mail com mais de 100 caracteres | 400 | `O e-mail deve ter no máximo 100 caracteres.` |
| cargo vazio | 400 | `O cargo é obrigatório.` |
| cargo com mais de 60 caracteres | 400 | `O cargo deve ter no máximo 60 caracteres.` |
| cadastro sem senha | 400 | `A senha é obrigatória.` |
| senha com menos de 6 caracteres | 400 | `A senha deve ter pelo menos 6 caracteres.` |
| senha com mais de 60 caracteres | 400 | `A senha deve ter no máximo 60 caracteres.` |
| funcionário que não existe | 404 | `Funcionário não encontrado.` |

### RN09 – Funcionário sem repetição

O e-mail do funcionário (que é o login) não se repete e é guardado em
letras minúsculas.

| Situação | Status | Mensagem |
|---|:---:|---|
| e-mail de outro funcionário | 409 | `Já existe um funcionário com este e-mail.` |

### RN10 – Excluir funcionário

| Situação | Status | Mensagem |
|---|:---:|---|
| o funcionário tenta excluir o próprio usuário | 409 | `Você não pode excluir o seu próprio usuário.` |
| funcionário que registrou empréstimos | 409 | `Este funcionário registrou empréstimos e não pode ser excluído.` |

### RN11 – Dados da editora

O nome da editora não se repete.

| Situação | Status | Mensagem |
|---|:---:|---|
| nome vazio | 400 | `O nome é obrigatório.` |
| nome com mais de 100 caracteres | 400 | `O nome deve ter no máximo 100 caracteres.` |
| cidade vazia | 400 | `A cidade é obrigatória.` |
| cidade com mais de 60 caracteres | 400 | `A cidade deve ter no máximo 60 caracteres.` |
| nome de outra editora | 409 | `Já existe uma editora com este nome.` |
| editora que não existe | 404 | `Editora não encontrada.` |

### RN12 – Excluir editora

| Situação | Status | Mensagem |
|---|:---:|---|
| editora com livros | 409 | `Esta editora tem livros cadastrados e não pode ser excluída.` |

### RN13 – Dados do livro

O ano vai de 1450 até o ano atual. A quantidade de exemplares vai de 0 a
999. O ISBN não se repete. A editora é indicada pelo id e precisa existir.

| Situação | Status | Mensagem |
|---|:---:|---|
| título vazio | 400 | `O título é obrigatório.` |
| título com mais de 150 caracteres | 400 | `O título deve ter no máximo 150 caracteres.` |
| autor vazio | 400 | `O autor é obrigatório.` |
| autor com mais de 100 caracteres | 400 | `O autor deve ter no máximo 100 caracteres.` |
| ISBN vazio | 400 | `O ISBN é obrigatório.` |
| ISBN com mais de 20 caracteres | 400 | `O ISBN deve ter no máximo 20 caracteres.` |
| ano vazio | 400 | `O ano é obrigatório.` |
| ano que não é inteiro, antes de 1450 ou depois do ano atual | 400 | `O ano deve ser um número inteiro entre 1450 e <ano atual>.` |
| quantidade vazia | 400 | `A quantidade é obrigatória.` |
| quantidade que não é inteira, negativa ou acima de 999 | 400 | `A quantidade deve ser um número inteiro entre 0 e 999.` |
| editora vazia | 400 | `A editora é obrigatória.` |
| editora que não é um id (número inteiro maior que zero) | 400 | `A editora deve ser indicada pelo id (número inteiro maior que zero).` |
| editora que não existe | 400 | `A editora informada não existe.` |
| ISBN de outro livro | 409 | `Já existe um livro com este ISBN.` |
| livro que não existe | 404 | `Livro não encontrado.` |

### RN14 – Exemplares disponíveis

**Disponíveis** = quantidade − (agendados + emprestados daquele livro). Um
exemplar agendado já conta como ocupado. Por isso, a quantidade de um
livro não pode ficar menor que o número de exemplares agendados ou
emprestados.

| Situação | Status | Mensagem |
|---|:---:|---|
| quantidade menor que os exemplares em uso (no exemplo, 2) | 409 | `A quantidade não pode ser menor que <número>, o número de exemplares agendados ou emprestados.` |

### RN15 – Excluir livro

| Situação | Status | Mensagem |
|---|:---:|---|
| livro com empréstimos | 409 | `Este livro tem empréstimos registrados e não pode ser excluído.` |

### RN16 – Situações do empréstimo

Um empréstimo está sempre numa destas situações (`status`):

```text
             retirada               devolução
agendado ───────────────► emprestado ───────────────► devolvido
   │
   └──── ou nasce direto como "emprestado" (emprestar na hora)
```

- **agendado:** o aluno vai buscar o livro na data de retirada prevista.
- **emprestado:** o livro está com o aluno, com data de empréstimo e data de devolução prevista.
- **devolvido:** o livro voltou, com a data da devolução.
- **Atrasado não é uma situação:** é um empréstimo `emprestado` com a data de devolução prevista **antes de hoje**. As respostas mostram `atrasado: true` ou `false`.
- O caminho só anda para a frente: não existe voltar de `emprestado` para `agendado`, nem de `devolvido` para `emprestado`.
- O empréstimo guarda o funcionário que o cadastrou.

| Situação | Status | Mensagem |
|---|:---:|---|
| empréstimo que não existe | 404 | `Empréstimo não encontrado.` |
| filtro de situação diferente de agendado, emprestado, devolvido ou atrasado | 400 | `Status inválido. Use agendado, emprestado, devolvido ou atrasado.` |

### RN17 – Novo empréstimo: aluno, livro e situação

Todo empréstimo novo nasce `agendado` ou `emprestado`, com um aluno e um
livro que existem.

| Situação | Status | Mensagem |
|---|:---:|---|
| aluno vazio | 400 | `O aluno é obrigatório.` |
| aluno que não é um id | 400 | `O aluno deve ser indicado pelo id (número inteiro maior que zero).` |
| livro vazio | 400 | `O livro é obrigatório.` |
| livro que não é um id | 400 | `O livro deve ser indicado pelo id (número inteiro maior que zero).` |
| situação vazia | 400 | `O status é obrigatório: agendado ou emprestado.` |
| situação diferente de agendado ou emprestado | 400 | `O status de um novo empréstimo deve ser agendado ou emprestado.` |
| aluno que não existe | 400 | `O aluno informado não existe.` |
| livro que não existe | 400 | `O livro informado não existe.` |

### RN18 – Só com exemplar disponível

Um livro só é agendado ou emprestado se tiver pelo menos um exemplar
disponível (RN14). O mesmo vale ao trocar o livro de um agendamento.

| Situação | Status | Mensagem |
|---|:---:|---|
| livro sem exemplar disponível | 409 | `Não há exemplar disponível deste livro.` |

### RN19 – Agendar

O agendamento precisa da data de retirada prevista, que não pode ser antes
de hoje (pode ser hoje).

| Situação | Status | Mensagem |
|---|:---:|---|
| sem data de retirada prevista | 400 | `A data de retirada prevista é obrigatória.` |
| data fora do formato AAAA-MM-DD | 400 | `A data de retirada prevista deve estar no formato AAAA-MM-DD.` |
| data que não existe, como 2026-02-30 | 400 | `A data de retirada prevista não existe no calendário.` |
| data antes de hoje | 400 | `A data de retirada prevista não pode ser antes de hoje.` |

### RN20 – Prazo de devolução

Quando o livro sai (emprestar na hora ou registrar a retirada), a data do
empréstimo é **hoje**. A data de devolução prevista é opcional: sem ela,
o prazo é **hoje + 7 dias**. Se vier, não pode ser antes de hoje.

| Situação | Status | Mensagem |
|---|:---:|---|
| data fora do formato AAAA-MM-DD | 400 | `A data de devolução prevista deve estar no formato AAAA-MM-DD.` |
| data que não existe | 400 | `A data de devolução prevista não existe no calendário.` |
| data antes de hoje | 400 | `A data de devolução prevista não pode ser antes de hoje.` |

### RN21 – Retirada

Só um empréstimo `agendado` pode ter a retirada registrada; ele passa a
`emprestado`, com o prazo da RN20. A retirada pode ser registrada em
qualquer dia, antes ou depois da data prevista: o sistema não cancela
agendamentos sozinho.

| Situação | Status | Mensagem |
|---|:---:|---|
| empréstimo que já está `emprestado` | 409 | `Este livro já foi retirado.` |
| empréstimo `devolvido` | 409 | `Este empréstimo já foi devolvido.` |

### RN22 – Devolução

Só um empréstimo `emprestado` (atrasado ou não) pode ser devolvido; ele
passa a `devolvido`, com a data da devolução igual a hoje.

| Situação | Status | Mensagem |
|---|:---:|---|
| empréstimo ainda `agendado` | 409 | `Este livro ainda não foi retirado. Registre a retirada antes da devolução.` |
| empréstimo já `devolvido` | 409 | `Este empréstimo já foi devolvido.` |

### RN23 – Alterar um empréstimo

- A situação não muda por aqui: só pela retirada (RN21) e pela devolução (RN22).
- **Agendado:** pode trocar o aluno, o livro e a data de retirada prevista. Os três são obrigatórios, a data segue a RN19 e a troca de livro segue a RN18.
- **Emprestado:** só a data de devolução prevista muda (para dar mais prazo). Ela é obrigatória e não pode ser antes de hoje.
- **Devolvido:** não muda mais.

| Situação | Status | Mensagem |
|---|:---:|---|
| empréstimo `devolvido` | 409 | `Este empréstimo já foi devolvido e não pode ser alterado.` |
| pedido que tenta mudar a situação | 409 | `O status não muda por esta rota. Use PUT /api/emprestimos/:id/retirada ou PUT /api/emprestimos/:id/devolucao.` |
| empréstimo `emprestado` com outro aluno ou outro livro | 409 | `Depois da retirada não é possível trocar o aluno nem o livro. Só a data de devolução prevista pode mudar.` |
| empréstimo `emprestado` sem a data de devolução prevista | 400 | `A data de devolução prevista é obrigatória.` |

### RN24 – Excluir um empréstimo

Excluir serve para **cancelar um agendamento** ou apagar um empréstimo já
**devolvido**. Um livro que está com o aluno não pode ser excluído.

| Situação | Status | Mensagem |
|---|:---:|---|
| empréstimo `emprestado` | 409 | `Este livro está com o aluno. Registre a devolução antes de excluir.` |

## 5. Casos de uso

O único ator é o **Funcionário**. Todos os casos de uso, menos o UC01,
começam com o funcionário já logado (RNF01).

```text
                      ┌──────────────────────────────────────────┐
                      │  Sistema de Agendamento para Biblioteca  │
                      │                                          │
                      │  (UC01 Entrar no sistema)                │
                      │  (UC02 Ver o painel)                     │
     O                │  (UC03 Manter alunos)                    │
    /|\  ─────────────│  (UC04 Manter livros e editoras)         │
    / \               │  (UC05 Manter funcionários)              │
 Funcionário          │  (UC06 Agendar a retirada)               │
                      │  (UC07 Registrar a retirada)             │
                      │  (UC08 Emprestar na hora)                │
                      │  (UC09 Registrar a devolução)            │
                      │  (UC10 Mudar o prazo ou o agendamento)   │
                      │  (UC11 Cancelar um agendamento)          │
                      │  (UC12 Consultar os empréstimos)         │
                      └──────────────────────────────────────────┘
```

| Caso de uso | Requisitos | Regras |
|---|---|---|
| UC01 Entrar no sistema | RF01, RF02 | RN02, RN03 |
| UC02 Ver o painel | RF03 | RN14, RN16 |
| UC03 Manter alunos | RF04, RF05 | RN05, RN06, RN07 |
| UC04 Manter livros e editoras | RF08 a RF11 | RN11 a RN15 |
| UC05 Manter funcionários | RF06, RF07 | RN01, RN08, RN09, RN10 |
| UC06 Agendar a retirada | RF14 | RN17, RN18, RN19 |
| UC07 Registrar a retirada | RF16 | RN20, RN21 |
| UC08 Emprestar na hora | RF14 | RN17, RN18, RN20 |
| UC09 Registrar a devolução | RF17 | RN22 |
| UC10 Mudar o prazo ou o agendamento | RF15 | RN18, RN19, RN23 |
| UC11 Cancelar um agendamento | RF18 | RN24 |
| UC12 Consultar os empréstimos | RF12, RF13 | RN16 |

### UC06 – Agendar a retirada

- **Ator:** Funcionário.
- **Começa quando:** um aluno pede para guardar um livro e buscar depois.
- **Fluxo principal:**
  1. O funcionário procura o aluno e o livro.
  2. O sistema mostra os exemplares disponíveis do livro.
  3. O funcionário informa o dia em que o aluno vai buscar.
  4. O sistema confere as regras e registra o empréstimo como `agendado`.
  5. O livro passa a ter um exemplar disponível a menos.
- **Fluxos alternativos:**
  - 2a. O livro não tem exemplar disponível: o sistema mostra `Não há exemplar disponível deste livro.` e nada é registrado (RN18).
  - 3a. O dia já passou: o sistema mostra `A data de retirada prevista não pode ser antes de hoje.` e o funcionário escolhe outro dia (RN19).
- **Termina com:** o agendamento registrado e o exemplar guardado para o aluno.

### UC07 – Registrar a retirada

- **Ator:** Funcionário.
- **Começa quando:** o aluno chega para buscar um livro agendado.
- **Fluxo principal:**
  1. O funcionário procura os agendamentos pelo nome do aluno.
  2. O funcionário escolhe o agendamento e registra a retirada.
  3. O sistema muda a situação para `emprestado`, com a data de hoje e o prazo de devolução (hoje + 7 dias, ou o dia combinado).
- **Fluxos alternativos:**
  - 2a. A retirada já tinha sido registrada: o sistema mostra `Este livro já foi retirado.` (RN21).
  - 3a. O dia combinado já passou: o sistema mostra `A data de devolução prevista não pode ser antes de hoje.` (RN20).
- **Termina com:** o livro com o aluno e a data de devolução prevista registrada.
