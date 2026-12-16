# Aula 46: Conflito no Git, plano e painel do projeto da equipe

**Módulo 07 · Projeto das equipes** · Tipo: aula

## Objetivo

Começar com um **conflito de propósito** (para perder o medo dele antes de acontecer de verdade) e então escrever o **plano de projeto** e montar o **painel de desenvolvimento** da equipe, com os modelos do Módulo 01, agora no **projeto real**: o front-end de uma das cinco APIs.

## 1. Primeiro, o conflito de propósito (cerca de 20 minutos)

Na aula 45 cada pessoa enviou **uma de cada vez**. No dia a dia isso nem sempre acontece: duas pessoas mexem no mesmo arquivo ao mesmo tempo. Vamos **provocar** isso agora, com calma e com o professor por perto, usando o `EQUIPE.md`. Quem fez o conflito uma vez, não se assusta na segunda.

Abra o terminal na pasta do projeto e traga o que existe no repositório (**todas** as pessoas da equipe):

```bash
cd projeto-da-equipe
git pull --no-rebase --no-edit
```

Escolham **duas pessoas** (a **pessoa 1** é a da primeira linha da tabela do `EQUIPE.md`; a **pessoa 2**, a da segunda). As outras acompanham e, no fim, repetem o exercício **trocando os papéis**.

1. **As duas, ao mesmo tempo e sem avisar uma à outra**, abrem o `EQUIPE.md` no VS Code e acrescentam **uma linha no fim do arquivo**, com o próprio nome (por exemplo: `- Combinado de Aluno A: avisar o grupo antes de mexer em src/App.jsx`). Depois, **cada uma** faz:

```bash
git add EQUIPE.md
git commit -m "Aula 46: combinado de NOME"
```

2. **A pessoa 1 envia primeiro:** `git push`. Passou.
3. **A pessoa 2 tenta enviar** (`git push`) e o Git **recusa**:

```text
To https://github.com/NOME-DA-ORGANIZACAO/equipe-01.git
 ! [rejected]        main -> main (fetch first)
error: failed to push some refs to 'https://github.com/NOME-DA-ORGANIZACAO/equipe-01.git'
hint: Updates were rejected because the remote contains work that you do not
hint: have locally. This is usually caused by another repository pushing to
hint: the same ref. If you want to integrate the remote changes, use
hint: 'git pull' before pushing again.
hint: See the 'Note about fast-forwards' in 'git push --help' for details.
```

   **Nada se perdeu.** O Git só não deixa apagar o trabalho do colega.
4. **A pessoa 2** traz o trabalho da pessoa 1 e junta com o seu:

```bash
git pull --no-rebase --no-edit
```

```text
From https://github.com/NOME-DA-ORGANIZACAO/equipe-01
   a1b2c3d..e4f5a6b  main       -> origin/main
Auto-merging EQUIPE.md
CONFLICT (content): Merge conflict in EQUIPE.md
Automatic merge failed; fix conflicts and then commit the result.
```

5. Siga o «Caso 2» da [Convivência no repositório da equipe](../CONVIVENCIA-NO-REPOSITORIO.md): `git status`, abrir o arquivo, **deixar as duas linhas** e apagar as três marcas (`<<<<<<<`, `=======`, `>>>>>>>`), depois:

```bash
git add EQUIPE.md
git commit -m "Resolve conflito em EQUIPE.md"
git push
```

6. **A pessoa 1** faz `git pull --no-rebase --no-edit` e confere que o `EQUIPE.md` tem **as duas linhas** e **nenhuma marca**.

Se ficar perdido no meio, `git merge --abort` desfaz a junção e volta ao ponto anterior. **Repitam** com outras duas pessoas até todas terem passado pelo lado da pessoa 2.

## 2. Depois do conflito: o trabalho da aula

Quem tem o papel de **Coordenação** conduz o resto da aula. Os outros preenchem os trechos que conhecem. Regras de convivência: [Convivência no repositório da equipe](../CONVIVENCIA-NO-REPOSITORIO.md).

## 3. O plano de projeto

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

## 4. O painel de desenvolvimento

Copie [`_modelo/documentos/painel.md`](../../_modelo/documentos/painel.md) para `docs/painel.md`. Lembre da [aula 07](../../modulo-01-planejamento-de-projetos/aula-07-painel-de-desenvolvimento/README.md).

- **Um cartão por tela do contrato-base** (login e sessão, layout e painel e a tela principal) e **um por extra**.
- Cada cartão tem: **nome**, **quem puxa**, **o que conta como pronto** (os itens do contrato daquela tela) e a **data**.
- Colunas: **A fazer**, **Fazendo**, **Feito**.
- **Regra:** no máximo **dois cartões** em «Fazendo» por pessoa.
- O Coordenador **atualiza o painel ao fim de cada aula** e faz o commit.

## 5. IA nesta aula

A IA pode ajudar a **redigir** os riscos e a **organizar** os cartões. A equipe decide o que entra. Registre cada pedido no seu registro de pedidos. **Nunca** cole token, senha ou `.env`.

## Entrega da aula

- O exercício do conflito feito: `EQUIPE.md` com **as linhas de combinado** das pessoas que participaram e **nenhuma marca** (`<<<<<<<`) sobrando.
- `docs/plano-de-projeto.md` e `docs/painel.md`, em commit **do Coordenador**.
- **Um commit de cada integrante** hoje (o seu registro de pedidos, com ao menos uma linha).

## Erros comuns

| O que aparece | Quase sempre |
|---|---|
| plano genérico («fazer um sistema bom») | falta número, tela ou prazo: escreva o que **a pessoa vê** e **quando** |
| painel com um cartão «fazer o projeto» | cartão grande demais: quebre por **tela** do contrato |
| só o Coordenador tem commit | os outros não enviaram: cada um envia o próprio registro |
| sobrou `<<<<<<<` no `EQUIPE.md` | o conflito foi «resolvido» sem apagar as marcas: abra o arquivo, apague as três linhas de marca e faça um novo commit |

## Onde isso aparece no projeto

O plano e o painel orientam as aulas 49 a 56; e o conflito que você resolveu hoje vai voltar, sem aviso, nos arquivos que mais de uma pessoa mexe. Na defesa oral, o professor pergunta **o que a pessoa fez** e o histórico confirma.
