# Aula 53: Ações de estado, tela principal e extras

**Módulo 07 · Projeto das equipes** · Tipo: guia de trabalho

## Objetivo

Fazer a IA escrever as **ações de mudança de estado** (cancelar, aprovar, iniciar, resolver), completar o que falta da **tela principal** e **começar os 2 extras** declarados. O contrato-base vem **antes** de qualquer extra.

## O que esta aula cobre do contrato-base

| API | Itens do contrato-base desta aula | Quantos |
|---|---|---|
| Reserva de Laboratórios | R19, R20 | 2 |
| Estágios | E16, E18, E19 | 3 |
| Chamados de Suporte | C14, C15, C17, C22 | 4 |
| Eventos Escolares | V15 a V17 | 3 |
| Diário de Notas | N19 | 1 |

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
| Coordenação | quebra o dia em cartões: **primeiro** o contrato-base da aula, **depois** os extras; atualiza o painel |
| Requisitos e testes | escreve as ações com valores para cada botão novo, **incluindo o que a API recusa** (a recusa em si é da aula 54) |
| Código com a IA | conduz um pedido por botão; cada botão novo **só depois** do anterior testado |
| Revisão e defesa | confere que a tela **não decide** a regra: ela chama a API e mostra o que a API respondeu |

## 3. Pedidos sugeridos (passos pequenos)

| # | Peça à IA | Parecido com |
|---|---|---|
| 1 | «Mostre os botões **só** para as situações que o contrato permite.» | [aula 40](../../modulo-06-projeto-biblioteca/aula-40-alunos-excluir/README.md) |
| 2 | «Ao clicar, mostre a pergunta de confirmação **dentro da página**, com «Confirmar...» e «Cancelar».» | aula 40 |
| 3 | «Ao confirmar, chame a rota da API, mostre a mensagem do contrato e **recarregue a lista**.» | aula 40 |
| 4 | «Se a API responder 409, mostre a mensagem dela e **mantenha o item na lista**.» | aula 40 |

## O ciclo de cada pedido (o mesmo dos Módulos 05 e 06)

1. **Peça pouco:** um arquivo ou uma tela por vez, com as regras gerais e **só o contrato da tela em que você está**.
2. **Leia** o que a IA escreveu com a [lista de leitura](../../modulo-05-trabalhando-com-ia/modelos/modelo-lista-de-leitura.md) (a pessoa de **Revisão e defesa** puxa).
3. **Rode e teste** na tela, com valores de verdade.
4. **Corrija** com [pedido de correção](../../modulo-05-trabalhando-com-ia/modelos/modelo-pedido-de-correcao.md) (diga o que esperava e o que aconteceu).
5. **Registre** no seu registro de pedidos e faça **commit**.

**Se a equipe pedir o projeto inteiro de uma vez**, vai receber código que ninguém consegue ler nem testar. Peça em passos pequenos, como abaixo.

## 4. O que muda em relação à biblioteca

| API | O que muda em relação à biblioteca |
|---|---|
| Reserva de Laboratórios | **«Cancelar reserva»** (R19, R20): pergunta dentro da página e `PUT /api/reservas/{id}/cancelamento`. A reserva cancelada continua na lista como «Cancelada», só com «Excluir». |
| Estágios | **«Aprovar»** e **«Cancelar candidatura»** (E16, E18, E19): só a candidatura **ativa** tem os botões. Aprovar pode **recusar outras** candidaturas: a lista precisa mostrar isso (aula 54). |
| Chamados de Suporte | **«Iniciar atendimento»** e **«Resolver»** (C14, C15, C17): o botão depende da **situação** do chamado. Depois de qualquer ação, a lista **continua filtrada** (C22). |
| Eventos Escolares | **«Cancelar inscrição»** (V15, V16, V17): só confirmada e na espera. Cancelar pode **promover** o primeiro da fila: a tela só mostra o que a API devolveu (aula 54). |
| Diário de Notas | o **boletim** (N19): um **segundo recurso**, `GET /api/alunos/{id}/boletim`, abaixo da lista, com a seleção «Aluno do boletim». Os números que aparecem são **da API**, a tela só mostra. |

## 5. Os dois extras (só depois do contrato-base)

O contrato-base das aulas 49 a 54 está de pé? Então a equipe pode **começar os extras declarados**: escreva, em `docs/extras.md`, o que já está feito e o que falta; cada extra tem de ser **conferível na tela em poucos minutos**. **Só os 2 extras declarados na aula 48 contam.** Se a equipe quiser fazer outro, faça **depois** de tudo e saiba que ele **não será conferido**.

## 6. Ponto de conferência (mostre antes de sair)

- Cada botão aparece **só** na situação certa e some nas outras.
- A pergunta de confirmação é **dentro da página**; «Cancelar» não faz nada.
- Depois de confirmar, a mensagem do contrato aparece e a **lista mostra o novo estado** sem recarregar a página.
- Com a **API desligada** durante a ação: a mensagem de rede e o item **continua** na lista como estava.

## O que commitar e registrar

- Um **commit por assunto**, com mensagem clara (`Aula 53: ações de estado, tela principal e extras`). **Cada integrante** faz pelo menos um commit hoje, com o próprio trabalho.
- **Registro de pedidos** em dia: uma linha por pedido, na hora (o que pediu, o que recebeu, o que testou, o que corrigiu).
- A Coordenação **atualiza o painel** (`docs/painel.md`) antes de sair.
- Antes de enviar: `git status`, `git pull --no-rebase --no-edit`, `git push`. Conflito: veja a [Convivência](../CONVIVENCIA-NO-REPOSITORIO.md).
- Token fino de **1 dia**, com a organização como dono, cache em memória e limpeza no fim da aula: [folha de consulta do token](../../../programacao-web-js/modulo-09-git-e-github/folha-de-consulta-token.md).

## Erros comuns

| O que aparece | Quase sempre |
|---|---|
| a tela muda a situação sozinha, antes da API | a IA «adiantou»: a situação vem **da API**; recarregue a lista |
| o botão aparece para todas as situações | a IA não olhou o campo `status`: peça a regra do contrato |
| o filtro some depois da ação | a tela recarregou **sem** o filtro escolhido |
| extra no lugar do contrato | o contrato-base **vem antes**: volte e termine |

## Onde isso aparece no projeto

As ações são a **ponte** para a regra de negócio: a aula 54 mostra o que acontece quando a API **recusa** uma delas.
