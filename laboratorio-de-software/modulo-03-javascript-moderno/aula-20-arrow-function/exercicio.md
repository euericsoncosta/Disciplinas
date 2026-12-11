# Aula 20 – Exercícios

- **Nome:** (seu nome)

Copie o arquivo `exercicio.js` desta pasta para a sua pasta `meu-laboratorio`, com o nome `aula-20.js`, e escreva a sua resposta de cada exercício **embaixo do comentário dele**. Rode com `node aula-20.js` e compare com a **saída esperada**. Dê um nome diferente a cada variável e a cada função: o JavaScript não deixa declarar o mesmo nome duas vezes.

## Exercício 1 – De function para arrow

Reescreva a função `dobro` como arrow function com chaves e `return`, chamada `dobroArrow`. Mostre `dobro(5)` e `dobroArrow(5)`.

Dado:

```js
function dobro(n) {
  return n * 2;
}
```

Saída esperada:

```text
10
10
```

## Exercício 2 – Arrow curta: somar

Escreva `somar(a, b)` como arrow function **curta**. Mostre `somar(3, 4)`.

Saída esperada:

```text
7
```

## Exercício 3 – Atrasado ou não

Escreva `ehAtrasado(dias)` como arrow function curta: `true` se `dias` é maior que 0. Mostre para 5 e para 0.

Saída esperada:

```text
true
false
```

## Exercício 4 – Sem parâmetros

Escreva a arrow function `nomeDaBiblioteca` sem parâmetros, que devolve `Biblioteca Escolar`. Mostre o resultado da chamada.

Saída esperada:

```text
Biblioteca Escolar
```

## Exercício 5 – Resumo do aluno

Escreva `resumoAluno(aluno)` como arrow function curta que devolve `NOME (SÉRIE)`.

Dado:

```js
const aluno = { id: 3, nome: 'Carla Dias', matricula: '2026003', curso: 'Enfermagem', serie: '1º ano' };
```

Saída esperada:

```text
Carla Dias (1º ano)
```

## Exercício 6 – Devolver um objeto

Escreva `cartaoDoLivro(livro)`, arrow function curta que devolve um **objeto** só com `titulo` e `ano`. Mostre o resultado.

Dado:

```js
const livro = { id: 5, titulo: 'Contos do Litoral', autor: 'Joana Prado', ano: 2015, quantidade: 3 };
```

Saída esperada:

```text
{ titulo: 'Contos do Litoral', ano: 2015 }
```

Dica: Lembre dos parênteses em volta das chaves.

## Exercício 7 – Usar a função percorrer

A função `percorrer` já está pronta. Chame-a passando uma arrow function que mostra `Aluno: NOME` de cada aluno.

Dado:

```js
const alunos = [
  { id: 1, nome: 'Ana Souza' },
  { id: 2, nome: 'Bruno Lima' },
  { id: 3, nome: 'Carla Dias' },
];

function percorrer(lista, acao) {
  for (let i = 0; i < lista.length; i++) {
    acao(lista[i]);
  }
}
```

Saída esperada:

```text
Aluno: Ana Souza
Aluno: Bruno Lima
Aluno: Carla Dias
```

## Exercício 8 – Escrever uma função que recebe função

Escreva `repetir(vezes, acao)`: ela chama `acao(n)` para n de 1 até `vezes`. Chame `repetir(3, ...)` com uma arrow function que mostra `Exemplar N`.

Saída esperada:

```text
Exemplar 1
Exemplar 2
Exemplar 3
```

## Exercício 9 – Cantina: total do item

Escreva `totalDoItem(preco, quantidade)` como arrow function curta. Mostre o total de 3 coxinhas a R$ 6 e de 2 sucos a R$ 4.

Saída esperada:

```text
18
8
```
