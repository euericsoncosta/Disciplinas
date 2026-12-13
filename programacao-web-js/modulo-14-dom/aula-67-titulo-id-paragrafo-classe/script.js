// =============================================================
// Aula 67 – Título por id, parágrafo por classe, console e alterações
// Programação Web com JavaScript
// -------------------------------------------------------------
// Escreva seu código logo abaixo de cada comentário numerado.
// Depois de cada passo: salve (Ctrl + S) e atualize a página (F5).
//
// RECEITA para mostrar um valor na página:
//   document.getElementById("id-da-caixa").textContent = valor;
// =============================================================

// A página tem um cartão "Página de exemplo" com:
//   <h2 id="tituloLaboratorio">Laboratório de Informática</h2>
//   <p class="paragrafo">O laboratório tem 20 computadores.</p>
//   <p class="paragrafo">Ele abre das 7h às 17h.</p>
//   <button type="button" id="botaoDestacar">Destacar parágrafos</button>

// 1. Selecione o título PELO ID com querySelector, guarde na variável titulo e mostre
//    o texto dele no console (console.log).


// 2. Selecione o parágrafo PELA CLASSE (".paragrafo"), guarde na variável primeiro e
//    mostre o texto no console.
//    Qual dos dois parágrafos apareceu?


// 3. Selecione TODOS com document.querySelectorAll(".paragrafo"), guarde na variável
//    paragrafos, percorra com for of
//    e mostre o texto de cada um no console. Depois mostre na caixa "quantidadeParagrafos":
//    "Parágrafos com a classe paragrafo: 2" (use .length).


// 4. Altere o título: texto "Laboratório de Informática (aberto)",
//    cor "darkblue" (.style.color) e tamanho "28px" (.style.fontSize).


// 5. Ligue a classe "destaque" no título: .classList.add("destaque")


// 6. Esconda o segundo parágrafo com .classList.add("escondido") e veja sumir.
//    Depois, na linha de baixo, mostre de novo com .classList.remove("escondido").
//    (O segundo parágrafo é o elemento [1] do resultado do querySelectorAll.)


// 7. Crie a função alternarDestaque(), que percorre os parágrafos com for of
//    e alterna a classe "destaque" de cada um: .classList.toggle("destaque").
//    Ligue ao botão "botaoDestacar" pelo JavaScript (sem parênteses).
