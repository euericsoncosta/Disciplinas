// =============================================================
// Aula 80 – Desafios opcionais
// Programação Web com JavaScript
// -------------------------------------------------------------
// Resolva cada questão logo abaixo do comentário com o mesmo número.
// O enunciado completo está na página (index.html) e no README.md.
// Depois de cada questão: salve (Ctrl + S) e atualize a página (F5).
//
// RECEITA para mostrar um valor na página:
//   document.getElementById("id-da-caixa").textContent = valor;
// =============================================================

// Use só o que vimos na disciplina. Dados fictícios.
// Ligue cada botão pelo JavaScript, sem parênteses: document.getElementById("id").onclick = funcao;


// ------------------------------------------------ NÍVEL 1 · Tabuada

// 1. gerarTabuada(), no botão "botaoTabuada": lê o campo "campoTabuada" e mostra
//    em "resultadoTabuada" uma linha para cada multiplicação de 1 a 10:
//      7 x 1 = 7
//      7 x 2 = 14
//      ...
//    Campo vazio, ou número fora de 1 a 10 (ou que não é número):
//      "Digite um número de 1 a 10"


// ------------------------------------------------ NÍVEL 2 · Boletim

let boletim = [
  { nome: "Ana", nota: 8 },
  { nome: "Bruno", nota: 5.5 },
  { nome: "Carla", nota: 9.5 },
  { nome: "Davi", nota: 6 }
];

// 2. situacao(nota): DEVOLVE (return) "Aprovado" para nota 6 ou mais, e "Recuperação" para menos de 6.


// 3. mostrarBoletim(), no botão "botaoBoletim":
//    em "resultadoBoletim", uma linha por aluno:   Ana: 8 – Aprovado
//    em "resumoBoletim":   Média: 7.25 | Maior nota: 9.5 (Carla) | Aprovados: 3
//    Use situacao() para cada aluno. Não escreva números fixos: calcule com o vetor.


// ------------------------------------------------ NÍVEL 3 · Votação

let votos = { HTML: 0, CSS: 0, JavaScript: 0 };

// 4. registrarVoto(opcao): soma 1 no atributo da opção (votos[opcao], como no for in
//    da aula 58) e chama mostrarVotacao(). Crie votarHtml(), votarCss() e votarJavaScript(),
//    que chamam registrarVoto com o nome da opção, e ligue-as aos três botões de voto.


// 5. mostrarVotacao(): com for in, mostra em "resultadoVotacao" uma linha por opção:
//      HTML: 2 votos
//    Em "vencedorVotacao":
//      sem votos         → "Nenhum voto ainda"
//      empate no maior   → "Empate"
//      senão             → "Mais votada: HTML"
//    E destaca (classe "destaque") só o item da lista "listaOpcoes" com o texto da
//    mais votada; com empate ou sem votos, nenhum item fica destacado.
//    Chame mostrarVotacao() no FIM do arquivo.


// 6. zerarVotacao(), no botão "botaoZerar": volta todos os votos para 0 (for in)
//    e mostra a votação de novo.
