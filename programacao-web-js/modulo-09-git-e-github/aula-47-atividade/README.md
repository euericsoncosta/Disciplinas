# Aula 47 – Atividade: minha atividade no GitHub

**Módulo 09 · Git e GitHub**

Atividade sobre as aulas [43](../aula-43-git-instalacao-e-projeto/) a [46](../aula-46-commit-remote-push/). A correção é feita na [aula 48](../aula-48-correcao/).

## Objetivo

Enviar para o **seu** GitHub uma atividade que você já fez nesta disciplina, com um histórico de commits bem escrito.

## Enunciado

1. Escolha **uma** atividade sua, de preferência:
   - a [aula 31](../../modulo-06-repeticao/aula-31-atividade-em-grupo/) (boletim e plano de recuperação), ou
   - a [aula 40](../../modulo-08-formularios/aula-40-atividade-e-correcao/) (formulário de inscrição).
2. Na janela privativa do GitHub, crie um repositório **público** e **vazio** (sem README) com o nome `atividade-aula-31` ou `atividade-aula-40`, conforme a escolhida.
3. No computador, copie a pasta da atividade para a sua **Pasta pessoal**, com o mesmo nome do repositório (sem espaços e sem acentos), e abra no VS Code com o terminal integrado.
4. Crie o repositório local (`git init`) e grave o seu nome e o seu e-mail **só nesse projeto**, como na aula 45 (sem `--global`).
5. Crie um **token novo** para este repositório (aula 46, passo 5, ou a [folha de consulta do token](../folha-de-consulta-token.md): só `atividade-aula-31` ou `atividade-aula-40`, **Contents: Read and write**, validade de 1 dia) e guarde-o só na memória (`git config credential.helper 'cache --timeout=3600'`, dentro da pasta da atividade).
6. Faça o **primeiro commit** com todos os arquivos e envie para o GitHub.
7. Faça uma **melhoria pequena** em algum arquivo (por exemplo: complete o comentário com os nomes do grupo no `script.js`, ou acrescente no `README.md` uma linha dizendo o que a atividade faz) e registre em um **segundo commit**, enviando de novo.
8. Abra o repositório no navegador, confira os arquivos e o histórico, e entregue o **link** do repositório ao professor (como ele indicar).
9. No fim da aula, faça a limpeza do computador compartilhado, **nesta ordem**: encerrar o cache, apagar o token no GitHub, fechar a janela privativa e conferir o nível global (final do README da [aula 46](../aula-46-commit-remote-push/)).

Use as aulas 45 e 46 como consulta. Use `git status` sempre que tiver dúvida. **Nunca** escreva o token em um arquivo da atividade.

## O que será conferido

- [ ] O repositório existe no seu GitHub, é **público** e tem o nome pedido.
- [ ] Os arquivos `index.html`, `style.css`, `script.js` e `README.md` estão **na raiz** do repositório (não dentro de outra pasta).
- [ ] O `script.js` é a **sua** resolução da atividade.
- [ ] O histórico tem **pelo menos dois commits**, com **mensagens claras** que dizem o que foi feito.
- [ ] Os commits estão com o **seu** nome (não o de outro aluno).
- [ ] Nenhum arquivo do repositório tem o texto do token.
- [ ] O link foi entregue.
