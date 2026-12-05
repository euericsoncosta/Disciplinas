# Aula 46 – git commit, git remote e git push

**Módulo 09 · Git e GitHub**

## Objetivo

Registrar o primeiro commit, ligar o repositório do computador ao repositório do GitHub e enviar os arquivos; depois, repetir o ciclo com uma alteração.

## Conceito

- **`git commit -m "mensagem"`**: registra uma "foto" do que está na área de preparação, com uma **mensagem** dizendo o que mudou. A mensagem deve ser **clara**: quem ler o histórico precisa entender o que foi feito.
  - Boas mensagens: `Primeiro commit: aula de funções`, `Corrige cálculo da média`, `Adiciona validação da idade`.
  - Mensagens ruins: `aaa`, `mudanças`, `foi`.
- **`git log --oneline`**: mostra a lista de commits, um por linha. O código no começo (ex.: `a781817`) identifica cada commit; no seu computador ele será outro.
- **`git remote add origin ENDEREÇO`**: liga o seu repositório ao do GitHub. `origin` é o apelido do repositório remoto. Só se faz **uma vez** por projeto.
- **`git push`**: envia os commits para o GitHub.

O ciclo de trabalho, depois do primeiro envio, é sempre:

```text
editar e salvar  →  git add .  →  git commit -m "..."  →  git push
```

## Passo a passo

Continue de onde parou na aula 45: pasta `meu-projeto` aberta no VS Code, terminal Git Bash, arquivos preparados com `git add .`. Confira o nome e o e-mail do Git antes de começar (aula 43).

### Parte 1 · Primeiro commit

1. Registre o commit:

```bash
git commit -m "Primeiro commit: aula de funções"
```

```text
[main (root-commit) a781817] Primeiro commit: aula de funções
 4 files changed, 485 insertions(+)
 create mode 100644 README.md
 create mode 100644 index.html
 create mode 100644 script.js
 create mode 100644 style.css
```

O código (`a781817`) e a quantidade de linhas (`485 insertions`) serão diferentes no seu computador.

2. Veja o estado e o histórico:

```bash
git status
```

```text
On branch main
nothing to commit, working tree clean
```

"Nada para registrar, pasta de trabalho limpa": tudo o que está na pasta já está no commit.

```bash
git log --oneline
```

```text
a781817 Primeiro commit: aula de funções
```

### Parte 2 · Ligar ao GitHub e enviar

3. Ligue ao repositório que você criou na aula 43. Use o **seu** endereço HTTPS:

```bash
git remote add origin https://github.com/SEU-USUARIO/meu-projeto.git
```

Não mostra nada quando dá certo. Confira:

```bash
git remote -v
```

```text
origin	https://github.com/SEU-USUARIO/meu-projeto.git (fetch)
origin	https://github.com/SEU-USUARIO/meu-projeto.git (push)
```

4. Garanta que a branch se chama `main`, como no GitHub (se já for `main`, o comando não muda nada):

```bash
git branch -M main
```

5. Envie:

```bash
git push -u origin main
```

**Na primeira vez**, o Git Bash abre uma janela para entrar no GitHub **(conferir no laboratório)**. Escolha a opção de entrar **pelo navegador** (*Sign in with your browser*) **(conferir na tela)**; o navegador abre a página do GitHub, você entra com a sua conta e autoriza. Depois, volte para o VS Code: o envio continua sozinho. O Git **não aceita a senha da conta digitada no terminal**; por isso o login é feito no navegador.

Saída esperada (os números mudam):

```text
Enumerating objects: 6, done.
Counting objects: 100% (6/6), done.
Delta compression using up to 4 threads
Compressing objects: 100% (6/6), done.
Writing objects: 100% (6/6), 4.52 KiB | 4.52 MiB/s, done.
Total 6 (delta 0), reused 0 (delta 0), pack-reused 0
To https://github.com/SEU-USUARIO/meu-projeto.git
 * [new branch]      main -> main
branch 'main' set up to track 'origin/main'.
```

O `-u origin main` só é preciso no **primeiro** envio: ele "grava" para onde enviar. Dos próximos em diante, basta `git push`.

6. Atualize a página do repositório no GitHub: os quatro arquivos estão lá, com a mensagem do commit.

