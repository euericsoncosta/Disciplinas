# Aula 50: Layout, painel e a primeira listagem

**Módulo 07 · Projeto das equipes** · Tipo: guia de trabalho

## Objetivo

Montar o **layout** (cabeçalho, menu, rodapé), o **painel** com os números da API e a **primeira listagem**: a tabela da tela principal, com filtro, lista vazia e erro de rede. Ainda **sem** formulário.

## O que esta aula cobre do contrato-base

| API | Itens do contrato-base desta aula | Quantos |
|---|---|---|
| Reserva de Laboratórios | P1 a P5, R1 a R5, Y1 a Y4 | 14 |
| Estágios | E1 a E5, P1 a P5, Y1 a Y4 | 14 |
| Chamados de Suporte | C1 a C5, P1 a P5, Y1 a Y4 | 14 |
| Eventos Escolares | P1 a P5, V1 a V5, Y1 a Y4 | 14 |
| Diário de Notas | N1 a N5, P1 a P5, Y1 a Y4 | 14 |

Os itens de layout e painel estão em `docs/contratos-de-tela/layout-e-painel.md`; os da listagem, no contrato da tela principal (os **cinco primeiros** itens).

## 1. Antes de começar

```bash
cd projeto-da-equipe
git pull --no-rebase --no-edit
```

- A **API da sua equipe** ligada (`npm start` na pasta dela, na porta indicada no README da API) e o **banco recriado** se precisar partir do zero (`npm run banco`).
- O projeto no ar: `npm run dev` (porta 5173). **Uma API de cada vez**: a de Livros da biblioteca (porta 3000) pode ficar desligada.
- Regras do projeto e contratos de tela **abertos**: `docs/REGRAS-DO-PROJETO.md` e `docs/contratos-de-tela/`.

## 2. Papéis nesta aula

Rodada 2 dos papéis (o rodízio gira depois da entrega parcial 1: veja `docs/papeis-e-rodizio.md`). **Todos** fazem pedidos à IA, commits e respondem na defesa.

| Papel | Hoje |
|---|---|
| Coordenação | atualiza o painel e confere se o login (aula 49) está **mesmo** de pé antes de começar o layout |
| Requisitos e testes | escreve as ações com valores para Y1 a Y4, P1 a P5 e a listagem, **incluindo lista vazia e API desligada** |
| Código com a IA | conduz os pedidos: layout, painel, listagem, nessa ordem |
| Revisão e defesa | confere se as **classes de CSS** usadas são só as da lista das regras e se não sobrou `style={{...}}` |

## 3. Pedidos sugeridos (passos pequenos)

| # | Peça à IA | Parecido com |
|---|---|---|
| 1 | «Escreva o layout: cabeçalho com o nome do sistema, «Olá, nome», «Sair», o menu e o rodapé, com as classes de CSS da lista.» | [aula 36](../../modulo-06-projeto-biblioteca/aula-36-layout-e-painel/README.md) |
| 2 | «Escreva o painel: chame o resumo da API e mostre os seis números do contrato, com «Carregando...» e o erro de rede.» | aula 36 |
| 3 | «Escreva a **listagem** da tela principal: uma tabela com as colunas do contrato, lendo da API.» | [aula 37](../../modulo-06-projeto-biblioteca/aula-37-alunos-listar/README.md) |
| 4 | «Acrescente «Carregando...» enquanto espera, a mensagem de lista vazia e a de erro de rede.» | aula 37 |
| 5 | «Acrescente o filtro do contrato (campo e botão «Filtrar»), chamando a API com o parâmetro certo.» | aula 37 |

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
| Reserva de Laboratórios | título «Reservas», colunas Data, Início, Fim, Laboratório, Turma, Finalidade e Situação; filtro **«Filtrar por data»** (texto `AAAA-MM-DD`); a ordem vem da API (por data e hora). Painel: laboratórios, turmas, reservas ativas, de hoje, próximos 7 dias e canceladas. |
| Estágios | título «Candidaturas»; mostra os **nomes** (aluno, vaga, empresa), não os números; filtro **«Filtrar por situação»**. Painel: alunos, empresas, vagas abertas e preenchidas, candidaturas ativas e aprovações. |
| Chamados de Suporte | título «Chamados»; a situação aparece por extenso («Em atendimento»); filtro **«Filtrar por situação»**. Painel: solicitantes, categorias, abertos, em atendimento, resolvidos e urgentes. |
| Eventos Escolares | título «Inscrições»; a lista mostra a **posição na fila** de quem está na espera; filtro **«Filtrar por situação»**. Painel: eventos, participantes, confirmadas, na espera, canceladas e eventos lotados. |
| Diário de Notas | título «Notas»; a nota aparece **com vírgula** («7,5»); filtro **«Filtrar por disciplina»** (um `select`, com a opção «Todas»). Painel: alunos, disciplinas, avaliações, notas, pesos incompletos e alunos sem nota. |

## 5. Ponto de conferência (mostre antes de sair)

- O menu leva ao **Painel** e à **tela principal**, e o item atual aparece marcado.
- O painel mostra os **seis números** que a API devolve (compare com o `GET` no `requisicoes.http`).
- A lista mostra os **nomes** certos e a ordem da API; a lista vazia (filtro sem resultado) mostra a mensagem do contrato.
- **API desligada**: «Não foi possível falar com a API. Ela está ligada?». **API pausada** (`Ctrl + Z` no terminal dela): fica «Carregando...»; `fg` e ela responde.

## O que commitar e registrar

- Um **commit por assunto**, com mensagem clara (`Aula 50: layout, painel e listagem`). **Cada integrante** faz pelo menos um commit hoje, com o próprio trabalho.
- **Registro de pedidos** em dia: uma linha por pedido, na hora (o que pediu, o que recebeu, o que testou, o que corrigiu).
- A Coordenação **atualiza o painel** (`docs/painel.md`) antes de sair.
- Antes de enviar: `git status`, `git pull --no-rebase --no-edit`, `git push`. Conflito: veja a [Convivência](../CONVIVENCIA-NO-REPOSITORIO.md).
- Token fino de **1 dia**, com a organização como dono, cache em memória e limpeza no fim da aula: [folha de consulta do token](../../../programacao-web-js/modulo-09-git-e-github/folha-de-consulta-token.md).

## Erros comuns

| O que aparece | Quase sempre |
|---|---|
| números do painel todos zerados | a tela chama a rota errada, ou o banco foi recriado vazio: confira o resumo no `requisicoes.http` |
| tabela com `[object Object]` ou números no lugar de nomes | a IA mostrou o objeto inteiro ou o `id`: peça os **campos do contrato** |
| o filtro «não filtra» | a tela não envia o parâmetro (ou envia com outro nome): compare com a rota da API |
| visual diferente do esperado | classe de CSS fora da lista: recuse, **não** crie CSS novo |

## Onde isso aparece no projeto

A listagem é a base de tudo que vem depois: cadastro, edição, exclusão e as ações aparecem **nesta** tabela.
