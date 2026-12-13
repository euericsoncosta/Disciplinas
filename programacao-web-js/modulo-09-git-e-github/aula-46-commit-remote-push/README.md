# Aula 46 – git commit, git remote e git push

**Módulo 09 · Git e GitHub**

## Objetivo

Registrar o primeiro commit, ligar o repositório do computador ao repositório do GitHub e enviar os arquivos, entrando no GitHub com um **token** de acesso; depois, repetir o ciclo com uma alteração.

## Conceito

- **`git commit -m "mensagem"`**: registra uma "foto" do que está na área de preparação, com uma **mensagem** dizendo o que mudou. A mensagem deve ser **clara**: quem ler o histórico precisa entender o que foi feito.
  - Boas mensagens: `Primeiro commit: aula de funções`, `Corrige cálculo da média`, `Adiciona validação da idade`.
  - Mensagens ruins: `aaa`, `mudanças`, `foi`.
- **`git log --oneline`**: mostra a lista de commits, um por linha. O código no começo (ex.: `a781817`) identifica cada commit; no seu computador ele será outro.
- **`git remote add origin ENDEREÇO`**: liga o seu repositório ao do GitHub. `origin` é o apelido do repositório remoto. Só se faz **uma vez** por projeto.
- **`git push`**: envia os commits para o GitHub.
- **Token:** o GitHub **não aceita a senha da sua conta** no `git push`. No lugar dela, você usa um **token**: um texto longo que você gera no site, que vale só para um repositório, com poucas permissões e por pouco tempo. Quem tiver o texto do token consegue enviar arquivos para o seu repositório, então ele é tratado como senha: **nunca** o escreva em um arquivo do projeto, em uma mensagem de commit, no caderno ou em um chat.

O ciclo de trabalho, depois do primeiro envio, é sempre:

```text
editar e salvar  →  git add .  →  git commit -m "..."  →  git push
```

## Passo a passo

Continue de onde parou na aula 45: pasta `meu-projeto` aberta no VS Code, terminal integrado, arquivos preparados com `git add .`. Confira, dentro da pasta, `git config user.name` e `git config user.email` (aula 45) e, fora do projeto, `git config --global --list` (aula 43).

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

### Parte 2 · Ligar ao GitHub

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

### Parte 3 · Criar o token e enviar

5. Na janela privativa do navegador, já com a sua conta do GitHub aberta, crie o token **(conferir na tela)**. O repositório `meu-projeto` **já existe** (você o criou na aula 43), e é por isso que ele aparece na lista do campo *Repository access* (item 5 abaixo). Se não aparecer, o repositório ainda não foi criado: volte à aula 43, crie-o e só depois gere o token: (os mesmos passos estão na [folha de consulta do token](../folha-de-consulta-token.md), para deixar aberta ao lado):
   1. Menu da sua foto, **Settings**, e no fim do menu da esquerda, **Developer settings**.
   2. **Personal access tokens**, depois **Fine-grained tokens**, e o botão de gerar um token novo (*Generate new token*).
   3. **Token name:** `aula-46`.
   4. **Expiration** (validade): **1 dia**. Se o site não oferecer 1 dia na lista, escolha a opção personalizada (*Custom*) e a data de amanhã, ou a menor validade disponível.
   5. **Repository access:** *Only select repositories*, e escolha **somente** `meu-projeto`.
   6. **Permissions:** em *Repository permissions*, deixe **Contents** como **Read and write** (ler e escrever). Não mude mais nada.
   7. Gere o token (*Generate token*). O GitHub mostra o texto do token **uma única vez**, e ele começa com `github_pat_`. **Copie** o texto (selecione e `Ctrl + C`). Não feche a página ainda.
6. De volta ao terminal, peça ao Git para guardar o token **só na memória** do computador, por 1 hora (nada é escrito em arquivo). Este comando vale só para o projeto `meu-projeto`:

```bash
git config credential.helper 'cache --timeout=3600'
```

Não mostra nada quando dá certo.

7. Envie:

```bash
git push -u origin main
```

O Git faz **duas perguntas** no terminal:

- `Username for 'https://github.com':` → digite o seu **nome de usuário do GitHub** (não o e-mail) e `Enter`;
- `Password for 'https://SEU-USUARIO@github.com':` → **cole o token** (no terminal do Linux Mint, `Ctrl + Shift + V`; no terminal do VS Code, `Ctrl + V`) **(conferir no laboratório)** e `Enter`. **Nada aparece** na tela enquanto você cola: nem pontinhos. É assim mesmo, não cole de novo.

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

O GitHub pode acrescentar, antes da linha `To https://...`, linhas que começam com `remote:` (por exemplo, sobre o processamento do envio). São normais **(conferir no laboratório)**.

8. Atualize a página do repositório no GitHub: os quatro arquivos estão lá, com a mensagem do commit.

> **Cuidado com o token:** cole o token **somente** quando o Git perguntar `Password`. Se você colar no terminal sem o Git ter perguntado, o texto vira um comando digitado e fica guardado no histórico do terminal. Se isso acontecer, **apague o token no GitHub agora** e crie outro.

