# Guia da aula 54: Eventos Escolares

**Os casos de fronteira que a equipe precisa mostrar funcionando.** Cada passo abaixo foi **executado de verdade contra a API** (`eventos`, porta 3004) pelo professor, com o banco recriado no começo de cada caso (`npm run banco`). Use as **mesmas** ações na tela, com os valores indicados, e compare com o que a API devolve.

Como ler a tabela: **Na API** é o que a tela envia; **Resposta** é o código HTTP e o trecho que importa. Onde aparece `DATA`, use **uma data a partir de hoje** (por exemplo daqui a um mês, no formato `AAAA-MM-DD`). Os números (`id`) são os do banco recém-criado; **`ID`** é o `id` que a API devolveu no passo que criou o registro.

## Já inscrito (confirmado ou na espera) não se inscreve de novo

**Regra:** Inscrição repetida · **Itens do contrato:** V9

**O que a tela deve mostrar:** A mensagem da API aparece no formulário, que continua aberto.

| # | Na API | Resposta | O que está sendo testado |
|:---:|---|---|---|
| 1 | `POST /api/inscricoes`<br>`{"evento_id": 1, "participante_id": 1}` | 409 «já está inscrito» | participante 1 já está **confirmado** no evento 1 |
| 2 | `POST /api/inscricoes`<br>`{"evento_id": 1, "participante_id": 4}` | 409 «já está inscrito» | participante 4 já está **na espera** do evento 1 |
| 3 | `POST /api/inscricoes`<br>`{"evento_id": 2, "participante_id": 6}` | 201 `"status":"confirmada"` | participante 6 tinha cancelado o evento 2: pode se inscrever de novo |

## A última vaga e a primeira da fila

**Regra:** Lotação · **Itens do contrato:** V11

**O que a tela deve mostrar:** Evento lotado: a tela mostra «Evento lotado: o participante entrou na lista de espera.», fecha o formulário, e a lista mostra «Na espera» com a posição na fila.

| # | Na API | Resposta | O que está sendo testado |
|:---:|---|---|---|
| 1 | `GET /api/eventos/2` | 200 `"confirmadas":1` | evento 2: 2 vagas, 1 confirmada |
| 2 | `POST /api/inscricoes`<br>`{"evento_id": 2, "participante_id": 2}` | 201 `"status":"confirmada"` | ocupa a **última** vaga |
| 3 | `POST /api/inscricoes`<br>`{"evento_id": 2, "participante_id": 3}` | 201 `"status":"espera"` | o evento lotou: vai para a espera |
| 4 | `GET /api/eventos/2` | 200 `"na_espera":1` | lotação recalculada pela API |

## Cancelar uma confirmada promove o primeiro da fila

**Regra:** Promoção da fila · **Itens do contrato:** V18

**O que a tela deve mostrar:** Depois de cancelar, a tela **recarrega a lista**: o primeiro da fila aparece «Confirmada» e os outros avançam uma posição. A tela **não** promove ninguém por conta própria.

| # | Na API | Resposta | O que está sendo testado |
|:---:|---|---|---|
| 1 | `PUT /api/inscricoes/1/cancelamento` | 200 `"status":"cancelada"` | cancela uma confirmada do evento 1 |
| 2 | `GET /api/inscricoes/4` | 200 `"status":"confirmada"` | quem estava há mais tempo na fila (menor id) foi promovido |
| 3 | `GET /api/inscricoes/5` | 200 `"status":"espera"` | o segundo da fila continua esperando (agora na posição 1) |

## Cancelar da fila não promove ninguém

**Regra:** Cancelar quem está na espera · **Itens do contrato:** V19

**O que a tela deve mostrar:** Só as posições de quem estava **atrás** diminuem. Ninguém muda para «Confirmada».

| # | Na API | Resposta | O que está sendo testado |
|:---:|---|---|---|
| 1 | `PUT /api/inscricoes/4/cancelamento` | 200 `"status":"cancelada"` | cancela o **primeiro** da fila |
| 2 | `GET /api/inscricoes/5` | 200 `"status":"espera"` | o segundo continua na espera (ninguém foi promovido) |
| 3 | `GET /api/eventos/1` | 200 `"confirmadas":3` | as 3 vagas continuam ocupadas |

## Cancelar duas, depois uma terceira

**Regra:** Vários cancelamentos seguidos · **Itens do contrato:** V18

**O que a tela deve mostrar:** A lista mostra, a cada cancelamento, quem foi promovido; depois do último, **ninguém** sobra para promover.

| # | Na API | Resposta | O que está sendo testado |
|:---:|---|---|---|
| 1 | `PUT /api/inscricoes/1/cancelamento` | 200 | 1º cancelamento: promove a inscrição 4 |
| 2 | `PUT /api/inscricoes/2/cancelamento` | 200 | 2º cancelamento: promove a inscrição 5 |
| 3 | `GET /api/eventos/1` | 200 `"na_espera":0` | a fila acabou |
| 4 | `PUT /api/inscricoes/3/cancelamento` | 200 | 3º cancelamento: não há quem promover |
| 5 | `GET /api/eventos/1` | 200 `"confirmadas":2` | sobram 2 confirmadas e 1 vaga livre |

## Quem cancelou e volta entra no fim da fila

**Regra:** Voltar para o fim da fila · **Itens do contrato:** V9, V11

**O que a tela deve mostrar:** A inscrição nova aparece «Na espera» **depois** de quem já esperava.

| # | Na API | Resposta | O que está sendo testado |
|:---:|---|---|---|
| 1 | `PUT /api/inscricoes/4/cancelamento` | 200 | o participante 4 desiste da espera |
| 2 | `POST /api/inscricoes`<br>`{"evento_id": 1, "participante_id": 4}` | 201 `"status":"espera"` | volta a se inscrever: continua lotado, vai para a espera |
| 3 | `PUT /api/inscricoes/1/cancelamento` | 200 | abre uma vaga |
| 4 | `GET /api/inscricoes/5` | 200 `"status":"confirmada"` | quem esperava antes (inscrição 5) é promovido primeiro |
| 5 | `GET /api/inscricoes/ID` | 200 `"status":"espera"` | quem voltou continua esperando |

## Cancelar de novo e excluir quem não pode

**Regra:** Recusas de cancelamento e exclusão · **Itens do contrato:** V22

**O que a tela deve mostrar:** A mensagem da API aparece na página e a inscrição **continua na lista**.

| # | Na API | Resposta | O que está sendo testado |
|:---:|---|---|---|
| 1 | `PUT /api/inscricoes/7/cancelamento` | 409 | cancelar uma já cancelada |
| 2 | `DELETE /api/inscricoes/6` | 409 | excluir uma confirmada |
| 3 | `DELETE /api/inscricoes/7` | 204 | cancelada: excluída |

## Como mostrar ao professor

1. Recrie o banco (`npm run banco`) antes de começar cada caso, para os `id` baterem com a tabela.
2. Para cada caso, faça **na tela** as ações da coluna «Na API» e mostre que a tela **exibe a mensagem da API** (e não uma mensagem inventada).
3. Mostre também o caso **contrário** de cada recusa (o limite que **passa**): ele prova que a regra não está barrando demais.
4. Anote na `docs/tabela-de-testes.md` a ação **com os valores** e o resultado obtido.

**Atenção:** a **tela não calcula a regra**: ela chama a API e mostra o que veio. Se a IA escreveu uma regra no front-end (um `if` de capacidade, de limite, de fila), **apague**: o que vale é o que a API responde.
