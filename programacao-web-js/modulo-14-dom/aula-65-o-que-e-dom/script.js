// =============================================================
// Aula 65 – O que é a DOM
// Programação Web com JavaScript
// -------------------------------------------------------------
// Escreva seu código logo abaixo de cada comentário numerado.
// Depois de cada passo: salve (Ctrl + S) e atualize a página (F5).
//
// RECEITA para mostrar um valor na página:
//   document.getElementById("id-da-caixa").textContent = valor;
// =============================================================

// A página tem um cartão "Página de exemplo" com:
//   <p id="frase">A DOM é a página vista pelo JavaScript.</p>
//   <input type="text" id="campoCurso" value="Informática">

// 1. document.title é o título da aba do navegador.
//    Mostre na caixa "tituloDaAba": "Título da aba: ..." (com o valor de document.title).


// 2. LER o texto de um elemento: guarde document.getElementById("frase").textContent
//    numa variável e mostre na caixa "fraseLida": "Frase: ...".


// 3. .value x textContent no campo "campoCurso":
//    caixa "cursoLido":    "Curso: ..." com o .value do campo;
//    caixa "textoDoCampo": `textContent do campo: "..."` com o .textContent do campo.
//    O que cada um devolve?


// 4. Elemento que não existe: mostre na caixa "elementoInexistente"
//    `Elemento inexistente: ${document.getElementById("naoExiste")}`


// 5. TROCAR o texto da frase do cartão de exemplo por "Este texto foi trocado pelo JavaScript."
//    O arquivo index.html não muda: muda só a página na tela (a DOM).
