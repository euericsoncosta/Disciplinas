# Aula 21 – `map` e `filter`

**Módulo 03 · JavaScript moderno** · Tipo: aula

## Objetivo

Transformar um vetor em outro com o **`map`** e escolher itens com o **`filter`**, comparando cada um com o `for` que você já conhece, e encadear os dois.

## O que você vai editar nesta aula

| Arquivo | O que fazer |
|---|---|
| `aquecimento.js` | só leitura e execução: veja o aquecimento abaixo |
| `exercicio.js` | copie para `meu-laboratorio/aula-21.js` e escreva as respostas; as saídas esperadas estão no [`exercicio.md`](exercicio.md) |

## Aquecimento (5 minutos)

Abra o `aquecimento.js` desta pasta. **Antes de rodar**, escreva no caderno o que cada
`console.log` mostra. Depois rode `node aquecimento.js` e compare. Se errou, volte à
[ficha de revisão](../aula-19-revisao-funcoes-vetores-objetos/ficha-de-revisao.md).

## 1. `map`: um vetor novo, item por item

Muitas vezes você tem um vetor de objetos (os livros da API) e precisa de **outro vetor**, com uma
coisa de cada item: só os títulos, por exemplo. Do jeito que você já conhece, é um `for` com `push`.
O **`map`** faz o mesmo em uma linha: chama a **sua função** (a arrow function da aula 20) para cada
item e junta os resultados em um **vetor novo**, do mesmo tamanho.

**`exemplo-01-for-e-map.js`**

```js
const livros = [
  { id: 5, titulo: 'Contos do Litoral', autor: 'Joana Prado', ano: 2015, quantidade: 3, disponiveis: 3 },
  { id: 6, titulo: 'O Farol e a Tempestade', autor: 'Miguel Torres', ano: 2017, quantidade: 1, disponiveis: 0 },
  { id: 7, titulo: 'Poemas do Sertão', autor: 'Antônia Ramos', ano: 2012, quantidade: 2, disponiveis: 2 },
  { id: 14, titulo: 'React para Quem Está Começando', autor: 'Tiago Sampaio', ano: 2025, quantidade: 3, disponiveis: 2 },
];

// do jeito que você já conhece
const titulosFor = [];
for (let i = 0; i < livros.length; i++) {
  titulosFor.push(livros[i].titulo);
}

// com map
const titulosMap = livros.map((livro) => livro.titulo);

console.log(titulosFor);
console.log(titulosMap);

// o map pode devolver qualquer coisa de cada item: números, textos, objetos
console.log(livros.map((livro) => livro.ano));
console.log(livros.map((livro) => ({ id: livro.id, rotulo: `${livro.titulo} (${livro.ano})` })));
```

```bash
node exemplo-01-for-e-map.js
```

```text
[
  'Contos do Litoral',
  'O Farol e a Tempestade',
  'Poemas do Sertão',
  'React para Quem Está Começando'
]
[
  'Contos do Litoral',
  'O Farol e a Tempestade',
  'Poemas do Sertão',
  'React para Quem Está Começando'
]
[ 2015, 2017, 2012, 2025 ]
[
  { id: 5, rotulo: 'Contos do Litoral (2015)' },
  { id: 6, rotulo: 'O Farol e a Tempestade (2017)' },
  { id: 7, rotulo: 'Poemas do Sertão (2012)' },
  { id: 14, rotulo: 'React para Quem Está Começando (2025)' }
]
```

Compare:

| | `for` + `push` | `map` |
|---|---|---|
| o vetor novo | você cria vazio (`[]`) | o `map` cria |
| a repetição | você escreve o `for` e o índice `i` | o `map` percorre sozinho |
| o item atual | `livros[i]` | o parâmetro da função (`livro`) |
| o que vai para o vetor novo | o que você passa no `push` | o que a função **devolve** |

**O vetor original não muda**: `livros` continua com os mesmos 4 livros. E o `map` sempre devolve
um vetor com o **mesmo número de itens** do original.

## 2. `filter`: só os itens que passam

O **`filter`** também chama a sua função para cada item, mas a função responde **`true` ou `false`**
("este item entra?"). O vetor novo tem só os itens para os quais deu `true`: pode ser menor, ou até vazio.

**`exemplo-02-for-e-filter.js`**

