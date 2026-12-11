# Aula 24 – Exercícios

- **Nome:** (seu nome)

Copie o arquivo `exercicio.js` desta pasta para a sua pasta `meu-laboratorio`, com o nome `aula-24.js`, e escreva a sua resposta de cada exercício **embaixo do comentário dele**. Rode com `node aula-24.js` e compare com a **saída esperada**. Dê um nome diferente a cada variável e a cada função: o JavaScript não deixa declarar o mesmo nome duas vezes.

## Já pronto

A API precisa estar ligada (`npm start` na pasta `api-biblioteca`). O topo do `exercicio.js` já tem a função `entrar()`, que faz o login do Paulo e **devolve o token**; use `const token = await entrar();` no começo de cada exercício. Cada exercício é uma função `async` (`exercicio1`, `exercicio2`...) e a `principal()`, no fim do arquivo, já chama todas, uma depois da outra.
```js
const BASE = 'http://localhost:3000/api';

// faz o login do Paulo (auxiliar de biblioteca) e devolve o token
async function entrar() {
  const resposta = await fetch(`${BASE}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'paulo.sales@exemplo.com', senha: 'biblioteca123' }),
  });
  const { token } = await resposta.json();
  return token;
}
```

## Exercício 1 – Quantos livros

Busque `/livros` (com o token) e mostre `Livros cadastrados: N`.

Saída esperada:

```text
Livros cadastrados: 15
```

## Exercício 2 – Buscar pelo título

Busque `/livros?busca=farol` e mostre o vetor só com os títulos encontrados.

Saída esperada:

```text
[ 'O Farol e a Tempestade' ]
```

Dica: O endereço com `?` vai dentro das crases ou das aspas, como qualquer texto.

## Exercício 3 – Alunos de Enfermagem

Busque `/alunos`, fique só com os do curso `Enfermagem` (`filter`) e mostre o vetor com os nomes (`map`).

Saída esperada:

```text
[ 'Carla Dias', 'Fábio Nunes', 'João Batista Melo' ]
```

## Exercício 4 – Livro que não existe

Busque `/livros/999`. Como a resposta não é `ok`, mostre `Erro STATUS: MENSAGEM`, com o status e a mensagem que vêm da API.

Saída esperada:

```text
Erro 404: Livro não encontrado.
```

## Exercício 5 – Empréstimos atrasados

Busque `/emprestimos?status=atrasado` e mostre o vetor com `ALUNO - LIVRO` de cada empréstimo atrasado (use `aluno_nome` e `livro_titulo`).

Saída esperada:

```text
[
  'Isabela Freitas - O Farol e a Tempestade',
  'João Batista Melo - Matemática Financeira Básica'
]
```
