// =============================================================
// Aula 31 – Atividade em dupla ou trio: boletim e plano de recuperação
// Programação Web com JavaScript
// -------------------------------------------------------------
// Resolvam cada parte logo abaixo do comentário com o mesmo número.
// O enunciado completo está na página (index.html) e no README.md.
// Troquem de papel (piloto, navegador, testador) a cada parte.
// Depois de cada parte: salvem (Ctrl + S) e cliquem em Executar.
//
// RECEITA para mostrar um valor na página:
//   document.getElementById("id-da-caixa").textContent = valor;
// =============================================================

// Integrantes do grupo (escrevam os nomes aqui, como comentário):
//


// ENTRADAS: nome "Ana", totalAulas 80 e faltas 12 ficam no código.
//   Três perguntas, cada uma com a sua conferência (a forma das aulas 17 a 25, de 0 a 10):
//   "Digite a primeira nota (use ponto, exemplo 5):", sugerido "5"   → nota1
//   "Digite a segunda nota (use ponto, exemplo 6):", sugerido "6"   → nota2
//   "Digite a terceira nota (use ponto, exemplo 4):", sugerido "4"   → nota3
//   Se alguma for inválida, as quatro caixas mostram "Dados inválidos" e nada é calculado:
//   use if (todas as notas válidas) { partes 1 a 4 } else { "Dados inválidos" nas quatro caixas }.


// PARTE 1 · Resumo: média e frequência em % (aulas assistidas / total * 100).
//   Caixa "resumo", formato "Ana: média ... | frequência ...%"


// PARTE 2 · Situação: frequência < 75 → "Reprovado por falta" (mesmo com média alta);
//   senão: média >= 7 "Aprovado"; média >= 4 "Recuperação"; abaixo de 4 "Reprovado".
//   Caixa "situacaoAluno".


// PARTE 3 · Plano de recuperação (while): só para quem está em recuperação.
//   Cada atividade extra soma 0.5 na média. Quantas para a média chegar a 7?
//   Caixa "plano", formato "Atividades extras necessárias: ..."
//   Outras situações: "Sem plano de recuperação"


// PARTE 4 · Cronograma (for): uma linha por atividade extra, "Semana 1: atividade extra 1".
//   Caixa "cronogramaEstudos". Sem atividades extras: "Sem atividades extras".


// TESTES: as 13 linhas da tabela do README.md.
