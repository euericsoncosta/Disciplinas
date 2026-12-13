// =============================================================
// Aula 23 – switch: dias da semana
// Programação Web com JavaScript
// -------------------------------------------------------------
// Escreva seu código logo abaixo de cada comentário numerado.
// Depois de cada passo: salve (Ctrl + S) e clique em Executar.
//
// RECEITA para mostrar um valor na página:
//   document.getElementById("id-da-caixa").textContent = valor;
// =============================================================


// 1. Nome do dia com switch: pergunte "Digite o dia da semana em número, de 1 a 7 (exemplo 3):", sugerido "3",
//    com a validação das três linhas (respostaDia, dia e diaValido). Crie let nomeDia = "";
//    Use switch (dia) com um case para cada dia de 1 a 7 e default "Dia inválido".
//      1 "Domingo", 2 "Segunda-feira", 3 "Terça-feira", 4 "Quarta-feira",
//      5 "Quinta-feira", 6 "Sexta-feira", 7 "Sábado"
//    Não esqueça o break no fim de cada case. Mostre na caixa "diaDaSemana".
//    Compare com a aula 21: é o mesmo problema, escrito com else if.


// 2. Experimente: digite 4, apague o break do case 4, salve e clique em Executar de novo.
//    O que aparece na caixa "diaDaSemana"? Por quê? Depois coloque o break de volta.


// 3. Tipo de dia com switch, juntando cases:
//      case 1 e case 7         → "Fim de semana"
//      case 2, 3, 4, 5 e 6     → "Dia de aula"
//      default                 → "Dia inválido"
//    Mostre na caixa "classificacaoDia".


// 4. Onde é a aula: as aulas de laboratório são na terça (3) e na quinta (5).
//    Com switch:
//      case 3 e case 5         → "Aula no laboratório"
//      case 2, 4 e 6           → "Aula na sala"
//      case 1 e case 7         → "Sem aula"
//      default                 → "Dia inválido"
//    Mostre na caixa "laboratorio".


// 5. Entrada inválida: DEPOIS de mostrar as três caixas, if (!diaValido):
//    escreva "Digite um número de 1 a 7" nas três caixas.


// 6. Teste: dias 1, 2, 3, 4, 5, 6, 7, 0 e 8; depois 3,5, abc, vazio e Cancelar.


