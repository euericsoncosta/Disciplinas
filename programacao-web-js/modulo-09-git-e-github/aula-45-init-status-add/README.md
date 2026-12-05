# Aula 45 – git init, git status e git add

**Módulo 09 · Git e GitHub**

## Objetivo

Transformar a pasta do projeto em um repositório Git, ver o estado dos arquivos e prepará-los para o primeiro commit.

## Conceito

Os arquivos de um projeto com Git passam por três lugares:

| Lugar | O que é | Comando que leva para lá |
|---|---|---|
| **Pasta de trabalho** | Os arquivos como estão no seu computador, onde você edita. | (você salva no VS Code) |
| **Área de preparação** (*staging*) | A "fila" do que vai entrar no próximo commit. | `git add` |
| **Repositório** | O histórico, com todos os commits. | `git commit` (aula 46) |

- **`git init`**: cria o repositório na pasta. Só se faz **uma vez** por projeto. Ele cria uma pasta escondida chamada `.git`, onde fica o histórico. Não mexa nela.
- **`git status`**: mostra o estado dos arquivos: quais são novos, quais mudaram e quais estão preparados. Use **sempre** que tiver dúvida.
- **`git add .`**: prepara **todos** os arquivos novos e modificados da pasta. O ponto quer dizer "esta pasta inteira".

## Passo a passo

1. Abra a pasta `meu-projeto` no VS Code e o terminal integrado com o Git Bash (aula 44). Confira:

```bash
pwd
```

```text
/c/Users/aluno/Desktop/meu-projeto
```

2. Crie o repositório:

```bash
git init
```

```text
Initialized empty Git repository in C:/Users/aluno/Desktop/meu-projeto/.git/
```

Em português: "repositório Git vazio criado em ...". O caminho muda conforme o computador.

3. Veja o estado dos arquivos:

```bash
git status
```

```text
On branch main

No commits yet

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	README.md
	index.html
	script.js
	style.css

nothing added to commit but untracked files present (use "git add" to track)
```

- `On branch main`: você está na branch (linha do histórico) principal, chamada `main`.
- `No commits yet`: ainda não há nenhum commit.
- `Untracked files`: arquivos **não acompanhados**: o Git vê que existem, mas ainda não guarda histórico deles. No terminal, aparecem em **vermelho**.

4. Prepare todos os arquivos:

```bash
git add .
```

```text
warning: in the working copy of 'README.md', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'index.html', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'script.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'style.css', LF will be replaced by CRLF the next time Git touches it
```

Esses avisos (*warning*) **não são erro**. Eles falam do jeito de marcar o fim de linha, que é diferente no Windows e no Linux, e o Git cuida disso sozinho **(conferir no laboratório)**. Dependendo dos arquivos, o `git add .` pode não mostrar nada, e também está certo.

5. Veja o estado de novo:

```bash
git status
```

```text
On branch main

No commits yet

Changes to be committed:
  (use "git rm --cached <file>..." to unstage)
	new file:   README.md
	new file:   index.html
	new file:   script.js
	new file:   style.css

```

Agora os arquivos aparecem em **verde**, em `Changes to be committed` (mudanças que vão entrar no commit). Eles estão na **área de preparação**. Na próxima aula, o `git commit` registra essa "foto".

## Resultado esperado

- O `git init` criou o repositório na pasta `meu-projeto`.
- O último `git status` mostra os quatro arquivos como `new file`, em verde.
- No painel de controle de código-fonte do VS Code, os arquivos aparecem com a letra **A** **(conferir na tela)**.

## Erros mais comuns

| O que acontece | O que fazer |
|---|---|
| `fatal: not a git repository (or any of the parent directories): .git` | Você está fora da pasta do projeto, ou ainda não rodou `git init`. Confira com `pwd`. |
| `fatal: pathspec 'scrpt.js' did not match any files` | O nome do arquivo no `git add` está errado. Use `git add .` para adicionar tudo. |
| `git: 'stauts' is not a git command. See 'git --help'.` | Comando digitado errado. O Git sugere o certo logo abaixo, depois de `The most similar command is`. |
| `git init` mostra `Reinitialized existing Git repository` | O repositório já existia: não tem problema, nada foi apagado. |
| O `git status` mostra arquivos de outras pastas | O `git init` foi feito na pasta errada (por exemplo, na Área de Trabalho inteira). Peça ajuda ao professor antes de continuar. |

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
