# Guia da aula 54: Reserva de Laboratórios

**Os casos de fronteira que a equipe precisa mostrar funcionando.** Cada passo abaixo foi **executado de verdade contra a API** (`reserva-de-laboratorios`, porta 3001) pelo professor, com o banco recriado no começo de cada caso (`npm run banco`). Use as **mesmas** ações na tela, com os valores indicados, e compare com o que a API devolve.

Como ler a tabela: **Na API** é o que a tela envia; **Resposta** é o código HTTP e o trecho que importa. Onde aparece `DATA`, use **uma data a partir de hoje** (por exemplo daqui a um mês, no formato `AAAA-MM-DD`). Os números (`id`) são os do banco recém-criado; **`ID`** é o `id` que a API devolveu no passo que criou o registro.

## Os limites do horário e da data

**Regra:** Horário e data · **Itens do contrato:** R10

**O que a tela deve mostrar:** A mensagem da API aparece dentro do formulário, que **continua aberto** com o que a pessoa digitou.

**Limite conhecido da API:** ela confere só o **dia**, não a hora. Uma reserva para **hoje** em um horário que **já passou** é **aceita** (201). É assim de propósito neste projeto: a tela **não** deve recusar nem avisar, e isso **não** é defeito da equipe.

| # | Na API | Resposta | O que está sendo testado |
|:---:|---|---|---|
| 1 | `POST /api/reservas`<br>`{"laboratorio_id": 1, "turma_id": 1, "data": "DATA", "hora_inicio": "10:00", "hora_fim": "10:00", "finalidade": "Aula prática"}` | 400 «depois da hora de início» | término igual ao início |
| 2 | `POST /api/reservas`<br>`{"laboratorio_id": 1, "turma_id": 1, "data": "DATA", "hora_inicio": "10:00", "hora_fim": "09:00", "finalidade": "Aula prática"}` | 400 «depois da hora de início» | término antes do início |
| 3 | `POST /api/reservas`<br>`{"laboratorio_id": 1, "turma_id": 1, "data": "DATA", "hora_inicio": "06:59", "hora_fim": "08:00", "finalidade": "Aula prática"}` | 400 «07:00 às 22:00» | um minuto antes de abrir |
| 4 | `POST /api/reservas`<br>`{"laboratorio_id": 1, "turma_id": 1, "data": "DATA", "hora_inicio": "21:00", "hora_fim": "22:01", "finalidade": "Aula prática"}` | 400 «07:00 às 22:00» | um minuto depois de fechar |
| 5 | `POST /api/reservas`<br>`{"laboratorio_id": 1, "turma_id": 1, "data": "DATA", "hora_inicio": "07:00", "hora_fim": "08:00", "finalidade": "Aula prática"}` | 201 | começar às 07:00 é permitido |
| 6 | `POST /api/reservas`<br>`{"laboratorio_id": 2, "turma_id": 2, "data": "DATA", "hora_inicio": "21:00", "hora_fim": "22:00", "finalidade": "Aula prática"}` | 201 | terminar às 22:00 é permitido |
| 7 | `POST /api/reservas`<br>`{"laboratorio_id": 3, "turma_id": 6, "data": "ontem", "hora_inicio": "10:00", "hora_fim": "11:00", "finalidade": "Aula prática"}` | 400 «antes de hoje» | ontem |
| 8 | `POST /api/reservas`<br>`{"laboratorio_id": 3, "turma_id": 6, "data": "hoje", "hora_inicio": "10:00", "hora_fim": "11:00", "finalidade": "Aula prática"}` | 201 | hoje é permitido |

## A turma que cabe e a que não cabe

**Regra:** Capacidade · **Itens do contrato:** R11

**O que a tela deve mostrar:** A mensagem da API, com o nome da turma e os números, aparece no formulário, que continua aberto.

| # | Na API | Resposta | O que está sendo testado |
|:---:|---|---|---|
| 1 | `POST /api/reservas`<br>`{"laboratorio_id": 1, "turma_id": 5, "data": "DATA", "hora_inicio": "10:00", "hora_fim": "11:00", "finalidade": "Aula prática"}` | 409 «comporta 35» | turma 5 tem 36 alunos e o Laboratório 1 comporta 35: um a mais |
| 2 | `POST /api/reservas`<br>`{"laboratorio_id": 1, "turma_id": 1, "data": "DATA", "hora_inicio": "10:00", "hora_fim": "11:00", "finalidade": "Aula prática"}` | 201 | turma 1 tem 32: cabe |
| 3 | `POST /api/reservas`<br>`{"laboratorio_id": 4, "turma_id": 3, "data": "DATA", "hora_inicio": "10:00", "hora_fim": "11:00", "finalidade": "Aula prática"}` | 201 | turma 3 tem 24 e o Laboratório de Ciências comporta 24: igual cabe |
| 4 | `POST /api/reservas`<br>`{"laboratorio_id": 3, "turma_id": 2, "data": "DATA", "hora_inicio": "10:00", "hora_fim": "11:00", "finalidade": "Aula prática"}` | 409 «comporta 20» | turma 2 tem 28 e o Laboratório de Redes comporta 20 |

## Encostar não é conflito; sobrepor é

