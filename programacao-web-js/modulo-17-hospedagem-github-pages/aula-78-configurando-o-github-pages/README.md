# Aula 78 – Configurando o GitHub Pages: publicando o seu currículo

**Módulo 17 · Hospedagem e GitHub Pages**

## Objetivo

Publicar o seu currículo (módulo 16) no GitHub Pages: criar o repositório, enviar a pasta `meu-curriculo` com os comandos do módulo 09, ligar o Pages e acessar a página pela internet.

## Antes de começar

- A pasta `meu-curriculo` com o currículo pronto (aulas 74 e 75), funcionando **sem erro** no console.
- A sua conta do GitHub (aula 42) e o Git configurado no computador (aula 43), com o terminal integrado do VS Code (aula 44).
- A [folha de consulta do token](../../modulo-09-git-e-github/folha-de-consulta-token.md) aberta ao lado: ela resume como criar, usar e apagar o token.
- O navegador em **janela privativa** (`Ctrl + Shift + P` no Firefox) **(conferir no laboratório)**, com a sua conta do GitHub aberta nela.

> Se você **já enviou** a pasta `meu-curriculo` para um repositório seu no GitHub (por exemplo, para guardar o trabalho no módulo 16), pule as partes 3 e 4: confira só se o repositório é **público** e vá direto para a parte 5.

## Passo a passo

### Parte 1 · Privacidade

> **⚠️ Privacidade: confira antes de publicar.**
> Tudo o que você publicar fica **visível para qualquer pessoa** com o endereço, e o repositório também é público.
>
> - **Não pode estar na página:** telefone, endereço, CPF ou outro documento, data de nascimento completa, nem foto.
> - **Bastam:** nome e sobrenome, cidade, curso e escola.
> - **E-mail:** só se for de uso escolar ou profissional.
>
> Abra o seu `script.js` e confira o objeto `curriculo` linha por linha antes do primeiro `git push`.

> **O e-mail do Git também aparece:** cada commit guarda o nome e o e-mail configurados no projeto (aula 45), e o histórico de um repositório público pode ser visto por qualquer pessoa. Se não quiser mostrar o seu e-mail, o GitHub oferece, nas configurações de e-mail da conta, a opção de manter o e-mail privado e um endereço substituto, terminado em `users.noreply.github.com`, para usar no `git config` **(conferir na tela)**. Peça ajuda ao professor se quiser usar essa opção.

### Parte 2 · Criar o repositório no GitHub (antes do token)

O token da parte 4 vale **só para um repositório**, e esse repositório precisa **já existir** para aparecer na lista. Por isso, o repositório vem primeiro.

1. Na janela privativa, entre na sua conta do GitHub.
2. Crie um **novo repositório** (botão **+** ou **New**) **(conferir na tela)**, como na aula 43:
   - **Nome:** `meu-curriculo`;
   - **Visibilidade:** **Public** (público): na conta gratuita, o Pages só funciona com repositório público;
   - **não marque** a opção de adicionar README, `.gitignore` ou licença: o repositório precisa nascer **vazio** **(conferir na tela)**.
3. Clique no botão de criar o repositório **(conferir na tela)**.

### Parte 3 · Preparar e registrar a pasta

4. No VS Code, abra a pasta `meu-curriculo` (**File → Open Folder**, ou **Arquivo → Abrir Pasta** se estiver em português) **(conferir na tela)** e o terminal integrado (aula 44).
5. **Verificação do início da aula.** Confira o nível global do Git e a pasta:

```bash
git config --global --list
```

```text
init.defaultbranch=main
core.editor=nano
```

Só essas linhas. Se aparecer `user.name`, `user.email` ou `credential.helper`, apague (por exemplo, `git config --global --unset user.name`): o seu nome e o seu e-mail ficam **só no projeto**.

```bash
pwd
```

```text
/home/aluno/meu-curriculo
```

O caminho muda conforme o usuário do computador.

6. Crie o repositório na pasta e grave o seu nome e o seu e-mail **só neste projeto** (sem `--global`), com os **seus** dados e o mesmo e-mail da conta do GitHub (aula 45):

```bash
git init
```

```text
Initialized empty Git repository in /home/aluno/meu-curriculo/.git/
```

```bash
git config user.name "Ana Souza"
git config user.email "ana.souza@exemplo.com"
```

7. Prepare os arquivos e veja o estado (aula 45):

