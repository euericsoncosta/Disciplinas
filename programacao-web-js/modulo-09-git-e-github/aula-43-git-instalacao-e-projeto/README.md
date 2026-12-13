# Aula 43 – Conferindo o Git e criando um projeto no GitHub

**Módulo 09 · Git e GitHub**

## Objetivo

Conferir que o Git está instalado, configurar o seu nome e o seu e-mail no Git e criar o primeiro repositório, vazio, no GitHub.

## Conceito

- O **Git** é um programa que roda no terminal. Antes de usar, é preciso saber se ele está instalado.
- Antes do primeiro uso, o Git precisa saber **quem você é**: nome e e-mail. Eles aparecem em cada commit que você fizer. Use o **mesmo e-mail da sua conta do GitHub**.
- **Repositório no GitHub:** um "lugar" no site para receber os arquivos do seu projeto. Nesta aula, vamos criá-lo **vazio**; os arquivos serão enviados na aula 46.

## Passo a passo

### Parte 1 · Abrir o terminal e conferir o Git

1. Abra o programa **Terminal** (menu do Linux Mint, ou as teclas `Ctrl + Alt + T`) **(conferir na tela)**. Aparece uma janela com uma linha que termina em `$`, esperando um comando.
2. Digite o comando abaixo e aperte `Enter`:

```bash
git --version
```

Saída esperada (os números da versão podem ser outros):

```text
git version 2.34.1
```

3. Se aparecer uma mensagem dizendo que o comando `git` não foi encontrado (algo como `Command 'git' not found, but can be installed with: sudo apt install git`) **(conferir na tela)**, o Git **não está instalado** nesta máquina. Para instalar é preciso ser administrador (`sudo`), e o aluno não é. **Chame o professor**: no laboratório, ele deixa o Git instalado antes da aula **(conferir no laboratório)**. Em um computador seu, em casa, o comando é `sudo apt install git`.

### Parte 2 · Configurar nome, e-mail e editor

Troque pelos seus dados, mantendo as aspas. Use o **mesmo e-mail** da conta do GitHub:

```bash
git config --global user.name "Ana Souza"
git config --global user.email "ana.souza@exemplo.com"
git config --global init.defaultBranch main
git config --global core.editor nano
```

Esses comandos não mostram nada na tela quando dão certo. A última linha escolhe o **nano** como editor do Git: se algum dia o Git abrir um editor sem você pedir, será o nano, que mostra no rodapé como sair (veja a aula 46).

Confira o que foi gravado:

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

> **E-mail público:** o e-mail que você configurou aparece em cada commit, e os commits enviados para um repositório público do GitHub podem ser vistos por qualquer pessoa. O GitHub oferece uma opção de **manter o e-mail privado**, que dá um endereço substituto para usar no `user.email` **(conferir na tela)**. Use um e-mail que você não se importe de mostrar, ou essa opção.

> **Computador compartilhado:** o `--global` grava a configuração no seu usuário do Linux. No laboratório, esse usuário pode ser o mesmo de outras turmas da mesma série **(conferir no laboratório)**, então **confira o nome e o e-mail no começo de toda aula** com os dois comandos acima e, no fim da aula, apague (veja o final deste README).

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
| `Command 'git' not found` | O Git não está instalado. Chame o professor: a instalação precisa de administrador. |
| `git config --global user.name` mostra o nome de outro aluno | Alguém usou o computador antes e não apagou. Configure de novo com os seus dados. |
| O nome aparece cortado (só `Ana`) | Faltaram as aspas em volta do nome com espaço. |
| Criou o repositório com README sem querer | Apague o repositório nas configurações dele e crie de novo, vazio, ou peça ajuda ao professor. |

## Computador compartilhado: antes de sair

No fim da aula:

1. **Saia da sua conta do GitHub no navegador** (menu da sua foto, no canto da tela, opção de sair) **(conferir na tela)**. Se o navegador oferecer para salvar a senha, **recuse**.
2. **Apague o seu nome e o seu e-mail do Git** nesta máquina:

```bash
git config --global --unset user.name
git config --global --unset user.email
```

   Esses comandos não mostram nada na tela.

O computador do laboratório pode ser usado por outras turmas da mesma série, com a mesma conta de usuário do Linux **(conferir no laboratório)**. Se você esquecer, quem usar o computador depois pode enviar arquivos com o **seu** nome ou para o **seu** GitHub.