### Parte 4 · Repetir o ciclo

9. No VS Code, mude algo no `script.js` (por exemplo, acrescente um comentário no final) e salve.
10. Veja o estado:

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

11. Prepare, registre e envie:

```bash
git add .
```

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

Desta vez o Git **não perguntou** o usuário nem o token: ele ainda os tem na memória (1 hora).

12. Veja o histórico com os dois commits:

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
- O token **não está escrito** em nenhum arquivo, e você o apagou no fim da aula (veja abaixo).

## Erros mais comuns

| O que acontece | O que fazer |
|---|---|
| `Author identity unknown` e `*** Please tell me who you are.` no `git commit` | O nome e o e-mail não estão configurados neste projeto. Configure dentro da pasta, como na aula 45 (sem `--global`), e repita o commit. |
| `nothing added to commit but untracked files present` no `git commit` | Faltou o `git add .` antes do commit. |
| O terminal abriu um editor de texto e não volta | Faltou o `-m "mensagem"` no commit. Veja "Se o Git abrir um editor", logo abaixo. |
| `fatal: No configured push destination.` | Faltou o `git remote add origin ...`. |
| `error: remote origin already exists.` | O `git remote add` já foi feito. Para trocar o endereço (por exemplo, se digitou errado): `git remote set-url origin https://github.com/SEU-USUARIO/meu-projeto.git` |
| `! [rejected]        main -> main (fetch first)` | O repositório do GitHub não estava vazio (foi criado com README). Peça ajuda ao professor. |
| `fatal: Authentication failed for 'https://github.com/SEU-USUARIO/meu-projeto.git/'` | O usuário ou o token estão errados, o token venceu ou foi apagado. O GitHub pode escrever antes uma linha começando com `remote:` **(conferir no laboratório)**. Confira se você digitou o **usuário** (não o e-mail), crie um token novo e tente `git push` de novo. |
| `remote: Permission to ... denied` ou erro `403` no `git push` | O token não tem a permissão **Contents: Read and write**, ou foi criado para outro repositório **(conferir no laboratório)**. Crie outro token seguindo o passo 5. |
| `remote: Repository not found.` | Endereço errado no `git remote add` (confira usuário e nome do repositório com `git remote -v`), ou o token não inclui este repositório **(conferir no laboratório)**. |
| O Git pergunta o usuário e o token de novo | Passou mais de 1 hora, ou alguém rodou a limpeza. Basta digitar de novo (o token continua valendo até o dia seguinte). |

### Se o Git abrir um editor

Sem o `-m "mensagem"`, o `git commit` abre um editor de texto dentro do terminal para você escrever a mensagem. Com o `core.editor` da aula 43, ele é o **nano**, que mostra no rodapé os comandos:

- No **nano**: aperte `Ctrl + X`. O commit é cancelado, com a mensagem `Aborting commit due to empty commit message.`. Depois, repita o commit **com** `-m "mensagem"`.
- Se for o **vim** (tela com `~` nas linhas e nada no rodapé): aperte `Esc`, digite `:q!` e `Enter`. O resultado é o mesmo **(conferir no laboratório)**.

## Computador compartilhado: antes de sair

No fim da aula, **nesta ordem**:

1. **Encerre o cache de credenciais** (o token fica na memória do computador por até 1 hora depois do primeiro `git push`):

```bash
git credential-cache exit
```

   O comando não mostra nada na tela. Depois dele, o próximo `git push` pede o usuário e o token de novo.

2. **Apague o token no GitHub** (na janela privativa, **antes** de fechá-la): em **Settings**, depois **Developer settings**, **Personal access tokens**, **Fine-grained tokens**, use a opção de **apagar** (*Delete*) no token que você criou hoje **(conferir na tela)**. Se você esquecer, ele deixa de valer sozinho no fim do prazo (1 dia), mas até lá quem tiver o texto do token consegue enviar arquivos para o seu repositório.
3. **Feche a janela privativa** do navegador (no Firefox, o **X** da janela, ou `Ctrl + Shift + W`) **(conferir na tela)**. Isso encerra a sua sessão no GitHub.
4. **Confira que o Git da máquina não guarda nada seu.** O seu nome e o seu e-mail ficam **só na pasta do seu projeto** (aula 45), por isso não há o que apagar no Git da máquina. Mas confira o nível global:

```bash
git config --global --list
```

```text
init.defaultbranch=main
core.editor=nano
```

   Só essas linhas (e, no máximo, outras que o professor tenha deixado). Se aparecer `user.name`, `user.email` ou `credential.helper`, apague: por exemplo, `git config --global --unset user.name`. Se o comando disser que o arquivo não existe, também está certo: não há nada guardado.


O computador do laboratório pode ser usado por outras turmas da mesma série, com a mesma conta de usuário do Linux **(conferir no laboratório)**. Se você esquecer, quem usar o computador depois pode ver a sua pasta de trabalho e, se o login não foi encerrado, enviar arquivos para o **seu** GitHub.

