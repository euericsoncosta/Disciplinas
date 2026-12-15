# Aula 46: Plano e painel do projeto da equipe

**Módulo 07 · Projeto das equipes** · Tipo: aula

## Objetivo

Escrever o **plano de projeto** e montar o **painel de desenvolvimento** da equipe, com os modelos do Módulo 01, agora no **projeto real**: o front-end de uma das cinco APIs.

## 1. Antes de começar

```bash
cd projeto-da-equipe
git pull --no-rebase --no-edit
```

Quem tem o papel de **Coordenação** conduz. Os outros preenchem os trechos que conhecem. Regras de convivência: [Convivência no repositório da equipe](../CONVIVENCIA-NO-REPOSITORIO.md).

## 2. O plano de projeto

Copie o modelo [`_modelo/documentos/plano-de-projeto.md`](../../_modelo/documentos/plano-de-projeto.md) para `docs/plano-de-projeto.md` e preencha, **para o seu projeto**. Lembre das aulas [05](../../modulo-01-planejamento-de-projetos/aula-05-plano-de-projeto/README.md) e [08](../../modulo-01-planejamento-de-projetos/aula-08-atividade-plano-de-projeto/README.md).

| Parte do plano | O que escrever no projeto da equipe |
|---|---|
| Objetivo | o que o sistema faz, para quem, em uma frase |
| Escopo | o **contrato-base** da sua API (as telas dele) e a lista dos **extras** que vocês **pretendem** entregar |
| Fora do escopo | o que **não** vão fazer (ex.: cadastro de usuários do sistema) |
| Fases | requisitos e testes (aulas 47 e 48), as telas (aulas 49 a 5x), testes finais e defesa |
| Papéis | o quadro da aula 45 |
| Riscos | pelo menos três, com o que fazer em cada um (ver abaixo) |
| Entregas | as **três entregas parciais**: a primeira é a aula 48; as datas das outras duas o professor combina |

Riscos de um projeto com IA que valem para todas as equipes: **a IA inventa** nome de campo ou de rota; **a API errada** ligada na porta; **token ou senha** colados por engano; **um integrante some** e sobra trabalho; **conflito no Git** perdendo trabalho.

## 3. O painel de desenvolvimento

Copie [`_modelo/documentos/painel.md`](../../_modelo/documentos/painel.md) para `docs/painel.md`. Lembre da [aula 07](../../modulo-01-planejamento-de-projetos/aula-07-painel-de-desenvolvimento/README.md).

- **Um cartão por tela do contrato-base** (login e sessão, layout e painel e a tela principal) e **um por extra**.
- Cada cartão tem: **nome**, **quem puxa**, **o que conta como pronto** (os itens do contrato daquela tela) e a **data**.
- Colunas: **A fazer**, **Fazendo**, **Feito**.
- **Regra:** no máximo **dois cartões** em «Fazendo» por pessoa.
- O Coordenador **atualiza o painel ao fim de cada aula** e faz o commit.

## 4. IA nesta aula

A IA pode ajudar a **redigir** os riscos e a **organizar** os cartões. A equipe decide o que entra. Registre cada pedido no seu registro de pedidos. **Nunca** cole token, senha ou `.env`.

## Entrega da aula

- `docs/plano-de-projeto.md` e `docs/painel.md`, em commit **do Coordenador**.
- **Um commit de cada integrante** hoje (o seu registro de pedidos, com ao menos uma linha).

## Erros comuns

| O que aparece | Quase sempre |
|---|---|
| plano genérico («fazer um sistema bom») | falta número, tela ou prazo: escreva o que **a pessoa vê** e **quando** |
| painel com um cartão «fazer o projeto» | cartão grande demais: quebre por **tela** do contrato |
| só o Coordenador tem commit | os outros não enviaram: cada um envia o próprio registro |

## Onde isso aparece no projeto

O plano e o painel orientam as aulas 49 a 56. Na defesa oral, o professor pergunta **o que a pessoa fez** e o histórico confirma.
