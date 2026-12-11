# Aula 22 – Exercícios

- **Nome:** (seu nome)

Copie o arquivo `exercicio.js` desta pasta para a sua pasta `meu-laboratorio`, com o nome `aula-22.js`, e escreva a sua resposta de cada exercício **embaixo do comentário dele**. Rode com `node aula-22.js` e compare com a **saída esperada**. Dê um nome diferente a cada variável e a cada função: o JavaScript não deixa declarar o mesmo nome duas vezes.

## Exercício 1 – Título e ano

Desestruture `titulo` e `ano` do livro e mostre `TÍTULO - ANO`.

Dado:

```js
const livro = { id: 6, titulo: 'O Farol e a Tempestade', autor: 'Miguel Torres', ano: 2017, disponiveis: 0 };
```

Saída esperada:

```text
O Farol e a Tempestade - 2017
```

## Exercício 2 – Parâmetro desestruturado

Escreva `cartao({ nome, curso })`, arrow function que desestrutura o parâmetro e devolve `NOME (CURSO)`. Chame com o aluno dado.

Dado:

```js
const aluno = { id: 3, nome: 'Carla Dias', curso: 'Enfermagem', serie: '1º ano' };
```

Saída esperada:

```text
Carla Dias (Enfermagem)
```

## Exercício 3 – map com desestruturação

Use `map` com o parâmetro desestruturado para criar o vetor de textos `NOME - SÉRIE` dos alunos. Mostre-o.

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
[
  'Ana Souza - 1º ano',
  'Carla Dias - 1º ano',
  'Diego Martins - 2º ano',
  'Elisa Rocha - 2º ano',
  'Gabriela Pinto - 2º ano'
]
```

## Exercício 4 – O login

Desestruture `token` e `funcionario` do login. Mostre `Funcionário: NOME`, `Cargo: CARGO` (use o ponto em `funcionario`) e, por fim, o tamanho do token (`token.length`).

Dado:

```js
const login = { token: 'abc123', funcionario: { id: 1, nome: 'Marta Ribeiro Lopes', cargo: 'Bibliotecária' } };
```

Saída esperada:

```text
Funcionário: Marta Ribeiro Lopes
Cargo: Bibliotecária
6
```

## Exercício 5 – Vetor desestruturado

Desestruture os dois primeiros cursos e mostre `Primeiro: X` e `Segundo: Y`.

Dado:

```js
const cursos = ['Informática', 'Enfermagem', 'Administração'];
```

Saída esperada:

```text
Primeiro: Informática
Segundo: Enfermagem
```

## Exercício 6 – Função que devolve dois valores

Escreva `faixaDeAnos(lista)`, que devolve um **vetor** `[menorAno, maiorAno]`. Desestruture o resultado e mostre `De MENOR a MAIOR`.

Dado:

```js
const livros = [
  { titulo: 'Contos do Litoral', ano: 2015 },
  { titulo: 'Poemas do Sertão', ano: 2012 },
  { titulo: 'React para Quem Está Começando', ano: 2025 },
];
```

Saída esperada:

```text
De 2012 a 2025
```

## Exercício 7 – Juntar duas listas

Junte os dois vetores em `todos`, com spread. Mostre `todos` e quantos itens tem.

Dado:

```js
const doPrimeiroAno = ['Ana Souza', 'Bruno Lima'];
const doSegundoAno = ['Diego Martins', 'Elisa Rocha'];
```

Saída esperada:

```text
[ 'Ana Souza', 'Bruno Lima', 'Diego Martins', 'Elisa Rocha' ]
4
```

## Exercício 8 – Acrescentar sem mudar

Crie `novaFila` com o item `Heitor Campos` a mais, **sem** usar `push`. Mostre o tamanho dos dois vetores.

Dado:

```js
const fila = ['Ana Souza', 'Bruno Lima'];
```

Saída esperada:

```text
2
3
```

## Exercício 9 – Aluno promovido

Crie `promovido`, cópia do aluno `diego` com a `serie` trocada para `3º ano`. Mostre a série do original e a da cópia.

Dado:

```js
const diego = { id: 4, nome: 'Diego Martins', curso: 'Informática', serie: '2º ano' };
```

Saída esperada:

```text
2º ano
3º ano
```

## Exercício 10 – Cantina: vender uma unidade

Crie `depoisDaVenda`, cópia do produto com a `quantidade` diminuída de 1. Mostre a quantidade antes e depois.

Dado:

```js
const coxinha = { nome: 'Coxinha', preco: 6, quantidade: 30 };
```

Saída esperada:

```text
30
29
```
