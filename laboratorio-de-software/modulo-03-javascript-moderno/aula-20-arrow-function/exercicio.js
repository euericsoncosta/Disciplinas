// Aula 20 – Exercícios. Escreva cada resposta embaixo do comentário do exercício.
// Rode com: node aula-20.js

// ===== Exercício 1 =====
// 1. De function para arrow: Reescreva a função `dobro` como arrow function com chaves e
// `return`, chamada `dobroArrow`. Mostre `dobro(5)` e `dobroArrow(5)`.
function dobro(n) {
  return n * 2;
}

// escreva a sua resposta aqui

// ===== Exercício 2 =====
// 2. Arrow curta: somar: Escreva `somar(a, b)` como arrow function **curta**. Mostre
// `somar(3, 4)`.

// escreva a sua resposta aqui

// ===== Exercício 3 =====
// 3. Atrasado ou não: Escreva `ehAtrasado(dias)` como arrow function curta: `true` se
// `dias` é maior que 0. Mostre para 5 e para 0.

// escreva a sua resposta aqui

// ===== Exercício 4 =====
// 4. Sem parâmetros: Escreva a arrow function `nomeDaBiblioteca` sem parâmetros, que
// devolve `Biblioteca Escolar`. Mostre o resultado da chamada.

// escreva a sua resposta aqui

// ===== Exercício 5 =====
// 5. Resumo do aluno: Escreva `resumoAluno(aluno)` como arrow function curta que devolve
// `NOME (SÉRIE)`.
const aluno = { id: 3, nome: 'Carla Dias', matricula: '2026003', curso: 'Enfermagem', serie: '1º ano' };

// escreva a sua resposta aqui

// ===== Exercício 6 =====
// 6. Devolver um objeto: Escreva `cartaoDoLivro(livro)`, arrow function curta que devolve
// um **objeto** só com `titulo` e `ano`. Mostre o resultado.
const livro = { id: 5, titulo: 'Contos do Litoral', autor: 'Joana Prado', ano: 2015, quantidade: 3 };

// escreva a sua resposta aqui

// ===== Exercício 7 =====
// 7. Usar a função percorrer: A função `percorrer` já está pronta. Chame-a passando uma
// arrow function que mostra `Aluno: NOME` de cada aluno.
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

// escreva a sua resposta aqui

// ===== Exercício 8 =====
// 8. Escrever uma função que recebe função: Escreva `repetir(vezes, acao)`: ela chama
// `acao(n)` para n de 1 até `vezes`. Chame `repetir(3, ...)` com uma arrow function que
// mostra `Exemplar N`.

// escreva a sua resposta aqui

// ===== Exercício 9 =====
// 9. Cantina: total do item: Escreva `totalDoItem(preco, quantidade)` como arrow function
// curta. Mostre o total de 3 coxinhas a R$ 6 e de 2 sucos a R$ 4.

// escreva a sua resposta aqui