**Regra:** Conflito de horário · **Itens do contrato:** R12

**O que a tela deve mostrar:** A mensagem da API aparece no formulário, que continua aberto. Na lista, a reserva recusada **não** aparece.

| # | Na API | Resposta | O que está sendo testado |
|:---:|---|---|---|
| 1 | `POST /api/reservas`<br>`{"laboratorio_id": 2, "turma_id": 2, "data": "DATA", "hora_inicio": "10:00", "hora_fim": "12:00", "finalidade": "Aula prática"}` | 201 | base: Laboratório 2, 10:00 às 12:00 |
| 2 | `POST /api/reservas`<br>`{"laboratorio_id": 2, "turma_id": 3, "data": "DATA", "hora_inicio": "12:00", "hora_fim": "14:00", "finalidade": "Aula prática"}` | 201 | começa às 12:00, quando a outra termina: **não** é conflito |
| 3 | `POST /api/reservas`<br>`{"laboratorio_id": 2, "turma_id": 3, "data": "DATA", "hora_inicio": "08:00", "hora_fim": "10:00", "finalidade": "Aula prática"}` | 201 | termina às 10:00, quando a outra começa: **não** é conflito |
| 4 | `POST /api/reservas`<br>`{"laboratorio_id": 2, "turma_id": 4, "data": "DATA", "hora_inicio": "11:59", "hora_fim": "13:00", "finalidade": "Aula prática"}` | 409 «já está reservado» | começa um minuto antes de a outra terminar |
| 5 | `POST /api/reservas`<br>`{"laboratorio_id": 2, "turma_id": 4, "data": "DATA", "hora_inicio": "09:00", "hora_fim": "10:01", "finalidade": "Aula prática"}` | 409 «já está reservado» | termina um minuto depois de a outra começar |
| 6 | `POST /api/reservas`<br>`{"laboratorio_id": 2, "turma_id": 4, "data": "DATA", "hora_inicio": "10:30", "hora_fim": "11:30", "finalidade": "Aula prática"}` | 409 «já está reservado» | dentro da outra |
| 7 | `POST /api/reservas`<br>`{"laboratorio_id": 1, "turma_id": 4, "data": "DATA", "hora_inicio": "10:30", "hora_fim": "11:30", "finalidade": "Aula prática"}` | 201 | mesmo horário em **outro** laboratório: livre |
| 8 | `PUT /api/reservas/ID`<br>`{"laboratorio_id": 2, "turma_id": 2, "data": "DATA", "hora_inicio": "10:00", "hora_fim": "12:00", "finalidade": "Mudou só a finalidade"}` | 200 | alterar a reserva sem mudar o horário: ela não conflita com ela mesma |
| 9 | `PUT /api/reservas/ID/cancelamento` | 200 | cancelar libera o horário |
| 10 | `POST /api/reservas`<br>`{"laboratorio_id": 2, "turma_id": 4, "data": "DATA", "hora_inicio": "10:30", "hora_fim": "11:30", "finalidade": "Aula prática"}` | 201 | agora o mesmo horário passa |

## Só a reserva cancelada pode ser excluída

**Regra:** Cancelar antes de excluir · **Itens do contrato:** R22

**O que a tela deve mostrar:** A mensagem da API aparece na página e a reserva **continua na lista**.

| # | Na API | Resposta | O que está sendo testado |
|:---:|---|---|---|
| 1 | `POST /api/reservas`<br>`{"laboratorio_id": 1, "turma_id": 1, "data": "DATA", "hora_inicio": "10:00", "hora_fim": "11:00", "finalidade": "Aula prática"}` | 201 | - |
| 2 | `DELETE /api/reservas/ID` | 409 «Cancele a reserva antes de excluir» | ativa: recusada |
| 3 | `PUT /api/reservas/ID/cancelamento` | 200 | - |
| 4 | `PUT /api/reservas/ID/cancelamento` | 409 «já foi cancelada» | cancelar de novo |
| 5 | `PUT /api/reservas/ID`<br>`{"laboratorio_id": 1, "turma_id": 1, "data": "DATA", "hora_inicio": "10:00", "hora_fim": "11:00", "finalidade": "Aula prática"}` | 409 «não pode ser alterada» | alterar uma cancelada |
| 6 | `DELETE /api/reservas/ID` | 204 | cancelada: excluída |
| 7 | `GET /api/reservas/ID` | 404 «não encontrada» | depois de excluída |

## Como mostrar ao professor

1. Recrie o banco (`npm run banco`) antes de começar cada caso, para os `id` baterem com a tabela.
2. Para cada caso, faça **na tela** as ações da coluna «Na API» e mostre que a tela **exibe a mensagem da API** (e não uma mensagem inventada).
3. Mostre também o caso **contrário** de cada recusa (o limite que **passa**): ele prova que a regra não está barrando demais.
4. Anote na `docs/tabela-de-testes.md` a ação **com os valores** e o resultado obtido.

**Atenção:** a **tela não calcula a regra**: ela chama a API e mostra o que veio. Se a IA escreveu uma regra no front-end (um `if` de capacidade, de limite, de fila), **apague**: o que vale é o que a API responde.
