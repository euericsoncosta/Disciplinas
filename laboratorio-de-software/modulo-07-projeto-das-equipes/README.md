# Módulo 07: Projeto das equipes (aulas 45 a 56)

Neste módulo cada equipe (3 ou 4 alunos) escolhe **uma** de cinco APIs e constrói o front-end em React com a IA,
usando o método dos módulos 05 e 06 e aplicando o processo inteiro da disciplina: plano de projeto e painel, requisitos,
regras do projeto, tabela de testes e registro de pedidos.

> **Pronto:** as cinco APIs ([`apis`](apis/)), a base do projeto ([`projeto-equipe`](projeto-equipe/)) e as aulas **45 a 56**. As aulas 57 a 60 são do [Módulo 08](../modulo-08-fechamento/).
> A tabela [`COBERTURA-DO-CONTRATO.md`](COBERTURA-DO-CONTRATO.md) mostra em que aula cada item do contrato-base é construído.

## As aulas 45 a 56

| Aula | Tema | Entrega |
|:---:|---|---|
| 45 | [Escolha da API, equipes e papéis](aula-45-api-equipes-e-papeis/README.md) | `EQUIPE.md` e um commit de cada integrante |
| 46 | [Conflito no Git, plano e painel](aula-46-conflito-plano-e-painel/README.md) | conflito resolvido no `EQUIPE.md`, `docs/plano-de-projeto.md` e `docs/painel.md` |
| 47 | [Requisitos e regras do projeto](aula-47-requisitos-e-regras/README.md) | requisitos, dicionário de dados e REGRAS-DO-PROJETO |
| 48 | [Tabela de testes e primeira entrega parcial](aula-48-testes-e-primeira-entrega/README.md) | tabela de testes; o professor aprova requisitos e tabela |
| 49 | [Base, login e sessão](aula-49-base-login-e-sessao/README.md) | login e sessão funcionando com a API da equipe |
| 50 | [Layout, painel e a primeira listagem](aula-50-layout-painel-e-listagem/README.md) | layout, painel e a listagem da tela principal |
| 51 | [Cadastro, edição e exclusão](aula-51-cadastro-edicao-exclusao/README.md) | o primeiro CRUD completo |
| 52 | [Entrega parcial 2](aula-52-entrega-parcial-2/README.md) | login, sessão, layout, painel e um CRUD, com a tabela de testes rodada |
| 53 | [Ações de estado, tela principal e extras](aula-53-acoes-tela-e-extras/README.md) | as ações de mudança de estado e o início dos 2 extras |
| 54 | [Regra de negócio na tela](aula-54-regras-de-negocio/README.md) | os casos de fronteira da regra da API (um [guia por API](aula-54-regras-de-negocio/guias/)) |
| 55 | [Testes, mensagens e ajustes](aula-55-testes-e-ajustes/README.md) | a tabela de testes inteira rodada e a revisão cruzada |
| 56 | [Entrega parcial 3](aula-56-entrega-parcial-3/README.md) | o projeto completo, a tabela de testes e o registro de pedidos |

Material de apoio: [Convivência no repositório da equipe](CONVIVENCIA-NO-REPOSITORIO.md) e a pasta [`modelos`](modelos/)
(equipe, papéis e rodízio, extras e uma tabela de testes por API). Slides em [`slides`](slides/index.html).

## O que existe

| O que | Onde |
|---|---|
| As APIs das equipes (uma por pasta) | [`apis`](apis/) |
| API 1: Reserva de Laboratórios (porta 3001) | [`apis/reserva-de-laboratorios`](apis/reserva-de-laboratorios/) |
| API 2: Estágios (porta 3002), com vagas recomendadas por regras | [`apis/estagios`](apis/estagios/) |
| API 3: Chamados de Suporte (porta 3003), com situações e prioridade | [`apis/chamados`](apis/chamados/) |
| API 4: Eventos Escolares (porta 3004), com lista de espera | [`apis/eventos`](apis/eventos/) |
| API 5: Diário de Notas (porta 3005), com média ponderada e situação do aluno | [`apis/diario-de-notas`](apis/diario-de-notas/) |

## Ligar só a API da sua equipe

Cada equipe usa **uma** API. Não é preciso ligar as outras: cada API tem a sua pasta, a sua porta e o seu banco, e a da
biblioteca (porta 3000) pode ficar desligada ou ligada, sem atrapalhar.

