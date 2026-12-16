# Aula 51: Cadastro, edição e exclusão

**Módulo 07 · Projeto das equipes** · Tipo: guia de trabalho

## Objetivo

Fazer a IA escrever o **formulário de cadastro**, a **edição** (onde a API tem) e a **exclusão com confirmação dentro da página**, do primeiro recurso, com todos os estados do contrato: vazio, salvando, sucesso, cancelar e API fora.

## O que esta aula cobre do contrato-base

| API | Itens do contrato-base desta aula | Quantos |
|---|---|---|
| Reserva de Laboratórios | R6 a R9, R13 a R18, R21 | 11 |
| Estágios | E6 a E8, E12 a E15, E21 | 8 |
| Chamados de Suporte | C6 a C12, C19, C20 | 9 |
| Eventos Escolares | V6 a V8, V10, V12 a V14, V20, V21 | 9 |
| Diário de Notas | N6, N7, N11 a N18 | 10 |

As **regras de negócio** do formulário (por exemplo capacidade, limite, duplicidade) **não** são de hoje: ficam para a aula 54. Hoje o formulário precisa **funcionar quando os dados estão certos** e mostrar as mensagens de campo vazio e de formato.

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
| Coordenação | divide o dia em **três cartões** (cadastrar, editar ou alterar, excluir) e não deixa começar o seguinte sem o anterior testado |
| Requisitos e testes | escreve as ações com **valores de borda** do formulário (vazio, só espaços, tamanho máximo, formato errado) |
| Código com a IA | conduz um pedido por cartão |
| Revisão e defesa | confere que os **`select`** vêm da API e que a confirmação de exclusão é **dentro da página** (sem `window.confirm`) |

## 3. Pedidos sugeridos (passos pequenos)

| # | Peça à IA | Parecido com |
|---|---|---|
| 1 | «Escreva o formulário do botão «Novo...»: título, campos e botões do contrato, **sem enviar nada ainda**.» | [aula 38](../../modulo-06-projeto-biblioteca/aula-38-alunos-cadastrar/README.md) |
| 2 | «Preencha os `select` com os dados da API e comece em «Selecione...».» | aula 38 |
| 3 | «Ao salvar com campos vazios, mostre as mensagens de `detalhes`, **uma por linha**, com o formulário aberto.» | aula 38 |
| 4 | «Com dados certos, envie o `POST`, mostre a mensagem de sucesso, feche o formulário e atualize a lista.» | aula 38 |
| 5 | «Enquanto espera, o botão «Salvar» fica desabilitado com «Salvando...». «Cancelar» fecha sem enviar nada.» | aula 38 |
| 6 | «Edição (se o seu contrato tem): abra o mesmo formulário preenchido e envie o `PUT`.» | [aula 39](../../modulo-06-projeto-biblioteca/aula-39-alunos-editar/README.md) |
| 7 | «Excluir com a pergunta e os botões «Confirmar exclusão» e «Cancelar» **dentro da página**.» | [aula 40](../../modulo-06-projeto-biblioteca/aula-40-alunos-excluir/README.md) |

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
| Reserva de Laboratórios | **dois `select`** (laboratório e turma) alimentados por `GET /api/laboratorios` e `/api/turmas`; data e hora como **texto** (`AAAA-MM-DD` e `HH:MM`): a tela **não** converte, a API valida o formato (R9). **Tem edição** (R17, R18), que reaproveita o formulário. |
| Estágios | dois `select` (aluno e vaga) de `/api/alunos` e `/api/vagas`; **não há edição** de candidatura. Excluir só funciona para cancelada ou recusada (a regra é da aula 54). |
| Chamados de Suporte | formulário **mais longo** (solicitante e categoria em `select`, prioridade, título e descrição); **não há edição**. Excluir só funciona para chamado aberto. |
| Eventos Escolares | dois `select` (evento e participante); **não há edição**. A inscrição pode nascer «confirmada» **ou** «na espera» (a regra é da aula 54). Excluir só funciona para inscrição cancelada. |
| Diário de Notas | dois `select` (aluno e avaliação) e o campo **«Nota»**; tem **«Alterar»** (só a nota, no campo dentro da página, N16). Para N11 passar, a nota já precisa ir como **número**: comece digitando com ponto; a vírgula é da aula 54. |

## 5. Ponto de conferência (mostre antes de sair)

- «Salvar» com o formulário **vazio**: as mensagens da API, **uma por linha**, e o formulário continua aberto.
- Dados certos: mensagem de sucesso, formulário fechado, **linha nova na lista** sem recarregar.
- «Cancelar» no meio do preenchimento: **nada** foi enviado; abrir de novo mostra o formulário **limpo**.
- **API desligada** ao salvar: a mensagem de rede e o formulário **continua aberto** com o que foi digitado.
- Excluir: a pergunta aparece **dentro da página**; «Cancelar» não exclui; «Confirmar exclusão» some com a linha.

## O que commitar e registrar

- Um **commit por assunto**, com mensagem clara (`Aula 51: cadastro, edição e exclusão`). **Cada integrante** faz pelo menos um commit hoje, com o próprio trabalho.
- **Registro de pedidos** em dia: uma linha por pedido, na hora (o que pediu, o que recebeu, o que testou, o que corrigiu).
- A Coordenação **atualiza o painel** (`docs/painel.md`) antes de sair.
- Antes de enviar: `git status`, `git pull --no-rebase --no-edit`, `git push`. Conflito: veja a [Convivência](../CONVIVENCIA-NO-REPOSITORIO.md).
- Token fino de **1 dia**, com a organização como dono, cache em memória e limpeza no fim da aula: [folha de consulta do token](../../../programacao-web-js/modulo-09-git-e-github/folha-de-consulta-token.md).

## Erros comuns

| O que aparece | Quase sempre |
|---|---|
| o formulário fecha ao dar erro | a IA fechou antes de saber o resultado: peça para fechar **só no sucesso** |
| a lista não atualiza | a tela não recarrega a lista depois do `POST`/`PUT`/`DELETE` |
| `select` vazio | a tela não chamou a API dos itens do `select`, ou chamou a rota errada |
| o `id` vai como texto | o `select` entrega texto: peça a conversão para **número** antes de enviar |
| `window.confirm` ou `alert` | proibido pela regra: a confirmação é dentro da página |

## Onde isso aparece no projeto

Com a aula 51 o **primeiro CRUD** está pronto. Ele é o que a **entrega parcial 2** (aula 52) confere.
