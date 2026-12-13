# Aula 44 – Git no VS Code

**Módulo 09 · Git e GitHub**

## Objetivo

Preparar a pasta do projeto, abri-la no VS Code e usar o terminal **dentro** do VS Code, já na pasta certa.

## Conceito

- O VS Code tem um **terminal integrado**: uma janela de comandos na parte de baixo, que já abre **dentro da pasta** que está aberta no VS Code. Assim você não precisa navegar até a pasta com comandos.
- No Linux Mint, o terminal integrado é o mesmo tipo de terminal da aula 43 (o **bash**): os comandos são os mesmos.
- O VS Code também mostra o Git de forma visual, no painel de **controle de código-fonte** (*Source Control*) **(conferir na tela)**. Nesta disciplina, vamos digitar os comandos no terminal, para entender cada passo; o painel serve para **acompanhar**.

## Passo a passo

### Parte 1 · Preparar a pasta do projeto

1. Escolha a pasta de uma aula que você já fez, por exemplo `aula-34-funcoes-com-parametros`.
2. No gerenciador de arquivos (**Arquivos**), **copie** essa pasta para a sua **Pasta pessoal** e renomeie a cópia para `meu-projeto` (sem espaços e sem acentos) **(conferir na tela)**.
3. Confira: dentro de `meu-projeto` estão os arquivos `README.md`, `index.html`, `script.js` e `style.css`.

A sua Pasta pessoal fica no seu computador, de uma aula para a outra: a pasta `meu-projeto` continua lá nas aulas 45 e 46.

### Parte 2 · Abrir no VS Code com o terminal

1. No VS Code, abra a pasta: menu **File**, opção **Open Folder** (em português, **Arquivo**, **Abrir Pasta**), e escolha `meu-projeto` **(conferir na tela)**.
2. Abra o terminal integrado: menu **Terminal**, opção **New Terminal** (em português, **Novo Terminal**) **(conferir na tela)**.
3. O terminal abre na parte de baixo, com uma linha que termina em `$`.
4. No terminal, confira em que pasta você está:

```bash
pwd
```

Saída esperada (o começo muda conforme o usuário do computador):

```text
/home/aluno/meu-projeto
```

O importante é terminar em `meu-projeto`.

5. Confira se o Git funciona dentro do VS Code:

```bash
git --version
```

```text
git version 2.34.1
```

6. Confira que o Git da máquina não tem identidade nem login guardados (aula 43):

```bash
git config --global --list
```

```text
init.defaultbranch=main
core.editor=nano
```

### Parte 3 · Conhecer o painel do Git

1. Na barra lateral esquerda do VS Code, procure o ícone de **controle de código-fonte** (parece um galho com bolinhas) **(conferir na tela)**.
2. Por enquanto, ele deve oferecer para **inicializar um repositório**. Não clique: vamos fazer isso pelo terminal, com `git init`, na próxima aula.
3. Depois da aula 45, os arquivos aparecem nesse painel com letras ao lado: **U** (*untracked*, ainda não acompanhado), **A** (*added*, adicionado) e **M** (*modified*, modificado) **(conferir na tela)**.

## Resultado esperado

- A pasta `meu-projeto` está na sua Pasta pessoal, com os quatro arquivos, aberta no VS Code.
- `pwd` termina em `meu-projeto`.
- `git --version` funciona dentro do VS Code.

## Erros mais comuns

| O que acontece | O que fazer |
|---|---|
| `pwd` não termina em `meu-projeto` | O VS Code está com outra pasta aberta. Abra a pasta `meu-projeto` (File, Open Folder). |
| A pasta tem um espaço no nome (`meu projeto`) | Renomeie para `meu-projeto`. Espaços nos nomes complicam os comandos no terminal. |
| `git config --global --list` mostra `user.name`, `user.email` ou `credential.helper`, ou não mostra `init.defaultbranch` | Alguém mexeu no nível global. Apague o que não é seu com `git config --global --unset` e, se faltarem as duas linhas, repita os comandos da aula 43, Parte 2. |
| O VS Code não aparece no menu do computador | Chame o professor: a instalação precisa de administrador **(conferir no laboratório)**. |
