# Aula 54: Regra de negócio na tela

**Módulo 07 · Projeto das equipes** · Tipo: guia de trabalho

## Objetivo

Fazer a tela **mostrar a regra de negócio da API**: as mensagens de recusa, a lista depois de uma ação que muda outros itens (fila, vaga, situação) e **os casos de fronteira**, onde mais se erra. Esta é a **aula mais difícil** do módulo.

## O que esta aula cobre do contrato-base

| API | Itens do contrato-base desta aula | Quantos |
|---|---|---|
| Reserva de Laboratórios | R10 a R12, R22 | 4 |
| Estágios | E9 a E11, E17, E18, E22 | 6 |
| Chamados de Suporte | C13, C16, C18, C21 | 4 |
| Eventos Escolares | V9, V11, V18, V19, V22 | 5 |
| Diário de Notas | N8 a N10, N20 | 4 |

## A ideia central

**A regra mora na API; a tela só chama e mostra.** A tela **não** decide se a turma cabe, se o aluno passou do limite, se a vaga fechou, quem sai da fila. Ela: (1) envia o pedido; (2) se vier **recusa** (400 ou 409), mostra a **mensagem da API** e mantém o formulário ou o item como estava; (3) se vier **sucesso**, **recarrega a lista**, porque outros itens podem ter mudado (a fila andou, a vaga fechou).

## Os guias por API (abra só o da sua)

| API | Guia | Casos | Passos testados |
|---|---|---|---|
| Reserva de Laboratórios | [guias/reserva-de-laboratorios.md](guias/reserva-de-laboratorios.md) | 4 | 29 |
| Estágios | [guias/estagios.md](guias/estagios.md) | 6 | 27 |
| Chamados de Suporte | [guias/chamados.md](guias/chamados.md) | 4 | 15 |
| Eventos Escolares | [guias/eventos.md](guias/eventos.md) | 7 | 26 |
| Diário de Notas | [guias/diario-de-notas.md](guias/diario-de-notas.md) | 7 | 28 |

**Cada passo dos guias foi executado contra a API de verdade** (o teste do professor roda todos antes de cada publicação), com o código HTTP e o trecho da mensagem conferidos.

## O que cada API exige nesta aula

| API | Itens | O que a regra envolve |
|---|---|---|
| Reserva de Laboratórios | R10 a R12, R22 | **horário** (07:00 a 22:00, término depois do início, data não passada), **capacidade** (turma que cabe e a que não cabe, no limite e um acima), **conflito** (encostar não é conflito; sobrepor é), e **cancelar antes de excluir**. |
| Estágios | E9 a E11, E17, E18, E22 | **candidatura repetida**, **limite de 3 candidaturas ativas** (a terceira passa, a quarta não, cancelar libera), **vaga preenchida**, **aprovar** (a última aprovação fecha a vaga e recusa as outras) e **excluir só cancelada ou recusada**. |
| Chamados de Suporte | C13, C16, C18, C21 | **transições** (aberto, em atendimento, resolvido; pular etapa dá 409), **solução obrigatória** ao resolver (a situação é conferida **antes**) e **excluir só o chamado aberto**. |
| Eventos Escolares | V9, V11, V18, V19, V22 | **inscrição repetida**, **lotação** (a última vaga e a primeira da fila), **promoção** ao cancelar uma confirmada, **cancelar da espera não promove**, vários cancelamentos seguidos e **voltar para o fim da fila**. |
| Diário de Notas | N8 a N10, N20 | **nota como número** (vírgula só na tela; fora de 0 a 10 ou com duas casas é recusada), **nota duplicada**, as **faixas da situação** (6,95 vira 7,0; 4,9 reprova; 5,0 é recuperação), **em andamento** e **pesos que não somam 100**. |

## 1. Antes de começar

```bash
cd projeto-da-equipe
git pull --no-rebase --no-edit
```

- A **API da sua equipe** ligada (`npm start` na pasta dela, na porta indicada no README da API) e o **banco recriado** se precisar partir do zero (`npm run banco`).
- O projeto no ar: `npm run dev` (porta 5173). **Uma API de cada vez**: a de Livros da biblioteca (porta 3000) pode ficar desligada.
- Regras do projeto e contratos de tela **abertos**: `docs/REGRAS-DO-PROJETO.md` e `docs/contratos-de-tela/`.

## 2. Papéis nesta aula

Rodada 3 dos papéis (o rodízio gira depois da entrega parcial 2: veja `docs/papeis-e-rodizio.md`). **Todos** fazem pedidos à IA, commits e respondem na defesa.

