# Contrato-base de tela: Diário de Notas

Este é o **contrato-base** do projeto «Diário de Notas»: o que toda equipe que escolher esta API precisa entregar, escrito pelo material. Ele é **gerado** da mesma descrição que gera a API e é a base da tabela de testes e da conferência do professor.

- Telas do contrato-base: login e sessão, layout e painel, e a tela «Notas» completa (listar, cadastrar com as regras, editar, cancelar e excluir).
- A equipe escreve, **além** do contrato-base, os requisitos dela, a própria tabela de testes e os itens extras que quiser entregar, em linguagem comum.
- Ideias de itens extras para esta API:
- Telas «Alunos», «Disciplinas» e «Avaliações» (cadastro, edição e os pesos de cada disciplina)
- Mostrar, na linha da disciplina com pesos incompletos, o aviso «Os pesos somam {soma} e não 100: a média ainda não vale.»
- Atualizar o boletim sozinho quando uma nota é lançada, alterada ou excluída (sem clicar em «Ver boletim» de novo)
- Mostrar, ao lado de cada disciplina, quanto falta para os pesos somarem 100
- Mostrar a nota de cada avaliação dentro do boletim (a API devolve `avaliacoes` em cada disciplina)
- Pintar a situação: verde para aprovado, amarelo para recuperação, vermelho para reprovado

## Como usar com a IA

1. No **início da conversa**, cole as **regras gerais** ([`REGRAS-DO-PROJETO.md`](REGRAS-DO-PROJETO.md)).
2. **Logo depois**, cole o contrato **da tela em que você está trabalhando** (um arquivo da pasta `contratos-de-tela`). Não cole todos.
3. Em cada pedido, cole o **arquivo atual** e peça **uma coisa só**.

| Tela | Arquivo | Tamanho |
|---|---|---|
| Login e sessão | [`login-e-sessao.md`](contratos-de-tela/login-e-sessao.md) | 2212 caracteres |
| Layout e painel | [`layout-e-painel.md`](contratos-de-tela/layout-e-painel.md) | 1362 caracteres |
| Notas | [`notas.md`](contratos-de-tela/notas.md) | 6041 caracteres |

As regras gerais têm 5128 caracteres. Regras gerais **mais** um contrato cabem numa mensagem de chat **(conferir no laboratório)**; se a conversa recusar, cole o contrato **numa segunda mensagem**.
