# Aula 25 – Projeto com Vite, componente e JSX

**Módulo 04 · Base do React** · Tipo: roteiro

## Objetivo

Preparar o projeto `app-react` (Vite), entender para que serve cada pasta e **ler** o seu primeiro componente em JSX.

## O que você vai editar nesta aula

| Arquivo | O que fazer |
|---|---|
| `meu-laboratorio/app-react/src/aulas/Aula25.jsx` | só este arquivo: faça as alterações da etapa 4 |
| `src/dados.js` | **não edite**: são os dados dos livros e dos alunos, no mesmo formato que a API devolve |
| `src/estilos.css` | **não edite**: o CSS já está pronto (tabela abaixo) |

Você **não escreve componente do zero** neste módulo: lê, prevê, altera e explica.

## Preparação (uma única vez no módulo)

1. Copie a pasta `app-react` (que está dentro de `modulo-04-base-do-react`) para dentro da sua pasta `meu-laboratorio`, com o gerenciador de arquivos: **copiar** e **colar**.
2. Abra a pasta `meu-laboratorio/app-react` no VS Code (**Arquivo → Abrir Pasta**) **(conferir na tela)** e abra o terminal integrado (**Terminal → Novo Terminal**).
3. Instale as dependências **uma vez só**:

```bash
npm install
```

Ele cria a pasta `node_modules` (não é enviada ao GitHub). A saída termina assim (o tempo varia):

```text
added 19 packages, and audited 20 packages in 7s
```

Nas próximas aulas **não** repita o `npm install`: a pasta continua lá.

4. Ligue o projeto:

```bash
npm run dev
```

O terminal mostra o endereço do projeto (o tempo varia). **Deixe esse terminal aberto** durante a aula toda:

```text
  VITE v8.4.2  ready in 195 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

5. No **Firefox**, abra `http://localhost:5173`. Aparece o menu **Aula 25 ... Aula 30** e a página da aula. Escolha a aula no menu: o endereço muda (`#aula25`), mas não há páginas diferentes: é um único programa.
6. Ao salvar um arquivo no VS Code (`Ctrl + S`), a página atualiza sozinha.

### Para que serve cada pasta

| Pasta ou arquivo | Para que serve | Você edita? |
|---|---|---|
| `index.html` | a única página; tem uma `<div id="raiz">` vazia | não |
| `src/main.jsx` | liga o React à `div` da página | não |
| `src/App.jsx` | o menu de aulas e a escolha de qual aula mostrar | não |
| `src/aulas/` | **um arquivo por aula** | **só o da aula do dia** |
| `src/dados.js` | livros e alunos de exemplo | não |
| `src/estilos.css` | o CSS pronto | não |
| `package.json` | a lista de dependências e dos comandos (`npm run dev`) | não |
| `node_modules/` | as dependências instaladas (muito grande) | não, nunca |

O `Local: http://localhost:5173` é um servidor **do seu computador**: ele só existe enquanto o `npm run dev` está aberto.

## Classes de CSS disponíveis nesta aula

| Classe | O que faz |
|---|---|
| `pagina` | área da página, com margem e largura máxima |
| `titulo` | título grande (`<h1>`) |
| `cartao` | caixa branca com borda (um cartão de livro) |
| `destaque` | fundo amarelado e borda dourada (usada junto com `cartao`) |

## Compare com o que você já conhece

| Você já conhece | Agora no React |
|---|---|
| Programa de uma aula anterior | Componente React |
| `function mostrar(livro) { ... }` devolve um valor com `return` | `function CartaoLivro() { return (...) }` devolve um pedaço de tela, escrito em JSX |
| Template string: `` `Autor: ${livro.autor}` `` | JSX: `<p>Autor: {livro.autor}</p>`: as chaves `{ }` pedem uma expressão JavaScript |
| `import` e `export default` (aula 23) entre arquivos | o mesmo `import` e `export default`: o `App.jsx` importa o `Aula25` deste arquivo |
| HTML escrito em um arquivo `.html` | tags parecidas com HTML dentro do JavaScript; no lugar de `class`, escreva `className` |

## 1. Ler

Abra o arquivo `Aula25.jsx` (pelo VS Code) **sem rodar nada ainda** e leia. Pontos de atenção:

1. A função `CartaoLivro` começa com **letra maiúscula**: é assim que o React sabe que é um componente, e não uma tag HTML.
2. O `return ( ... )` devolve o que vai aparecer na tela. Dentro dele há **uma única tag de fora** (`<div>`): o JSX não aceita duas tags soltas lado a lado.
3. No lugar de `class`, o JSX usa **`className`**.
4. Tudo o que está entre `{ }` é JavaScript: `{livro.titulo}` mostra o título do objeto `livro` (importado de `dados.js`).
5. A função `Aula25` é o componente da página e usa `<CartaoLivro />` como se fosse uma tag. O `export default` deixa o `App.jsx` importá-la.

Os trechos que mais importam:

