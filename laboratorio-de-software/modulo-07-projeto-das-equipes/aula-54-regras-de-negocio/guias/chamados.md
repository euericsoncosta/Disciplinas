# Guia da aula 54: Chamados de Suporte

**Os casos de fronteira que a equipe precisa mostrar funcionando.** Cada passo abaixo foi **executado de verdade contra a API** (`chamados`, porta 3003) pelo professor, com o banco recriado no começo de cada caso (`npm run banco`). Use as **mesmas** ações na tela, com os valores indicados, e compare com o que a API devolve.

Como ler a tabela: **Na API** é o que a tela envia; **Resposta** é o código HTTP e o trecho que importa. Onde aparece `DATA`, use **uma data a partir de hoje** (por exemplo daqui a um mês, no formato `AAAA-MM-DD`). Os números (`id`) são os do banco recém-criado; **`ID`** é o `id` que a API devolveu no passo que criou o registro.

## aberto → em atendimento → resolvido

**Regra:** O caminho feliz · **Itens do contrato:** C13

**O que a tela deve mostrar:** O chamado «Aberto» tem «Iniciar atendimento» e «Excluir»; «Em atendimento» tem só «Resolver»; «Resolvido» não tem botão.

| # | Na API | Resposta | O que está sendo testado |
|:---:|---|---|---|
| 1 | `GET /api/chamados/1` | 200 `"status":"aberto"` | - |
| 2 | `PUT /api/chamados/1/atendimento` | 200 `"status":"em_atendimento"` | - |
| 3 | `PUT /api/chamados/1/resolucao`<br>`{"solucao": "Roteador reiniciado."}` | 200 `"status":"resolvido"` | - |

## Pular etapa ou voltar atrás

**Regra:** Mudanças que a situação não permite · **Itens do contrato:** C13, C18

**O que a tela deve mostrar:** A mensagem da API aparece na página e o chamado **continua na lista**, na mesma situação.

| # | Na API | Resposta | O que está sendo testado |
|:---:|---|---|---|
| 1 | `PUT /api/chamados/3/resolucao`<br>`{"solucao": "Tentando pular."}` | 409 «aberto» | resolver um chamado que ainda está **aberto** |
| 2 | `PUT /api/chamados/2/atendimento` | 409 «em atendimento» | iniciar o atendimento de quem **já está** em atendimento (outra pessoa foi mais rápida) |
| 3 | `PUT /api/chamados/4/atendimento` | 409 «resolvido» | voltar um **resolvido** para atendimento |
| 4 | `PUT /api/chamados/4/resolucao`<br>`{"solucao": "De novo."}` | 409 «resolvido» | resolver um já resolvido |

## Resolver com o campo vazio

**Regra:** A solução é obrigatória · **Itens do contrato:** C16

**O que a tela deve mostrar:** A tela mostra «A solução é obrigatória.» **dentro do campo aberto**, que continua aberto.

| # | Na API | Resposta | O que está sendo testado |
|:---:|---|---|---|
| 1 | `PUT /api/chamados/2/resolucao`<br>`{}` | 400 «A solução é obrigatória.» | campo ausente |
| 2 | `PUT /api/chamados/2/resolucao`<br>`{"solucao": "   "}` | 400 «A solução é obrigatória.» | só espaços |
| 3 | `PUT /api/chamados/3/resolucao`<br>`{}` | 409 «aberto» | **a situação é conferida antes**: chamado aberto sem solução dá 409, não 400 |
| 4 | `PUT /api/chamados/2/resolucao`<br>`{"solucao": "Fonte trocada."}` | 200 `"status":"resolvido"` | - |

## Quando a exclusão é recusada

**Regra:** Excluir só o chamado aberto · **Itens do contrato:** C21

**O que a tela deve mostrar:** A mensagem da API aparece na página e o chamado **continua na lista**.

| # | Na API | Resposta | O que está sendo testado |
|:---:|---|---|---|
| 1 | `DELETE /api/chamados/2` | 409 «Só um chamado aberto pode ser excluído» | em atendimento |
| 2 | `DELETE /api/chamados/4` | 409 «Só um chamado aberto pode ser excluído» | resolvido |
| 3 | `DELETE /api/chamados/5` | 204 | aberto: excluído |
| 4 | `GET /api/chamados/5` | 404 | depois de excluído |

## Como mostrar ao professor

1. Recrie o banco (`npm run banco`) antes de começar cada caso, para os `id` baterem com a tabela.
2. Para cada caso, faça **na tela** as ações da coluna «Na API» e mostre que a tela **exibe a mensagem da API** (e não uma mensagem inventada).
3. Mostre também o caso **contrário** de cada recusa (o limite que **passa**): ele prova que a regra não está barrando demais.
4. Anote na `docs/tabela-de-testes.md` a ação **com os valores** e o resultado obtido.

**Atenção:** a **tela não calcula a regra**: ela chama a API e mostra o que veio. Se a IA escreveu uma regra no front-end (um `if` de capacidade, de limite, de fila), **apague**: o que vale é o que a API responde.