| API | Pasta em [`apis`](apis/) | Porta | Banco |
|---|---|:---:|---|
| Reserva de Laboratórios | `reserva-de-laboratorios` | 3001 | `escola_reservas` |
| Estágios | `estagios` | 3002 | `escola_estagios` |
| Chamados de Suporte | `chamados` | 3003 | `escola_chamados` |
| Eventos Escolares | `eventos` | 3004 | `escola_eventos` |
| Diário de Notas | `diario-de-notas` | 3005 | `escola_diario` |

1. Abra o terminal **na pasta da API da sua equipe** (por exemplo `apis/estagios`) e siga a seção 2 do `README.md` dela
   (`.env`, `npm install`, `npm run banco`, `npm start`). Só a **sua** API precisa disso.
2. Deixe esse terminal aberto. O front-end React da equipe fica em **outra pasta** e usa o endereço da sua API
   (`http://localhost:` e a porta da tabela).
3. Para ver qual API está respondendo em uma porta (sem token): `curl -s http://localhost:3002/api` (troque a porta pela da sua).

**Se algo der errado:**

| O que aparece | O que significa | O que fazer |
|---|---|---|
| `A porta 3002 já está em uso...` ao ligar | outro programa (talvez outro terminal com a mesma API) já usa a porta | feche o outro terminal com `Ctrl+C` e ligue de novo |
| `GET /api` mostra outra API na porta da sua | ligaram a API errada nesta porta | pare essa API e ligue a da sua pasta |
| `GET /api` pede token, ou não tem `api` na resposta | é a API da biblioteca (porta 3000) | confira a porta que o front-end usa |
| o login não funciona | o usuário de uma API **não vale** em outra | use o usuário de exemplo do `README.md` da **sua** API |
| `npm run banco` recusa o nome do banco | o `.env` aponta para um banco que não começa com `escola_` | volte o `DB_NOME` do `.env.example`: o script nunca apaga o banco da biblioteca |

## As cinco APIs lado a lado

As equipes escolhem livremente, então o esforço precisa ser parecido. Estes são os números do contrato-base de cada uma
(a tela principal é a que mostra a regra de negócio):

| API | Recursos | Itens do contrato-base | Itens da tela principal | Endpoints na tela principal | Maior contrato (caracteres) | A regra de negócio na tela |
|---|:---:|:---:|:---:|:---:|:---:|---|
| Reserva de Laboratórios | 3 | 45 | 22 | 7 | 6389 | conflito de horário e capacidade da turma |
| Estágios | 4 | 44 | 21 | 7 | 6132 | no máximo 3 candidaturas ativas e vaga que fecha |
| Chamados de Suporte | 3 | 45 | 22 | 7 | 6000 | transições de situação e prioridade |
| Eventos Escolares | 3 | 45 | 22 | 6 | 5814 | lista de espera e promoção ao cancelar |
| Diário de Notas | 4 | 43 | 20 | 8 | 6041 | média ponderada, faixas e nota decimal |

### O que cada tema exige a mais

Todas as cinco têm login, painel e um cadastro completo. A diferença está no que a tela precisa fazer **além disso**.
Leia a coluna antes de escolher, para a equipe saber no que está entrando:

| API | O que este tema exige a mais |
|---|---|
| Reserva de Laboratórios | **datas e horários** digitados em campos de texto, e duas recusas da API que a tela precisa mostrar com clareza (turma grande demais e horário já ocupado) |
| Estágios | **limite por aluno** (no máximo 3 candidaturas ativas, sem repetir a vaga), vaga que fecha sozinha e ação de **aprovar** que muda outras candidaturas |
| Chamados de Suporte | **mudança de situação** (aberto, em atendimento, resolvido): cada linha mostra só os botões que fazem sentido, e resolver pede uma solução por escrito |
| Eventos Escolares | **fila automática**: quando o evento lota, a inscrição vira «Na espera», e cancelar uma inscrição promove a próxima da fila |
| Diário de Notas | **nota com vírgula** (7,5 ou 7.5), conversão para número antes de enviar, média ponderada e a situação do aluno em um boletim |

Nenhum tema é «o fácil»: o que muda é o tipo de cuidado. Quem tem mais segurança com formulários e textos tende a ir bem em Reservas
ou Chamados; quem gosta de regras e contas, em Estágios, Eventos ou Diário.

Cada contrato cabe, junto com as regras gerais (cerca de 5100 caracteres), em uma mensagem para a IA (menos de 14 mil caracteres).
O que fica de fora do contrato-base vira **item extra**, que a equipe pode entregar além do mínimo.

Cada API traz o **contrato-base de tela** (o que toda equipe que a escolher precisa entregar) e as **regras do projeto**
para colar na conversa com a IA, em duas partes: regras gerais e um contrato por tela. A equipe escreve, além disso, os
requisitos e a tabela de testes dela, em linguagem comum.
