// =============================================================
// Aula 66 – Selecionando um elemento com querySelector
// Programação Web com JavaScript
// -------------------------------------------------------------
// Escreva seu código logo abaixo de cada comentário numerado.
// Depois de cada passo: salve (Ctrl + S) e atualize a página (F5).
//
// RECEITA para mostrar um valor na página:
//   document.getElementById("id-da-caixa").textContent = valor;
// =============================================================

// A página tem um cartão "Página de exemplo" com:
//   <h2 id="manchete">Interclasse começa na segunda-feira</h2>
//   <p class="resumo">Os jogos de futsal acontecem no ginásio da escola.</p>
//   <p class="autor">Por: grêmio estudantil</p>

// 1. Por id: selecione com document.querySelector("#manchete"), guarde na variável
//    elementoManchete e mostre o texto dela na caixa "textoManchete": "Manchete: ...".


// 2. Por classe: selecione com document.querySelector(".resumo"), guarde na variável
//    elementoResumo e mostre o texto dela na caixa "textoResumo": "Resumo: ...".


// 3. Por tag: selecione o "h1" e mostre na caixa "tituloDaAula": "Título da aula: ...".
//    Depois selecione o "p" e mostre na caixa "primeiroParagrafo": "Primeiro p da página: ...".
//    Qual p apareceu? Por quê?


// 4. Compare: document.getElementById("manchete") === document.querySelector("#manchete")
//    Mostre na caixa "mesmoElemento": "Mesmo elemento? ..." (true ou false).


// 5. Sem o #: mostre na caixa "semCerquilha"
//    `Sem o #: ${document.querySelector("manchete")}`
//    Experimente também document.querySelector("manchete").textContent e leia o erro do console.
//    Depois apague o experimento.