```js
const livros = [
  { id: 5, titulo: 'Contos do Litoral', autor: 'Joana Prado', ano: 2015, quantidade: 3, disponiveis: 3 },
  { id: 6, titulo: 'O Farol e a Tempestade', autor: 'Miguel Torres', ano: 2017, quantidade: 1, disponiveis: 0 },
  { id: 7, titulo: 'Poemas do Sertão', autor: 'Antônia Ramos', ano: 2012, quantidade: 2, disponiveis: 2 },
  { id: 14, titulo: 'React para Quem Está Começando', autor: 'Tiago Sampaio', ano: 2025, quantidade: 3, disponiveis: 2 },
];

// do jeito que você já conhece
const comExemplarFor = [];
for (let i = 0; i < livros.length; i++) {
  if (livros[i].disponiveis > 0) {
    comExemplarFor.push(livros[i]);
  }
}

// com filter
const comExemplar = livros.filter((livro) => livro.disponiveis > 0);

console.log(comExemplarFor.length);
console.log(comExemplar.length);
console.log(livros.length);
```

```bash
node exemplo-02-for-e-filter.js
```

```text
3
3
4
```

| | `for` + `if` + `push` | `filter` |
|---|---|---|
| a condição | o `if` dentro do `for` | o que a função devolve (`true` ou `false`) |
| o item atual | `livros[i]` | o parâmetro (`livro`) |
| o vetor novo | você cria e faz o `push` | o `filter` cria |

Os itens do vetor novo são os **mesmos objetos** do original, sem mudança.

## 3. Encadear: `filter` e depois `map`

Como `filter` e `map` devolvem vetores, dá para chamar um em cima do outro: primeiro **escolhe**,
depois **transforma**. Leia da esquerda para a direita.

**`exemplo-03-encadeando.js`**

```js
const alunos = [
  { id: 1, nome: 'Ana Souza', matricula: '2026001', email: 'ana.souza@exemplo.com', curso: 'Informática', serie: '1º ano' },
  { id: 3, nome: 'Carla Dias', matricula: '2026003', email: null, curso: 'Enfermagem', serie: '1º ano' },
  { id: 4, nome: 'Diego Martins', matricula: '2025004', email: 'diego.martins@exemplo.com', curso: 'Informática', serie: '2º ano' },
  { id: 5, nome: 'Elisa Rocha', matricula: '2025005', email: 'elisa.rocha@exemplo.com', curso: 'Administração', serie: '2º ano' },
  { id: 7, nome: 'Gabriela Pinto', matricula: '2025007', email: 'gabriela.pinto@exemplo.com', curso: 'Informática', serie: '2º ano' },
];

const nomesInformatica = alunos
  .filter((aluno) => aluno.curso === 'Informática')
  .map((aluno) => aluno.nome);

console.log(nomesInformatica);
console.log(nomesInformatica.length);

const semEmail = alunos.filter((aluno) => aluno.email === null).map((aluno) => aluno.nome);
console.log(semEmail);
```

```bash
node exemplo-03-encadeando.js
```

```text
[ 'Ana Souza', 'Diego Martins', 'Gabriela Pinto' ]
3
[ 'Carla Dias' ]
```

## Exercícios

Siga o [`exercicio.md`](exercicio.md). Copie o `exercicio.js` para a `meu-laboratorio` com o nome `aula-21.js`.
Os resultados são vetores; o `console.log` mostra o vetor inteiro, entre colchetes.

## Erros comuns

| O que aparece | Causa | O que fazer |
|---|---|---|
| `TypeError: livros.map is not a function` | `map` é só de vetor; `livros` aqui não é um vetor (é um objeto) | confira com `console.log(livros)` se tem `[ ]` em volta |
| o `filter` devolve `[]` (vetor vazio) | arrow function com chaves e sem `return`: `(l) => { l.ano > 2016 }` | escreva `return` ou tire as chaves |
| o `map` devolve `[ undefined, undefined ]` | a mesma causa: chaves sem `return` na função do `map` | escreva `return` ou tire as chaves |
| o `filter` devolveu todos os itens | a função do `filter` devolve o item (sempre "verdadeiro"), e não uma comparação | devolva uma comparação: `(livro) => livro.ano > 2016` |

## Confira

- [ ] Você transformou um vetor de objetos em um vetor de textos com `map`.
- [ ] Você escolheu itens de um vetor com `filter`.
- [ ] Você encadeou `filter` e `map`.
- [ ] Você sabe que `map` e `filter` **não mudam** o vetor original.
- [ ] Você sabe o que acontece quando a arrow function tem chaves e não tem `return`.

**Onde isso aparece no React:** a lista de livros que aparece na tela é um `map` (cada livro do vetor vira um item da página, aula 29); o `filter` aparece na busca e na hora de tirar um item da lista (aulas 30 e 40).

Próxima aula: aula 22, desestruturação e spread.
