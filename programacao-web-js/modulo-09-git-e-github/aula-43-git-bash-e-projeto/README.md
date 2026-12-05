# Aula 43 – Instalando o Git Bash e criando um projeto no GitHub

**Módulo 09 · Git e GitHub**

## Objetivo

Instalar e configurar o Git Bash no Windows e criar o primeiro repositório, vazio, no GitHub.

## Conceito

- **Git for Windows** é o instalador do Git para Windows. Ele traz o **Git Bash**, o terminal onde vamos digitar os comandos.
- Antes do primeiro uso, o Git precisa saber **quem você é**: nome e e-mail. Eles aparecem em cada commit que você fizer. Use o **mesmo e-mail da sua conta do GitHub**.
- **Repositório no GitHub:** um "lugar" no site para receber os arquivos do seu projeto. Nesta aula, vamos criá-lo **vazio**; os arquivos serão enviados na aula 46.

## Passo a passo

### Parte 1 · Instalar o Git Bash

> No laboratório da escola, o Git pode já estar instalado **(conferir no laboratório)**. Se estiver, pule para "Abrir o Git Bash".

1. Acesse [git-scm.com](https://git-scm.com) e baixe o Git para Windows **(conferir na tela)**.
2. Abra o instalador e avance mantendo as opções **padrão**, com duas exceções, se aparecerem **(conferir na tela)**:
   - na tela sobre o **nome da branch inicial**, escolha a opção de definir o nome e digite `main`;
   - na tela sobre o **editor padrão do Git**, você pode escolher o Visual Studio Code.
3. Termine a instalação.

### Parte 2 · Abrir o Git Bash e configurar

1. Abra o menu Iniciar do Windows, digite **Git Bash** e abra.
2. Confira se o Git está instalado:

```bash
git --version
```

Saída esperada (os números da versão podem ser outros):

```text
git version 2.47.1.windows.1
```

3. Configure o seu nome, o seu e-mail (o **mesmo** da conta do GitHub) e o nome da branch inicial. Troque pelos seus dados, mantendo as aspas:

```bash
git config --global user.name "Ana Souza"
git config --global user.email "ana.souza@exemplo.com"
git config --global init.defaultBranch main
```

Esses comandos não mostram nada na tela quando dão certo.

4. Confira o que foi gravado:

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

> **Computador compartilhado:** o `--global` grava a configuração para o usuário do Windows, e no laboratório esse usuário é o mesmo para todos os alunos. Por isso, **confira o nome e o e-mail no começo de toda aula** com os dois comandos acima e, no fim da aula, apague (veja o final deste README).

### Parte 3 · Criar o repositório no GitHub

1. No navegador, entre na sua conta do GitHub.
2. Procure a opção de **criar um novo repositório** (um botão **+** ou **New**, perto da sua foto ou na lista de repositórios) **(conferir na tela)**.
3. Preencha:
   - **Nome do repositório:** `meu-projeto` (sem espaços e sem acentos);
   - **Descrição:** opcional, por exemplo "Meu primeiro repositório";
   - **Visibilidade:** **Public** (público), para o professor conseguir ver.
4. **Não marque** a opção de adicionar um arquivo README, nem as de `.gitignore` e licença **(conferir na tela)**. O repositório precisa nascer **vazio**; senão, o envio da aula 46 é recusado.
5. Clique no botão de criar o repositório **(conferir na tela)**.
6. O GitHub mostra uma página com instruções e um endereço que termina em `.git`. Copie o endereço **HTTPS**, que tem este formato, e anote:

```text
https://github.com/SEU-USUARIO/meu-projeto.git
```

## Resultado esperado

- `git --version` mostra a versão do Git.
- `git config --global user.name` e `user.email` mostram os seus dados.
- Existe o repositório vazio `meu-projeto` no seu GitHub, e você anotou o endereço HTTPS dele.

## Erros mais comuns

| O que acontece | O que fazer |
|---|---|
| `bash: git: command not found` | O Git não está instalado, ou o terminal foi aberto antes de terminar a instalação. Feche e abra o Git Bash. |
| `git config --global user.name` mostra o nome de outro aluno | Alguém usou o computador antes e não apagou. Configure de novo com os seus dados. |
| O nome aparece cortado (só `Ana`) | Faltaram as aspas em volta do nome com espaço. |
| Criou o repositório com README sem querer | Apague o repositório nas configurações dele e crie de novo, vazio, ou peça ajuda ao professor. |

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