### Parte 3 · Repetir o ciclo

7. No VS Code, mude algo no `script.js` (por exemplo, acrescente um comentário no final) e salve.
8. Veja o estado:

```bash
git status
```

```text
On branch main
Your branch is up to date with 'origin/main'.

Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
	modified:   script.js

no changes added to commit (use "git add" and/or "git commit -a")
```

`modified` quer dizer **modificado** desde o último commit.

9. Prepare, registre e envie:

```bash
git add .
```

```text
warning: in the working copy of 'script.js', LF will be replaced by CRLF the next time Git touches it
```

(O aviso pode não aparecer; está certo das duas formas.)

```bash
git commit -m "Adiciona comentário no script"
```

```text
[main a7138e5] Adiciona comentário no script
 1 file changed, 1 insertion(+)
```

```bash
git push
```

```text
Enumerating objects: 5, done.
Counting objects: 100% (5/5), done.
Delta compression using up to 4 threads
Compressing objects: 100% (3/3), done.
Writing objects: 100% (3/3), 299 bytes | 299.00 KiB/s, done.
Total 3 (delta 2), reused 0 (delta 0), pack-reused 0
To https://github.com/SEU-USUARIO/meu-projeto.git
   a781817..a7138e5  main -> main
```

10. Veja o histórico com os dois commits:

```bash
git log --oneline
```

```text
a7138e5 Adiciona comentário no script
a781817 Primeiro commit: aula de funções
```

No GitHub, atualize a página: o `script.js` mostra a mudança, e o histórico tem dois commits.

## Resultado esperado

- O repositório `meu-projeto` no seu GitHub tem os quatro arquivos.
- O histórico tem **dois commits**, com mensagens claras.
- `git status` termina com `nothing to commit, working tree clean`.

## Erros mais comuns

| O que acontece | O que fazer |
|---|---|
| `Author identity unknown` e `*** Please tell me who you are.` no `git commit` | O nome e o e-mail não estão configurados (alguém apagou, ou é outro computador). Configure como na aula 43 e repita o commit. |
| `nothing added to commit but untracked files present` no `git commit` | Faltou o `git add .` antes do commit. |
| O terminal abriu um editor estranho e não volta | Faltou o `-m "mensagem"` no commit. Se for o editor Vim, aperte `Esc`, digite `:q!` e Enter; depois repita o commit com `-m` **(conferir no laboratório)**. |
| `fatal: No configured push destination.` | Faltou o `git remote add origin ...`. |
| `error: remote origin already exists.` | O `git remote add` já foi feito. Para trocar o endereço (por exemplo, se digitou errado): `git remote set-url origin https://github.com/SEU-USUARIO/meu-projeto.git` |
| `! [rejected]        main -> main (fetch first)` | O repositório do GitHub não estava vazio (foi criado com README). Peça ajuda ao professor. |
| `remote: Repository not found.` | Endereço errado no `git remote add` (confira usuário e nome do repositório com `git remote -v`), ou você entrou no navegador com outra conta **(conferir no laboratório)**. |
| `Permission denied` ou `403` no push | O computador está com o login de **outro aluno** guardado. Apague o login guardado (final deste README) e faça o push de novo **(conferir no laboratório)**. |

## Computador compartilhado: antes de sair

O computador do laboratório é usado por outras turmas. No fim da aula:

1. **Saia da sua conta do GitHub no navegador** (menu da sua foto, no canto da tela, opção de sair) **(conferir na tela)**. Se o navegador oferecer para salvar a senha, recuse.
2. **Apague o seu nome e o seu e-mail do Git** neste computador:

```bash
git config --global --unset user.name
git config --global --unset user.email
```

3. **Apague o login do GitHub guardado pelo Git** (depois do primeiro `git push`, o Windows guarda o acesso para não pedir de novo):

```bash
printf "protocol=https\nhost=github.com\n\n" | git credential reject
```

   Esse comando não mostra nada na tela. Outra forma: no Windows, abra o **Gerenciador de Credenciais**, em **Credenciais do Windows**, e remova a credencial que tem `git:https://github.com` no nome **(conferir na tela)** **(conferir no laboratório)**.

Se você esquecer, o próximo aluno que usar o computador poderá enviar arquivos para o **seu** GitHub.
