# Aula 48 – Correção da atividade de Git e GitHub

**Módulo 09 · Git e GitHub**

Esta aula é a correção da **[Aula 47 – Atividade: minha atividade no GitHub](../aula-47-atividade/)**. Não há arquivos novos.

## Como vai ser a correção

1. O professor abre alguns repositórios entregues, no projetor, e confere com a turma os itens de "O que será conferido" da aula 47.
2. Para cada problema encontrado, a turma diz **qual comando resolve**.
3. Quem tiver algum item faltando corrige no próprio computador e envia de novo (`git add .`, `git commit -m "..."`, `git push`; se o token venceu, crie outro, como na aula 46).

## Confira no seu repositório

- [ ] Público, com o nome pedido.
- [ ] Os quatro arquivos na raiz.
- [ ] Pelo menos dois commits com mensagens claras.
- [ ] Commits com o seu nome.
- [ ] Nenhum arquivo com o texto do token.

## Problemas mais comuns e como resolver

| Problema | Como resolver |
|---|---|
| Os arquivos estão dentro de uma pasta, não na raiz | O `git init` foi feito na pasta de cima. Peça ajuda ao professor para refazer o repositório na pasta certa. |
| Commit com o nome de outro aluno | Você usou a pasta de outra pessoa, ou copiou uma pasta que já tinha `.git`. Configure o seu nome e e-mail dentro do projeto (aula 45) antes dos próximos commits. |
| Mensagens como `aaa` ou `mudanças` | Os próximos commits devem dizer o que foi feito. Exemplo: `Adiciona nomes do grupo no script`. |
| Só um commit | Faça a melhoria pedida no item 7 da atividade, registre e envie. |
| O repositório está privado | Nas configurações do repositório no GitHub, mude a visibilidade para pública **(conferir na tela)**. |
| `remote: Repository not found.` no push | Confira o endereço com `git remote -v` e corrija com `git remote set-url origin ENDEREÇO-CERTO`. |
| O texto do token apareceu em um arquivo do repositório | **Apague o token no GitHub agora** (ele deixa de valer), crie outro e tire o texto do arquivo. O texto antigo continua no histórico, mas já não funciona. |
| `fatal: Authentication failed for ...` | O token venceu, foi apagado ou foi criado para outro repositório: crie um novo (aula 46, passo 5). |

## Para revisar

Explique, no caderno, com suas palavras:

1. O que faz cada comando: `git init`, `git status`, `git add .`, `git commit -m "..."`, `git remote add origin ...` e `git push`.
2. Por que, em um computador compartilhado, o nome e o e-mail ficam só no projeto e o login (cache e token) é encerrado no fim da aula.
3. Por que o token tem validade curta e vale só para um repositório.
