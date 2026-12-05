# Aula 78 – Configurando o GitHub Pages: publicando o seu currículo

**Módulo 17 · Hospedagem e GitHub Pages**

## Objetivo

Publicar o seu currículo (módulo 16) no GitHub Pages: criar o repositório, enviar a pasta `meu-curriculo` com os comandos do módulo 09, ligar o Pages e acessar a página pela internet.

## Antes de começar

- A pasta `meu-curriculo` com o currículo pronto (aulas 74 e 75), funcionando **sem erro** no console.
- A sua conta do GitHub (aula 42) e o Git Bash no VS Code (aulas 43 e 44).
- O nome e o e-mail do Git configurados (aula 43).

> Se você **já enviou** a pasta `meu-curriculo` para um repositório seu no GitHub (por exemplo, para guardar o trabalho no módulo 16), pule as partes 2 e 3: confira só se o repositório é **público** e vá direto para a parte 4.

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

> **O e-mail do Git também aparece:** cada commit guarda o nome e o e-mail configurados no Git (aula 43), e o histórico de um repositório público pode ser visto por qualquer pessoa. Se não quiser mostrar o seu e-mail, o GitHub oferece, nas configurações de e-mail da conta, a opção de manter o e-mail privado e um endereço substituto, terminado em `users.noreply.github.com`, para usar no `git config` **(conferir na tela)**. Peça ajuda ao professor se quiser usar essa opção.

### Parte 2 · Criar o repositório no GitHub

1. Entre na sua conta do GitHub no navegador.
2. Crie um **novo repositório** (botão **+** ou **New**) **(conferir na tela)**, como na aula 43:
   - **Nome:** `meu-curriculo`;
   - **Visibilidade:** **Public** (público): na conta gratuita, o Pages só funciona com repositório público;
   - **não marque** a opção de adicionar README, `.gitignore` ou licença: o repositório precisa nascer **vazio** **(conferir na tela)**.
3. Clique no botão de criar o repositório **(conferir na tela)**.

### Parte 3 · Enviar a pasta com o Git

4. No VS Code, abra a pasta `meu-curriculo` (**Arquivo → Abrir Pasta**) e o terminal **Git Bash** (aula 44).
5. Confira o nome e o e-mail do Git (aula 43). Se aparecer outro nome, configure de novo com os seus dados:

```bash
git config --global user.name
```

```text
Ana Souza
```

```bash
git config --global user.email
```

```text
ana.souza@exemplo.com
```

6. Crie o repositório na pasta e prepare os arquivos (aula 45):

```bash
git init
```

```text
Initialized empty Git repository in C:/Users/aluno/Documents/meu-curriculo/.git/
```

O caminho muda de acordo com o lugar da sua pasta.

```bash
git add .
```

```text
warning: in the working copy of 'README.md', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'index.html', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'script.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'style.css', LF will be replaced by CRLF the next time Git touches it
```

Os avisos não são erro (aula 45) e podem não aparecer.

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

7. Registre o commit e envie (aula 46). No `git remote add`, use o **seu** usuário:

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

Se for o primeiro envio neste computador, o login é feito pelo navegador, como na aula 46 **(conferir no laboratório)**.

8. Atualize a página do repositório no GitHub: os quatro arquivos estão lá.

### Parte 4 · Ligar o GitHub Pages

9. Na página do repositório `meu-curriculo`, abra **Settings** (configurações) **(conferir na tela)**.
10. No menu da esquerda, clique em **Pages** **(conferir na tela)**.
11. Em **Build and deployment**, no campo **Source**, escolha **Deploy from a branch** **(conferir na tela)**.
12. Em **Branch**, escolha **main** e a pasta **/ (root)**, e clique em **Save** **(conferir na tela)**.
13. Espere a publicação. Pode levar **alguns minutos** **(conferir no laboratório)**. Atualize a página de configurações do Pages (`F5`) de tempos em tempos: quando o site estiver no ar, aparece uma mensagem com o endereço e um botão para visitar o site **(conferir na tela)**.

### Parte 5 · Acessar

14. Abra o endereço do seu site. O formato é este **(conferir no laboratório)**:

```text
https://SEU-USUARIO.github.io/meu-curriculo/
```

15. Confira a página publicada:
    - o seu nome, o objetivo, a formação, os cursos e as habilidades aparecem;
    - os três botões funcionam;
    - o console (`F12`) não mostra erro.
16. Abra o mesmo endereço no celular: a página funciona em qualquer aparelho com internet.

### Parte 6 · Atualizar o site

17. Mude algo no seu currículo (por exemplo, acrescente uma habilidade), salve e teste no computador.
18. Envie a mudança com o ciclo do módulo 09:

```bash
git add .
```

```text
warning: in the working copy of 'script.js', LF will be replaced by CRLF the next time Git touches it
```

(O aviso pode não aparecer; está certo das duas formas.)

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

19. Espere alguns minutos e atualize a página publicada: a mudança aparece **(conferir no laboratório)**. Se a página antiga continuar aparecendo, atualize com `Ctrl + F5`.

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

O computador do laboratório é usado por outras turmas. No fim da aula:

1. **Saia da sua conta do GitHub no navegador** (menu da sua foto, no canto da tela, opção de sair) **(conferir na tela)**. Se o navegador oferecer para salvar a senha, recuse.
2. **Apague o seu nome e o seu e-mail do Git** neste computador:

```bash
git config --global --unset user.name
git config --global --unset user.email
```

3. **Apague o login do GitHub guardado pelo Git:**

```bash
printf "protocol=https\nhost=github.com\n\n" | git credential reject
```

   Esse comando não mostra nada na tela. Outra forma: no Windows, abra o **Gerenciador de Credenciais**, em **Credenciais do Windows**, e remova a credencial que tem `git:https://github.com` no nome **(conferir na tela)** **(conferir no laboratório)**.
