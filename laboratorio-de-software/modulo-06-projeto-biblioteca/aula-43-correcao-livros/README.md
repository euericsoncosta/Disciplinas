# Aula 43 – Correção da atividade de Livros

**Módulo 06 · Projeto guiado Biblioteca** · Tipo: correção em conjunto

## Objetivo

Corrigir, **em conjunto**, o cadastro de Livros usando só a **tabela de testes do contrato** (itens B1 a B22, G1 e G2): cada aluno confere o **próprio** projeto, **acha** o que falhou e **escreve o pedido de correção**. **Ninguém recebe código pronto** nesta aula.

## Como a correção funciona

1. O professor lê, **em voz alta**, um grupo de itens do contrato (por exemplo B7 a B9: o campo «Editora» e os números).
2. Cada aluno executa os **casos de teste** daquele grupo **no seu projeto** e marca na sua tabela: passou ou falhou.
3. Quem falhou escreve o **pedido de correção** (uma coisa só, com o resultado obtido e o esperado) e o aplica com a IA, **ou** com o colega ao lado.
4. A turma compara os **defeitos mais comuns** (tabela abaixo): o professor mostra o **sintoma** e a turma diz a **causa**, nunca o código.

## Os defeitos mais comuns de Livros (sintoma, item e causa)

| O que você vê | Item | Causa provável |
|---|---|---|
| «Editora» mostra um número na lista | B2 | a IA usou `editora_id`; o nome vem em `editora_nome` |
| O cadastro é recusado com a mensagem do ano ou da quantidade | B9, B11 | o formulário enviou **texto** em vez de **número** |
| A lista de editoras está sem «Selecione a editora» | B7 | a primeira opção foi esquecida ou a IA já escolheu uma editora |
| Ao editar, a editora não vem selecionada | B15 | o estado inicial do campo não usou `editora_id` |
| Uma janela do navegador pergunta antes de excluir | B19, G2 | `confirm` no código |
| Excluir livro com empréstimos «parece funcionar» | B22 | a mensagem de sucesso aparece **antes** de a API responder |
| A quantidade menor que a em uso não mostra a mensagem | B18 | o erro `erro` da API não é mostrado na edição |
| O botão fica preso em «Salvando...» | B12 | faltou voltar o botão ao normal depois de um erro (`finally`) |

## Antes de pedir a correção

- Reproduza o defeito **duas vezes** (para ter certeza de que não foi o banco, a API desligada ou a porta errada).
- Copie a mensagem do **Console do Firefox** (`Ctrl + Shift + K`) ou da aba **Rede**.
- Escreva o pedido no modelo da aula 32: **o que fiz**, **o que esperava**, **o que aconteceu**, **peça só uma coisa**.
- Depois de corrigir, **repita o caso que falhou e os vizinhos** (a correção pode quebrar outro item).

## Registrar

- Complete o **registro de pedidos** com cada correção desta aula e o item do contrato que ela resolveu.
- Atualize a coluna «resultado obtido» da tabela de testes: ela é uma das entregas da atividade.

## Explicar

1. Escolha **um** defeito que você teve. Explique a causa **no seu código** e o pedido de correção que o resolveu.
2. Qual item do contrato você deixaria para o fim se faltasse tempo, e por quê?

## Guardar

Commit local:

```bash
git add .
git commit -m "Aula 43: correções de Livros"
git log --oneline
```

Enviar para o GitHub é **recomendado**, mas não obrigatório hoje (siga a folha de consulta do token e faça a limpeza do fim da aula).
