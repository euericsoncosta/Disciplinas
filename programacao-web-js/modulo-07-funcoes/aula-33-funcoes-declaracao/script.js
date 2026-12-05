// =============================================================
// Aula 33 – Funções: o que são e por que usar
// Programação Web com JavaScript
// -------------------------------------------------------------
// Escreva seu código logo abaixo de cada comentário numerado.
// Depois de cada passo: salve (Ctrl + S) e atualize a página (F5).
//
// RECEITA para mostrar um valor na página:
//   document.getElementById("id-da-caixa").textContent = valor;
// =============================================================


// 1. Copie a função mostrarSaudacao do exemplo da página, SEM a linha da chamada.
//    Salve e atualize: a caixa "saudacao" fica vazia. Por quê?
//    Agora escreva a chamada mostrarSaudacao(); embaixo da função, salve e atualize.


// 2. O código abaixo calcula e mostra a média de três alunos. Ele já funciona,
//    mas repete a mesma coisa três vezes. Crie uma função:
//      function mostrarMedia(nome, nota1, nota2, idCaixa) { ... }
//    que calcula a média das duas notas e mostra na caixa idCaixa,
//    no formato "Ana: média 7".
//    Dica: getElementById(idCaixa), SEM aspas, usa o valor do parâmetro.
//    Depois, troque cada bloco repetido por uma chamada, por exemplo:
//      mostrarMedia("Ana", 8, 6, "aluno1");
//    e apague os blocos repetidos. A página deve continuar igual.

// ---- código repetido (substitua por três chamadas da sua função) ----
let mediaAna = (8 + 6) / 2;
document.getElementById("aluno1").textContent = `Ana: média ${mediaAna}`;

let mediaBruno = (5 + 7) / 2;
document.getElementById("aluno2").textContent = `Bruno: média ${mediaBruno}`;

let mediaCarla = (9 + 10) / 2;
document.getElementById("aluno3").textContent = `Carla: média ${mediaCarla}`;
// ---- fim do código repetido ----


// 3. Aluno novo: com UMA linha, mostre a média de "Diego", notas 4 e 5, na caixa "aluno4".


// 4. A coordenação pediu para mostrar também a situação: média 7 ou mais é
//    "Aprovado"; abaixo de 7, "Recuperação". Mude SÓ a função (use um ternário),
//    para o texto ficar assim: "Ana: média 7 (Aprovado)".
//    Repare: os quatro alunos mudam de uma vez.


