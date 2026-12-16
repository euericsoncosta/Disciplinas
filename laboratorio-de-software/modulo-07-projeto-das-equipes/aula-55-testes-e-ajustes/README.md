# Aula 55: Testes, mensagens e ajustes

**Módulo 07 · Projeto das equipes** · Tipo: guia de trabalho

## Objetivo

Fechar o contrato-base com **testes**, **mensagens** e **ajustes**: rodar a tabela de testes inteira, achar o que falta e corrigir, **sem escrever tela nova**. É o dia da **revisão cruzada** entre os integrantes.

## O que esta aula cobre do contrato-base

**Todos os itens** das aulas 49 a 54. Hoje não se cria item novo: confere-se o que existe.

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
| Coordenação | monta a **lista do que falta** a partir da tabela de testes e distribui; atualiza o painel a cada correção |
| Requisitos e testes | roda a tabela **item por item**, com os valores escritos, e marca «Passou?» só depois de ver na tela |
| Código com a IA | corrige com **um pedido por item que falhou** |
| Revisão e defesa | faz a **revisão cruzada**: lê o código que **outro integrante** pediu e faz duas perguntas sobre ele |

## 3. Roteiro do dia

1. **Rode a tabela de testes inteira** (todos os itens, na ordem das telas). O que falhar vira cartão «A corrigir» no painel, **com o código do item**.
2. **Mensagens:** compare **cada mensagem** da tela com a do contrato (palavra por palavra) e com a que a API devolve. Mensagem inventada pela IA é erro.
3. **Casos de borda:** campo vazio, só espaços, texto onde era número, valor no limite e nos vizinhos, API desligada, API pausada (`Ctrl + Z`), sessão expirada (apague o token na aba) e F5 no meio de um formulário.
4. **Revisão cruzada:** cada pessoa lê um arquivo que **outra** pediu à IA, com a [lista de leitura](../../modulo-05-trabalhando-com-ia/modelos/modelo-lista-de-leitura.md), e faz **duas perguntas**: «por que isto está aqui?» e «o que acontece se eu tirar?».
5. **Corrija** com pedidos pequenos e **teste de novo** o item inteiro (não só a linha que mudou).
6. **Limpeza:** nada de `console.log`, código comentado, arquivo sobrando, token ou senha no código.

## O ciclo de cada pedido (o mesmo dos Módulos 05 e 06)

1. **Peça pouco:** um arquivo ou uma tela por vez, com as regras gerais e **só o contrato da tela em que você está**.
2. **Leia** o que a IA escreveu com a [lista de leitura](../../modulo-05-trabalhando-com-ia/modelos/modelo-lista-de-leitura.md) (a pessoa de **Revisão e defesa** puxa).
3. **Rode e teste** na tela, com valores de verdade.
4. **Corrija** com [pedido de correção](../../modulo-05-trabalhando-com-ia/modelos/modelo-pedido-de-correcao.md) (diga o que esperava e o que aconteceu).
5. **Registre** no seu registro de pedidos e faça **commit**.

**Se a equipe pedir o projeto inteiro de uma vez**, vai receber código que ninguém consegue ler nem testar. Peça em passos pequenos, como abaixo.

## 4. Ponto de conferência (mostre antes de sair)

- A tabela de testes **inteira** rodada, com «Resultado obtido» e «Passou?» preenchidos **com o que se viu**.
- A lista dos **itens que ainda falham**, com a data prevista de cada um (a entrega 3 é na aula 56).
- Cada integrante **explica** um arquivo que outra pessoa pediu à IA.

## O que commitar e registrar

- Um **commit por assunto**, com mensagem clara (`Aula 55: testes e ajustes`). **Cada integrante** faz pelo menos um commit hoje, com o próprio trabalho.
- **Registro de pedidos** em dia: uma linha por pedido, na hora (o que pediu, o que recebeu, o que testou, o que corrigiu).
- A Coordenação **atualiza o painel** (`docs/painel.md`) antes de sair.
- Antes de enviar: `git status`, `git pull --no-rebase --no-edit`, `git push`. Conflito: veja a [Convivência](../CONVIVENCIA-NO-REPOSITORIO.md).
- Token fino de **1 dia**, com a organização como dono, cache em memória e limpeza no fim da aula: [folha de consulta do token](../../../programacao-web-js/modulo-09-git-e-github/folha-de-consulta-token.md).

## Erros comuns

| O que aparece | Quase sempre |
|---|---|
| «passou» sem ter rodado | a tabela foi preenchida de memória: volte e rode **na tela** |
| corrigir uma coisa e quebrar outra | o item não foi **testado inteiro** depois da correção; rode os itens vizinhos |
| mensagem diferente da do contrato | a IA reescreveu o texto: copie do contrato |
| arquivo que ninguém sabe explicar | ninguém leu: a Revisão e defesa lê **hoje** |

## Onde isso aparece no projeto

O que ficar pendente hoje entra na entrega 3. Na **defesa oral**, cada integrante responde sobre **qualquer** arquivo: a revisão cruzada de hoje é o ensaio.
