# Aula 48 – Correção da atividade de Git e GitHub

**Módulo 09 · Git e GitHub**

Esta aula é a correção da **[Aula 47 – Atividade: minha atividade no GitHub](../aula-47-atividade/)**. Não há arquivos novos.

## Como vai ser a correção

1. O professor abre alguns repositórios entregues, no projetor, e confere com a turma os itens de "O que será conferido" da aula 47.
2. Para cada problema encontrado, a turma diz **qual comando resolve**.
3. Quem tiver algum item faltando corrige no próprio computador e envia de novo (`git add .`, `git commit -m "..."`, `git push`).

## Confira no seu repositório

- [ ] Público, com o nome pedido.
- [ ] Os quatro arquivos na raiz.
- [ ] Pelo menos dois commits com mensagens claras.
- [ ] Commits com o seu nome.

## Problemas mais comuns e como resolver

| Problema | Como resolver |
|---|---|
| Os arquivos estão dentro de uma pasta, não na raiz | O `git init` foi feito na pasta de cima. Peça ajuda ao professor para refazer o repositório na pasta certa. |
| Commit com o nome de outro aluno | O computador estava com a configuração de outra pessoa. Nos próximos commits, configure o seu nome e e-mail antes (aula 43). |
| Mensagens como `aaa` ou `mudanças` | Os próximos commits devem dizer o que foi feito. Exemplo: `Adiciona nomes do grupo no script`. |
| Só um commit | Faça a melhoria pedida no item 6 da atividade, registre e envie. |
| O repositório está privado | Nas configurações do repositório no GitHub, mude a visibilidade para pública **(conferir na tela)**. |
| `remote: Repository not found.` no push | Confira o endereço com `git remote -v` e corrija com `git remote set-url origin ENDEREÇO-CERTO`. |

## Para revisar

Explique, no caderno, com suas palavras:

1. O que faz cada comando: `git init`, `git status`, `git add .`, `git commit -m "..."`, `git remote add origin ...` e `git push`.
2. Por que é preciso apagar o nome, o e-mail e o login do GitHub ao usar um computador compartilhado.
