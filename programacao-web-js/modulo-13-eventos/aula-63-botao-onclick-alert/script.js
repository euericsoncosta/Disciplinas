// =============================================================
// Aula 63 – Botão com onclick chamando o alert
// Programação Web com JavaScript
// -------------------------------------------------------------
// Escreva seu código logo abaixo de cada comentário numerado.
// Depois de cada passo: salve (Ctrl + S) e atualize a página (F5).
//
// RECEITA para mostrar um valor na página:
//   document.getElementById("id-da-caixa").textContent = valor;
// =============================================================

// 1. O botão "Boas-vindas" JÁ está ligado no HTML: onclick="darBoasVindas()".
//    Crie a função darBoasVindas(), que mostra um alert com
//    "Bem-vindo ao laboratório de Informática!"


// 2. O botão "Horário do laboratório" (id "botaoHorario") NÃO tem onclick no HTML.
//    Crie a função mostrarHorario(), com o alert "Laboratório aberto das 7h às 17h",
//    e ligue pelo JavaScript, SEM parênteses no nome da função:
//      document.getElementById("botaoHorario").onclick = mostrarHorario;


// 3. Experimento: troque a linha do passo 2 por  ... .onclick = mostrarHorario();
//    Salve e atualize. Quando o alert apareceu? O botão funciona? Depois, volte ao certo.


// 4. Botão "Contar clique" (id "botaoContarClique"): crie let cliques = 0; FORA da função
//    e a função contarClique(), que soma 1 e mostra "Cliques: 1", "Cliques: 2"...
//    na caixa "totalCliques". Ligue pelo JavaScript.


// 5. Campo "Seu nome" (id "campoNome"): crie a função atualizarSaudacao(), que mostra
//    "Olá, Ana!" na caixa "saudacao" (com o nome digitado). Campo vazio: "Digite seu nome".
//    Ligue pelo JavaScript ao evento input:  ... .oninput = atualizarSaudacao;
