// Aula 22 – Exercícios. Escreva cada resposta embaixo do comentário do exercício.
// Rode com: node aula-22.js

// ===== Exercício 1 =====
// 1. Título e ano: Desestruture `titulo` e `ano` do livro e mostre `TÍTULO - ANO`.
const livro = { id: 6, titulo: 'O Farol e a Tempestade', autor: 'Miguel Torres', ano: 2017, disponiveis: 0 };

// escreva a sua resposta aqui

// ===== Exercício 2 =====
// 2. Parâmetro desestruturado: Escreva `cartao({ nome, curso })`, arrow function que
// desestrutura o parâmetro e devolve `NOME (CURSO)`. Chame com o aluno dado.
const aluno = { id: 3, nome: 'Carla Dias', curso: 'Enfermagem', serie: '1º ano' };

// escreva a sua resposta aqui

// ===== Exercício 3 =====
// 3. map com desestruturação: Use `map` com o parâmetro desestruturado para criar o vetor
// de textos `NOME - SÉRIE` dos alunos. Mostre-o.
const alunos = [
  { id: 1, nome: 'Ana Souza', matricula: '2026001', email: 'ana.souza@exemplo.com', curso: 'Informática', serie: '1º ano' },
  { id: 3, nome: 'Carla Dias', matricula: '2026003', email: null, curso: 'Enfermagem', serie: '1º ano' },
  { id: 4, nome: 'Diego Martins', matricula: '2025004', email: 'diego.martins@exemplo.com', curso: 'Informática', serie: '2º ano' },
  { id: 5, nome: 'Elisa Rocha', matricula: '2025005', email: 'elisa.rocha@exemplo.com', curso: 'Administração', serie: '2º ano' },
  { id: 7, nome: 'Gabriela Pinto', matricula: '2025007', email: 'gabriela.pinto@exemplo.com', curso: 'Informática', serie: '2º ano' },
];

// escreva a sua resposta aqui

// ===== Exercício 4 =====
// 4. O login: Desestruture `token` e `funcionario` do login. Mostre `Funcionário: NOME`,
// `Cargo: CARGO` (use o ponto em `funcionario`) e, por fim, o tamanho do token
// (`token.length`).
const login = { token: 'abc123', funcionario: { id: 1, nome: 'Marta Ribeiro Lopes', cargo: 'Bibliotecária' } };

// escreva a sua resposta aqui

// ===== Exercício 5 =====
// 5. Vetor desestruturado: Desestruture os dois primeiros cursos e mostre `Primeiro: X` e
// `Segundo: Y`.
const cursos = ['Informática', 'Enfermagem', 'Administração'];

// escreva a sua resposta aqui

// ===== Exercício 6 =====
// 6. Função que devolve dois valores: Escreva `faixaDeAnos(lista)`, que devolve um
// **vetor** `[menorAno, maiorAno]`. Desestruture o resultado e mostre `De MENOR a MAIOR`.
const livros = [
  { titulo: 'Contos do Litoral', ano: 2015 },
  { titulo: 'Poemas do Sertão', ano: 2012 },
  { titulo: 'React para Quem Está Começando', ano: 2025 },
];

// escreva a sua resposta aqui

// ===== Exercício 7 =====
// 7. Juntar duas listas: Junte os dois vetores em `todos`, com spread. Mostre `todos` e
// quantos itens tem.
const doPrimeiroAno = ['Ana Souza', 'Bruno Lima'];
const doSegundoAno = ['Diego Martins', 'Elisa Rocha'];

// escreva a sua resposta aqui

// ===== Exercício 8 =====
// 8. Acrescentar sem mudar: Crie `novaFila` com o item `Heitor Campos` a mais, **sem**
// usar `push`. Mostre o tamanho dos dois vetores.
const fila = ['Ana Souza', 'Bruno Lima'];

// escreva a sua resposta aqui

// ===== Exercício 9 =====
// 9. Aluno promovido: Crie `promovido`, cópia do aluno `diego` com a `serie` trocada para
// `3º ano`. Mostre a série do original e a da cópia.
const diego = { id: 4, nome: 'Diego Martins', curso: 'Informática', serie: '2º ano' };

// escreva a sua resposta aqui

// ===== Exercício 10 =====
// 10. Cantina: vender uma unidade: Crie `depoisDaVenda`, cópia do produto com a
// `quantidade` diminuída de 1. Mostre a quantidade antes e depois.
const coxinha = { nome: 'Coxinha', preco: 6, quantidade: 30 };

// escreva a sua resposta aqui
