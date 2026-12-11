# Aula 21 – Exercícios

- **Nome:** (seu nome)

Copie o arquivo `exercicio.js` desta pasta para a sua pasta `meu-laboratorio`, com o nome `aula-21.js`, e escreva a sua resposta de cada exercício **embaixo do comentário dele**. Rode com `node aula-21.js` e compare com a **saída esperada**. Dê um nome diferente a cada variável e a cada função: o JavaScript não deixa declarar o mesmo nome duas vezes.

## Exercício 1 – Só os títulos

Use `map` para criar o vetor `titulos` e mostre-o.

Dado:

```js
const livros = [
  { id: 5, titulo: 'Contos do Litoral', autor: 'Joana Prado', ano: 2015, quantidade: 3, disponiveis: 3 },
  { id: 6, titulo: 'O Farol e a Tempestade', autor: 'Miguel Torres', ano: 2017, quantidade: 1, disponiveis: 0 },
  { id: 7, titulo: 'Poemas do Sertão', autor: 'Antônia Ramos', ano: 2012, quantidade: 2, disponiveis: 2 },
  { id: 14, titulo: 'React para Quem Está Começando', autor: 'Tiago Sampaio', ano: 2025, quantidade: 3, disponiveis: 2 },
];
```

Saída esperada:

```text
[
  'Contos do Litoral',
  'O Farol e a Tempestade',
  'Poemas do Sertão',
  'React para Quem Está Começando'
]
```

## Exercício 2 – Só os anos

Use `map` para criar o vetor `anos` (só os números) e mostre-o.

Dado: o mesmo do exercício 1 (já está no seu arquivo).

Saída esperada:

```text
[ 2015, 2017, 2012, 2025 ]
```

## Exercício 3 – Livros recentes

Use `filter` para ficar com os livros de `ano` 2016 ou mais. Mostre quantos são e depois o título de cada um (com `map`).

Dado: o mesmo do exercício 1 (já está no seu arquivo).

Saída esperada:

```text
2
[ 'O Farol e a Tempestade', 'React para Quem Está Começando' ]
```

## Exercício 4 – Alunos de Informática

Mostre o vetor com o nome dos alunos do curso `Informática` (`filter` e depois `map`).

Dado:

```js
const alunos = [
  { id: 1, nome: 'Ana Souza', matricula: '2026001', email: 'ana.souza@exemplo.com', curso: 'Informática', serie: '1º ano' },
  { id: 3, nome: 'Carla Dias', matricula: '2026003', email: null, curso: 'Enfermagem', serie: '1º ano' },
  { id: 4, nome: 'Diego Martins', matricula: '2025004', email: 'diego.martins@exemplo.com', curso: 'Informática', serie: '2º ano' },
  { id: 5, nome: 'Elisa Rocha', matricula: '2025005', email: 'elisa.rocha@exemplo.com', curso: 'Administração', serie: '2º ano' },
  { id: 7, nome: 'Gabriela Pinto', matricula: '2025007', email: 'gabriela.pinto@exemplo.com', curso: 'Informática', serie: '2º ano' },
];
```

Saída esperada:

```text
[ 'Ana Souza', 'Diego Martins', 'Gabriela Pinto' ]
```

## Exercício 5 – Livros com exemplar

Mostre `Com exemplar: N`, onde N é quantos livros têm `disponiveis` maior que 0.

Dado: o mesmo do exercício 1 (já está no seu arquivo).

Saída esperada:

```text
Com exemplar: 3
```

## Exercício 6 – Livros sem exemplar

Mostre o vetor com os títulos dos livros que **não** têm exemplar disponível.

Dado: o mesmo do exercício 1 (já está no seu arquivo).

Saída esperada:

```text
[ 'O Farol e a Tempestade' ]
```

## Exercício 7 – Empréstimos atrasados

Cada empréstimo tem `atrasado` (`true` ou `false`). Mostre `Atrasados: N` e o vetor com os nomes dos alunos atrasados.

Dado:

```js
const emprestimos = [
  { id: 5, aluno_nome: 'Carla Dias', status: 'emprestado', atrasado: false },
  { id: 6, aluno_nome: 'Elisa Rocha', status: 'emprestado', atrasado: false },
  { id: 7, aluno_nome: 'Isabela Freitas', status: 'emprestado', atrasado: true },
  { id: 8, aluno_nome: 'João Batista Melo', status: 'emprestado', atrasado: true },
];
```

Saída esperada:

```text
Atrasados: 2
[ 'Isabela Freitas', 'João Batista Melo' ]
```

## Exercício 8 – Cartões dos alunos

Use `map` para criar um vetor de objetos só com `nome` e `serie`. Mostre-o.

Dado: o mesmo do exercício 4 (já está no seu arquivo).

Saída esperada:

```text
[
  { nome: 'Ana Souza', serie: '1º ano' },
  { nome: 'Carla Dias', serie: '1º ano' },
  { nome: 'Diego Martins', serie: '2º ano' },
  { nome: 'Elisa Rocha', serie: '2º ano' },
  { nome: 'Gabriela Pinto', serie: '2º ano' }
]
```

## Exercício 9 – Cantina: cardápio do dia

Mostre o vetor de textos `NOME - R$ PREÇO` só dos produtos com `quantidade` maior que 0.

Dado:

```js
const produtos = [
  { nome: 'Coxinha', preco: 6, quantidade: 30 },
  { nome: 'Suco', preco: 4, quantidade: 0 },
  { nome: 'Pão de queijo', preco: 3, quantidade: 25 },
];
```

Saída esperada:

```text
[ 'Coxinha - R$ 6', 'Pão de queijo - R$ 3' ]
```

## Exercício 10 – Do map para o for

Reescreva este `map` com um `for` e `push`, para o `titulosDoFor` ter o mesmo conteúdo. Mostre os dois vetores.

Dado: o mesmo do exercício 1 (já está no seu arquivo).

Acrescente:

```js
const titulosDoMap = livros.map((livro) => livro.titulo);
```

Saída esperada:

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
```
