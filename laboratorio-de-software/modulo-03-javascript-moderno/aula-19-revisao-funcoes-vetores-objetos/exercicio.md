# Aula 19 – Exercícios

- **Nome:** (seu nome)

Copie o arquivo `exercicio.js` desta pasta para a sua pasta `meu-laboratorio`, com o nome `aula-19.js`, e escreva a sua resposta de cada exercício **embaixo do comentário dele**. Rode com `node aula-19.js` e compare com a **saída esperada**. Dê um nome diferente a cada variável e a cada função: o JavaScript não deixa declarar o mesmo nome duas vezes.

## Exercício 1 – Calcular os disponíveis

Escreva a função `calcularDisponiveis(quantidade, emprestados)` que **devolve** a diferença. Mostre o resultado para (4, 3) e para (2, 2).

Saída esperada:

```text
1
0
```

## Exercício 2 – Boas-vindas

Escreva a função `boasVindas(nome)` que devolve `Olá, NOME!`. Mostre para `Ana Souza` e `Bruno Lima`.

Saída esperada:

```text
Olá, Ana Souza!
Olá, Bruno Lima!
```

## Exercício 3 – Faixa do livro

Escreva `faixaDoLivro(ano)`: devolve `Antigo` (antes de 2000), `Normal` (2000 a 2019) ou `Novo` (2020 em diante). Mostre para 1990, 2012 e 2024.

Saída esperada:

```text
Antigo
Normal
Novo
```

## Exercício 4 – Primeiro, último e quantos

Mostre o primeiro título, o último título e quantos títulos o vetor tem.

Dado:

```js
const acervo = ['Contos do Litoral', 'Poemas do Sertão', 'Histórias da Jangada'];
```

Saída esperada:

```text
Contos do Litoral
Histórias da Jangada
3
```

## Exercício 5 – Acrescentar um título

Acrescente `Atlas do Ceará Imaginário` ao vetor e mostre quantos títulos ele tem agora.

Dado:

```js
const estante = ['Contos do Litoral', 'Poemas do Sertão'];
```

Saída esperada:

```text
3
```

## Exercício 6 – Os cursos

Com um `for`, mostre cada curso no formato `Curso: NOME`.

Dado:

```js
const cursos = ['Informática', 'Enfermagem', 'Administração'];
```

Saída esperada:

```text
Curso: Informática
Curso: Enfermagem
Curso: Administração
```

## Exercício 7 – O vetor tem o valor?

Mostre se o vetor tem `Enfermagem` e se tem `Direito`.

Dado:

```js
const ofertados = ['Informática', 'Enfermagem', 'Administração'];
```

Saída esperada:

```text
true
false
```

## Exercício 8 – Um aluno

Mostre `NOME - CURSO` do aluno, usando o ponto.

Dado:

```js
const bruno = { id: 2, nome: 'Bruno Lima', matricula: '2026002', curso: 'Informática', serie: '1º ano' };
```

Saída esperada:

```text
Bruno Lima - Informática
```

## Exercício 9 – Mudar a série

O aluno passou de ano. Mude a `serie` para `2º ano` e mostre a nova série.

Dado:

```js
const carla = { id: 3, nome: 'Carla Dias', matricula: '2026003', curso: 'Enfermagem', serie: '1º ano' };
```

Saída esperada:

```text
2º ano
```

## Exercício 10 – Lista de livros

Com um `for`, mostre cada livro no formato `TÍTULO (ANO)`.

Dado:

```js
const livros = [
  { id: 5, titulo: 'Contos do Litoral', ano: 2015, quantidade: 3, disponiveis: 3 },
  { id: 6, titulo: 'O Farol e a Tempestade', ano: 2017, quantidade: 1, disponiveis: 0 },
  { id: 7, titulo: 'Poemas do Sertão', ano: 2012, quantidade: 2, disponiveis: 2 },
];
```

Saída esperada:

```text
Contos do Litoral (2015)
O Farol e a Tempestade (2017)
Poemas do Sertão (2012)
```

## Exercício 11 – Total de exemplares

Some a `quantidade` de todos os livros e mostre `Exemplares no acervo: N`.

Dado: o mesmo do exercício 10 (já está no seu arquivo).

Saída esperada:

```text
Exemplares no acervo: 6
```

## Exercício 12 – O livro mais antigo

Escreva a função `maisAntigo(lista)` que **devolve o objeto** do livro de menor `ano`. Mostre `Mais antigo: TÍTULO (ANO)`.

Dado: o mesmo do exercício 10 (já está no seu arquivo).

Saída esperada:

```text
Mais antigo: Poemas do Sertão (2012)
```

Dica: Comece com o primeiro livro como "o mais antigo até agora" e compare com os outros.

## Exercício 13 – Cantina: valor do estoque

Cada produto tem `preco` e `quantidade`. Mostre `Valor do estoque: R$ N` (a soma de preço × quantidade de cada produto).

Dado:

```js
const produtos = [
  { nome: 'Coxinha', preco: 6, quantidade: 30 },
  { nome: 'Suco', preco: 4, quantidade: 20 },
  { nome: 'Pão de queijo', preco: 3, quantidade: 25 },
];
```

Saída esperada:

```text
Valor do estoque: R$ 335
```