| Papel | Hoje |
|---|---|
| Coordenação | divide os casos do guia entre os integrantes e **marca no painel** cada caso testado |
| Requisitos e testes | escreve, na tabela de testes, **cada caso do guia com os valores** (o guia é o ponto de partida; a equipe acrescenta os seus) |
| Código com a IA | conduz os pedidos: **uma regra por vez**, sempre com a mensagem da API como texto da tela |
| Revisão e defesa | procura **regra escrita no front-end** (um `if` que decide por conta própria) e pede para apagar; confere que a tela só mostra a mensagem da API |

## 3. Pedidos sugeridos (passos pequenos)

| # | Peça à IA | O que conferir |
|---|---|---|
| 1 | «Quando a API responder 400 ou 409, mostre a mensagem que ela devolveu (`erro` ou cada item de `detalhes`) **dentro do formulário ou da página**, sem fechar o formulário.» | a mensagem é a **da API**, palavra por palavra |
| 2 | «Depois de qualquer ação que dê certo, **recarregue a lista** da API (não altere a lista local à mão).» | a fila, a vaga ou a situação **mudaram** na tela sem F5 |
| 3 | «**Não** escreva nenhuma regra no front-end: só chame a API e mostre o resultado.» | nenhum `if` de capacidade, limite, fila ou faixa na tela |
| 4 | Um pedido **por caso do guia**: «com os dados X a API responde Y; garanta que a tela mostra isso.» | cada caso do guia na tela |

## O ciclo de cada pedido (o mesmo dos Módulos 05 e 06)

1. **Peça pouco:** um arquivo ou uma tela por vez, com as regras gerais e **só o contrato da tela em que você está**.
2. **Leia** o que a IA escreveu com a [lista de leitura](../../modulo-05-trabalhando-com-ia/modelos/modelo-lista-de-leitura.md) (a pessoa de **Revisão e defesa** puxa).
3. **Rode e teste** na tela, com valores de verdade.
4. **Corrija** com [pedido de correção](../../modulo-05-trabalhando-com-ia/modelos/modelo-pedido-de-correcao.md) (diga o que esperava e o que aconteceu).
5. **Registre** no seu registro de pedidos e faça **commit**.

**Se a equipe pedir o projeto inteiro de uma vez**, vai receber código que ninguém consegue ler nem testar. Peça em passos pequenos, como abaixo.

## 4. Ponto de conferência (mostre antes de sair)

- **Cada caso do guia da sua API** funciona na tela e a mensagem mostrada é a da API.
- O caso **contrário** de cada recusa também foi mostrado (o limite que **passa**).
- Depois de cada ação que muda outros itens, a lista **já mostra** o novo estado.
- Nenhuma regra de negócio foi escrita no front-end (a Revisão e defesa conferiu).

## O que commitar e registrar

- Um **commit por assunto**, com mensagem clara (`Aula 54: regras de negócio na tela`). **Cada integrante** faz pelo menos um commit hoje, com o próprio trabalho.
- **Registro de pedidos** em dia: uma linha por pedido, na hora (o que pediu, o que recebeu, o que testou, o que corrigiu).
- A Coordenação **atualiza o painel** (`docs/painel.md`) antes de sair.
- Antes de enviar: `git status`, `git pull --no-rebase --no-edit`, `git push`. Conflito: veja a [Convivência](../CONVIVENCIA-NO-REPOSITORIO.md).
- Token fino de **1 dia**, com a organização como dono, cache em memória e limpeza no fim da aula: [folha de consulta do token](../../../programacao-web-js/modulo-09-git-e-github/folha-de-consulta-token.md).

## Erros comuns

| O que aparece | Quase sempre |
|---|---|
| a tela mostra uma mensagem **diferente** da API | a IA «melhorou» o texto: use **o que a API devolve** |
| a regra «funciona» na tela, mas a API aceita | a regra foi escrita no front-end: **apague**; a verdade é a API |
| a lista mostra o estado **antigo** | a tela não recarregou a lista depois da ação |
| o erro 400 mostra só a primeira mensagem | `detalhes` é uma lista: mostre **uma por linha** |
| o botão fica desabilitado depois do erro | a tela travou no «Salvando...»: reabilite depois da resposta, em sucesso **e** em erro |

## Onde isso aparece no projeto

Estes casos são os que o professor **mais pergunta na defesa oral**: «o que acontece com 36 alunos num laboratório de 35?», «e se a fila andar duas vezes?».
