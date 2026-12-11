// Aula 24 – Exercícios. Escreva cada resposta embaixo do comentário do exercício.
// Rode com: node aula-24.js

// ----- já pronto: não mexa aqui -----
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
// ----- fim do que já está pronto -----

// ===== Exercício 1 =====
// 1. Quantos livros: Busque `/livros` (com o token) e mostre `Livros cadastrados: N`.
async function exercicio1() {
  const token = await entrar();
  // escreva a sua resposta aqui
}

// ===== Exercício 2 =====
// 2. Buscar pelo título: Busque `/livros?busca=farol` e mostre o vetor só com os títulos
// encontrados.
async function exercicio2() {
  const token = await entrar();
  // escreva a sua resposta aqui
}

// ===== Exercício 3 =====
// 3. Alunos de Enfermagem: Busque `/alunos`, fique só com os do curso `Enfermagem`
// (`filter`) e mostre o vetor com os nomes (`map`).
async function exercicio3() {
  const token = await entrar();
  // escreva a sua resposta aqui
}

// ===== Exercício 4 =====
// 4. Livro que não existe: Busque `/livros/999`. Como a resposta não é `ok`, mostre `Erro
// STATUS: MENSAGEM`, com o status e a mensagem que vêm da API.
async function exercicio4() {
  const token = await entrar();
  // escreva a sua resposta aqui
}

// ===== Exercício 5 =====
// 5. Empréstimos atrasados: Busque `/emprestimos?status=atrasado` e mostre o vetor com
// `ALUNO - LIVRO` de cada empréstimo atrasado (use `aluno_nome` e `livro_titulo`).
async function exercicio5() {
  const token = await entrar();
  // escreva a sua resposta aqui
}

// ===== Chamada dos exercícios (já pronta) =====
// Cada exercício é uma função async; a principal chama todas, uma depois da outra.
async function principal() {
  await exercicio1();
  await exercicio2();
  await exercicio3();
  await exercicio4();
  await exercicio5();
}
principal();
