// =============================================================
// Aula 59 – Objetos dentro de um vetor
// Programação Web com JavaScript
// -------------------------------------------------------------
// Escreva seu código logo abaixo de cada comentário numerado.
// Depois de cada passo: salve (Ctrl + S) e atualize a página (F5).
//
// RECEITA para mostrar um valor na página:
//   document.getElementById("id-da-caixa").textContent = valor;
// =============================================================

let alunos = [
  { nome: "Ana", idade: 16, curso: "Informática" },
  { nome: "Bruno", idade: 17, curso: "Informática" },
  { nome: "Carla", idade: 16, curso: "Enfermagem" },
  { nome: "Diego", idade: 18, curso: "Informática" }
];

// 1. Mostre o vetor no console com console.log(alunos);
//    Abra a setinha do vetor e a de um dos objetos (veja "Lendo o console" na página).


// 2. Escreva o vetor inteiro, direto, na caixa "vetorDeObjetosDireto". O que aparece?


// 3. Mostre o segundo aluno na caixa "segundoAluno", formato "Segundo aluno: Bruno, 17 anos".
//    Use alunos[1].nome e alunos[1].idade.


// 4. Com for of, mostre todos na caixa "listaAlunos", um aluno por linha:
//    "Ana, 16 anos, Informática"


// 5. Adicione uma aluna com push, passando um objeto:
//      alunos.push({ nome: "Elisa", idade: 16, curso: "Administração" });
//    Mostre de novo a lista, agora na caixa "listaAtualizada", com uma primeira linha
//    "5 alunos:" (use alunos.length) e, embaixo, um aluno por linha.


// Teste: deixe o vetor com um aluno só; depois, vazio: [].
