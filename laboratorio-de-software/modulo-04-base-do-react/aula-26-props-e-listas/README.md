# Aula 26 – Props e listas: `map` e `key`

**Módulo 04 · Base do React** · Tipo: aula

## Objetivo

Reutilizar um componente com dados diferentes (**props**) e montar uma lista de componentes a partir de um vetor (`map` e `key`).

## O que você vai editar nesta aula

| Arquivo | O que fazer |
|---|---|
| `meu-laboratorio/app-react/src/aulas/Aula26.jsx` | só este arquivo: faça as alterações da etapa 4 |
| `src/dados.js` | **não edite**: são os dados dos livros e dos alunos, no mesmo formato que a API devolve |
| `src/estilos.css` | **não edite**: o CSS já está pronto (tabela abaixo) |

Você **não escreve componente do zero** neste módulo: lê, prevê, altera e explica.

## Antes de começar

O `npm run dev` da aula 25 precisa estar rodando (se o terminal foi fechado, abra a pasta `meu-laboratorio/app-react` no VS Code e rode `npm run dev` de novo). Não rode `npm install` outra vez.

## Classes de CSS disponíveis nesta aula

| Classe | O que faz |
|---|---|
| `pagina` | área da página, com margem e largura máxima |
| `titulo` | título grande (`<h1>`) |
| `subtitulo` | título menor, entre as seções |
| `grade` | organiza os cartões em colunas |
| `cartao` | caixa branca com borda (um cartão de livro) |

## Compare com o que você já conhece

| Você já conhece | Agora no React |
|---|---|
| Função com parâmetros: `function mostrar(titulo, autor)` e a chamada `mostrar("Contos", "Joana")` | Componente com props: `function CartaoLivro({ titulo, autor })` e a chamada `<CartaoLivro titulo="Contos" autor="Joana" />` |
| Desestruturação de parâmetro (aula 22): `function f({ titulo, autor })` | É exatamente o que está na primeira linha do `CartaoLivro`: as props chegam num objeto e são desestruturadas |
| `for` com `push` para montar outro vetor (aula 21) | `livros.map((livro) => ( ... ))` devolve um vetor de cartões |
| `id` de cada objeto da API | `key={livro.id}`: o React usa a `key` para saber qual cartão é qual |

## 1. Ler

Abra o arquivo `Aula26.jsx` (pelo VS Code) **sem rodar nada ainda** e leia. Pontos de atenção:

1. Entre `{ }` na primeira linha do `CartaoLivro` estão os nomes das **props**: `titulo`, `autor` e `disponiveis`.
2. Na chamada, **texto** vai entre aspas (`titulo="Contos do Litoral"`) e **número ou variável** vai entre chaves (`disponiveis={3}`).
3. O `map` roda uma vez para cada livro e **devolve um cartão** para cada um. A seta `=>` é a arrow function da aula 20.
4. A `key` fica no cartão de fora do `map` e precisa ser **única** em cada item: o `id` do livro serve.

Os trechos que mais importam:

- `function CartaoLivro({ titulo, autor, disponiveis })`
- `disponiveis={3}`
- `{livros.map((livro) => (`
- `key={livro.id}`

## 2. Prever

Responda **por escrito** (no caderno ou em `meu-laboratorio/aula-26-previsoes.md`) **antes de rodar**. Escreva o texto exato que você acha que vai aparecer.

1. Quantos cartões aparecem na página, somando os três escritos à mão e os da lista?
   Sua previsão: ______________________

2. O que aparece em `Exemplares disponíveis:` no terceiro cartão escrito à mão (`O Farol e a Tempestade`)?
   Sua previsão: ______________________

3. Se no primeiro cartão escrito à mão você trocar `disponiveis={3}` por `disponiveis={5}`, quantos cartões passam a mostrar `5`?
   Sua previsão: ______________________

4. Se a lista usar `livros.filter((livro) => livro.disponiveis > 0).map(...)`, quantos cartões a lista mostra?
   Sua previsão: ______________________

## 3. Rodar e comparar

Com o `npm run dev` ligado, escolha **Aula 26** no menu do Firefox, e **confira cada previsão**. Onde errou, volte ao código e descubra **por que**: é aí que você aprende.

## 4. Alterar

Faça **uma alteração de cada vez**, salve (`Ctrl + S`), veja o resultado na página, e só então passe para a próxima. Se a página quebrar, desfaça a última alteração (`Ctrl + Z`) e leia a mensagem.

1. Faça o `CartaoLivro` receber também o `ano`: (1) escreva `ano` na lista de props, (2) acrescente `<p>Ano: {ano}</p>` depois da linha do autor e (3) passe `ano={livro.ano}` no cartão da lista.
   **Resultado esperado:** Os cartões da lista mostram `Ano: 2015`, `Ano: 2012` e assim por diante. Os três escritos à mão ficam com `Ano:` vazio, porque ninguém passou o `ano` para eles.

2. Na lista, troque `livros.map(` por `livros.filter((livro) => livro.disponiveis > 0).map(`.
   **Resultado esperado:** A lista passa a mostrar 5 cartões, sem `O Farol e a Tempestade` (que continua só nos cartões escritos à mão).

3. Troque `key={livro.id}` por `key={livro.isbn}`.
   **Resultado esperado:** Nada muda na tela e continua sem aviso no console: o ISBN também é único em cada livro.

4. No terceiro cartão escrito à mão, troque `disponiveis={0}` por `disponiveis={4}`.
   **Resultado esperado:** O cartão passa a mostrar `4` (e só ele).

## 5. Explicar

Escreva, **com as suas palavras** (sem copiar do README), a resposta de cada pergunta. Se não conseguir, é sinal de que falta ler esse trecho de novo. Na defesa oral do projeto, você vai fazer exatamente isto: explicar um trecho de código.

1. O que é uma prop e de onde ela vem?

2. Para que serve a `key` e por que ela precisa ser única?

3. Qual é a diferença entre `titulo="Contos do Litoral"` e `disponiveis={3}`?

## Erros comuns

Cada mensagem abaixo foi gerada **no Firefox**, com o código das aulas. A mensagem mostra **o nome que está no código**: se você usar outro nome, a mensagem mostra o seu.

- **`Each child in a list should have a unique "key" prop.`** (console (aviso)): Faltou a `key` no cartão de dentro do `map`. A lista aparece, mas o React avisa.
- **`ReferenceError: livro is not defined`** (console (erro)): Usou `livro` fora do `map`, onde essa variável não existe. A página fica em branco.
- **`Objects are not valid as a React child (found: object with keys {titulo, autor, disponiveis})`** (console (erro)): A função recebeu as props **sem as chaves** (`function CartaoLivro(titulo, autor, disponiveis)`): `titulo` virou o objeto inteiro das props. A página fica em branco.
- **`o título ou outro campo some, sem mensagem`** (página): O nome da prop na chamada é diferente do nome na função (`nome="..."` em vez de `titulo="..."`). A prop que não chegou vale `undefined`.
- **`a lista fica vazia, sem mensagem`** (página): Usou `{ }` no `map` (`=> {`) em vez de `( )` e esqueceu o `return`: a função não devolve nada.

> Dica de leitura: a sobreposição vermelha do Vite mostra o **arquivo, a linha e a coluna** do erro de escrita. Erros de execução aparecem no **Console** do Firefox (`Ctrl + Shift + K`) **(conferir na tela)**.

**Onde isso aparece no projeto (módulo 06):** A **listagem de alunos** e a **listagem de livros** (aulas 37 e 41) são exatamente isto: um vetor que vem da API, um `map` e um componente de cartão ou de linha com props.
