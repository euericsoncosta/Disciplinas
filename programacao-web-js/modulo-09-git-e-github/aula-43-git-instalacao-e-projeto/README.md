# Aula 43 – Conferindo o Git e criando um projeto no GitHub

**Módulo 09 · Git e GitHub**

## Objetivo

Conferir que o Git está instalado, fazer a configuração básica do Git e criar o primeiro repositório, vazio, no GitHub.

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

### Parte 2 · Configurar o Git

Duas configurações valem para toda a máquina e **não guardam nada seu**: o nome da primeira branch e o editor.

```bash
git config --global init.defaultBranch main
git config --global core.editor nano
```

Não mostram nada na tela quando dão certo. A segunda linha escolhe o **nano** como editor do Git: se algum dia o Git abrir um editor sem você pedir, será o nano, que mostra no rodapé como sair (veja a aula 46).

Confira o que está no nível global:

```bash
git config --global --list
```

```text
init.defaultbranch=main
core.editor=nano
```

> **Seu nome e seu e-mail ficam só no projeto.** Eles são configurados na aula 45, **dentro da pasta do projeto** (sem `--global`). Assim o computador não guarda a sua identidade para a próxima pessoa que o usar. O e-mail aparece em cada commit, e os commits enviados para um repositório público do GitHub podem ser vistos por qualquer pessoa. O GitHub oferece uma opção de **manter o e-mail privado**, que dá um endereço substituto para usar no `user.email` **(conferir na tela)**. Use um e-mail que você não se importe de mostrar, ou essa opção.

> **Computador compartilhado:** no começo de toda aula, repita o `git config --global --list`. Se aparecer `user.name`, `user.email` ou `credential.helper`, alguém configurou no nível global: apague com `git config --global --unset` e o nome que apareceu.

### Parte 3 · Criar o repositório no GitHub

1. Abra uma **janela privativa** do Firefox (`Ctrl + Shift + P`) **(conferir na tela)** e entre na sua conta do GitHub nela.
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

> **Por que o repositório vem antes do token:** o token da aula 46 vale para **um** repositório, que você escolhe numa lista de repositórios que **já existem** no seu GitHub. Por isso o repositório é criado agora, e o token só depois, na aula 46.

## Resultado esperado

- `git --version` mostra a versão do Git.
- `git config --global --list` mostra só `init.defaultbranch=main` e `core.editor=nano`.
- Existe o repositório vazio `meu-projeto` no seu GitHub, e você anotou o endereço HTTPS dele.

## Erros mais comuns

| O que acontece | O que fazer |
|---|---|
| `Command 'git' not found` | O Git não está instalado. Chame o professor: a instalação precisa de administrador. |
| `git config --global --list` mostra `user.name`, `user.email` ou `credential.helper` | Alguém configurou no nível global. Apague com `git config --global --unset` e o nome que apareceu (por exemplo, `user.name`). |
| Criou o repositório com README sem querer | Apague o repositório nas configurações dele e crie de novo, vazio, ou peça ajuda ao professor. |

## Computador compartilhado: antes de sair

No fim da aula, **nesta ordem**:

1. **Feche a janela privativa** do navegador (no Firefox, o **X** da janela, ou `Ctrl + Shift + W`) **(conferir na tela)**. Isso encerra a sua sessão no GitHub.
2. **Confira que o Git da máquina não guarda nada seu.** O seu nome e o seu e-mail ficam **só na pasta do seu projeto** (aula 45), por isso não há o que apagar no Git da máquina. Mas confira o nível global:

```bash
git config --global --list
```

```text
init.defaultbranch=main
core.editor=nano
```

   Só essas linhas (e, no máximo, outras que o professor tenha deixado). Se aparecer `user.name`, `user.email` ou `credential.helper`, apague: por exemplo, `git config --global --unset user.name`. Se o comando disser que o arquivo não existe, também está certo: não há nada guardado.


O computador do laboratório pode ser usado por outras turmas da mesma série, com a mesma conta de usuário do Linux **(conferir no laboratório)**. Se você esquecer, quem usar o computador depois pode ver a sua pasta de trabalho e, se o login não foi encerrado, enviar arquivos para o **seu** GitHub.