- `function CartaoLivro()`
- `<div className="cartao">`
- `<h2>{livro.titulo}</h2>`
- `export default function Aula25()`
- `<CartaoLivro />`

## 2. Prever

Responda **por escrito** (no caderno ou em `meu-laboratorio/aula-25-previsoes.md`) **antes de rodar**. Escreva o texto exato que você acha que vai aparecer.

1. Que linhas aparecem dentro do cartão, de cima para baixo?
   Sua previsão: ______________________

2. O que aparece na linha do ano se você trocar `{livro.ano}` por `{livro.ano + 1}`?
   Sua previsão: ______________________

3. O que aparece se você escrever `<p>Autor: livro.autor</p>` (sem as chaves)?
   Sua previsão: ______________________

4. Quantos componentes existem neste arquivo e como se chamam?
   Sua previsão: ______________________

## 3. Rodar e comparar

Com o `npm run dev` ligado, escolha **Aula 25** no menu do Firefox, e **confira cada previsão**. Onde errou, volte ao código e descubra **por que**: é aí que você aprende.

## 4. Alterar

Faça **uma alteração de cada vez**, salve (`Ctrl + S`), veja o resultado na página, e só então passe para a próxima. Se a página quebrar, desfaça a última alteração (`Ctrl + Z`) e leia a mensagem.

1. Troque o texto do `<h1>` para `Meu primeiro componente`.
   **Resultado esperado:** O título da página passa a mostrar `Meu primeiro componente`.

2. Depois da linha do ano, acrescente `<p>Editora: {livro.editora_nome}</p>`.
   **Resultado esperado:** O cartão ganha a linha `Editora: Editora Vento Leste`.

3. No cartão, troque `className="cartao"` por `className="cartao destaque"`.
   **Resultado esperado:** O cartão ganha fundo amarelado e borda dourada (a classe `destaque` é do CSS pronto).

4. Em `Aula25`, escreva `<CartaoLivro />` duas vezes, uma embaixo da outra.
   **Resultado esperado:** O mesmo cartão aparece duas vezes: um componente pode ser usado quantas vezes quiser.

## 5. Explicar

Escreva, **com as suas palavras** (sem copiar do README), a resposta de cada pergunta. Se não conseguir, é sinal de que falta ler esse trecho de novo. Na defesa oral do projeto, você vai fazer exatamente isto: explicar um trecho de código.

1. O que é um componente? Use os dois deste arquivo como exemplo.

2. Para que servem as chaves `{ }` dentro do JSX?

3. Por que se escreve `className` e não `class`?

## Erros comuns

Cada mensagem abaixo foi gerada **no Firefox**, com o código das aulas. A mensagem mostra **o nome que está no código**: se você usar outro nome, a mensagem mostra o seu.

- **`npm error ... Could not read package.json`** (terminal): Rodou `npm run dev` (ou `npm install`) **fora** da pasta `app-react`. Entre nela com `cd app-react` e repita.
- **`Found another Vite dev process for this project at http://localhost:5173/ (PID ...)`** (terminal): O `npm run dev` já está rodando em **outro terminal**. Use o que já está aberto (ou feche o outro com `Ctrl + C`). Nunca deixe dois abertos.
- **`Error: Port 5173 is already in use`** (terminal): Outro programa está usando a porta 5173 (por exemplo, o `npm run dev` de outro projeto). Feche esse programa e rode de novo.
- **`` Invalid DOM property `class`. Did you mean `className`? ``** (console (aviso)): Escreveu `class="cartao"`. Use `className`.
- **`Expected corresponding JSX closing tag for 'p'`** (página e terminal do Vite): Uma tag ficou sem fechar (aqui, `<p>` sem `</p>`). A página mostra uma sobreposição vermelha com o arquivo e a linha.
- **`Adjacent JSX elements must be wrapped in an enclosing tag`** (página e terminal do Vite): Duas tags soltas lado a lado, sem uma tag de fora (ou `<>...</>`) em volta.
- **`<cartaoLivro /> is using incorrect casing. Use PascalCase for React components, or lowercase for HTML elements.`** (console (aviso)): Componente escrito com letra minúscula (`<cartaoLivro />`): o React acha que é uma tag HTML. A página fica sem o cartão.
- **`doesn't provide an export named: 'default'`** (console (erro)): Tirou o `export default` do `Aula25`. O `App.jsx` não consegue importar. A página fica em branco.
- **`o campo some, sem mensagem`** (página): Escreveu o nome do campo errado (`{livro.escritor}`): o valor é `undefined` e o React não mostra nada.

> Dica de leitura: a sobreposição vermelha do Vite mostra o **arquivo, a linha e a coluna** do erro de escrita. Erros de execução aparecem no **Console** do Firefox (`Ctrl + Shift + K`) **(conferir na tela)**.

**Onde isso aparece no projeto (módulo 06):** O cartão de livro que você leu aqui é o primeiro passo das telas de **Alunos** e **Livros** (aulas 37 a 43): cada tela do projeto é um componente, e o `App.jsx` escolhe qual mostrar.
