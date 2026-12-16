# Guia da aula 54: Estágios

**Os casos de fronteira que a equipe precisa mostrar funcionando.** Cada passo abaixo foi **executado de verdade contra a API** (`estagios`, porta 3002) pelo professor, com o banco recriado no começo de cada caso (`npm run banco`). Use as **mesmas** ações na tela, com os valores indicados, e compare com o que a API devolve.

Como ler a tabela: **Na API** é o que a tela envia; **Resposta** é o código HTTP e o trecho que importa. Onde aparece `DATA`, use **uma data a partir de hoje** (por exemplo daqui a um mês, no formato `AAAA-MM-DD`). Os números (`id`) são os do banco recém-criado; **`ID`** é o `id` que a API devolveu no passo que criou o registro.

## O mesmo aluno na mesma vaga

**Regra:** Candidatura repetida · **Itens do contrato:** E10

**O que a tela deve mostrar:** A mensagem da API, com o nome do aluno e da vaga, aparece no formulário, que continua aberto.

| # | Na API | Resposta | O que está sendo testado |
|:---:|---|---|---|
| 1 | `POST /api/candidaturas`<br>`{"aluno_id": 1, "vaga_id": 1}` | 409 «já se candidatou» | aluno 1 já está **aprovado** na vaga 1 |
| 2 | `POST /api/candidaturas`<br>`{"aluno_id": 2, "vaga_id": 2}` | 409 «já se candidatou» | aluno 2 já tem candidatura **ativa** na vaga 2 |
| 3 | `POST /api/candidaturas`<br>`{"aluno_id": 5, "vaga_id": 5}` | 201 | aluno 5 tinha **cancelado** a vaga 5: pode tentar de novo |

## A terceira passa, a quarta não, e cancelar libera

**Regra:** Limite de 3 candidaturas ativas · **Itens do contrato:** E11

**O que a tela deve mostrar:** A mensagem da API aparece no formulário, que continua aberto.

| # | Na API | Resposta | O que está sendo testado |
|:---:|---|---|---|
| 1 | `POST /api/candidaturas`<br>`{"aluno_id": 2, "vaga_id": 4}` | 201 | aluno 2 tinha 1 ativa; agora tem 2 |
| 2 | `POST /api/candidaturas`<br>`{"aluno_id": 2, "vaga_id": 5}` | 201 | agora tem 3: ainda passa |
| 3 | `POST /api/candidaturas`<br>`{"aluno_id": 2, "vaga_id": 6}` | 409 «3 candidaturas ativas» | a quarta é recusada |
| 4 | `POST /api/candidaturas`<br>`{"aluno_id": 4, "vaga_id": 1}` | 409 «3 candidaturas ativas» | o aluno 4 já começa com 3 ativas |
| 5 | `PUT /api/candidaturas/5/cancelamento` | 200 | o aluno 4 cancela uma |
| 6 | `POST /api/candidaturas`<br>`{"aluno_id": 4, "vaga_id": 1}` | 201 | agora a nova passa |

## Candidatar-se a uma vaga que já fechou

**Regra:** Vaga preenchida · **Itens do contrato:** E9

**O que a tela deve mostrar:** A mensagem da API aparece no formulário, que continua aberto.

| # | Na API | Resposta | O que está sendo testado |
|:---:|---|---|---|
| 1 | `POST /api/candidaturas`<br>`{"aluno_id": 5, "vaga_id": 3}` | 409 «já foi preenchida» | a vaga 3 tem 1 lugar e ele já foi aprovado |
| 2 | `POST /api/candidaturas`<br>`{"aluno_id": 5, "vaga_id": 1}` | 201 | a vaga 1 tem 2 lugares e 1 aprovado: ainda aberta |

## A última aprovação fecha a vaga e recusa as outras

**Regra:** Aprovar e fechar a vaga · **Itens do contrato:** E17, E18

**O que a tela deve mostrar:** A linha aprovada vira «Aprovada»; **na mesma tela, sem recarregar**, as outras candidaturas ativas da vaga passam a «Recusada».

| # | Na API | Resposta | O que está sendo testado |
|:---:|---|---|---|
| 1 | `GET /api/vagas/6` | 200 `"status":"aberta"` | vaga 6: 1 lugar, 0 aprovadas, 2 candidaturas ativas (7 e 8) |
| 2 | `PUT /api/candidaturas/7/aprovacao` | 200 `"status":"aprovada"` | a aprovação preenche a vaga |
| 3 | `GET /api/candidaturas/8` | 200 `"status":"recusada"` | a outra candidatura ativa virou recusada |
| 4 | `GET /api/vagas/6` | 200 `"status":"preenchida"` | a vaga agora está preenchida |
| 5 | `PUT /api/candidaturas/8/aprovacao` | 409 «Só uma candidatura ativa pode ser aprovada» | aprovar a recusada (a lista da tela estava velha): 409 |
| 6 | `PUT /api/candidaturas/7/aprovacao` | 409 «Só uma candidatura ativa pode ser aprovada» | aprovar de novo a já aprovada: 409 |

## Vaga com 2 lugares: a primeira aprovação não fecha

**Regra:** Aprovar sem fechar · **Itens do contrato:** E17

**O que a tela deve mostrar:** A linha aprovada vira «Aprovada» e as outras candidaturas ativas **continuam «Ativa»**.

| # | Na API | Resposta | O que está sendo testado |
|:---:|---|---|---|
| 1 | `POST /api/candidaturas`<br>`{"aluno_id": 5, "vaga_id": 4}` | 201 | vaga 4 (2 lugares) já tem a candidatura 5; entra mais uma |
| 2 | `PUT /api/candidaturas/5/aprovacao` | 200 `"status":"aprovada"` | 1ª aprovação: sobra 1 lugar |
| 3 | `GET /api/vagas/4` | 200 `"status":"aberta"` | a vaga continua aberta |
| 4 | `GET /api/candidaturas/ID` | 200 `"status":"ativa"` | a outra continua ativa |
| 5 | `PUT /api/candidaturas/ID/aprovacao` | 200 `"status":"aprovada"` | 2ª aprovação: fecha |
| 6 | `GET /api/vagas/4` | 200 `"status":"preenchida"` | - |

## Quando a exclusão é recusada

**Regra:** Excluir só cancelada ou recusada · **Itens do contrato:** E22

**O que a tela deve mostrar:** A mensagem da API aparece na página e a candidatura **continua na lista**.

| # | Na API | Resposta | O que está sendo testado |
|:---:|---|---|---|
| 1 | `DELETE /api/candidaturas/4` | 409 «Cancele a candidatura antes de excluir» | ativa |
| 2 | `DELETE /api/candidaturas/1` | 409 «aprovada não pode ser excluída» | aprovada |
| 3 | `DELETE /api/candidaturas/9` | 204 | cancelada: excluída |
| 4 | `DELETE /api/candidaturas/3` | 204 | recusada: excluída |

## Como mostrar ao professor

1. Recrie o banco (`npm run banco`) antes de começar cada caso, para os `id` baterem com a tabela.
2. Para cada caso, faça **na tela** as ações da coluna «Na API» e mostre que a tela **exibe a mensagem da API** (e não uma mensagem inventada).
3. Mostre também o caso **contrário** de cada recusa (o limite que **passa**): ele prova que a regra não está barrando demais.
4. Anote na `docs/tabela-de-testes.md` a ação **com os valores** e o resultado obtido.

**Atenção:** a **tela não calcula a regra**: ela chama a API e mostra o que veio. Se a IA escreveu uma regra no front-end (um `if` de capacidade, de limite, de fila), **apague**: o que vale é o que a API responde.
