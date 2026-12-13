// =============================================================
// Aula 68 – Atividade e correção: eventos e DOM
// Programação Web com JavaScript
// -------------------------------------------------------------
// Resolva cada questão logo abaixo do comentário com o mesmo número.
// O enunciado completo está na página (index.html) e no README.md.
// Depois de cada questão: salve (Ctrl + S) e atualize a página (F5).
//
// RECEITA para mostrar um valor na página:
//   document.getElementById("id-da-caixa").textContent = valor;
// =============================================================

// A página tem os botões "botaoTema", "botaoDicas", "botaoPendentes",
// "botaoLetraGrande" e "botaoLetraNormal", a lista "listaTarefas" (itens com a
// classe "tarefa"; os pendentes também têm a classe "pendente") e o bloco
// "blocoDicas", que começa com a classe "escondido".
// Ligue TODOS os botões pelo JavaScript, sem parênteses.

// 1. alternarTema(): alterna "tema-escuro" no body (querySelector("body")).
//    Texto do botão "botaoTema": "Tema claro" com o tema escuro ligado; "Tema escuro" desligado.
//    Dica: elemento.classList.contains("tema-escuro") dá true ou false.


// 2. alternarDicas(): guarde o "#blocoDicas" na variável bloco e alterne "escondido" nela.
//    Texto do botão "botaoDicas": "Esconder dicas" com as dicas aparecendo; "Mostrar dicas" escondidas.


// 3. destacarPendentes(): guarde os itens ".pendente" na variável pendentes e use for of,
//    alternando "destaque" em cada um.
//    Caixa "resumoTarefas": "Pendentes: 2 de 4 tarefas" (.length de ".pendente" e de ".tarefa").


// 4. aumentarLetra(): .style.fontSize = "26px" na "#listaTarefas".
//    voltarLetra(): .style.fontSize = "" (volta ao normal).
//    Botões "botaoLetraGrande" e "botaoLetraNormal".


// Teste: clique duas vezes em cada botão e confira se volta ao estado de antes.
