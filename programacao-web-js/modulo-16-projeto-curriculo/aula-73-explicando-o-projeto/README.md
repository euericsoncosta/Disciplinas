# Aula 73 – Projeto Currículo: apresentação, obter o projeto e abrir no VS Code

**Módulo 16 · Projeto Currículo**

## Objetivo

Conhecer o projeto Currículo, baixar a pasta do projeto, guardar uma cópia sua e abri-la no VS Code. Ver como a página é montada e o plano das duas atividades (aulas 74 e 75).

## O projeto

Uma página de currículo, com nome, objetivo, formação, cursos e habilidades. O HTML e o CSS estão prontos, com as áreas de conteúdo **vazias**, cada uma com um `id` ou uma classe. Quem preenche é o JavaScript, lendo um objeto `curriculo`:

```js
let curriculo = {
  nome: "",
  objetivo: "",
  formacao: [],
  cursos: [],
  habilidades: []
};
```

`nome` e `objetivo` são textos; `formacao`, `cursos` e `habilidades` são **vetores**, um texto para cada item (módulos 10 e 11).

No módulo 17, esta página vai para a internet, no GitHub Pages: será o seu currículo on-line.

> **⚠️ Privacidade: leia antes de preencher.**
> Esta página vai ser **publicada na internet** no módulo 17: qualquer pessoa com o link poderá ver.
>
> - **Não coloque:** telefone, endereço, CPF ou outro documento, data de nascimento completa, nem foto.
> - **Bastam:** nome e sobrenome, cidade, curso e escola.
> - **E-mail:** só se for de uso escolar ou profissional (nunca o pessoal).
>
> O exemplo deste material usa uma **pessoa fictícia**, Lia Nogueira Campos.

## Obter o projeto

O projeto está na pasta [`projeto-curriculo`](../projeto-curriculo/), dentro de `programacao-web-js/modulo-16-projeto-curriculo`.

1. Abra a página do repositório da disciplina no GitHub.
2. Clique no botão verde **Code** e depois em **Download ZIP** **(conferir na tela)**. O GitHub baixa o repositório inteiro num arquivo `.zip`: não há botão para baixar uma pasta só.
3. No gerenciador de arquivos do Linux Mint, abra a pasta **Downloads**, clique com o botão direito no `.zip` e escolha **Extrair aqui** **(conferir na tela)**.
4. Entre em `programacao-web-js/modulo-16-projeto-curriculo` e **copie** a pasta `projeto-curriculo` (clique nela e use `Ctrl + C`) para a sua **pasta de trabalho**, a mesma onde está o material da disciplina (entre nela e use `Ctrl + V`).
5. Renomeie a cópia para `meu-curriculo` (clique nela e aperte `F2`) **(conferir na tela)**.

A partir daqui, você trabalha **só** na pasta `meu-curriculo`, nas aulas 74 e 75 e no módulo 17. É a única cópia do projeto: não copie de novo em outra aula. Como você usa sempre o mesmo computador, a pasta continua lá de uma aula para a outra. De vez em quando, guarde uma **cópia de segurança** (no seu GitHub, como no módulo 09, ou num pendrive).

**Por que copiar?** Diferente do projeto de cadastro (módulo 15), este projeto vira um repositório **seu** no GitHub, no módulo 17. Por isso ele sai da pasta da disciplina e ganha um nome próprio.

## Abrir no VS Code

1. No VS Code: menu **File → Open Folder** (ou **Arquivo → Abrir Pasta**, se estiver em português) e escolha a pasta `meu-curriculo` **(conferir na tela)**.
2. No painel da esquerda aparecem os quatro arquivos: `index.html`, `style.css`, `script.js` e `README.md`.
3. Abra o `index.html` no navegador (dois cliques no arquivo) e o console (`F12`).

Confira: a página abre **sem erro** no console, com os títulos das seções, mas sem nome e sem conteúdo. Os botões da barra ainda não fazem nada.

## A página

| Parte | id ou classe | O que mostra |
|---|---|---|
| Nome | `nomePessoa` | `curriculo.nome` |
| Objetivo | `textoObjetivo` | `curriculo.objetivo` |
| Formação | `listaFormacao` | `curriculo.formacao`, um item por linha |
| Cursos | `listaCursos` | `curriculo.cursos`, um item por linha |
| Habilidades | itens com a classe `habilidade` (8 itens) | `curriculo.habilidades`, um por item; item vazio não aparece |
| Habilidade em destaque | `habilidadeEmDestaque` | o texto do destaque (parte 2) |
| Seções da formação e dos cursos | `secaoFormacao`, `secaoCursos`, ambas com a classe `secao-detalhe` | somem no modo resumo (parte 2) |
| Botões | `botaoTema`, `botaoResumo`, `botaoDestaque` | ganham função na parte 2 |

O `style.css` do projeto já tem as classes que o JavaScript vai ligar e desligar: `tema-escuro` (no `body`), `escondido` e `destaque` (num item de habilidade).

## O plano

**Parte 1 · aula 74:** os dados na página.

1. Preencher o objeto `curriculo` com os seus dados.
2. Escrever o nome e o objetivo com `querySelector` e `textContent`.
3. Escrever a formação e os cursos, um por linha, com `for of`.
4. Escrever cada habilidade no seu item.

**Parte 2 · aula 75:** eventos e classes.

6. Botão de tema claro e escuro.
7. Botão para mostrar e esconder as seções de detalhe.
8. Botão para destacar uma habilidade de cada vez.

## Passo a passo

1. Baixe o projeto e crie a sua pasta `meu-curriculo` (seção **Obter o projeto**).
2. Abra a pasta no VS Code e o `index.html` no navegador, com o console aberto.
3. Leia os comentários do `script.js`: eles são o enunciado das próximas aulas.
4. Ache no `index.html` cada `id` e classe da tabela **A página**.
5. Anote, num papel, o que você vai pôr em cada campo do currículo, seguindo as regras de **privacidade**.

## Resultado esperado

A pasta `meu-curriculo` aberta no VS Code; a página aberta no navegador, sem erro no console, só com os títulos das seções.