```bash
git add .
```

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

### Parte 4 · Commit, token e envio

Antes de enviar, **repita** a conferência de privacidade da parte 1 no seu `script.js`: depois do `git push`, a página fica pública.

8. Registre o commit (aula 46). Use sempre o `-m`, para o Git não abrir um editor:

```bash
git commit -m "Primeiro commit: meu currículo"
```

```text
[main (root-commit) 3f9c2d1] Primeiro commit: meu currículo
 4 files changed, 372 insertions(+)
 create mode 100644 README.md
 create mode 100644 index.html
 create mode 100644 script.js
 create mode 100644 style.css
```

O código (`3f9c2d1`) e a quantidade de linhas serão diferentes no seu computador.

9. Ligue ao repositório do GitHub. No endereço, use o **seu** usuário:

```bash
git remote add origin https://github.com/SEU-USUARIO/meu-curriculo.git
```

```bash
git remote -v
```

```text
origin	https://github.com/SEU-USUARIO/meu-curriculo.git (fetch)
origin	https://github.com/SEU-USUARIO/meu-curriculo.git (push)
```

```bash
git branch -M main
```

10. **Crie o token** na janela privativa, como na aula 46 e na folha de consulta **(conferir na tela)**: *Settings*, *Developer settings*, *Personal access tokens*, *Fine-grained tokens*, e o botão de gerar um token novo:
    - **Token name:** `aula-78`;
    - **Expiration:** **1 dia**;
    - **Repository access:** *Only select repositories*, e **somente** `meu-curriculo`;
    - **Permissions:** **Contents** como **Read and write**, e mais nada;
    - gere o token e **copie** o texto (`Ctrl + C`): o GitHub o mostra uma única vez.

    **Nunca** escreva o token em arquivo do projeto, em mensagem de commit ou no chat.

11. Peça ao Git para guardar o token **só na memória**, por 1 hora. Vale só para este projeto:

```bash
git config credential.helper 'cache --timeout=3600'
```

12. Envie. O Git faz **duas perguntas**: o **usuário** do GitHub (não o e-mail) e o **token** no lugar da senha (cole com `Ctrl + V` no terminal do VS Code; nada aparece na tela):

```bash
git push -u origin main
```

```text
Enumerating objects: 6, done.
Counting objects: 100% (6/6), done.
Delta compression using up to 4 threads
Compressing objects: 100% (6/6), done.
Writing objects: 100% (6/6), 4.52 KiB | 4.52 MiB/s, done.
Total 6 (delta 0), reused 0 (delta 0), pack-reused 0
To https://github.com/SEU-USUARIO/meu-curriculo.git
 * [new branch]      main -> main
branch 'main' set up to track 'origin/main'.
```

13. Atualize a página do repositório no GitHub: os quatro arquivos estão lá.

### Parte 5 · Ligar o GitHub Pages

14. Na página do repositório `meu-curriculo`, abra **Settings** (configurações) **(conferir na tela)**.
15. No menu da esquerda, clique em **Pages** **(conferir na tela)**.
16. Em **Build and deployment**, no campo **Source**, escolha **Deploy from a branch** **(conferir na tela)**.
17. Em **Branch**, escolha **main** e a pasta **/ (root)**, e clique em **Save** **(conferir na tela)**.
18. Espere a publicação. Pode levar **alguns minutos** **(conferir no laboratório)**. Atualize a página de configurações do Pages (`F5`) de tempos em tempos: quando o site estiver no ar, aparece uma mensagem com o endereço e um botão para visitar o site **(conferir na tela)**.

### Parte 6 · Acessar

19. Abra o endereço do seu site. O formato é este **(conferir no laboratório)**:

```text
https://SEU-USUARIO.github.io/meu-curriculo/
```

20. Confira a página publicada:
    - o seu nome, o objetivo, a formação, os cursos e as habilidades aparecem;
    - os três botões funcionam;
    - o console (`F12`) não mostra erro.
21. Abra o mesmo endereço no celular: a página funciona em qualquer aparelho com internet.

### Parte 7 · Atualizar o site

22. Mude algo no seu currículo (por exemplo, acrescente uma habilidade), salve e teste no computador.
23. Envie a mudança com o ciclo do módulo 09. Desta vez o Git **não pergunta** o usuário nem o token: ele ainda os tem na memória (1 hora). Se já passou esse tempo, ele pergunta de novo, e você usa o mesmo token (que vale até amanhã).

