# Aula 44 – Git no VS Code

**Módulo 09 · Git e GitHub**

## Objetivo

Preparar a pasta do projeto, abri-la no VS Code e usar o Git Bash **dentro** do VS Code, já na pasta certa.

## Conceito

- O VS Code tem um **terminal integrado**: uma janela de comandos na parte de baixo, que já abre **dentro da pasta** que está aberta no VS Code. Assim você não precisa navegar até a pasta com comandos.
- O terminal integrado pode ser o **Git Bash**. É o que vamos usar nas próximas aulas.
- O VS Code também mostra o Git de forma visual, no painel de **controle de código-fonte** (*Source Control*) **(conferir na tela)**. Nesta disciplina, vamos digitar os comandos no terminal, para entender cada passo; o painel serve para **acompanhar**.

## Passo a passo

### Parte 1 · Preparar a pasta do projeto

1. Escolha a pasta de uma aula que você já fez, por exemplo `aula-34-funcoes-com-parametros`.
2. **Copie** essa pasta para a **Área de Trabalho** e renomeie a cópia para `meu-projeto` (sem espaços e sem acentos).
3. Confira: dentro de `meu-projeto` estão os arquivos `README.md`, `index.html`, `script.js` e `style.css`.

### Parte 2 · Abrir no VS Code com o Git Bash

1. No VS Code, abra a pasta: menu **Arquivo**, opção **Abrir Pasta** (*File > Open Folder*), e escolha `meu-projeto` **(conferir na tela)**.
2. Abra o terminal integrado: menu **Terminal**, opção **Novo Terminal** (*Terminal > New Terminal*) **(conferir na tela)**.
3. O terminal abre na parte de baixo. Se ele não for o Git Bash, use a setinha ao lado do **+** do terminal e escolha **Git Bash** **(conferir na tela)**. Para deixar o Git Bash como padrão, a mesma setinha tem uma opção para escolher o perfil padrão **(conferir na tela)**.
4. No terminal, confira em que pasta você está:

```bash
pwd
```

Saída esperada (o começo muda conforme o computador e o usuário):

```text
/c/Users/aluno/Desktop/meu-projeto
```

O Git Bash mostra os caminhos com `/` e com `/c/` no lugar de `C:\`. O importante é terminar em `meu-projeto`.

> Se a Área de Trabalho estiver dentro do OneDrive, o caminho pode ter `OneDrive` no meio **(conferir no laboratório)**. Não tem problema.

5. Confira se o Git funciona dentro do VS Code:

```bash
git --version
```

```text
git version 2.47.1.windows.1
```

6. Confira se o nome e o e-mail do Git são os seus (aula 43):

```bash
git config --global user.name
```

```text
Ana Souza
```

### Parte 3 · Conhecer o painel do Git

1. Na barra lateral esquerda do VS Code, procure o ícone de **controle de código-fonte** (parece um galho com bolinhas) **(conferir na tela)**.
2. Por enquanto, ele deve oferecer para **inicializar um repositório**. Não clique: vamos fazer isso pelo terminal, com `git init`, na próxima aula.
3. Depois da aula 45, os arquivos aparecem nesse painel com letras ao lado: **U** (*untracked*, ainda não acompanhado), **A** (*added*, adicionado) e **M** (*modified*, modificado) **(conferir na tela)**.

## Resultado esperado

- A pasta `meu-projeto` está na Área de Trabalho, com os quatro arquivos, aberta no VS Code.
- O terminal integrado é o Git Bash e `pwd` termina em `meu-projeto`.
- `git --version` funciona dentro do VS Code.

## Erros mais comuns

| O que acontece | O que fazer |
|---|---|
| `pwd` não termina em `meu-projeto` | O VS Code está com outra pasta aberta. Abra a pasta `meu-projeto` (Arquivo, Abrir Pasta). |
| O terminal mostra `PS C:\...>` | É o PowerShell, não o Git Bash. Troque pela setinha ao lado do **+**. |
| Não aparece a opção Git Bash no terminal | Feche e abra o VS Code depois de instalar o Git. Se continuar, avise o professor **(conferir no laboratório)**. |
| A pasta tem um espaço no nome (`meu projeto`) | Renomeie para `meu-projeto`. Espaços nos nomes complicam os comandos no terminal. |
