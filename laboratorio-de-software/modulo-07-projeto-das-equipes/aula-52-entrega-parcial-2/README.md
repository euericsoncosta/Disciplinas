# Aula 52: Entrega parcial 2

**Módulo 07 · Projeto das equipes** · Tipo: entrega parcial

## Objetivo

Fechar a **entrega parcial 2**: login, sessão, layout, painel e **um CRUD completo** do primeiro recurso, com a tabela de testes rodada e o registro de pedidos em dia. **Hoje não se escreve tela nova**: é dia de conferir, corrigir e entregar.

## O que a equipe entrega (lista fechada)

| Item | Onde |
|---|---|
| Login e sessão, layout e painel, listagem, cadastro, edição (se houver) e exclusão da tela principal funcionando | o projeto, no repositório da equipe (`main`) |
| Tabela de testes **rodada** nos itens das aulas 49 a 51 | `docs/tabela-de-testes.md`, com «Resultado obtido» e «Passou?» preenchidos |
| Os **dois extras declarados** na aula 48, com o plano de cada um | `docs/extras.md` (só os 2 declarados contam) |
| Registro de pedidos de **cada** integrante, em dia | `docs/registro-de-pedidos-NOME.md` |
| Painel atualizado e rodízio de papéis (rodada 3) | `docs/painel.md`, `docs/papeis-e-rodizio.md` |
| Commits de **todos** no histórico | `git log --oneline` |

Os itens dessa entrega são:

| API | Itens do contrato-base desta aula | Quantos |
|---|---|---|
| Reserva de Laboratórios | L1 a L5, L8, L9, S1 a S7 | 14 |
| Estágios | L1 a L5, L8, L9, S1 a S7 | 14 |
| Chamados de Suporte | L1 a L5, L8, L9, S1 a S7 | 14 |
| Eventos Escolares | L1 a L5, L8, L9, S1 a S7 | 14 |
| Diário de Notas | L1 a L5, L8, L9, S1 a S7 | 14 |

| API | Itens do contrato-base desta aula | Quantos |
|---|---|---|
| Reserva de Laboratórios | P1 a P5, R1 a R5, Y1 a Y4 | 14 |
| Estágios | E1 a E5, P1 a P5, Y1 a Y4 | 14 |
| Chamados de Suporte | C1 a C5, P1 a P5, Y1 a Y4 | 14 |
| Eventos Escolares | P1 a P5, V1 a V5, Y1 a Y4 | 14 |
| Diário de Notas | N1 a N5, P1 a P5, Y1 a Y4 | 14 |

| API | Itens do contrato-base desta aula | Quantos |
|---|---|---|
| Reserva de Laboratórios | R6 a R9, R13 a R18, R21 | 11 |
| Estágios | E6 a E8, E12 a E15, E20 | 8 |
| Chamados de Suporte | C6 a C12, C19, C20 | 9 |
| Eventos Escolares | V6 a V8, V10, V12 a V14, V20, V21 | 9 |
| Diário de Notas | N6, N7, N11 a N18 | 10 |

(Itens das aulas 53 e 54 ainda **não** valem: o verificador mostra que falham e **isso não penaliza** hoje.)

## Como o professor confere

1. **Verificador** no projeto da equipe, só nos itens das aulas 49 a 51 (estrutura e tela principal). O resultado é uma **lista** do que passou e do que falhou, **sem nota**.
2. **Conferência à mão** dos extras declarados, com o roteiro do professor.
3. **Tabela de testes**: ações com **valores** em todos os itens, resultados obtidos coerentes com o que o verificador viu.
4. **Registro de pedidos**: uma linha por pedido, com «o que testei» e «o que corrigi» de verdade.
5. **Histórico do Git**: todos os integrantes aparecem.

## Roteiro do dia

## 1. Antes de começar

```bash
cd projeto-da-equipe
git pull --no-rebase --no-edit
```

- A **API da sua equipe** ligada (`npm start` na pasta dela, na porta indicada no README da API) e o **banco recriado** se precisar partir do zero (`npm run banco`).
- O projeto no ar: `npm run dev` (porta 5173). **Uma API de cada vez**: a de Livros da biblioteca (porta 3000) pode ficar desligada.
- Regras do projeto e contratos de tela **abertos**: `docs/REGRAS-DO-PROJETO.md` e `docs/contratos-de-tela/`.

1. **Teste item por item na tela**, usando a `docs/tabela-de-testes.md` como roteiro (a equipe **não** tem o verificador: ele é do professor).
2. **Corrija** o que falhou, **um item por vez**, com [pedido de correção](../../modulo-05-trabalhando-com-ia/modelos/modelo-pedido-de-correcao.md).
3. **Preencha** «Resultado obtido» e «Passou?» **depois** de cada teste (não no fim).
4. **Autoavaliação** (abaixo) e **entrega**: avise o professor.

### Autoavaliação antes de entregar

- [ ] Cada item das aulas 49 a 51 foi testado **na tela**, com os valores escritos na coluna «Ação»?
- [ ] Os casos de borda (vazio, só espaços, API desligada, API pausada) foram testados?
- [ ] O token **não** está no código, na tela, nem no registro de pedidos?
- [ ] Todos fizeram commit e o registro de pedidos de cada um tem linhas **de hoje**?
- [ ] O painel mostra o que ficou pronto e o que **atrasou**?

Rodada 2 dos papéis (o rodízio gira depois da entrega parcial 1: veja `docs/papeis-e-rodizio.md`). **Todos** fazem pedidos à IA, commits e respondem na defesa.

| Papel | Hoje |
|---|---|
| Coordenação | faz a **ata da rodada** (o que ficou pronto, o que atrasou, por quê) e confere os commits |
| Requisitos e testes | conduz a conferência item por item e preenche a tabela de testes |
| Código com a IA | corrige o que falhou, **um pedido por item** |
| Revisão e defesa | aplica a lista de leitura ao que foi corrigido e prepara **duas perguntas de defesa para cada colega** |

**Depois da entrega**, a Coordenação **gira os papéis** (rodada 3) em `docs/papeis-e-rodizio.md`.

## O que commitar e registrar

- Um **commit por assunto**, com mensagem clara (`Aula 52: entrega parcial 2`). **Cada integrante** faz pelo menos um commit hoje, com o próprio trabalho.
- **Registro de pedidos** em dia: uma linha por pedido, na hora (o que pediu, o que recebeu, o que testou, o que corrigiu).
- A Coordenação **atualiza o painel** (`docs/painel.md`) antes de sair.
- Antes de enviar: `git status`, `git pull --no-rebase --no-edit`, `git push`. Conflito: veja a [Convivência](../CONVIVENCIA-NO-REPOSITORIO.md).
- Token fino de **1 dia**, com a organização como dono, cache em memória e limpeza no fim da aula: [folha de consulta do token](../../../programacao-web-js/modulo-09-git-e-github/folha-de-consulta-token.md).

## Erros comuns

| O que aparece | Quase sempre |
|---|---|
| «passou» na tabela sem a ação escrita | a tabela foi preenchida depois, de memória: volte e **teste de verdade** |
| só uma pessoa com commits | os outros não enviaram: cada um envia o **próprio** trabalho |
| registro de pedidos só com «pedi o código» | falta «o que testei» e «o que corrigi»: o professor não consegue ver o ciclo |
| extra começado antes do contrato | contrato-base **vem antes** de qualquer extra |

## Onde isso aparece no projeto

A entrega 2 vale como **processo** e como **projeto**. O que ficar para trás aqui precisa entrar nas aulas 53 a 55.