```bash
git add .
```

```bash
git commit -m "Acrescenta habilidade no currículo"
```

```text
[main 8b1e4a7] Acrescenta habilidade no currículo
 1 file changed, 1 insertion(+), 1 deletion(-)
```

```bash
git push
```

```text
Enumerating objects: 5, done.
Counting objects: 100% (5/5), done.
Delta compression using up to 4 threads
Compressing objects: 100% (3/3), done.
Writing objects: 100% (3/3), 330 bytes | 330.00 KiB/s, done.
Total 3 (delta 2), reused 0 (delta 0), pack-reused 0
To https://github.com/SEU-USUARIO/meu-curriculo.git
   3f9c2d1..8b1e4a7  main -> main
```

24. Espere alguns minutos e atualize a página publicada: a mudança aparece **(conferir no laboratório)**. Se a página antiga continuar aparecendo, atualize com `Ctrl + F5`.

## Resultado esperado

- O repositório `meu-curriculo`, público, com os quatro arquivos.
- O currículo no ar em `https://SEU-USUARIO.github.io/meu-curriculo/`, igual ao do seu computador, sem erro no console.
- Nenhum dado proibido na página nem nos arquivos do repositório.

## Erros mais comuns

| O que acontece | O que fazer |
|---|---|
| Os erros do `git commit`, `git remote` e `git push` | Veja a tabela da [aula 46](../../modulo-09-git-e-github/aula-46-commit-remote-push/). |
| A opção **Pages** não deixa escolher a branch | O repositório está **privado**, ou ainda não tem nenhum commit enviado. Torne-o público (em **Settings**) **(conferir na tela)** ou faça o `git push` primeiro. |
| O endereço mostra a página de erro **404** do GitHub | A publicação ainda não terminou: espere alguns minutos **(conferir no laboratório)**. Se continuar, confira se o arquivo se chama exatamente `index.html` e se está na raiz do repositório, e não dentro de outra pasta. |
| A página abre sem cores, sem o visual | O `style.css` não foi enviado, ou o nome está diferente do que o `index.html` usa. Confira os arquivos no GitHub. |
| A página abre, mas sem os seus dados | O `script.js` enviado é o vazio, ou tem erro: abra o console (`F12`) na página publicada. |
| A mudança não aparece no site | Faltou o `git push`, ou a publicação ainda não terminou. Espere e atualize com `Ctrl + F5`. |
| Publicou um dado pessoal por engano | Apague da página, faça commit e push na hora, e avise o professor: o dado continua no **histórico** do repositório, e talvez seja preciso apagar o repositório e criar de novo. |

## Computador compartilhado: antes de sair

O computador do laboratório pode ser usado por outras turmas da mesma série, com a mesma conta de usuário do Linux **(conferir no laboratório)**. Se você esquecer, quem usar o computador depois pode ver a sua pasta de trabalho e, se o login não foi encerrado, enviar arquivos para o **seu** GitHub. No fim da aula, **nesta ordem**:

1. **Encerre o cache de credenciais** (o token fica na memória do computador por até 1 hora depois do primeiro `git push`):

```bash
git credential-cache exit
```

   O comando não mostra nada na tela. Depois dele, o próximo `git push` pede o usuário e o token de novo.

2. **Apague o token no GitHub**, na janela privativa e **antes** de fechá-la: *Settings*, *Developer settings*, *Personal access tokens*, *Fine-grained tokens*, e a opção de **apagar** (*Delete*) no token `aula-78` **(conferir na tela)**. Se você esquecer, ele deixa de valer sozinho no fim do prazo (1 dia), mas até lá quem tiver o texto do token consegue enviar arquivos para o repositório `meu-curriculo`.
3. **Feche a janela privativa** do navegador (o **X** da janela, ou `Ctrl + Shift + W`) **(conferir na tela)**. Isso encerra a sua sessão no GitHub.
4. **Confira que o Git da máquina não guarda nada seu.** O seu nome e o seu e-mail ficam **só na pasta do projeto** (aula 45), por isso não há o que apagar no Git da máquina. Mas confira o nível global:

```bash
git config --global --list
```

```text
init.defaultbranch=main
core.editor=nano
```

   Só essas linhas. Se aparecer `user.name`, `user.email` ou `credential.helper`, apague com `git config --global --unset user.name` (e o mesmo para as outras).
