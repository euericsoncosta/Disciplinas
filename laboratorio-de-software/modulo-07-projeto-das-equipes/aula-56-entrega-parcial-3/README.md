# Aula 56: Entrega parcial 3: o projeto completo

**Módulo 07 · Projeto das equipes** · Tipo: entrega parcial

## Objetivo

Fechar a **entrega parcial 3**: o **projeto completo** (contrato-base inteiro e os 2 extras declarados), a **tabela de testes preenchida** e o **registro de pedidos**. Hoje não se escreve tela nova.

## O que a equipe entrega (lista fechada)

| Item | Onde |
|---|---|
| O **contrato-base inteiro** da API: login e sessão, layout, painel, a tela principal com listagem, cadastro, edição (se houver), exclusão, ações e **regras de negócio** | o projeto, no repositório da equipe (`main`) |
| Os **2 extras declarados** na aula 48, funcionando | `docs/extras.md` (com «como o professor confere») |
| Tabela de testes **completa**: todos os itens, com ação (valores), resultado obtido e «Passou?» | `docs/tabela-de-testes.md` |
| Registro de pedidos de **cada** integrante, do início ao fim | `docs/registro-de-pedidos-NOME.md` |
| Painel, plano e rodízio de papéis finais | `docs/painel.md`, `docs/plano-de-projeto.md`, `docs/papeis-e-rodizio.md` |
| Instruções para rodar (**como o professor liga** a API e o projeto) | `README.md` do repositório da equipe |
| Commits de **todos** no histórico | `git log --oneline` |

Itens do contrato-base (todos): **Reserva de Laboratórios**: 45; **Estágios**: 45; **Chamados de Suporte**: 45; **Eventos Escolares**: 45; **Diário de Notas**: 43

## Como o professor confere

1. **Verificador** no projeto da equipe, em **todos** os itens: estrutura, tela principal e **regras de negócio** (bloco separado). O resultado é uma **lista** do que passou e do que falhou e a contagem por tela, **sem nota**.
2. **Conferência à mão** dos 2 extras declarados (3 a 5 minutos cada).
3. **Tabela de testes** e **registro de pedidos**: coerência entre o que foi escrito e o que o verificador viu.
4. **Histórico do Git**: quem entregou o quê; ninguém sem commits.
5. O professor **sorteia**, para a defesa oral (Módulo 08), um item do contrato por pessoa: a defesa **não** é hoje.

## Roteiro do dia

## 1. Antes de começar

```bash
cd projeto-da-equipe
git pull --no-rebase --no-edit
```

- A **API da sua equipe** ligada (`npm start` na pasta dela, na porta indicada no README da API) e o **banco recriado** se precisar partir do zero (`npm run banco`).
- O projeto no ar: `npm run dev` (porta 5173). **Uma API de cada vez**: a de Livros da biblioteca (porta 3000) pode ficar desligada.
- Regras do projeto e contratos de tela **abertos**: `docs/REGRAS-DO-PROJETO.md` e `docs/contratos-de-tela/`.

1. **Instruções para rodar** (`README.md` do repositório): API, banco, porta, comandos, usuário de exemplo (sem senha real). Peça a **outra pessoa da equipe** que siga **só** o README em outro terminal.
2. **Rode a tabela de testes** de novo, dos itens que falharam na aula 55.
3. **Conferência dos extras:** escreva em `docs/extras.md`, para cada extra, o passo a passo **com valores** para o professor conferir.
4. **Limpeza:** nenhum token, senha ou `.env` no repositório (`git log -p` e `git grep` procurando); nada de arquivo sobrando.
5. **Autoavaliação** (abaixo) e **entrega**.

### Autoavaliação antes de entregar

- [ ] Todos os itens do contrato-base da sua API foram testados **na tela** e o resultado está na tabela?
- [ ] Os casos de fronteira do guia da aula 54 foram **mostrados** e os resultados anotados?
- [ ] Os **2 extras** têm «como o professor confere» e funcionam com os valores escritos?
- [ ] Alguém que **não** é a Coordenação consegue subir o projeto lendo só o README?
- [ ] Cada integrante tem **commits** e **registro de pedidos** de verdade?
- [ ] Nenhum segredo no repositório?

Rodada 3 dos papéis (o rodízio gira depois da entrega parcial 2: veja `docs/papeis-e-rodizio.md`). **Todos** fazem pedidos à IA, commits e respondem na defesa.

| Papel | Hoje |
|---|---|
| Coordenação | faz a **ata final** (o que ficou pronto, o que não ficou, por quê) e confere os commits de todos |
| Requisitos e testes | fecha a tabela de testes e escreve o passo a passo dos 2 extras |
| Código com a IA | corrige o último lote, **um pedido por item** |
| Revisão e defesa | procura segredo no repositório, confere a limpeza e **prepara a defesa**: duas perguntas para cada colega |

## O que commitar e registrar

- Um **commit por assunto**, com mensagem clara (`Aula 56: entrega parcial 3`). **Cada integrante** faz pelo menos um commit hoje, com o próprio trabalho.
- **Registro de pedidos** em dia: uma linha por pedido, na hora (o que pediu, o que recebeu, o que testou, o que corrigiu).
- A Coordenação **atualiza o painel** (`docs/painel.md`) antes de sair.
- Antes de enviar: `git status`, `git pull --no-rebase --no-edit`, `git push`. Conflito: veja a [Convivência](../CONVIVENCIA-NO-REPOSITORIO.md).
- Token fino de **1 dia**, com a organização como dono, cache em memória e limpeza no fim da aula: [folha de consulta do token](../../../programacao-web-js/modulo-09-git-e-github/folha-de-consulta-token.md).

## Erros comuns

| O que aparece | Quase sempre |
|---|---|
| o projeto só roda na máquina de uma pessoa | falta o `README.md` de execução, ou depende de algo instalado só nela |
| `.env` ou token no histórico | foi enviado por engano: **avise o professor**, apague o token e **não** reescreva o histórico sozinho |
| extra que o professor não consegue conferir | falta «como conferir» com valores: **não conta** |
| contrato-base pela metade e extra pronto | o contrato-base **vem antes**: o extra não substitui item faltando |

## Onde isso aparece no projeto

Depois desta entrega vem o **Módulo 08**: apresentação do projeto, **defesa oral individual** com sorteio de itens e feedback final.
