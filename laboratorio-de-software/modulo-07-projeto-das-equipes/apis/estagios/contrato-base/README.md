# Contrato-base de tela: Estágios

Este é o **contrato-base** do projeto «Estágios»: o que toda equipe que escolher esta API precisa entregar, escrito pelo material. Ele é **gerado** da mesma descrição que gera a API e é a base da tabela de testes e da conferência do professor.

- Telas do contrato-base: login e sessão, layout e painel, e a tela «Candidaturas» completa (listar, cadastrar com as regras, editar, cancelar e excluir).
- A equipe escreve, **além** do contrato-base, os requisitos dela, a própria tabela de testes e os itens extras que quiser entregar, em linguagem comum.
- Ideias de itens extras para esta API:
- Telas «Alunos», «Empresas» e «Vagas» (cadastro e edição)
- Tela «Recomendações»: escolhe um aluno e mostra `GET /api/alunos/{id}/vagas-recomendadas` (um ranking por regras, não é aprendizado de máquina)
- Mostrar, na seleção «Vaga», se ela está «aberta» ou «preenchida»

## Como usar com a IA

1. No **início da conversa**, cole as **regras gerais** ([`REGRAS-DO-PROJETO.md`](REGRAS-DO-PROJETO.md)).
2. **Logo depois**, cole o contrato **da tela em que você está trabalhando** (um arquivo da pasta `contratos-de-tela`). Não cole todos.
3. Em cada pedido, cole o **arquivo atual** e peça **uma coisa só**.

| Tela | Arquivo | Tamanho |
|---|---|---|
| Login e sessão | [`login-e-sessao.md`](contratos-de-tela/login-e-sessao.md) | 2205 caracteres |
| Layout e painel | [`layout-e-painel.md`](contratos-de-tela/layout-e-painel.md) | 1364 caracteres |
| Candidaturas | [`candidaturas.md`](contratos-de-tela/candidaturas.md) | 6311 caracteres |

As regras gerais têm 5114 caracteres. Regras gerais **mais** um contrato cabem numa mensagem de chat **(conferir no laboratório)**; se a conversa recusar, cole o contrato **numa segunda mensagem**.
