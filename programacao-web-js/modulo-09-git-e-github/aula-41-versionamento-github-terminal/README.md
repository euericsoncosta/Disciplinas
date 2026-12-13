# Aula 41 – Sistemas de versionamento, GitHub e terminal

**Módulo 09 · Git e GitHub**

## Objetivo

Entender o que é um sistema de controle de versões, para que servem o Git, o GitHub e o terminal, e conhecer as palavras que serão usadas no resto do módulo.

## Conceito

### O problema

Quem nunca salvou arquivos assim?

```text
trabalho.docx
trabalho-final.docx
trabalho-final-agora-vai.docx
trabalho-final-corrigido-professor.docx
```

Fica difícil saber qual é a versão certa, o que mudou de uma para outra e como voltar atrás. Em programação é pior: um projeto tem muitos arquivos, e às vezes várias pessoas mexendo neles ao mesmo tempo.

### Sistema de controle de versões

É um programa que guarda o **histórico** de um projeto. A cada etapa importante, você registra uma "foto" dos arquivos com uma mensagem explicando o que mudou. Com isso:

- dá para ver **o que mudou, quando e por quem**;
- dá para **voltar** a uma versão anterior se algo quebrar;
- várias pessoas podem **trabalhar no mesmo projeto** sem uma apagar o trabalho da outra;
- o projeto fica com uma **cópia de segurança** fora do seu computador.

### Git, GitHub e terminal

| Nome | O que é | Onde fica |
|---|---|---|
| **Git** | O programa de controle de versões. Registra o histórico do projeto. | No seu computador |
| **GitHub** | Um site que guarda projetos do Git na internet, para ter cópia de segurança, compartilhar e trabalhar em equipe. É também um "portfólio" de quem programa. | Na internet ([github.com](https://github.com)) |
| **Terminal** | A janela onde você digita comandos em vez de clicar. No Linux Mint, é o programa **Terminal**; o VS Code também tem um terminal dentro dele. O Git é usado por comandos digitados aqui. | No seu computador |

Git e GitHub são coisas diferentes: o **Git** funciona sem internet, no seu computador; o **GitHub** é um dos sites onde você pode guardar o que o Git registrou.

### Palavras do módulo

| Palavra | Significado |
|---|---|
| **Repositório** | A pasta do projeto controlada pelo Git, com todo o histórico. |
| **Commit** | Uma "foto" registrada do projeto, com uma mensagem dizendo o que mudou. |
| **Remoto** | A cópia do repositório que fica no GitHub. |
| **Push** | Enviar os commits do seu computador para o remoto (GitHub). |
| **Token** | Um "código de acesso" que o GitHub gera para você, usado no lugar da senha quando o Git envia arquivos. Na aula 46, você cria um com prazo curto e só para um repositório. |
| **Terminal** | Janela onde você digita comandos em vez de clicar. |

### Como vai ser o módulo

1. **Aula 42:** criar a conta no GitHub.
2. **Aula 43:** conferir o Git no terminal, configurar nome e e-mail e criar o primeiro repositório no GitHub.
3. **Aula 44:** preparar a pasta do projeto e usar o terminal do VS Code com o Git.
4. **Aulas 45 e 46:** registrar o projeto com o Git (`git init`, `git status`, `git add`, `git commit`) e enviar para o GitHub (`git remote`, `git push`).
5. **Aulas 47 e 48:** atividade e correção: enviar uma atividade sua para o seu GitHub.

## Passo a passo

Esta aula não tem código. No caderno:

1. Explique com suas palavras a diferença entre **Git** e **GitHub**.
2. Escreva o significado de **repositório**, **commit** e **push**.
3. Dê um exemplo de situação, na escola ou fora dela, em que ter o histórico de versões de um arquivo teria ajudado.

## Resultado esperado

Ao fim da aula, você sabe explicar para que servem o Git, o GitHub e o terminal, e reconhece as palavras repositório, commit, remoto, push e token.
