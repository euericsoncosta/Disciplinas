# Contrato-base de tela: Chamados de Suporte

Este é o **contrato-base** do projeto «Chamados de Suporte»: o que toda equipe que escolher esta API precisa entregar, escrito pelo material. Ele é **gerado** da mesma descrição que gera a API e é a base da tabela de testes e da conferência do professor.

- Telas do contrato-base: login e sessão, layout e painel, e a tela «Chamados» completa (listar, cadastrar com as regras, editar, cancelar e excluir).
- A equipe escreve, **além** do contrato-base, os requisitos dela, a própria tabela de testes e os itens extras que quiser entregar, em linguagem comum.
- Ideias de itens extras para esta API:
- Telas «Solicitantes» e «Categorias» (cadastro e edição)
- Editar um chamado que ainda está aberto (`PUT /api/chamados/{id}`)
- Filtrar também por prioridade (`?prioridade=`), por solicitante ou por categoria
- Mostrar o texto da descrição completa ao clicar no título

## Como usar com a IA

1. No **início da conversa**, cole as **regras gerais** ([`REGRAS-DO-PROJETO.md`](REGRAS-DO-PROJETO.md)).
2. **Logo depois**, cole o contrato **da tela em que você está trabalhando** (um arquivo da pasta `contratos-de-tela`). Não cole todos.
3. Em cada pedido, cole o **arquivo atual** e peça **uma coisa só**.

| Tela | Arquivo | Tamanho |
|---|---|---|
| Login e sessão | [`login-e-sessao.md`](contratos-de-tela/login-e-sessao.md) | 2216 caracteres |
| Layout e painel | [`layout-e-painel.md`](contratos-de-tela/layout-e-painel.md) | 1364 caracteres |
| Chamados | [`chamados.md`](contratos-de-tela/chamados.md) | 6000 caracteres |

As regras gerais têm 5136 caracteres. Regras gerais **mais** um contrato cabem numa mensagem de chat **(conferir no laboratório)**; se a conversa recusar, cole o contrato **numa segunda mensagem**.
